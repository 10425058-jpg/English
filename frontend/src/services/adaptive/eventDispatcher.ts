import type {
  AssessmentAttemptRecord,
  AssessmentSource,
  CEFRLevel,
  Exercise,
  ExtendedSkillDomain,
} from '@english-quest/shared';
import {
  mapRawCefrAndExerciseDifficulty,
  resolveKCsForExercise,
} from '@/data/knowledgeTaxonomy';
import { useAdaptiveStore } from '@/stores/useAdaptiveStore';

export function emitExerciseAnswered(params: {
  idempotencyKey?: string;
  exercise: Exercise;
  cefrLevel?: CEFRLevel;
  userAnswer: string;
  isCorrect: boolean;
  hintUsed?: boolean;
  responseDurationMs?: number;
  sessionId?: string;
  questionStyle?: string;
  lessonGrammarIds?: string[];
}): { recorded: boolean; duplicateIgnored: boolean } {
  const { exercise } = params;
  const kcIds = resolveKCsForExercise(exercise, {
    questionStyle: params.questionStyle,
    lessonGrammarIds: params.lessonGrammarIds,
  });
  const domain: ExtendedSkillDomain =
    exercise.type === 'pronunciation_discrimination'
      ? 'pronunciation'
      : exercise.skills[0] ?? 'vocabulary';

  return useAdaptiveStore.getState().recordLearningEvent({
    idempotencyKey: params.idempotencyKey,
    type: 'exercise_answered',
    contentId: exercise.lessonId,
    itemKey: exercise.id,
    knowledgeComponentIds: kcIds,
    activityType: exercise.type,
    skill: domain,
    difficulty: mapRawCefrAndExerciseDifficulty(params.cefrLevel, exercise.difficulty),
    cefrLevel: params.cefrLevel,
    questionStyle: params.questionStyle,
    exerciseType: exercise.type,
    isCorrect: params.isCorrect,
    hintUsed: Boolean(params.hintUsed),
    responseDurationMs: params.responseDurationMs,
    assessmentSource: 'objective_auto',
    sessionId: params.sessionId,
    meta: !params.isCorrect
      ? {
          prompt: exercise.prompt,
          userAnswer: params.userAnswer || '(no answer)',
          expectedAnswer: Array.isArray(exercise.correctAnswer)
            ? exercise.correctAnswer.join(' ')
            : exercise.correctAnswer,
          explanation: exercise.explanation,
          ...(exercise.explanationVi ? { explanationVi: exercise.explanationVi } : {}),
        }
      : undefined,
  });
}

export function emitHintRequested(params: {
  exercise: Exercise;
  cefrLevel?: CEFRLevel;
  sessionId?: string;
}): void {
  const kcIds = resolveKCsForExercise(params.exercise);
  const domain: ExtendedSkillDomain = params.exercise.skills[0] ?? 'vocabulary';
  useAdaptiveStore.getState().recordLearningEvent({
    type: 'hint_requested',
    contentId: params.exercise.lessonId,
    itemKey: params.exercise.id,
    knowledgeComponentIds: kcIds,
    activityType: params.exercise.type,
    skill: domain,
    difficulty: mapRawCefrAndExerciseDifficulty(params.cefrLevel, params.exercise.difficulty),
    cefrLevel: params.cefrLevel,
    hintUsed: true,
    assessmentSource: 'engagement_only',
    sessionId: params.sessionId,
  });
}

export function emitVocabReviewed(params: {
  vocabularyId: string;
  word: string;
  cefrLevel?: CEFRLevel;
  quality: 1 | 3 | 4 | 5;
  hintUsed?: boolean;
  timestamp?: string;
}): void {
  const isCorrect = params.quality >= 3;
  useAdaptiveStore.getState().recordLearningEvent({
    timestamp: params.timestamp,
    type: 'vocabulary_reviewed',
    contentId: params.vocabularyId,
    itemKey: params.vocabularyId,
    knowledgeComponentIds: ['kc-vocab-meaning'],
    activityType: 'sm2_flashcard',
    skill: 'vocabulary',
    difficulty: mapRawCefrAndExerciseDifficulty(params.cefrLevel, 2),
    cefrLevel: params.cefrLevel,
    isCorrect,
    hintUsed: Boolean(params.hintUsed),
    assessmentSource: 'objective_auto',
    meta: { word: params.word, quality: params.quality },
  });
}

