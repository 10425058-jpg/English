import {
  ADAPTIVE_SCHEMA_VERSION,
  type AdaptiveMistakeRecord,
  type CEFRLevel,
  type ErrorPatternTag,
  type ExtendedReviewItem,
  type KnowledgeMasteryRecord,
  type LearnerProfile,
} from '@english-quest/shared';
import type { QuestStoreState } from '@/stores/useQuestStore';
import { KNOWLEDGE_COMPONENTS } from '@/data/knowledgeTaxonomy';
import { createEmptyMasteryRecord, deriveMasteryState } from './masteryEngine';

export function inferErrorPatternFromMistake(prompt: string, explanation: string): ErrorPatternTag {
  const joined = `${prompt} ${explanation}`.toLowerCase();
  if (joined.includes('article') || joined.includes('"a "') || joined.includes('"an "') || joined.includes('"the"')) {
    return 'article_omission';
  }
  if (joined.includes('preposition') || joined.includes('paired with') || joined.includes('"on"') || joined.includes('"for"')) {
    return 'preposition_confusion';
  }
  if (joined.includes('agreement') || joined.includes('third-person') || joined.includes('singular') && joined.includes('verb')) {
    return 'subject_verb_agreement';
  }
  if (joined.includes('collocation') || joined.includes('natural')) {
    return 'collocation_mismatch';
  }
  if (joined.includes('adverb') || joined.includes('adjective') || joined.includes('noun') || joined.includes('suffix') || joined.includes('prefix')) {
    return 'word_family_form';
  }
  if (joined.includes('tense') || joined.includes('past') || joined.includes('perfect') || joined.includes('v3')) {
    return 'tense_verb_form';
  }
  if (joined.includes('not given') || joined.includes('matching headings') || joined.includes('distractor')) {
    return 'question_style_trap';
  }
  return 'general_accuracy';
}

