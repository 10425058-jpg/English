import type { LearningEvent } from '@english-quest/shared';
import { MASTERY_EVIDENCE_CONFIG } from './config';

export type KnowledgeTraceStage =
  | 'unseen'
  | 'initial_learning'
  | 'immediate_practice'
  | 'short_term_recall'
  | 'delayed_recall'
  | 'long_term_retention';

export interface RecallContextAnalysis {
  attemptNumber: number;
  isImmediateRepeat: boolean;
  isDelayedRecall: boolean;
  delayHoursSinceLastSeen: number;
  isTransferContext: boolean;
}

export interface KnowledgeTraceSummary {
  kcId: string;
  stage: KnowledgeTraceStage;
  objectiveCount: number;
  distinctContentCount: number;
  hasDelayedRecallSuccess: boolean;
  hasTransferSuccess: boolean;
  firstPracticedAt?: string;
  lastPracticedAt?: string;
  reason: string;
}

/**
 * Inspects prior events matching a Knowledge Component or specific itemKey to classify
 * whether a new incoming event represents immediate practice, repeated cramming,
 * delayed recall (>= 24h), or unfamiliar transfer across distinct content items.
 */
export function analyzeRecallContext(
  priorEvents: LearningEvent[],
  params: {
    kcIds: string[];
    contentId: string;
    itemKey?: string;
    timestamp: string;
  },
): RecallContextAnalysis {
  const nowMs = new Date(params.timestamp).getTime();
  const sameItemEvents = params.itemKey
    ? priorEvents.filter((e) => e.itemKey === params.itemKey && e.type === 'exercise_answered')
    : priorEvents.filter((e) => e.contentId === params.contentId && e.type === 'exercise_answered');

  const shortWindowMs = MASTERY_EVIDENCE_CONFIG.shortTermWindowHours * 3_600_000;
  const recentSameItem = sameItemEvents.filter(
    (e) => nowMs - new Date(e.timestamp).getTime() <= shortWindowMs,
  );
  const attemptNumber = recentSameItem.length + 1;
  const isImmediateRepeat = recentSameItem.length > 0;

  // Delayed recall applies across either the itemKey or primary KC when spaced >= 24 hours apart
  const kcEvents = priorEvents.filter(
    (e) =>
      e.assessmentSource === 'objective_auto' &&
      e.knowledgeComponentIds.some((id) => params.kcIds.includes(id)),
  );
  const lastEvent = kcEvents[kcEvents.length - 1];
  const delayHoursSinceLastSeen = lastEvent
    ? Math.max(0, (nowMs - new Date(lastEvent.timestamp).getTime()) / 3_600_000)
    : 0;

  const isDelayedRecall =
    Boolean(lastEvent) && delayHoursSinceLastSeen >= MASTERY_EVIDENCE_CONFIG.delayedRecallMinHours;

  const isTransferContext =
    kcEvents.length > 0 && !kcEvents.some((e) => e.contentId === params.contentId);

  return {
    attemptNumber,
    isImmediateRepeat,
    isDelayedRecall,
    delayHoursSinceLastSeen: Number(delayHoursSinceLastSeen.toFixed(1)),
    isTransferContext,
  };
}

/**
 * Summarizes longitudinal retention stage for a single Knowledge Component.
 */
export function summarizeKnowledgeTrace(
  kcId: string,
  events: LearningEvent[],
): KnowledgeTraceSummary {
  const kcEvents = events
    .filter(
      (e) =>
        e.knowledgeComponentIds.includes(kcId) && e.assessmentSource === 'objective_auto',
    )
    .sort((a, b) => a.timestamp.localeCompare(b.timestamp));

  if (kcEvents.length === 0) {
    return {
      kcId,
      stage: 'unseen',
      objectiveCount: 0,
      distinctContentCount: 0,
      hasDelayedRecallSuccess: false,
      hasTransferSuccess: false,
      reason: 'No verified objective attempts logged for this knowledge component yet.',
    };
  }

  const distinctContentIds = new Set(kcEvents.map((e) => e.contentId));
  const delayedSuccesses = kcEvents.filter(
    (e) => e.isDelayedRecall && e.isCorrect && !e.hintUsed,
  );
  const transferSuccesses = kcEvents.filter(
    (e) => e.isTransferContext && e.isCorrect && !e.hintUsed,
  );
  const firstAt = kcEvents[0].timestamp;
  const lastAt = kcEvents[kcEvents.length - 1].timestamp;
  const spanHours = (new Date(lastAt).getTime() - new Date(firstAt).getTime()) / 3_600_000;

  let stage: KnowledgeTraceStage = 'initial_learning';
  let reason = 'Initial practice observed within the first session.';

  if (delayedSuccesses.length >= 2 && spanHours >= 168 && transferSuccesses.length >= 1) {
    stage = 'long_term_retention';
    reason = `Demonstrated independent delayed recall (${delayedSuccesses.length}x) across ${Math.round(spanHours / 24)} days and unfamiliar transfer contexts.`;
  } else if (delayedSuccesses.length >= 1) {
    stage = 'delayed_recall';
    reason = `Passed independent delayed recall (${delayedSuccesses.length}x after >=24h gap).`;
  } else if (spanHours >= 2 && kcEvents.length >= 4) {
    stage = 'short_term_recall';
    reason = 'Multiple checks completed across separate intervals awaiting 24h+ delayed recall verification.';
  } else if (kcEvents.length >= 2) {
    stage = 'immediate_practice';
    reason = 'Correct responses inside one short study window demonstrate initial learning, not yet long-term mastery.';
  }

  return {
    kcId,
    stage,
    objectiveCount: kcEvents.length,
    distinctContentCount: distinctContentIds.size,
    hasDelayedRecallSuccess: delayedSuccesses.length > 0,
    hasTransferSuccess: transferSuccesses.length > 0,
    firstPracticedAt: firstAt,
    lastPracticedAt: lastAt,
    reason,
  };
}
