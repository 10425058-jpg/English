import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Dumbbell,
  GitBranch,
  Search,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  evaluateExerciseAnswer,
  type CEFRLevel,
  type EnglishAccent,
  type Exercise,
} from '@english-quest/shared';
import { CEFR_LEVELS, loadConfusedWords, loadWordFamilies } from '@content/index';
import { PillBadge, QuestCard } from '@/components/ui/QuestUI';
import { TactileButton } from '@/components/ui/TactileButton';
import { CompactExerciseList } from '@/features/learning/CompactExerciseList';
import { ExerciseRenderer } from '@/features/learning/ExerciseRenderer';
import { createAttemptKey } from '@/services/idempotency';
import { playFeedbackTone, speakText } from '@/services/speechService';
import { useQuestStore } from '@/stores/useQuestStore';

export type WordBuildingSectionKey = 'families' | 'confused' | 'drills';

interface MorphologyLabSectionProps {
  initialSection?: WordBuildingSectionKey;
  initialQuery?: string;
  accent: EnglishAccent;
  speechRate: number;
  bilingual: boolean;
}

const PAGE_LIMIT = 36;

interface TaggedDrill {
  cefrLevel: CEFRLevel;
  sourceKind: 'families' | 'confused';
  title: string;
  exercise: Exercise;
}

/**
 * Interactive Word-Building & Precision Lab covering all Word Families (roots + derivatives)
 * and Commonly Confused Words (false-friend distinctions + L1 traps + live checked drills).
 */
