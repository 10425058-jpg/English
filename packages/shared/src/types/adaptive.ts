import type {
  CEFRLevel,
  Exercise,
  ExerciseType,
  IELTSPathway,
  LearningPurpose,
  SkillTag,
} from './domain';

export const ADAPTIVE_SCHEMA_VERSION = 1;

export type ExtendedSkillDomain =
  | SkillTag
  | 'pronunciation'
  | 'communication';

export type AdaptiveDifficultyLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type AdaptiveDifficultyLabel =
  | 'Foundational'
  | 'Basic'
  | 'Developing'
  | 'Intermediate'
  | 'Challenging'
  | 'Advanced'
  | 'Expert';

export type AssessmentSource =
  | 'objective_auto'
  | 'self_assessed'
  | 'teacher_assessed'
  | 'engagement_only';

export type MasteryState =
  | 'not_studied'
  | 'insufficient_evidence'
  | 'learning'
  | 'developing'
  | 'proficient'
  | 'mastered'
  | 'review_needed';

export type KnowledgeCategory =
  | 'vocabulary'
  | 'grammar'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'pronunciation'
  | 'communication'
  | 'ielts';

export type KnowledgeAssessmentMethod =
  | 'objective_recognition'
  | 'objective_recall'
  | 'objective_comprehension'
  | 'objective_transformation'
  | 'objective_error_correction'
  | 'productive_self_rubric'
  | 'productive_teacher_review'
  | 'listening_dictation'
  | 'completion_engagement';

export interface KnowledgeComponent {
  id: string;
  title: string;
  titleVi: string;
  category: KnowledgeCategory;
  parentId: string | null;
  prerequisiteIds: string[];
  skillDomains: ExtendedSkillDomain[];
  defaultDifficulty: AdaptiveDifficultyLevel;
  recommendedCefrRange: [CEFRLevel, CEFRLevel];
  assessmentMethods: KnowledgeAssessmentMethod[];
  contentRefPrefixes: string[];
  theoryRoute: string;
  practiceRoute: string;
  description: string;
}

export type LearningInterestTag =
  | 'university_english'
  | 'academic_reading'
  | 'academic_writing'
  | 'academic_speaking'
  | 'computer_science'
  | 'programming'
  | 'cybersecurity'
  | 'technical_interviews'
  | 'international_workplace'
  | 'research_presentations'
  | 'everyday_fluency'
  | 'travel_culture';

export type LearningScheduleSlot = 'morning' | 'midday' | 'evening' | 'flexible';

export type PlanDurationBudget = 15 | 30 | 45 | 60 | 90 | 120 | number;

export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface IELTSTargetProfile {
  pathway: IELTSPathway;
  overallTarget: number;
  listeningTarget: number;
  readingTarget: number;
  writingTarget: number;
  speakingTarget: number;
  targetExamDate?: string | null;
  planDurationDays: 30 | 60 | 90 | 180 | number;
}

export interface AdaptiveSkillEvidence {
  domain: ExtendedSkillDomain;
  estimatedMasteryPct: number | null;
  confidence: 'none' | 'low' | 'moderate' | 'high';
  objectiveAttempts: number;
  objectiveFirstPassCorrect: number;
  delayedRecallChecks: number;
  delayedRecallPassed: number;
  productiveSubmissions: number;
  teacherAssessedCount: number;
  selfAssessedCount: number;
  engagementMinutes: number;
  lastPracticedAt?: string;
  currentDifficulty: AdaptiveDifficultyLevel;
  evidenceNote: string;
}

export interface LearnerProfile {
  schemaVersion: number;
  displayName: string;
  nativeLanguage: string;
  selfReportedCefr: CEFRLevel;
  diagnosticCefrEstimate: CEFRLevel | null;
  diagnosticConfidence: 'none' | 'low' | 'moderate' | 'high';
  diagnosticUpdatedAt?: string;
  targetCefr: CEFRLevel;
  purpose: LearningPurpose;
  dailyBudgetMinutes: PlanDurationBudget;
  preferredScheduleSlot: LearningScheduleSlot;
  availableDays: WeekdayKey[];
  prioritySkills: ExtendedSkillDomain[];
  interests: LearningInterestTag[];
  ieltsTargets: IELTSTargetProfile;
  dailyReviewCap: number;
  excludedTopics: string[];
  excludedContentIds: string[];
  manualDifficultyOverride: Partial<Record<ExtendedSkillDomain, AdaptiveDifficultyLevel>>;
  goalMilestones: Array<{
    id: string;
    kind: 'cefr' | 'ielts' | 'skill' | 'vocabulary' | 'grammar' | 'consistency' | 'track';
    title: string;
    targetValue: number;
    currentValue: number;
    unit: string;
    deadline?: string;
    completedAt?: string;
    note?: string;
  }>;
  updatedAt: string;
}

