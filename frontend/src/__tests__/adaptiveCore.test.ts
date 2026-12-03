import { beforeEach, describe, expect, it } from 'vitest';
import type { Exercise } from '@english-quest/shared';
import {
  KNOWLEDGE_COMPONENTS,
  resolveKCsForExercise,
  validateKnowledgeTaxonomy,
} from '@/data/knowledgeTaxonomy';
import { analyzeRecallContext, summarizeKnowledgeTrace } from '@/services/adaptive/knowledgeTracing';
import {
  applyLearningEventToMastery,
  buildAllSkillEvidenceSummaries,
  createEmptyMasteryRecord,
} from '@/services/adaptive/masteryEngine';
import { learningEventRepository } from '@/services/adaptive/learningEventRepository';
import { migrateFromQuestStore } from '@/services/adaptive/profileMigration';
import { useAdaptiveStore } from '@/stores/useAdaptiveStore';
import { useQuestStore } from '@/stores/useQuestStore';

function makeExercise(overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: 'ex-test-1',
    lessonId: 'les-test-1',
    type: 'multiple_choice',
    instruction: 'Choose the correct option.',
    prompt: 'Choose the correct option.',
    options: ['A', 'B'],
    correctAnswer: 'A',
    explanation: 'A fits the sentence structure.',
    skills: ['grammar'],
    difficulty: 2,
    xpReward: 10,
    ...overrides,
  };
}

