import type {
  AdaptiveDifficultyLevel,
  AdaptiveDifficultyLabel,
  ExtendedSkillDomain,
} from '@english-quest/shared';

export const ADAPTIVE_MODEL_DISCLOSURE =
  'Mastery scores (0–100%) and recommendation rankings use a deterministic, weighted-evidence heuristic initialized without external cohort calibration. They indicate internal practice progress—not certified CEFR grades or official IELTS bands.';

export const MASTERY_EVIDENCE_CONFIG = {
  minEvidenceForDecision: 3, // Below this objective count => 'insufficient_evidence'
  initialBaselineScore: 20, // Neutral starting score once first objective evidence arrives
  firstAttemptCorrectGain: 13,
  hintAssistedGainFactor: 0.38,
  immediateRepeatAttemptFactor: 0.2, // Same item retried immediately within short window
  subsequentRepeatFactor: 0, // Attempt >= 3 on same item in same window yields zero gain
  delayedRecallBonusFactor: 1.55,
  transferContextBonusFactor: 1.2,
  incorrectFirstPenalty: 11,
  incorrectRepeatPenalty: 6,
  delayedRecallMinHours: 24,
  shortTermWindowHours: 1,
  reviewNeededAgeDays: 14,
  masteredMinScore: 85,
  masteredMinConfidence: 0.68,
  masteredRequiresDelayedRecall: true,
  proficientMinScore: 70,
  developingMinScore: 45,
  maxRecentOutcomesWindow: 10,
  maxProvenanceEntries: 12,
} as const;

export const DIFFICULTY_LEVEL_LABELS: Record<AdaptiveDifficultyLevel, AdaptiveDifficultyLabel> = {
  1: 'Foundational',
  2: 'Basic',
  3: 'Developing',
  4: 'Intermediate',
  5: 'Challenging',
  6: 'Advanced',
  7: 'Expert',
};

export const DIFFICULTY_ADJUSTMENT_CONFIG = {
  minLevel: 1 as AdaptiveDifficultyLevel,
  maxLevel: 7 as AdaptiveDifficultyLevel,
  rollingWindowSize: 5,
  promoteMinAttempts: 4,
  promoteAccuracyThreshold: 0.85,
  promoteMaxHintRate: 0.2,
  demoteMinAttempts: 4,
  demoteAccuracyThreshold: 0.45,
  cooldownEventsBetweenAutoShifts: 4,
} as const;

export const RECOMMENDATION_WEIGHTS = {
  goalRelevance: 0.24,
  weaknessPriority: 0.26,
  reviewUrgency: 0.22,
  curriculumRelevance: 0.14,
  difficultyFit: 0.14,
  noveltyBonus: 0.12,
  repetitionPenalty: 0.18,
} as const;

export const STORAGE_CONFIG = {
  idbName: 'english-quest-adaptive-db',
  idbVersion: 1,
  eventStoreName: 'learning_events',
  maxPersistedEvents: 1500,
  maxMirrorEventsInLocalStorage: 180,
  eventMirrorKey: 'english-quest-event-mirror-v1',
} as const;

export const EXTENDED_SKILL_DOMAINS: ExtendedSkillDomain[] = [
  'vocabulary',
  'grammar',
  'listening',
  'speaking',
  'reading',
  'writing',
  'pronunciation',
  'communication',
];