export type LearningEventType =
  | 'lesson_started'
  | 'lesson_completed'
  | 'exercise_attempted'
  | 'exercise_answered'
  | 'hint_requested'
  | 'vocabulary_reviewed'
  | 'assessment_completed'
  | 'reading_completed'
  | 'listening_completed'
  | 'speaking_recorded'
  | 'writing_submitted'
  | 'self_assessment_submitted'
  | 'mistake_resolved'
  | 'review_completed'
  | 'study_plan_completed';

export interface LearningEvent {
  id: string;
  schemaVersion: number;
  idempotencyKey?: string;
  timestamp: string;
  type: LearningEventType;
  contentId: string;
  knowledgeComponentIds: string[];
  itemKey?: string;
  activityType: string;
  skill: ExtendedSkillDomain;
  difficulty: AdaptiveDifficultyLevel;
  cefrLevel?: CEFRLevel;
  questionStyle?: string;
  exerciseType?: ExerciseType;
  attemptNumber: number;
  isCorrect?: boolean;
  hintUsed: boolean;
  responseDurationMs?: number;
  assessmentSource: AssessmentSource;
  sessionId?: string;
  isDelayedRecall?: boolean;
  delayHoursSinceLastSeen?: number;
  isTransferContext?: boolean;
  meta?: Record<string, string | number | boolean>;
}

export interface EvidenceProvenanceEntry {
  timestamp: string;
  eventType: LearningEventType;
  assessmentSource: AssessmentSource;
  deltaApplied: number;
  reason: string;
  isDelayedRecall?: boolean;
  hintUsed?: boolean;
  attemptNumber?: number;
}

export interface KnowledgeMasteryRecord {
  kcId: string;
  masteryScore: number; // 0-100 internal weighted evidence estimate (not official proficiency)
  masteryState: MasteryState;
  confidence: number; // 0-1 evidence sufficiency confidence
  evidenceCount: number;
  firstAttemptCount: number;
  firstAttemptCorrectCount: number;
  incorrectCount: number;
  hintAssistedCount: number;
  recentAccuracyPct: number | null;
  delayedRecallAttempts: number;
  delayedRecallCorrect: number;
  transferChecks: number;
  transferCorrect: number;
  lastPracticedAt?: string;
  lastDelayedRecallAt?: string;
  nextScheduledReviewAt?: string;
  reviewUrgency: number; // 0-100
  assessmentSourcesSeen: AssessmentSource[];
  recentOutcomes: boolean[]; // sliding window up to 10 objective trials
  provenance: EvidenceProvenanceEntry[]; // latest 12 entries
}

export type MistakeResolutionStage =
  | 'identified'
  | 'understood'
  | 'practiced'
  | 'awaiting_delayed_review'
  | 'confirmed_retained';

export type ErrorPatternTag =
  | 'article_omission'
  | 'tense_verb_form'
  | 'preposition_confusion'
  | 'subject_verb_agreement'
  | 'collocation_mismatch'
  | 'word_family_form'
  | 'question_style_trap'
  | 'listening_distractor'
  | 'lexical_precision'
  | 'general_accuracy';

export interface AdaptiveMistakeRecord {
  id: string;
  contentId: string;
  exerciseId?: string;
  skill: ExtendedSkillDomain;
  knowledgeComponentIds: string[];
  cefrLevel: CEFRLevel;
  questionStyle?: string;
  errorPattern: ErrorPatternTag;
  prompt: string;
  userAnswer: string;
  expectedAnswer: string;
  explanation: string;
  explanationVi?: string;
  createdAt: string;
  lastOccurredAt: string;
  occurrenceCount: number;
  stage: MistakeResolutionStage;
  understoodAt?: string;
  immediateRetryPassedAt?: string;
  delayedReviewDueAt?: string;
  delayedReviewConfirmedAt?: string;
  relatedTheoryRoute: string;
  relatedPracticeRoute: string;
}