export function MorphologyLabSection({
  initialSection = 'families',
  initialQuery = '',
  accent,
  speechRate,
  bilingual,
}: MorphologyLabSectionProps) {
  const { awardActivityXp, recordMistake, preferences } = useQuestStore();

  const [section, setSection] = useState<WordBuildingSectionKey>(initialSection);
  const [query, setQuery] = useState(initialQuery);
  const [levelFilter, setLevelFilter] = useState<'ALL' | CEFRLevel>('ALL');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_LIMIT);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  // Drill runner state
  const [drillScope, setDrillScope] = useState<'ALL' | 'families' | 'confused'>('ALL');
  const [drillIdx, setDrillIdx] = useState(0);
  const [answer, setAnswer] = useState<string | string[]>('');
  const [checkedResult, setCheckedResult] = useState<{
    isCorrect: boolean;
    expected: string;
  } | null>(null);
  const [drillsCompleted, setDrillsCompleted] = useState(0);
  const [drillsCorrect, setDrillsCorrect] = useState(0);

  const { data: families = [], isLoading: famLoading } = useQuery({
    queryKey: ['morphology-word-families'],
    queryFn: loadWordFamilies,
    enabled: section === 'families' || section === 'drills' || Boolean(query.trim()),
    staleTime: Infinity,
  });

  const { data: confused = [], isLoading: cwLoading } = useQuery({
    queryKey: ['morphology-confused-words'],
    queryFn: loadConfusedWords,
    enabled: section === 'confused' || section === 'drills' || Boolean(query.trim()),
    staleTime: Infinity,
  });

  const normQuery = query.trim().toLowerCase();

  const filteredFamilies = useMemo(() => {
    return families.filter((wf) => {
      if (levelFilter !== 'ALL' && wf.cefrRange[0] !== levelFilter && wf.cefrRange[1] !== levelFilter) {
        return false;
      }
      if (!normQuery) return true;
      return (
        wf.rootWord.toLowerCase().includes(normQuery) ||
        wf.coreMeaning.toLowerCase().includes(normQuery) ||
        wf.coreMeaningVi.toLowerCase().includes(normQuery) ||
        wf.members.some((m) => m.word.toLowerCase().includes(normQuery))
      );
    });
  }, [families, levelFilter, normQuery]);

  const filteredConfused = useMemo(() => {
    return confused.filter((cw) => {
      if (levelFilter !== 'ALL' && cw.cefrLevel !== levelFilter) return false;
      if (!normQuery) return true;
      return (
        cw.title.toLowerCase().includes(normQuery) ||
        cw.words.some((w) => w.toLowerCase().includes(normQuery)) ||
        cw.vietnameseLearnerPitfall.toLowerCase().includes(normQuery) ||
        cw.distinctions.some(
          (d) =>
            d.meaning.toLowerCase().includes(normQuery) ||
            d.vietnamese.toLowerCase().includes(normQuery),
        )
      );
    });
  }, [confused, levelFilter, normQuery]);

  const taggedDrills = useMemo<TaggedDrill[]>(() => {
    const out: TaggedDrill[] = [];
    for (const wf of families) {
      if (levelFilter !== 'ALL' && wf.cefrRange[0] !== levelFilter && wf.cefrRange[1] !== levelFilter) {
        continue;
      }
      if (drillScope === 'ALL' || drillScope === 'families') {
        for (const exercise of wf.exercises) {
          out.push({
            cefrLevel: wf.cefrRange[0],
            sourceKind: 'families',
            title: `Word Family: ${wf.rootWord}`,
            exercise,
          });
        }
      }
    }
    for (const cw of confused) {
      if (levelFilter !== 'ALL' && cw.cefrLevel !== levelFilter) continue;
      if (drillScope === 'ALL' || drillScope === 'confused') {
        for (const exercise of cw.exercises) {
          out.push({
            cefrLevel: cw.cefrLevel,
            sourceKind: 'confused',
            title: `Confused Pair: ${cw.title}`,
            exercise,
          });
        }
      }
    }
    return out;
  }, [families, confused, levelFilter, drillScope]);

  const safeDrillIdx = taggedDrills.length > 0 ? drillIdx % taggedDrills.length : 0;
  const activeTaggedDrill = taggedDrills[safeDrillIdx] ?? null;

  const handleSectionChange = (next: WordBuildingSectionKey) => {
    setSection(next);
    setVisibleLimit(PAGE_LIMIT);
    setExpandedCardId(null);
  };

  const handleCheckDrill = () => {
    if (!activeTaggedDrill || checkedResult) return;
    const { exercise, cefrLevel } = activeTaggedDrill;
    const evaluation = evaluateExerciseAnswer(exercise, answer);
    setCheckedResult({
      isCorrect: evaluation.isCorrect,
      expected: evaluation.expectedDisplay,
    });
    setDrillsCompleted((prev) => prev + 1);
    if (evaluation.isCorrect) setDrillsCorrect((prev) => prev + 1);
    playFeedbackTone(evaluation.isCorrect ? 'correct' : 'wrong', preferences.soundEffects);
    awardActivityXp({
      idempotencyKey: createAttemptKey('morph', exercise.id),
      amount: evaluation.isCorrect ? exercise.xpReward : 2,
      source: 'vocabulary',
      referenceId: exercise.relatedKnowledgeId ?? exercise.id,
      skill: 'vocabulary',
      minutes: 1,
      correctDelta: evaluation.isCorrect ? 1 : 0,
      attemptsDelta: 1,
    });
    if (!evaluation.isCorrect) {
      recordMistake({
        source: 'lesson',
        skill: 'vocabulary',
        cefrLevel,
        prompt: exercise.prompt,
        userAnswer: evaluation.normalizedUserAnswer || '(no answer)',
        expectedAnswer: evaluation.expectedDisplay,
        explanation: exercise.explanation,
        explanationVi: exercise.explanationVi,
      });
    }
  };

  const handleNextDrill = (jumpRandom = false) => {
    setAnswer('');
    setCheckedResult(null);
    if (taggedDrills.length <= 1) {
      setDrillIdx(0);
      return;
    }
    if (jumpRandom) {
      setDrillIdx(Math.floor(Math.random() * taggedDrills.length));
    } else {
      setDrillIdx((prev) => (prev + 1) % taggedDrills.length);
    }
  };

  const totalDrillCount =
    families.reduce((acc, f) => acc + f.exercises.length, 0) +
    confused.reduce((acc, c) => acc + c.exercises.length, 0);

  return (
    <div className="space-y-4">
      <QuestCard className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#222222] flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-[#CE82FF]" />
              Word-Building &amp; Precision Lab
            </h2>
            <p className="text-xs font-semibold text-[#666666]">
              Explore {families.length || 292} derivative word families, {confused.length || 304}{' '}
              commonly confused word contrasts, L1 interference traps &amp; {totalDrillCount || 1192}{' '}
              precision drills.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['families', `Word Families (${families.length || 292})`],
                ['confused', `Confused Words (${confused.length || 304})`],
                ['drills', `Precision Drills (${totalDrillCount || 1192})`],
              ] as const
            ).map(([key, label]) => (
              <TactileButton
                key={key}
                size="sm"
                variant={section === key ? 'secondary' : 'outline'}
                onClick={() => handleSectionChange(key)}
              >
                {key === 'drills' && <Dumbbell className="h-3.5 w-3.5 shrink-0" />}
                {label}
              </TactileButton>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {section !== 'drills' && (
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(PAGE_LIMIT);
                }}
                placeholder="Search root, derivative, confused pair, or Vietnamese meaning..."
                className="w-full rounded-xl border-2 border-[#E5E5E5] bg-white pl-10 pr-4 py-2 text-sm font-bold outline-none focus:border-[#1CB0F6]"
              />
            </div>
          )}
          <div className="flex flex-wrap gap-1">
            {(['ALL', ...CEFR_LEVELS] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl);
                  setVisibleLimit(PAGE_LIMIT);
                  setDrillIdx(0);
                  setAnswer('');
                  setCheckedResult(null);
                }}
                className={`rounded-xl border-2 px-2.5 py-1 text-xs font-black ${
                  levelFilter === lvl
                    ? 'border-[#1CB0F6] bg-[#E8F7FF] text-[#0E8BC9]'
                    : 'border-[#E5E5E5] bg-white text-[#666666]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </QuestCard>

      {/* WORD FAMILIES EXPLORER */}
      {section === 'families' && (
        <div className="space-y-3">
          {famLoading ? (
            <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
              Loading Word Family derivatives index...
            </QuestCard>
          ) : filteredFamilies.length === 0 ? (
            <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
              No word families match the current filter.
            </QuestCard>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {filteredFamilies.slice(0, visibleLimit).map((wf) => {
                  const isOpen = expandedCardId === `wf-${wf.id}`;
                  return (
                    <QuestCard key={wf.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-black text-[#222222]">{wf.rootWord}</h3>
                            <button
                              type="button"
                              aria-label={`Speak ${wf.rootWord}`}
                              onClick={() =>
                                speakText(wf.rootWord, { accent, rate: speechRate })
                              }
                              className="rounded-lg bg-[#E8F7FF] p-1 text-[#0E8BC9] hover:bg-[#D2EFFD]"
                            >
                              <Volume2 className="h-3.5 w-3.5" />
                            </button>
                            <PillBadge tone="purple">
                              {wf.cefrRange[0]}–{wf.cefrRange[1]}
                            </PillBadge>
                          </div>
                          <p className="mt-0.5 text-sm font-semibold text-[#4B4B4B]">
                            {wf.coreMeaning}
                          </p>
                          {bilingual && (
                            <p className="text-xs font-bold text-[#0E8BC9]">{wf.coreMeaningVi}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpandedCardId(isOpen ? null : `wf-${wf.id}`)}
                          className="shrink-0 rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] px-2.5 py-1 text-xs font-black text-[#4B4B4B] hover:border-[#1CB0F6]"
                        >
                          {isOpen ? 'Hide Drills' : `Practice (${wf.exercises.length})`}
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {wf.members.map((m) => (
                          <div
                            key={`${wf.id}-${m.word}-${m.partOfSpeech}`}
                            className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-2.5 space-y-1"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-black text-sm text-[#222222]">{m.word}</span>
                              <div className="flex items-center gap-1">
                                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-black uppercase text-[#777777] border border-[#E5E5E5]">
                                  {m.partOfSpeech}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Pronounce ${m.word}`}
                                  onClick={() =>
                                    speakText(m.word, { accent, rate: speechRate })
                                  }
                                  className="text-[#1CB0F6] hover:opacity-80"
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-[11px] font-bold text-[#666666]">
                              {accent === 'en-GB' ? m.ipaUk : m.ipaUs} • {m.stressNote}
                            </p>
                            <p className="text-xs font-semibold text-[#3C3C3C]">{m.meaning}</p>
                            <p className="text-[11px] font-semibold italic text-[#555555]">
                              &ldquo;{m.example}&rdquo;
                            </p>
                            <p className="text-[11px] font-black text-[#46A302]">
                              {m.grammaticalPattern}
                            </p>
                          </div>
                        ))}
                      </div>

                      {wf.commonMistakes.length > 0 && (
                        <div className="rounded-xl border border-[#FFD89C] bg-[#FFF8E6] p-2.5 text-xs space-y-1">
                          <p className="flex items-center gap-1 font-black text-[#B45309]">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                            Common Learner Errors
                          </p>
                          {wf.commonMistakes.map((err, i) => (
                            <p key={i} className="font-semibold text-[#555555]">
                              <span className="text-[#DC2626] line-through">{err.wrong}</span>{' '}
                              &rarr; <span className="font-black text-[#2F6F00]">{err.right}</span>{' '}
                              <span className="text-[#777777]">({err.why})</span>
                            </p>
                          ))}
                        </div>
                      )}

                      {isOpen && (
                        <CompactExerciseList
                          exercises={wf.exercises}
                          source="vocabulary"
                          skill="vocabulary"
                          cefrLevel={wf.cefrRange[0]}
                          xpPrefix={`wf-${wf.id}`}
                        />
                      )}
                    </QuestCard>
                  );
                })}
              </div>

              {visibleLimit < filteredFamilies.length && (
                <div className="flex justify-center">
                  <TactileButton
                    variant="outline"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                  >
                    Show More Word Families ({visibleLimit} / {filteredFamilies.length})
                  </TactileButton>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* CONFUSED WORDS EXPLORER */}
      {section === 'confused' && (
        <div className="space-y-3">
          {cwLoading ? (
            <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
              Loading Confused Words &amp; L1 Contrast index...
            </QuestCard>
          ) : filteredConfused.length === 0 ? (
            <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
              No confused pairs match the current filter.
            </QuestCard>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {filteredConfused.slice(0, visibleLimit).map((cw) => {
                  const isOpen = expandedCardId === `cw-${cw.id}`;
                  return (
                    <QuestCard key={cw.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-black text-[#222222]">{cw.title}</h3>
                          <PillBadge tone="blue">{cw.cefrLevel}</PillBadge>
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpandedCardId(isOpen ? null : `cw-${cw.id}`)}
                          className="shrink-0 rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] px-2.5 py-1 text-xs font-black text-[#4B4B4B] hover:border-[#1CB0F6]"
                        >
                          {isOpen ? 'Hide Drills' : `Practice (${cw.exercises.length})`}
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {cw.distinctions.map((d) => (
                          <div
                            key={`${cw.id}-${d.word}`}
                            className="rounded-xl border border-[#E5E5E5] bg-[#FAFAFA] p-2.5 space-y-1"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-black text-sm text-[#222222]">{d.word}</span>
                              <div className="flex items-center gap-1">
                                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-black uppercase text-[#777777] border border-[#E5E5E5]">
                                  {d.partOfSpeech}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Speak ${d.word}`}
                                  onClick={() =>
                                    speakText(d.word, { accent, rate: speechRate })
                                  }
                                  className="text-[#1CB0F6]"
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-xs font-semibold text-[#3C3C3C]">{d.meaning}</p>
                            {bilingual && (
                              <p className="text-xs font-bold text-[#0E8BC9]">{d.vietnamese}</p>
                            )}
                            <p className="rounded bg-white px-2 py-0.5 text-[11px] font-black text-[#46A302] border border-[#E5E5E5]">
                              {d.grammarPattern}
                            </p>
                            <p className="text-[11px] font-semibold italic text-[#555555]">
                              &ldquo;{d.example}&rdquo;
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl border border-[#FFD89C] bg-[#FFF8E6] p-2.5 text-xs">
                        <p className="font-black text-[#B45309] flex items-center gap-1">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          Vietnamese Learner Pitfall
                        </p>
                        <p className="mt-0.5 font-semibold text-[#555555]">
                          {cw.vietnameseLearnerPitfall}
                        </p>
                      </div>

                      {isOpen && (
                        <CompactExerciseList
                          exercises={cw.exercises}
                          source="vocabulary"
                          skill="vocabulary"
                          cefrLevel={cw.cefrLevel}
                          xpPrefix={`cw-${cw.id}`}
                        />
                      )}
                    </QuestCard>
                  );
                })}
              </div>

              {visibleLimit < filteredConfused.length && (
                <div className="flex justify-center">
                  <TactileButton
                    variant="outline"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                  >
                    Show More Confused Words ({visibleLimit} / {filteredConfused.length})
                  </TactileButton>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* WORD-BUILDING INTERACTIVE DRILLS */}
      {section === 'drills' && (
        <div className="space-y-4">
          <QuestCard className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['ALL', `All (${totalDrillCount || 1192})`],
                  ['families', 'Word Families (584)'],
                  ['confused', 'Confused Words (608)'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setDrillScope(key);
                    setDrillIdx(0);
                    setAnswer('');
                    setCheckedResult(null);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-black border ${
                    drillScope === key
                      ? 'border-[#58CC02] bg-[#E9FCD9] text-[#46A302]'
                      : 'border-[#E5E5E5] bg-white text-[#555555]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-black text-[#46A302]">
              <BookOpenCheck className="h-4 w-4" />
              Session Score: {drillsCorrect} / {drillsCompleted}
            </div>
          </QuestCard>

          {famLoading || cwLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading Word-Building &amp; Precision drills...
            </QuestCard>
          ) : activeTaggedDrill ? (
            <QuestCard className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black text-[#777777]">
                <span>
                  Drill {safeDrillIdx + 1} of {taggedDrills.length}
                </span>
                <div className="flex items-center gap-2">
                  <PillBadge tone="blue">{activeTaggedDrill.cefrLevel}</PillBadge>
                  <span>{activeTaggedDrill.title}</span>
                </div>
              </div>

              <ExerciseRenderer
                key={activeTaggedDrill.exercise.id}
                exercise={activeTaggedDrill.exercise}
                accent={accent}
                speechRate={speechRate}
                disabled={Boolean(checkedResult)}
                value={answer}
                onChange={setAnswer}
              />

              {!checkedResult ? (
                <div className="flex flex-wrap gap-3 pt-2">
                  <TactileButton variant="primary" onClick={handleCheckDrill}>
                    Check Answer
                  </TactileButton>
                  <TactileButton variant="outline" onClick={() => handleNextDrill(false)}>
                    Skip Drill
                  </TactileButton>
                  <TactileButton variant="outline" onClick={() => handleNextDrill(true)}>
                    <Shuffle className="h-4 w-4" />
                    Random
                  </TactileButton>
                </div>
              ) : (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    checkedResult.isCorrect
                      ? 'border-[#58CC02] bg-[#E9FCD9]/60'
                      : 'border-[#FF4B4B] bg-[#FFF0F0]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-base">
                    {checkedResult.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-[#46A302]" />
                        <span className="text-[#46A302]">
                          Spot-on! +{activeTaggedDrill.exercise.xpReward} XP
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-[#DC2626]" />
                        <span className="text-[#DC2626]">
                          Expected: {checkedResult.expected}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#333333]">
                    {activeTaggedDrill.exercise.explanation}
                  </p>
                  {bilingual && activeTaggedDrill.exercise.explanationVi && (
                    <p className="text-sm font-bold text-[#1899D6]">
                      {activeTaggedDrill.exercise.explanationVi}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <TactileButton
                      variant="secondary"
                      size="sm"
                      onClick={() => handleNextDrill(false)}
                    >
                      Next Drill
                    </TactileButton>
                    <TactileButton
                      variant="outline"
                      size="sm"
                      onClick={() => handleNextDrill(true)}
                    >
                      <Shuffle className="h-3.5 w-3.5" />
                      Random Next
                    </TactileButton>
                  </div>
                </div>
              )}
            </QuestCard>
          ) : null}
        </div>
      )}
    </div>
  );
}