export function emitLessonCompletedEvent(params: {
  idempotencyKey?: string;
  lessonId: string;
  cefrLevel: CEFRLevel;
  skills: ExtendedSkillDomain[];
  accuracyPercent: number;
  durationSeconds: number;
  grammarIds?: string[];
}): void {
  const kcIds: string[] = [];
  if (params.grammarIds?.length || params.skills.includes('grammar')) kcIds.push('kc-grammar');
  if (params.skills.includes('vocabulary')) kcIds.push('kc-vocab-meaning');
  if (params.skills.includes('listening')) kcIds.push('kc-listening-main-idea');
  if (params.skills.includes('reading')) kcIds.push('kc-reading-scanning');
  if (kcIds.length === 0) kcIds.push('kc-english');

  useAdaptiveStore.getState().recordLearningEvent({
    idempotencyKey: params.idempotencyKey,
    type: 'lesson_completed',
    contentId: params.lessonId,
    knowledgeComponentIds: kcIds,
    activityType: 'structured_lesson',
    skill: params.skills[0] ?? 'vocabulary',
    difficulty: mapRawCefrAndExerciseDifficulty(params.cefrLevel, 2),
    cefrLevel: params.cefrLevel,
    isCorrect: params.accuracyPercent >= 70,
    hintUsed: false,
    responseDurationMs: params.durationSeconds * 1000,
    assessmentSource: 'engagement_only',
    meta: {
      accuracyPercent: params.accuracyPercent,
      minutes: Math.max(1, Math.round(params.durationSeconds / 60)),
    },
  });
}

export function emitSkillPracticeEvent(params: {
  type: 'listening_completed' | 'reading_completed' | 'speaking_recorded' | 'writing_submitted' | 'self_assessment_submitted';
  contentId: string;
  skill: ExtendedSkillDomain;
  cefrLevel: CEFRLevel;
  assessmentSource: AssessmentSource;
  isCorrect?: boolean;
  minutes?: number;
  kcIds?: string[];
  questionStyle?: string;
}): void {
  const fallbackKc =
    params.skill === 'listening'
      ? ['kc-listening-main-idea']
      : params.skill === 'reading'
        ? ['kc-reading-scanning']
        : params.skill === 'speaking'
          ? ['kc-speaking-fluency']
          : params.skill === 'writing'
            ? ['kc-writing-sentence-craft']
            : params.skill === 'pronunciation'
              ? ['kc-pronunciation']
              : ['kc-communication'];

  useAdaptiveStore.getState().recordLearningEvent({
    type: params.type,
    contentId: params.contentId,
    knowledgeComponentIds: params.kcIds && params.kcIds.length > 0 ? params.kcIds : fallbackKc,
    activityType: params.type,
    skill: params.skill,
    difficulty: mapRawCefrAndExerciseDifficulty(params.cefrLevel, 2),
    cefrLevel: params.cefrLevel,
    questionStyle: params.questionStyle,
    isCorrect: params.isCorrect,
    hintUsed: false,
    assessmentSource: params.assessmentSource,
    meta: { minutes: Math.max(1, params.minutes ?? 1) },
  });
}

export function emitAssessmentCompletedEvent(record: AssessmentAttemptRecord): void {
  const skills = Object.keys(record.skillBreakdown ?? {}) as ExtendedSkillDomain[];
  const kcIds: string[] = [];
  if (skills.includes('grammar')) kcIds.push('kc-grammar');
  if (skills.includes('vocabulary')) kcIds.push('kc-vocab-meaning');
  if (skills.includes('reading')) kcIds.push('kc-reading-scanning');
  if (skills.includes('listening')) kcIds.push('kc-listening-main-idea');
  if (kcIds.length === 0) kcIds.push('kc-english');

  useAdaptiveStore.getState().recordLearningEvent({
    idempotencyKey: `asmt-evt-${record.id}`,
    type: 'assessment_completed',
    contentId: record.assessmentId,
    knowledgeComponentIds: kcIds,
    activityType: record.kind,
    skill: skills[0] ?? 'grammar',
    difficulty: mapRawCefrAndExerciseDifficulty(record.cefrLevel, 3),
    cefrLevel: record.cefrLevel,
    isCorrect: record.passed,
    hintUsed: false,
    responseDurationMs: record.durationSeconds * 1000,
    assessmentSource: 'objective_auto',
    meta: {
      accuracyPercent: record.accuracyPercent,
      minutes: Math.max(1, Math.round(record.durationSeconds / 60)),
    },
  });
}