export type ReviewItemKind =
  | 'vocabulary'
  | 'phrasal_verb'
  | 'idiom'
  | 'collocation'
  | 'word_family'
  | 'confused_words'
  | 'grammar_structure'
  | 'pronunciation_contrast'
  | 'mistake_concept';

export interface ExtendedReviewItem {
  itemId: string;
  kind: ReviewItemKind;
  title: string;
  subtitle?: string;
  knowledgeComponentId: string;
  cefrLevel: CEFRLevel;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewDate: string;
  lastReviewedAt?: string;
  lastOutcomeCorrect?: boolean;
  lapses: number;
  difficultyWeight: number; // 0.1 - 1.0
  status: 'new' | 'learning' | 'review' | 'relearning' | 'long_term_retained';
  dueReason: string;
  sourceRoute: string;
}

export interface DifficultyAdjustmentRecord {
  id: string;
  domain: ExtendedSkillDomain;
  previousLevel: AdaptiveDifficultyLevel;
  nextLevel: AdaptiveDifficultyLevel;
  reason: string;
  triggeredAt: string;
  manual: boolean;
}

export interface AdaptiveRecommendationItem {
  id: string;
  contentId: string;
  title: string;
  subtitle: string;
  domain: ExtendedSkillDomain;
  cefrLevel: CEFRLevel;
  difficulty: AdaptiveDifficultyLevel;
  estimatedMinutes: number;
  knowledgeComponentIds: string[];
  route: string;
  score: number;
  featureBreakdown: {
    goalRelevance: number;
    weaknessPriority: number;
    reviewUrgency: number;
    curriculumRelevance: number;
    difficultyFit: number;
    novelty: number;
    repetitionPenalty: number;
  };
  reasons: string[];
  primaryCategory: 'weakness' | 'review' | 'goal' | 'curriculum' | 'ielts' | 'track';
}

export interface DailyStudyBlock {
  id: string;
  title: string;
  blockType: 'review' | 'weakness' | 'new_learning' | 'skill_practice' | 'assessment' | 'application';
  domain: ExtendedSkillDomain;
  estimatedMinutes: number;
  route: string;
  reasons: string[];
  knowledgeComponentIds: string[];
  completed: boolean;
  skipped?: boolean;
}

export interface DailyStudyPlan {
  dateKey: string;
  budgetMinutes: number;
  totalPlannedMinutes: number;
  completedMinutes: number;
  blocks: DailyStudyBlock[];
  generatedAt: string;
  notes: string[];
}

export interface WeeklyStudyDay {
  dayKey: WeekdayKey;
  dateKey: string;
  isRestDay: boolean;
  focusLabel: string;
  primaryDomains: ExtendedSkillDomain[];
  plannedMinutes: number;
  completedMinutes: number;
  isAssessmentDay: boolean;
  isReviewDay: boolean;
  adjustedFromMissed?: boolean;
  blocks: DailyStudyBlock[];
}

export interface WeeklyStudyPlan {
  weekStartDateKey: string;
  weeklyMinutesGoal: number;
  weeklyMinutesCompleted: number;
  days: WeeklyStudyDay[];
  summaryNotes: string[];
}

export interface LearningSessionStep {
  id: string;
  phase:
    | 'warm_up'
    | 'spaced_review'
    | 'theory'
    | 'guided_examples'
    | 'independent_practice'
    | 'skill_practice'
    | 'mistake_correction'
    | 'final_review';
  title: string;
  estimatedMinutes: number;
  route?: string;
  exercises?: Exercise[];
  completed: boolean;
  skipped?: boolean;
}

export interface OrchestratedSessionState {
  sessionId: string;
  title: string;
  mode: string;
  startedAt: string;
  pausedAt?: string;
  elapsedSeconds: number;
  currentStepIndex: number;
  steps: LearningSessionStep[];
  resultsByExerciseId: Record<string, { isCorrect: boolean; hintUsed: boolean; attempts: number }>;
  completedAt?: string;
}

export interface WeakSpotReportItem {
  kcId: string;
  kcTitle: string;
  category: KnowledgeCategory;
  domain: ExtendedSkillDomain;
  errorPattern?: ErrorPatternTag;
  questionStyle?: string;
  evidenceCount: number;
  incorrectCount: number;
  masteryScore: number;
  confidence: number;
  representativeExamples: Array<{
    prompt: string;
    userAnswer: string;
    expectedAnswer: string;
    explanation: string;
  }>;
  theoryRoute: string;
  practiceRoute: string;
  reassessmentRoute: string;
  reasonSummary: string;
}
