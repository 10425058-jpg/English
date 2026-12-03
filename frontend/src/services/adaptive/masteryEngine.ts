import type {
  AdaptiveDifficultyLevel,
  AdaptiveSkillEvidence,
  AssessmentSource,
  EvidenceProvenanceEntry,
  ExtendedSkillDomain,
  KnowledgeMasteryRecord,
  LearningEvent,
  MasteryState,
} from '@english-quest/shared';
import { KNOWLEDGE_COMPONENTS } from '@/data/knowledgeTaxonomy';
import { EXTENDED_SKILL_DOMAINS, MASTERY_EVIDENCE_CONFIG } from './config';

export function createEmptyMasteryRecord(kcId: string): KnowledgeMasteryRecord {
  return {
    kcId,
    masteryScore: 0,
    masteryState: 'not_studied',
    confidence: 0,
    evidenceCount: 0,
    firstAttemptCount: 0,
    firstAttemptCorrectCount: 0,
    incorrectCount: 0,
    hintAssistedCount: 0,
    recentAccuracyPct: null,
    delayedRecallAttempts: 0,
    delayedRecallCorrect: 0,
    transferChecks: 0,
    transferCorrect: 0,
    reviewUrgency: 0,
    assessmentSourcesSeen: [],
    recentOutcomes: [],
    provenance: [],
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function deriveMasteryState(
  record: KnowledgeMasteryRecord,
  nowIso: string = new Date().toISOString(),
): MasteryState {
  if (record.evidenceCount === 0 && record.provenance.length === 0) {
    return 'not_studied';
  }
  if (record.evidenceCount < MASTERY_EVIDENCE_CONFIG.minEvidenceForDecision) {
    return 'insufficient_evidence';
  }

  if (record.lastPracticedAt) {
    const daysSince =
      (new Date(nowIso).getTime() - new Date(record.lastPracticedAt).getTime()) / 86_400_000;
    if (
      daysSince >= MASTERY_EVIDENCE_CONFIG.reviewNeededAgeDays &&
      (record.masteryScore >= MASTERY_EVIDENCE_CONFIG.proficientMinScore ||
        (record.recentAccuracyPct ?? 100) < 75)
    ) {
      return 'review_needed';
    }
  }

  if (
    record.masteryScore >= MASTERY_EVIDENCE_CONFIG.masteredMinScore &&
    record.confidence >= MASTERY_EVIDENCE_CONFIG.masteredMinConfidence &&
    (!MASTERY_EVIDENCE_CONFIG.masteredRequiresDelayedRecall || record.delayedRecallCorrect >= 1)
  ) {
    return 'mastered';
  }

  if (record.masteryScore >= MASTERY_EVIDENCE_CONFIG.proficientMinScore) {
    return 'proficient';
  }
  if (record.masteryScore >= MASTERY_EVIDENCE_CONFIG.developingMinScore) {
    return 'developing';
  }
  return 'learning';
}

function computeConfidence(record: {
  evidenceCount: number;
  firstAttemptCount: number;
  delayedRecallAttempts: number;
  transferChecks: number;
}): number {
  const base = Math.min(0.65, record.evidenceCount * 0.08);
  const delayed = Math.min(0.2, record.delayedRecallAttempts * 0.1);
  const transfer = Math.min(0.15, record.transferChecks * 0.075);
  return Number(clamp(base + delayed + transfer, 0, 1).toFixed(2));
}

function computeReviewUrgency(
  score: number,
  state: MasteryState,
  lastPracticedAt?: string,
  nowIso?: string,
): number {
  if (state === 'not_studied') return 0;
  if (state === 'insufficient_evidence') return 25;
  const ageDays =
    lastPracticedAt && nowIso
      ? Math.max(0, (new Date(nowIso).getTime() - new Date(lastPracticedAt).getTime()) / 86_400_000)
      : 0;
  const weaknessFactor = Math.max(0, 100 - score) * 0.6;
  const stalenessFactor = Math.min(45, ageDays * 3);
  return Math.round(clamp(weaknessFactor + stalenessFactor, 0, 100));
}

/**
 * Pure, explainable weighted-evidence update for one Knowledge Component given one LearningEvent.
 * Explicitly prevents XP, repeated clicks, viewing events, or unassessed productive work from raising mastery.
 */
export function applyLearningEventToMastery(
  current: KnowledgeMasteryRecord,
  event: LearningEvent,
): KnowledgeMasteryRecord {
  const sources = new Set<AssessmentSource>(current.assessmentSourcesSeen);
  sources.add(event.assessmentSource);

  // Guard: engagement-only events or view/start/hint clicks NEVER inflate mastery score.
  const isEngagementOrNonObjective =
    event.assessmentSource === 'engagement_only' ||
    event.type === 'lesson_started' ||
    event.type === 'hint_requested' ||
    ((event.type === 'speaking_recorded' || event.type === 'writing_submitted') &&
      typeof event.isCorrect !== 'boolean');

  if (isEngagementOrNonObjective) {
    const provenanceEntry: EvidenceProvenanceEntry = {
      timestamp: event.timestamp,
      eventType: event.type,
      assessmentSource: event.assessmentSource,
      deltaApplied: 0,
      reason:
        event.type === 'hint_requested'
          ? 'Hint opened; logged for guided-practice transparency without altering mastery.'
          : 'Practice activity logged as engagement evidence; awaiting objective or assessed evaluation.',
      hintUsed: event.hintUsed,
      attemptNumber: event.attemptNumber,
    };
    const next: KnowledgeMasteryRecord = {
      ...current,
      assessmentSourcesSeen: Array.from(sources),
      lastPracticedAt: event.timestamp,
      provenance: [provenanceEntry, ...current.provenance].slice(
        0,
        MASTERY_EVIDENCE_CONFIG.maxProvenanceEntries,
      ),
    };
    next.masteryState = deriveMasteryState(next, event.timestamp);
    return next;
  }

  // Self-rubric or teacher assessment evidence updates provenance cleanly at moderated/trusted weight
  if (
    event.assessmentSource === 'self_assessed' ||
    event.assessmentSource === 'teacher_assessed'
  ) {
    const multiplier = event.assessmentSource === 'teacher_assessed' ? 1.0 : 0.45;
    const isPass = event.isCorrect !== false;
    const rawDelta = Math.round((isPass ? 8 : -7) * multiplier);
    const startingScore =
      current.evidenceCount === 0 ? MASTERY_EVIDENCE_CONFIG.initialBaselineScore : current.masteryScore;
    const nextScore = Math.round(clamp(startingScore + rawDelta, 0, 100));
    const evidenceCount = current.evidenceCount + 1;
    const confidence = computeConfidence({
      evidenceCount,
      firstAttemptCount: current.firstAttemptCount + 1,
      delayedRecallAttempts: current.delayedRecallAttempts,
      transferChecks: current.transferChecks,
    });
    const entry: EvidenceProvenanceEntry = {
      timestamp: event.timestamp,
      eventType: event.type,
      assessmentSource: event.assessmentSource,
      deltaApplied: rawDelta,
      reason:
        event.assessmentSource === 'teacher_assessed'
          ? `Teacher evaluation applied (${rawDelta >= 0 ? '+' : ''}${rawDelta}%).`
          : `Structured self-rubric evidence applied conservatively (${rawDelta >= 0 ? '+' : ''}${rawDelta}%).`,
    };
    const next: KnowledgeMasteryRecord = {
      ...current,
      masteryScore: nextScore,
      confidence,
      evidenceCount,
      firstAttemptCount: current.firstAttemptCount + 1,
      firstAttemptCorrectCount: current.firstAttemptCorrectCount + (isPass ? 1 : 0),
      assessmentSourcesSeen: Array.from(sources),
      lastPracticedAt: event.timestamp,
      provenance: [entry, ...current.provenance].slice(0, MASTERY_EVIDENCE_CONFIG.maxProvenanceEntries),
      masteryState: 'learning',
      reviewUrgency: 0,
    };
    next.masteryState = deriveMasteryState(next, event.timestamp);
    next.reviewUrgency = computeReviewUrgency(next.masteryScore, next.masteryState, next.lastPracticedAt, event.timestamp);
    return next;
  }

  // Objective evaluation branch ('objective_auto')
  if (typeof event.isCorrect !== 'boolean') {
    return current;
  }

  const isFirstAttempt = event.attemptNumber <= 1;
  const startingScore =
    current.evidenceCount === 0 ? MASTERY_EVIDENCE_CONFIG.initialBaselineScore : current.masteryScore;
  const diffFactor = 0.9 + Math.min(7, Math.max(1, event.difficulty)) * 0.05;

  let delta: number;
  let reason: string;

  if (event.isCorrect) {
    let baseGain = MASTERY_EVIDENCE_CONFIG.firstAttemptCorrectGain * diffFactor;
    if (event.attemptNumber === 2) {
      baseGain *= MASTERY_EVIDENCE_CONFIG.immediateRepeatAttemptFactor;
      reason = 'Correct on immediate retry (attenuated weight).';
    } else if (event.attemptNumber >= 3) {
      baseGain *= MASTERY_EVIDENCE_CONFIG.subsequentRepeatFactor;
      reason = 'Repeated immediate attempt yielded zero inflation.';
    } else if (event.hintUsed) {
      baseGain *= MASTERY_EVIDENCE_CONFIG.hintAssistedGainFactor;
      reason = 'Correct after hint assistance (guided practice evidence).';
    } else if (event.isDelayedRecall) {
      baseGain *= MASTERY_EVIDENCE_CONFIG.delayedRecallBonusFactor;
      reason = 'Independent delayed recall after >=24h strengthened mastery.';
    } else if (event.isTransferContext) {
      baseGain *= MASTERY_EVIDENCE_CONFIG.transferContextBonusFactor;
      reason = 'Independent correct transfer inside unfamiliar content.';
    } else {
      reason = 'First-attempt independent correct answer.';
    }
    delta = Math.round(baseGain);
  } else {
    delta = -(isFirstAttempt
      ? MASTERY_EVIDENCE_CONFIG.incorrectFirstPenalty
      : MASTERY_EVIDENCE_CONFIG.incorrectRepeatPenalty);
    reason = isFirstAttempt
      ? 'Incorrect first attempt flagged for reinforcement.'
      : 'Repeated error; prerequisite review prioritized.';
  }

  const evidenceCount = current.evidenceCount + (event.attemptNumber >= 3 && event.isCorrect ? 0 : 1);
  const firstAttemptCount = current.firstAttemptCount + (isFirstAttempt ? 1 : 0);
  const firstAttemptCorrectCount =
    current.firstAttemptCorrectCount + (isFirstAttempt && event.isCorrect ? 1 : 0);
  const incorrectCount = current.incorrectCount + (event.isCorrect ? 0 : 1);
  const hintAssistedCount = current.hintAssistedCount + (event.hintUsed && event.isCorrect ? 1 : 0);
  const delayedRecallAttempts =
    current.delayedRecallAttempts + (event.isDelayedRecall ? 1 : 0);
  const delayedRecallCorrect =
    current.delayedRecallCorrect + (event.isDelayedRecall && event.isCorrect && !event.hintUsed ? 1 : 0);
  const transferChecks = current.transferChecks + (event.isTransferContext ? 1 : 0);
  const transferCorrect =
    current.transferCorrect + (event.isTransferContext && event.isCorrect && !event.hintUsed ? 1 : 0);

  const recentOutcomes = [
    ...current.recentOutcomes,
    event.isCorrect && !event.hintUsed,
  ].slice(-MASTERY_EVIDENCE_CONFIG.maxRecentOutcomesWindow);
  const recentAccuracyPct =
    recentOutcomes.length > 0
      ? Math.round((recentOutcomes.filter(Boolean).length / recentOutcomes.length) * 100)
      : null;

  const nextScore = Math.round(clamp(startingScore + delta, 0, 100));
  const confidence = computeConfidence({
    evidenceCount,
    firstAttemptCount,
    delayedRecallAttempts,
    transferChecks,
  });

  const provenanceEntry: EvidenceProvenanceEntry = {
    timestamp: event.timestamp,
    eventType: event.type,
    assessmentSource: event.assessmentSource,
    deltaApplied: delta,
    reason,
    isDelayedRecall: event.isDelayedRecall,
    hintUsed: event.hintUsed,
    attemptNumber: event.attemptNumber,
  };

  const next: KnowledgeMasteryRecord = {
    kcId: current.kcId,
    masteryScore: nextScore,
    masteryState: 'learning',
    confidence,
    evidenceCount,
    firstAttemptCount,
    firstAttemptCorrectCount,
    incorrectCount,
    hintAssistedCount,
    recentAccuracyPct,
    delayedRecallAttempts,
    delayedRecallCorrect,
    transferChecks,
    transferCorrect,
    lastPracticedAt: event.timestamp,
    lastDelayedRecallAt: event.isDelayedRecall ? event.timestamp : current.lastDelayedRecallAt,
    nextScheduledReviewAt: current.nextScheduledReviewAt,
    reviewUrgency: 0,
    assessmentSourcesSeen: Array.from(sources),
    recentOutcomes,
    provenance: [provenanceEntry, ...current.provenance].slice(
      0,
      MASTERY_EVIDENCE_CONFIG.maxProvenanceEntries,
    ),
  };

  next.masteryState = deriveMasteryState(next, event.timestamp);
  next.reviewUrgency = computeReviewUrgency(
    next.masteryScore,
    next.masteryState,
    next.lastPracticedAt,
    event.timestamp,
  );
  return next;
}

/**
 * Computes honest per-skill evidence summaries across all 8 ExtendedSkillDomains without mixing
 * time-on-task engagement with objective accuracy.
 */
export function buildAllSkillEvidenceSummaries(
  masteryByKc: Record<string, KnowledgeMasteryRecord>,
  events: LearningEvent[],
  manualDifficultyOverride: Partial<Record<ExtendedSkillDomain, AdaptiveDifficultyLevel>> = {},
): Record<ExtendedSkillDomain, AdaptiveSkillEvidence> {
  const result = {} as Record<ExtendedSkillDomain, AdaptiveSkillEvidence>;

  for (const domain of EXTENDED_SKILL_DOMAINS) {
    const kcsForDomain = KNOWLEDGE_COMPONENTS.filter((kc) => kc.skillDomains.includes(domain));
    const records = kcsForDomain
      .map((kc) => masteryByKc[kc.id])
      .filter((r): r is KnowledgeMasteryRecord => Boolean(r && r.evidenceCount > 0));

    const domainEvents = events.filter((e) => e.skill === domain);
    const objEvents = domainEvents.filter((e) => e.assessmentSource === 'objective_auto' && typeof e.isCorrect === 'boolean');
    const objFirstPass = objEvents.filter((e) => e.attemptNumber <= 1 && e.isCorrect && !e.hintUsed).length;
    const delayedEvents = objEvents.filter((e) => e.isDelayedRecall);
    const delayedPassed = delayedEvents.filter((e) => e.isCorrect && !e.hintUsed).length;
    const productiveCount = domainEvents.filter(
      (e) => e.type === 'speaking_recorded' || e.type === 'writing_submitted',
    ).length;
    const teacherCount = domainEvents.filter((e) => e.assessmentSource === 'teacher_assessed').length;
    const selfCount = domainEvents.filter((e) => e.assessmentSource === 'self_assessed').length;
    const minutes = Math.round(
      domainEvents.reduce((acc, e) => acc + ((e.meta?.minutes as number) ?? 0), 0),
    );
    const lastEvent = domainEvents[domainEvents.length - 1];

    const totalEvidence = records.reduce((s, r) => s + r.evidenceCount, 0);
    const weightedScore =
      totalEvidence >= MASTERY_EVIDENCE_CONFIG.minEvidenceForDecision
        ? Math.round(
            records.reduce((s, r) => s + r.masteryScore * r.evidenceCount, 0) / totalEvidence,
          )
        : null;

    let confidence: AdaptiveSkillEvidence['confidence'] = 'none';
    if (totalEvidence >= 18 && delayedEvents.length >= 2) confidence = 'high';
    else if (totalEvidence >= 8) confidence = 'moderate';
    else if (totalEvidence >= 1 || productiveCount > 0) confidence = 'low';

    const autoDiff: AdaptiveDifficultyLevel =
      weightedScore === null
        ? 2
        : weightedScore >= 85
          ? 6
          : weightedScore >= 72
            ? 5
            : weightedScore >= 58
              ? 4
              : weightedScore >= 42
                ? 3
                : 2;

    const evidenceNote =
      weightedScore === null
        ? productiveCount > 0
          ? `${productiveCount} productive session(s) logged; subjective responses await rubric or teacher review before numeric estimation.`
          : 'Insufficient objective evidence yet—complete at least 3 evaluated exercises.'
        : `${totalEvidence} evaluated evidence point(s) across ${records.length} knowledge component(s).`;

    result[domain] = {
      domain,
      estimatedMasteryPct: weightedScore,
      confidence,
      objectiveAttempts: objEvents.length,
      objectiveFirstPassCorrect: objFirstPass,
      delayedRecallChecks: delayedEvents.length,
      delayedRecallPassed: delayedPassed,
      productiveSubmissions: productiveCount,
      teacherAssessedCount: teacherCount,
      selfAssessedCount: selfCount,
      engagementMinutes: minutes,
      lastPracticedAt: lastEvent?.timestamp,
      currentDifficulty: manualDifficultyOverride[domain] ?? autoDiff,
      evidenceNote,
    };
  }

  return result;
}
