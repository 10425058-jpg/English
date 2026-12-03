import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { evaluateExerciseAnswer, type CEFRLevel, type Exercise } from '@english-quest/shared';
import { TactileButton } from '@/components/ui/TactileButton';
import { ExerciseRenderer } from '@/features/learning/ExerciseRenderer';
import { createAttemptKey } from '@/services/idempotency';
import { playFeedbackTone } from '@/services/speechService';
import { useQuestStore } from '@/stores/useQuestStore';

interface CompactExerciseListProps {
  exercises: Exercise[];
  source: 'vocabulary' | 'grammar';
  skill: 'vocabulary' | 'grammar';
  cefrLevel: CEFRLevel;
  xpPrefix: string;
}

/**
 * Reusable inline drill list for compact Knowledge Labs (Word Families,
 * Confused Words, Contrastive Grammar, and Register Transfers).
 */
export function CompactExerciseList({
  exercises,
  source,
  skill,
  cefrLevel,
  xpPrefix,
}: CompactExerciseListProps) {
  const preferences = useQuestStore((s) => s.preferences);
  const awardActivityXp = useQuestStore((s) => s.awardActivityXp);
  const recordMistake = useQuestStore((s) => s.recordMistake);

  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [checkedMap, setCheckedMap] = useState<
    Record<string, { isCorrect: boolean; expectedDisplay: string }>
  >({});

  const handleCheck = (ex: Exercise) => {
    if (checkedMap[ex.id]) return;
    const raw = answers[ex.id] ?? '';
    const evaluation = evaluateExerciseAnswer(ex, raw);
    setCheckedMap((prev) => ({
      ...prev,
      [ex.id]: {
        isCorrect: evaluation.isCorrect,
        expectedDisplay: evaluation.expectedDisplay,
      },
    }));
    playFeedbackTone(evaluation.isCorrect ? 'correct' : 'wrong', preferences.soundEffects);
    awardActivityXp({
      idempotencyKey: createAttemptKey(xpPrefix, ex.id),
      amount: evaluation.isCorrect ? ex.xpReward : 2,
      source,
      referenceId: ex.relatedKnowledgeId ?? ex.id,
      skill,
      minutes: 1,
      correctDelta: evaluation.isCorrect ? 1 : 0,
      attemptsDelta: 1,
    });
    if (!evaluation.isCorrect) {
      recordMistake({
        source: skill === 'grammar' ? 'grammar' : 'lesson',
        skill,
        cefrLevel,
        prompt: ex.prompt,
        userAnswer: evaluation.normalizedUserAnswer || '(no answer)',
        expectedAnswer: evaluation.expectedDisplay,
        explanation: ex.explanation,
        explanationVi: ex.explanationVi,
      });
    }
  };

  const handleReset = (exId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[exId];
      return next;
    });
    setCheckedMap((prev) => {
      const next = { ...prev };
      delete next[exId];
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {exercises.map((ex, idx) => {
        const res = checkedMap[ex.id];
        return (
          <div
            key={ex.id}
            className="rounded-2xl border-2 border-[#E5E5E5] bg-[#FAFAFA] p-4 space-y-3"
          >
            <div className="flex items-center justify-between text-xs font-black text-[#777777]">
              <span>Drill {idx + 1}</span>
              <span>+{ex.xpReward} XP</span>
            </div>
            <ExerciseRenderer
              exercise={ex}
              accent={preferences.preferredAccent}
              speechRate={preferences.speechRate}
              disabled={Boolean(res)}
              value={answers[ex.id] ?? ''}
              onChange={(val) => setAnswers((prev) => ({ ...prev, [ex.id]: val }))}
            />
            {!res ? (
              <div className="flex justify-end">
                <TactileButton size="sm" onClick={() => handleCheck(ex)}>
                  Check Answer
                </TactileButton>
              </div>
            ) : (
              <div
                className={`rounded-xl border-2 p-3 text-sm space-y-1 ${
                  res.isCorrect
                    ? 'border-[#58CC02] bg-[#E9FCD9] text-[#2F6F00]'
                    : 'border-[#FF4B4B] bg-[#FFF0F0] text-[#B91C1C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-black">
                    {res.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>Correct! +{ex.xpReward} XP</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 shrink-0" />
                        <span>Expected: {res.expectedDisplay}</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleReset(ex.id)}
                    className="inline-flex items-center gap-1 text-xs font-black underline hover:opacity-80"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Retry
                  </button>
                </div>
                <p className="font-semibold">{ex.explanation}</p>
                {preferences.bilingualExplanations && ex.explanationVi && (
                  <p className="text-xs font-bold opacity-90">{ex.explanationVi}</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