describe('Milestone 5 — Adaptive Core Infrastructure (Batch 5A)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useQuestStore.getState().resetAllProgress();
  });

  it('validates the hierarchical knowledge taxonomy with zero broken refs or cycles', () => {
    const validation = validateKnowledgeTaxonomy(KNOWLEDGE_COMPONENTS);
    expect(validation.valid).toBe(true);
    expect(validation.errors).toEqual([]);
  });

  it('maps Exercises using structural prefixes & question style without guessing micro-KCs blindly', () => {
    expect(
      resolveKCsForExercise(makeExercise({ relatedKnowledgeId: 'wf-01', skills: ['vocabulary'] })),
    ).toContain('kc-vocab-word-formation');

    expect(
      resolveKCsForExercise(makeExercise({ relatedKnowledgeId: 'col-01', skills: ['vocabulary'] })),
    ).toContain('kc-vocab-collocations');

    expect(
      resolveKCsForExercise(makeExercise({ type: 'dictation', skills: ['listening'] })),
    ).toContain('kc-listening-connected-speech');

    expect(
      resolveKCsForExercise(
        makeExercise({ type: 'multiple_choice', skills: ['reading'] }),
        { questionStyle: 'true_false_not_given' },
      ),
    ).toEqual(expect.arrayContaining(['kc-reading-critical', 'kc-ielts']));
  });

  it('Scenario A: cold-start learner stays not_studied / insufficient_evidence until min evidence threshold', () => {
    const emptyMastery: Record<string, ReturnType<typeof createEmptyMasteryRecord>> = {};
    for (const kc of KNOWLEDGE_COMPONENTS) {
      emptyMastery[kc.id] = createEmptyMasteryRecord(kc.id);
    }

    const summary = buildAllSkillEvidenceSummaries(emptyMastery, []);
    expect(summary.grammar.estimatedMasteryPct).toBeNull();
    expect(summary.grammar.confidence).toBe('none');
    expect(summary.speaking.estimatedMasteryPct).toBeNull();

    // Record 2 objective answers (below minEvidenceForDecision = 3)
    const store = useAdaptiveStore.getState();
    store.recordLearningEvent({
      idempotencyKey: 'cold-1',
      type: 'exercise_answered',
      contentId: 'les-1',
      itemKey: 'q-1',
      knowledgeComponentIds: ['kc-grammar-tenses'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 2,
      cefrLevel: 'A2',
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });
    store.recordLearningEvent({
      idempotencyKey: 'cold-2',
      type: 'exercise_answered',
      contentId: 'les-1',
      itemKey: 'q-2',
      knowledgeComponentIds: ['kc-grammar-tenses'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 2,
      cefrLevel: 'A2',
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    const recordAfterTwo = useAdaptiveStore.getState().masteryByKc['kc-grammar-tenses'];
    expect(recordAfterTwo.evidenceCount).toBe(2);
    expect(recordAfterTwo.masteryState).toBe('insufficient_evidence');
  });

  it('Scenario C & G: distinguishes independent, hint-assisted, immediate repeat, and attempt >= 3 cramming', () => {
    const base = createEmptyMasteryRecord('kc-grammar-articles-preps');
    const t0 = '2026-12-01T10:00:00.000Z';
    const t1 = '2026-12-01T10:02:00.000Z';
    const t2 = '2026-12-01T10:04:00.000Z';

    const independent = applyLearningEventToMastery(base, {
      id: 'e1',
      schemaVersion: 1,
      timestamp: t0,
      type: 'exercise_answered',
      contentId: 'les-a1',
      itemKey: 'item-1',
      knowledgeComponentIds: ['kc-grammar-articles-preps'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 3,
      attemptNumber: 1,
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    const hintAssisted = applyLearningEventToMastery(base, {
      id: 'e2',
      schemaVersion: 1,
      timestamp: t0,
      type: 'exercise_answered',
      contentId: 'les-a1',
      itemKey: 'item-1',
      knowledgeComponentIds: ['kc-grammar-articles-preps'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 3,
      attemptNumber: 1,
      isCorrect: true,
      hintUsed: true,
      assessmentSource: 'objective_auto',
    });

    expect(independent.masteryScore).toBeGreaterThan(hintAssisted.masteryScore);
    expect(hintAssisted.hintAssistedCount).toBe(1);

    // Attempt 2 in same short window gets attenuated gain; attempt 3 gets zero gain
    const afterRetry2 = applyLearningEventToMastery(independent, {
      id: 'e3',
      schemaVersion: 1,
      timestamp: t1,
      type: 'exercise_answered',
      contentId: 'les-a1',
      itemKey: 'item-1',
      knowledgeComponentIds: ['kc-grammar-articles-preps'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 3,
      attemptNumber: 2,
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });
    const afterRetry3 = applyLearningEventToMastery(afterRetry2, {
      id: 'e4',
      schemaVersion: 1,
      timestamp: t2,
      type: 'exercise_answered',
      contentId: 'les-a1',
      itemKey: 'item-1',
      knowledgeComponentIds: ['kc-grammar-articles-preps'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 3,
      attemptNumber: 3,
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    expect(afterRetry2.masteryScore - independent.masteryScore).toBeLessThan(6);
    expect(afterRetry3.masteryScore).toBe(afterRetry2.masteryScore);
    expect(afterRetry3.evidenceCount).toBe(afterRetry2.evidenceCount);

    // Engagement hint clicks apply deltaApplied: 0
    const afterHintClick = applyLearningEventToMastery(afterRetry3, {
      id: 'e5',
      schemaVersion: 1,
      timestamp: t2,
      type: 'hint_requested',
      contentId: 'les-a1',
      itemKey: 'item-1',
      knowledgeComponentIds: ['kc-grammar-articles-preps'],
      activityType: 'multiple_choice',
      skill: 'grammar',
      difficulty: 3,
      attemptNumber: 1,
      hintUsed: true,
      assessmentSource: 'engagement_only',
    });
    expect(afterHintClick.masteryScore).toBe(afterRetry3.masteryScore);
    expect(afterHintClick.provenance[0].deltaApplied).toBe(0);
  });

  it('Scenario D: caps short-term bursts at proficient until >=24h delayed recall confirms mastery', () => {
    const store = useAdaptiveStore.getState();
    const baseTime = new Date('2026-12-01T08:00:00.000Z').getTime();

    // 9 independent items inside a 30-minute session
    for (let i = 0; i < 9; i++) {
      store.recordLearningEvent({
        idempotencyKey: `burst-${i}`,
        timestamp: new Date(baseTime + i * 120_000).toISOString(),
        type: 'exercise_answered',
        contentId: 'unit-1-les-1',
        itemKey: `burst-item-${i}`,
        knowledgeComponentIds: ['kc-vocab-collocations'],
        activityType: 'collocation_selection',
        skill: 'vocabulary',
        difficulty: 5,
        cefrLevel: 'B2',
        isCorrect: true,
        hintUsed: false,
        assessmentSource: 'objective_auto',
      });
    }

    // Add a same-hour transfer check so confidence clears 0.68 without any >=24h delayed recall yet
    store.recordLearningEvent({
      idempotencyKey: 'same-day-transfer',
      timestamp: new Date(baseTime + 20 * 60_000).toISOString(),
      type: 'exercise_answered',
      contentId: 'unit-1-les-2',
      itemKey: 'transfer-same-day',
      knowledgeComponentIds: ['kc-vocab-collocations'],
      activityType: 'collocation_selection',
      skill: 'vocabulary',
      difficulty: 5,
      cefrLevel: 'B2',
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    const beforeDelay = useAdaptiveStore.getState().masteryByKc['kc-vocab-collocations'];
    expect(beforeDelay.masteryScore).toBeGreaterThanOrEqual(85);
    expect(beforeDelay.confidence).toBeGreaterThanOrEqual(0.68);
    expect(beforeDelay.delayedRecallCorrect).toBe(0);
    expect(beforeDelay.masteryState).toBe('proficient');

    // Now return 26 hours later on a DIFFERENT contentId (both delayed recall & transfer)
    store.recordLearningEvent({
      idempotencyKey: 'delayed-transfer-1',
      timestamp: new Date(baseTime + 26 * 3_600_000).toISOString(),
      type: 'exercise_answered',
      contentId: 'unit-2-transfer',
      itemKey: 'transfer-item-1',
      knowledgeComponentIds: ['kc-vocab-collocations'],
      activityType: 'collocation_selection',
      skill: 'vocabulary',
      difficulty: 5,
      cefrLevel: 'B2',
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    const afterDelay = useAdaptiveStore.getState().masteryByKc['kc-vocab-collocations'];
    expect(afterDelay.delayedRecallCorrect).toBe(1);
    expect(afterDelay.transferCorrect).toBe(2);
    expect(afterDelay.masteryState).toBe('mastered');

    const trace26h = summarizeKnowledgeTrace(
      'kc-vocab-collocations',
      learningEventRepository.getEventsSync(),
    );
    expect(trace26h.stage).toBe('delayed_recall');

    // Return >= 7 days later (200h) with a second delayed recall check -> long_term_retention
    store.recordLearningEvent({
      idempotencyKey: 'delayed-transfer-2',
      timestamp: new Date(baseTime + 200 * 3_600_000).toISOString(),
      type: 'exercise_answered',
      contentId: 'unit-3-retention',
      itemKey: 'transfer-item-2',
      knowledgeComponentIds: ['kc-vocab-collocations'],
      activityType: 'collocation_selection',
      skill: 'vocabulary',
      difficulty: 5,
      cefrLevel: 'B2',
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    const traceLongTerm = summarizeKnowledgeTrace(
      'kc-vocab-collocations',
      learningEventRepository.getEventsSync(),
    );
    expect(traceLongTerm.stage).toBe('long_term_retention');
  });

  it('Scenario E: refuses to fabricate objective speaking/writing mastery from engagement durations or XP', () => {
    useQuestStore.getState().recordSpeakingSession({
      promptId: 'spk-1',
      activityType: 'topic_discussion',
      cefrLevel: 'B2',
      durationSeconds: 300,
      assessmentKind: 'self_review',
      selfChecklistCompleted: ['clear ideas'],
    });
    useQuestStore.getState().submitWriting({
      promptId: 'wrt-1',
      title: 'Opinion Essay',
      category: 'opinion',
      cefrLevel: 'B2',
      originalText: 'In my opinion, technology transforms education rapidly in many cities.',
      wordCount: 11,
      durationSeconds: 420,
      feedback: {
        analysisKind: 'local_heuristic_unofficial',
        strengths: ['Clear stance'],
        grammarNotes: [],
        vocabularySuggestions: [],
        improvements: [],
      },
    });

    const state = useAdaptiveStore.getState();
    expect(state.masteryByKc['kc-speaking-fluency'].evidenceCount).toBe(0);
    expect(state.masteryByKc['kc-speaking-fluency'].masteryScore).toBe(0);
    expect(state.masteryByKc['kc-writing-sentence-craft'].evidenceCount).toBe(0);
    expect(state.skillEvidence.speaking.estimatedMasteryPct).toBeNull();
    expect(state.skillEvidence.speaking.engagementMinutes).toBeGreaterThanOrEqual(5);
    expect(state.skillEvidence.writing.estimatedMasteryPct).toBeNull();
    expect(state.skillEvidence.writing.engagementMinutes).toBeGreaterThanOrEqual(7);
  });

  it('prevents double-counting duplicate idempotencyKey events and tracks recall context cleanly', () => {
    const store = useAdaptiveStore.getState();
    const first = store.recordLearningEvent({
      idempotencyKey: 'dedup-key-1',
      type: 'exercise_answered',
      contentId: 'les-x',
      itemKey: 'q-x',
      knowledgeComponentIds: ['kc-reading-scanning'],
      activityType: 'multiple_choice',
      skill: 'reading',
      difficulty: 2,
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });
    const dup = store.recordLearningEvent({
      idempotencyKey: 'dedup-key-1',
      type: 'exercise_answered',
      contentId: 'les-x',
      itemKey: 'q-x',
      knowledgeComponentIds: ['kc-reading-scanning'],
      activityType: 'multiple_choice',
      skill: 'reading',
      difficulty: 2,
      isCorrect: true,
      hintUsed: false,
      assessmentSource: 'objective_auto',
    });

    expect(first).toEqual({ recorded: true, duplicateIgnored: false });
    expect(dup).toEqual({ recorded: false, duplicateIgnored: true });
    expect(useAdaptiveStore.getState().masteryByKc['kc-reading-scanning'].evidenceCount).toBe(1);

    const ctx = analyzeRecallContext(learningEventRepository.getEventsSync(), {
      kcIds: ['kc-reading-scanning'],
      contentId: 'les-different',
      itemKey: 'q-other',
      timestamp: new Date(Date.now() + 30_000).toISOString(),
    });
    expect(ctx.isTransferContext).toBe(true);
    expect(ctx.attemptNumber).toBe(1);
  });

  it('Scenario H: preserves Milestone 4 history cleanly during migration and round-trips backup export/import', () => {
    const quest = useQuestStore.getState();
    quest.reviewVocabularySM2('va1-hello', 5);
    quest.recordMistake({
      source: 'lesson',
      skill: 'grammar',
      cefrLevel: 'A2',
      prompt: 'She ___ to school every day.',
      userAnswer: 'go',
      expectedAnswer: 'goes',
      explanation: 'Third-person singular takes -es in present simple.',
    });

    const currentQuestState = useQuestStore.getState();
    // Simulate a legacy schedule row for an unstudied word (repetitions === 0) to confirm no overdue flood
    const simulatedM4 = {
      ...currentQuestState,
      vocabularySchedules: {
        ...currentQuestState.vocabularySchedules,
        'unstudied-seed-1': {
          vocabularyId: 'unstudied-seed-1',
          easeFactor: 2.5,
          intervalDays: 0,
          repetitions: 0,
          nextReviewDate: '2020-01-01T00:00:00.000Z',
          masteryLevel: 0 as const,
        },
      },
    };

    const migrated = migrateFromQuestStore(simulatedM4);
    expect(migrated.extendedReviews['va1-hello']).toBeDefined();
    expect(migrated.extendedReviews['unstudied-seed-1']).toBeUndefined();
    expect(migrated.adaptiveMistakes.length).toBeGreaterThanOrEqual(1);
    expect(migrated.adaptiveMistakes[0].errorPattern).toBe('subject_verb_agreement');

    // Verify backup round-trip preserves both M4 & M5 adaptive states
    useAdaptiveStore.getState().updateProfile({ dailyBudgetMinutes: 45 });
    const exportedJson = useQuestStore.getState().exportBackupJson();
    useQuestStore.getState().resetAllProgress();
    expect(useAdaptiveStore.getState().profile.dailyBudgetMinutes).toBe(15);

    const importRes = useQuestStore.getState().importBackupJson(exportedJson);
    expect(importRes.ok).toBe(true);
    expect(useAdaptiveStore.getState().profile.dailyBudgetMinutes).toBe(45);
  });
});