export function buildDefaultLearnerProfile(quest: Partial<QuestStoreState>): LearnerProfile {
  const prefs = quest.preferences;
  const targetBand = prefs?.ieltsTargetBand ?? 6.5;
  return {
    schemaVersion: ADAPTIVE_SCHEMA_VERSION,
    displayName: quest.displayName ?? 'Quest Explorer',
    nativeLanguage: prefs?.nativeLanguage ?? 'Vietnamese',
    selfReportedCefr: prefs?.selfAssessedLevel ?? 'A1',
    diagnosticCefrEstimate:
      quest.placementStatus === 'completed' ? quest.recommendedCefr ?? null : null,
    diagnosticConfidence: quest.placementStatus === 'completed' ? 'low' : 'none',
    targetCefr: prefs?.targetCefr ?? 'B2',
    purpose: prefs?.purpose ?? 'everyday',
    dailyBudgetMinutes: prefs?.dailyGoalMinutes ?? 15,
    preferredScheduleSlot: 'flexible',
    availableDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
    prioritySkills: prefs?.prioritySkills ?? ['speaking', 'listening', 'vocabulary'],
    interests:
      prefs?.purpose === 'academic'
        ? ['university_english', 'academic_reading', 'academic_writing']
        : prefs?.purpose === 'career'
          ? ['international_workplace', 'technical_interviews']
          : ['everyday_fluency'],
    ieltsTargets: {
      pathway: quest.ieltsPathway ?? 'academic',
      overallTarget: targetBand,
      listeningTarget: targetBand,
      readingTarget: targetBand,
      writingTarget: targetBand,
      speakingTarget: targetBand,
      targetExamDate: null,
      planDurationDays: 60,
    },
    dailyReviewCap: 25,
    excludedTopics: [],
    excludedContentIds: [],
    manualDifficultyOverride: {},
    goalMilestones: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Non-destructive Milestone 4 -> Milestone 5 state initializer.
 * Preserves existing schedules, lessons, mock history, mistakes, XP, and achievements cleanly,
 * while strictly refusing to fabricate historical mastery scores for unassessed KCs.
 */
export function migrateFromQuestStore(quest: QuestStoreState): {
  profile: LearnerProfile;
  masteryByKc: Record<string, KnowledgeMasteryRecord>;
  extendedReviews: Record<string, ExtendedReviewItem>;
  adaptiveMistakes: AdaptiveMistakeRecord[];
} {
  const profile = buildDefaultLearnerProfile(quest);

  // Initialize every KC cleanly as not_studied (or insufficient_evidence ONLY where objective assessment exists)
  const masteryByKc: Record<string, KnowledgeMasteryRecord> = {};
  for (const kc of KNOWLEDGE_COMPONENTS) {
    masteryByKc[kc.id] = createEmptyMasteryRecord(kc.id);
  }

  // Carry over objective evidence conservatively from M3/M4 assessmentHistory when present (max weight = low/moderate)
  const assessmentHistory = quest.assessmentHistory ?? [];
  for (const rec of assessmentHistory) {
    for (const [skillKey, slice] of Object.entries(rec.skillBreakdown ?? {})) {
      if (!slice || slice.total <= 0) continue;
      const targetKc =
        skillKey === 'vocabulary'
          ? 'kc-vocab-meaning'
          : skillKey === 'grammar'
            ? 'kc-grammar'
            : skillKey === 'reading'
              ? 'kc-reading-scanning'
              : skillKey === 'listening'
                ? 'kc-listening-main-idea'
                : null;
      if (!targetKc) continue;
      const prev = masteryByKc[targetKc];
      const nextCount = prev.evidenceCount + slice.total;
      const acc = slice.correct / slice.total;
      const blended =
        prev.evidenceCount === 0
          ? Math.round(acc * 75)
          : Math.round((prev.masteryScore * prev.evidenceCount + acc * 75 * slice.total) / nextCount);
      prev.evidenceCount = nextCount;
      prev.firstAttemptCount += slice.total;
      prev.firstAttemptCorrectCount += slice.correct;
      prev.incorrectCount += Math.max(0, slice.total - slice.correct);
      prev.masteryScore = blended;
      prev.lastPracticedAt = rec.completedAt;
      prev.confidence = Math.min(0.55, Number((nextCount * 0.06).toFixed(2)));
      prev.assessmentSourcesSeen = ['objective_auto'];
      prev.provenance = [
        {
          timestamp: rec.completedAt,
          eventType: 'assessment_completed' as const,
          assessmentSource: 'objective_auto' as const,
          deltaApplied: blended,
          reason: `Imported verified objective assessment "${rec.title}" (${slice.correct}/${slice.total}).`,
        },
        ...prev.provenance,
      ].slice(0, 8);
      prev.masteryState = deriveMasteryState(prev, rec.completedAt);
    }
  }

  // Migrate ONLY actively studied/saved SM-2 items (repetitions > 0 or user custom vocab),
  // avoiding flooding new users with thousands of overdue default seed reviews.
  const customIds = new Set((quest.customVocabulary ?? []).map((v) => v.id));
  const extendedReviews: Record<string, ExtendedReviewItem> = {};
  for (const [id, sched] of Object.entries(quest.vocabularySchedules ?? {})) {
    if (sched.repetitions === 0 && !sched.lastReviewedAt && !customIds.has(id)) {
      continue;
    }
    const wordEntry = (quest.customVocabulary ?? []).find((v) => v.id === id);
    extendedReviews[id] = {
      itemId: id,
      kind: 'vocabulary',
      title: wordEntry?.word ?? id,
      subtitle: wordEntry?.vietnameseTranslation,
      knowledgeComponentId: 'kc-vocab-meaning',
      cefrLevel: (wordEntry?.cefrLevel ?? 'A1') as CEFRLevel,
      easeFactor: sched.easeFactor,
      intervalDays: sched.intervalDays,
      repetitions: sched.repetitions,
      nextReviewDate: sched.nextReviewDate,
      lastReviewedAt: sched.lastReviewedAt,
      lastOutcomeCorrect: sched.repetitions > 0,
      lapses: sched.repetitions === 0 && sched.lastReviewedAt ? 1 : 0,
      difficultyWeight: Number((Math.max(0.1, Math.min(1, (3.2 - sched.easeFactor) / 1.9))).toFixed(2)),
      status:
        sched.repetitions >= 4
          ? 'long_term_retained'
          : sched.repetitions >= 2
            ? 'review'
            : sched.repetitions === 1
              ? 'learning'
              : 'relearning',
      dueReason: sched.lastReviewedAt
        ? `Migrated SM-2 review interval (${sched.intervalDays}d)`
        : 'User-saved vocabulary scheduled for first review',
      sourceRoute: '/vocabulary',
    };
  }

  // Migrate existing mistakes into structured multi-stage mistake workflow
  const adaptiveMistakes: AdaptiveMistakeRecord[] = (quest.mistakes ?? []).map((m) => {
    const pattern = inferErrorPatternFromMistake(m.prompt, m.explanation);
    const kcId =
      m.skill === 'grammar'
        ? pattern === 'tense_verb_form'
          ? 'kc-grammar-tenses'
          : pattern === 'article_omission' || pattern === 'preposition_confusion'
            ? 'kc-grammar-articles-preps'
            : 'kc-grammar'
        : m.skill === 'vocabulary'
          ? pattern === 'collocation_mismatch'
            ? 'kc-vocab-collocations'
            : 'kc-vocab-meaning'
          : m.skill === 'listening'
            ? 'kc-listening-specific-detail'
            : m.skill === 'reading'
              ? 'kc-reading-scanning'
              : 'kc-writing-sentence-craft';

    return {
      id: m.id,
      contentId: m.source,
      skill: m.skill,
      knowledgeComponentIds: [kcId],
      cefrLevel: m.cefrLevel,
      errorPattern: pattern,
      prompt: m.prompt,
      userAnswer: m.userAnswer,
      expectedAnswer: m.expectedAnswer,
      explanation: m.explanation,
      explanationVi: m.explanationVi,
      createdAt: m.createdAt,
      lastOccurredAt: m.createdAt,
      occurrenceCount: Math.max(1, m.retryCount + 1),
      stage: m.resolved ? 'awaiting_delayed_review' : 'identified',
      immediateRetryPassedAt: m.resolved ? m.createdAt : undefined,
      relatedTheoryRoute:
        m.skill === 'grammar'
          ? '/grammar'
          : m.skill === 'listening'
            ? '/listening'
            : m.skill === 'reading'
              ? '/reading'
              : m.skill === 'writing'
                ? '/writing'
                : '/vocabulary',
      relatedPracticeRoute: '/review',
    };
  });

  return {
    profile,
    masteryByKc,
    extendedReviews,
    adaptiveMistakes,
  };
}
