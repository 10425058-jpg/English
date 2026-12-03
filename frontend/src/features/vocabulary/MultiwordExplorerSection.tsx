import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Dumbbell,
  Info,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  evaluateExerciseAnswer,
  type CEFRLevel,
  type CollocationEntry,
  type EnglishAccent,
  type Vocabulary,
} from '@english-quest/shared';
import {
  CEFR_LEVELS,
  loadCollocations,
  loadExpressionDrills,
  loadExpressionGroups,
  loadIdioms,
  loadPhrasalVerbs,
} from '@content/index';
import { PillBadge, QuestCard } from '@/components/ui/QuestUI';
import { TactileButton } from '@/components/ui/TactileButton';
import { ExerciseRenderer } from '@/features/learning/ExerciseRenderer';
import { createAttemptKey } from '@/services/idempotency';
import { playFeedbackTone, speakText } from '@/services/speechService';
import { useQuestStore } from '@/stores/useQuestStore';

export type ExpressionSectionKey =
  | 'phrasal_verbs'
  | 'idioms'
  | 'collocations'
  | 'functions'
  | 'drills';

interface MultiwordExplorerSectionProps {
  initialSection?: ExpressionSectionKey;
  initialQuery?: string;
  accent: EnglishAccent;
  speechRate: number;
  bilingual: boolean;
  onInspectVocab: (entry: Vocabulary) => void;
}

const COLLOCATION_PATTERN_LABELS: Record<CollocationEntry['pattern'], string> = {
  verb_noun: 'Verb + Noun',
  adj_noun: 'Adjective + Noun',
  noun_noun: 'Noun + Noun',
  adv_adj: 'Adverb + Adj',
  verb_adv: 'Verb + Adverb',
  adj_prep: 'Adj + Prep',
  verb_prep: 'Verb + Prep',
  noun_prep: 'Noun + Prep',
};

const SEPARABILITY_LABELS: Record<NonNullable<Vocabulary['separability']>, string> = {
  separable: 'Separable',
  inseparable: 'Inseparable',
  always_separated: 'Always Separated',
  non_applicable: 'Intransitive / Fixed',
};

const PAGE_LIMIT = 40;

/**
 * Interactive Multiword Expressions Explorer and Drill Coach covering Phrasal Verbs,
 * Idioms, Collocations across 8 syntactic patterns, and Communicative Function Tiers.
 */
export function MultiwordExplorerSection({
  initialSection = 'phrasal_verbs',
  initialQuery = '',
  accent,
  speechRate,
  bilingual,
  onInspectVocab,
}: MultiwordExplorerSectionProps) {
  const { awardActivityXp, recordMistake, preferences } = useQuestStore();

  const [section, setSection] = useState<ExpressionSectionKey>(initialSection);
  const [query, setQuery] = useState(initialQuery);
  const [levelFilter, setLevelFilter] = useState<'ALL' | CEFRLevel>('ALL');
  const [sepFilter, setSepFilter] = useState<'ALL' | NonNullable<Vocabulary['separability']>>('ALL');
  const [registerFilter, setRegisterFilter] = useState<string>('ALL');
  const [patternFilter, setPatternFilter] = useState<'ALL' | CollocationEntry['pattern']>('ALL');
  const [domainFilter, setDomainFilter] = useState<'ALL' | CollocationEntry['domain']>('ALL');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_LIMIT);

  // Drill runner state
  const [drillTopic, setDrillTopic] = useState<'ALL' | 'pv' | 'col' | 'idm' | 'fn' | 'mix'>('ALL');
  const [drillIdx, setDrillIdx] = useState(0);
  const [answer, setAnswer] = useState<string | string[]>('');
  const [checkedResult, setCheckedResult] = useState<{
    isCorrect: boolean;
    expected: string;
  } | null>(null);
  const [drillsCompleted, setDrillsCompleted] = useState(0);
  const [drillsCorrect, setDrillsCorrect] = useState(0);

  const { data: phrasalVerbs = [], isLoading: pvLoading } = useQuery({
    queryKey: ['expressions-phrasal-verbs'],
    queryFn: loadPhrasalVerbs,
    enabled: section === 'phrasal_verbs' || Boolean(query.trim()),
    staleTime: Infinity,
  });

  const { data: idioms = [], isLoading: idmLoading } = useQuery({
    queryKey: ['expressions-idioms'],
    queryFn: loadIdioms,
    enabled: section === 'idioms' || Boolean(query.trim()),
    staleTime: Infinity,
  });

  const { data: collocations = [], isLoading: colLoading } = useQuery({
    queryKey: ['expressions-collocations'],
    queryFn: loadCollocations,
    enabled: section === 'collocations' || Boolean(query.trim()),
    staleTime: Infinity,
  });

  const { data: functionGroups = [], isLoading: fnLoading } = useQuery({
    queryKey: ['expressions-functions'],
    queryFn: loadExpressionGroups,
    enabled: section === 'functions',
    staleTime: Infinity,
  });

  const { data: drills = [], isLoading: drillsLoading } = useQuery({
    queryKey: ['expressions-drills'],
    queryFn: loadExpressionDrills,
    enabled: section === 'drills',
    staleTime: Infinity,
  });

  const normQuery = query.trim().toLowerCase();

  const filteredPhrasals = useMemo(() => {
    return phrasalVerbs.filter((v) => {
      if (levelFilter !== 'ALL' && v.cefrLevel !== levelFilter) return false;
      if (sepFilter !== 'ALL' && v.separability !== sepFilter) return false;
      if (!normQuery) return true;
      return (
        v.word.toLowerCase().includes(normQuery) ||
        v.definition.toLowerCase().includes(normQuery) ||
        v.vietnameseTranslation.toLowerCase().includes(normQuery) ||
        v.category.toLowerCase().includes(normQuery)
      );
    });
  }, [phrasalVerbs, levelFilter, sepFilter, normQuery]);

  const filteredIdioms = useMemo(() => {
    return idioms.filter((v) => {
      if (levelFilter !== 'ALL' && v.cefrLevel !== levelFilter) return false;
      if (registerFilter !== 'ALL' && v.register !== registerFilter) return false;
      if (!normQuery) return true;
      return (
        v.word.toLowerCase().includes(normQuery) ||
        v.definition.toLowerCase().includes(normQuery) ||
        v.vietnameseTranslation.toLowerCase().includes(normQuery) ||
        v.category.toLowerCase().includes(normQuery)
      );
    });
  }, [idioms, levelFilter, registerFilter, normQuery]);

  const filteredCollocations = useMemo(() => {
    return collocations.filter((c) => {
      if (levelFilter !== 'ALL' && c.cefrLevel !== levelFilter) return false;
      if (patternFilter !== 'ALL' && c.pattern !== patternFilter) return false;
      if (domainFilter !== 'ALL' && c.domain !== domainFilter) return false;
      if (!normQuery) return true;
      return (
        c.phrase.toLowerCase().includes(normQuery) ||
        c.meaning.toLowerCase().includes(normQuery) ||
        c.vietnamese.toLowerCase().includes(normQuery) ||
        (c.unnaturalContrast?.unnatural.toLowerCase().includes(normQuery) ?? false)
      );
    });
  }, [collocations, levelFilter, patternFilter, domainFilter, normQuery]);

  const filteredFunctions = useMemo(() => {
    if (!normQuery) return functionGroups;
    return functionGroups.filter(
      (g) =>
        g.communicativeFunction.toLowerCase().includes(normQuery) ||
        g.overview.toLowerCase().includes(normQuery) ||
        g.tiers.basic.some((t) => t.phrase.toLowerCase().includes(normQuery)) ||
        g.tiers.intermediate.some((t) => t.phrase.toLowerCase().includes(normQuery)) ||
        g.tiers.advanced.some((t) => t.phrase.toLowerCase().includes(normQuery)),
    );
  }, [functionGroups, normQuery]);

  const filteredDrills = useMemo(() => {
    if (drillTopic === 'ALL') return drills;
    return drills.filter((d) => d.id.startsWith(`exp-${drillTopic}-`));
  }, [drills, drillTopic]);

  const activeDrill = filteredDrills[drillIdx] ?? null;

  const handleSectionChange = (next: ExpressionSectionKey) => {
    setSection(next);
    setVisibleLimit(PAGE_LIMIT);
  };

  const handleCheckDrill = () => {
    if (!activeDrill || checkedResult) return;
    const evaluation = evaluateExerciseAnswer(activeDrill, answer);
    setCheckedResult({
      isCorrect: evaluation.isCorrect,
      expected: evaluation.expectedDisplay,
    });
    setDrillsCompleted((prev) => prev + 1);
    if (evaluation.isCorrect) setDrillsCorrect((prev) => prev + 1);
    playFeedbackTone(evaluation.isCorrect ? 'correct' : 'wrong', preferences.soundEffects);
    const userAnswerText = Array.isArray(answer) ? answer.join(' ') : String(answer ?? '');
    awardActivityXp({
      idempotencyKey: createAttemptKey('expr', activeDrill.id),
      amount: evaluation.isCorrect ? 6 : 2,
      source: 'vocabulary',
      referenceId: activeDrill.id,
      skill: 'vocabulary',
      minutes: 1,
      correctDelta: evaluation.isCorrect ? 1 : 0,
      attemptsDelta: 1,
    });
    if (!evaluation.isCorrect) {
      recordMistake({
        source: 'lesson',
        skill: 'vocabulary',
        cefrLevel: levelFilter !== 'ALL' ? levelFilter : preferences.targetCefr,
        prompt: activeDrill.prompt,
        userAnswer: userAnswerText,
        expectedAnswer: evaluation.expectedDisplay,
        explanation: activeDrill.explanation,
        explanationVi: activeDrill.explanationVi,
      });
    }
  };

  const handleNextDrill = () => {
    setAnswer('');
    setCheckedResult(null);
    setDrillIdx((prev) => (prev + 1) % Math.max(1, filteredDrills.length));
  };

  const handleSelectDrillTopic = (topic: 'ALL' | 'pv' | 'col' | 'idm' | 'fn' | 'mix') => {
    setDrillTopic(topic);
    setDrillIdx(0);
    setAnswer('');
    setCheckedResult(null);
  };

  return (
    <div className="space-y-4">
      {/* Sub-navigation bar */}
      <QuestCard className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#222222] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#1CB0F6]" />
              Multiword Expressions &amp; Collocations Lab
            </h2>
            <p className="text-xs font-semibold text-[#666666]">
              Explore 805 phrasal verbs, 546 idioms with register cautions, 1,216 collocations across 8 patterns, 25 pragmatic ladders &amp; interactive drills.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['phrasal_verbs', `Phrasal Verbs (${phrasalVerbs.length || 805})`],
                ['idioms', `Idioms (${idioms.length || 546})`],
                ['collocations', `Collocations (${collocations.length || 1216})`],
                ['functions', `Functions (${functionGroups.length || 25})`],
                ['drills', `Drills (${drills.length || 122})`],
              ] as const
            ).map(([key, label]) => (
              <TactileButton
                key={key}
                size="sm"
                variant={section === key ? 'secondary' : 'outline'}
                onClick={() => handleSectionChange(key)}
              >
                {key === 'drills' && <Dumbbell className="h-3.5 w-3.5 shrink-0" />}
                {key === 'functions' && <MessageSquare className="h-3.5 w-3.5 shrink-0" />}
                {label}
              </TactileButton>
            ))}
          </div>
        </div>

        {/* Shared Search & CEFR Filter (for browsing tabs) */}
        {section !== 'drills' && (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleLimit(PAGE_LIMIT);
                }}
                placeholder="Search expression, collocation, L1 trap, or Vietnamese meaning..."
                className="w-full rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] py-2 pl-9 pr-3 text-sm font-bold focus:border-[#1CB0F6] focus:bg-white"
              />
            </div>

            {section !== 'functions' && (
              <div className="flex flex-wrap gap-1">
                {(['ALL', ...CEFR_LEVELS] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setLevelFilter(lvl);
                      setVisibleLimit(PAGE_LIMIT);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-black border ${
                      levelFilter === lvl
                        ? 'border-[#1CB0F6] bg-[#DDF4FF] text-[#0E8BC9]'
                        : 'border-[#E5E5E5] bg-white text-[#666666]'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Section-specific Filters */}
        {section === 'phrasal_verbs' && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-black uppercase text-[#777777]">Separability:</span>
            {(['ALL', 'separable', 'inseparable', 'always_separated', 'non_applicable'] as const).map(
              (sep) => (
                <button
                  key={sep}
                  type="button"
                  onClick={() => {
                    setSepFilter(sep);
                    setVisibleLimit(PAGE_LIMIT);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-extrabold border ${
                    sepFilter === sep
                      ? 'border-[#58CC02] bg-[#E9FCD9] text-[#46A302]'
                      : 'border-[#E5E5E5] bg-[#F7F8FA] text-[#555555]'
                  }`}
                >
                  {sep === 'ALL' ? 'All Grammar Rules' : SEPARABILITY_LABELS[sep]}
                </button>
              ),
            )}
          </div>
        )}

        {section === 'idioms' && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-black uppercase text-[#777777]">Register:</span>
            {(['ALL', 'spoken', 'informal', 'neutral', 'formal'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => {
                  setRegisterFilter(reg);
                  setVisibleLimit(PAGE_LIMIT);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-extrabold capitalize border ${
                  registerFilter === reg
                    ? 'border-[#CE82FF] bg-[#F6EBFF] text-[#8B32D6]'
                    : 'border-[#E5E5E5] bg-[#F7F8FA] text-[#555555]'
                }`}
              >
                {reg === 'ALL' ? 'All Registers' : reg}
              </button>
            ))}
          </div>
        )}

        {section === 'collocations' && (
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-black uppercase text-[#777777]">Pattern:</span>
              <button
                type="button"
                onClick={() => {
                  setPatternFilter('ALL');
                  setVisibleLimit(PAGE_LIMIT);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-extrabold border ${
                  patternFilter === 'ALL'
                    ? 'border-[#1CB0F6] bg-[#DDF4FF] text-[#0E8BC9]'
                    : 'border-[#E5E5E5] bg-[#F7F8FA] text-[#555555]'
                }`}
              >
                All 8 Patterns
              </button>
              {(Object.keys(COLLOCATION_PATTERN_LABELS) as CollocationEntry['pattern'][]).map(
                (pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => {
                      setPatternFilter(pat);
                      setVisibleLimit(PAGE_LIMIT);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold border ${
                      patternFilter === pat
                        ? 'border-[#1CB0F6] bg-[#DDF4FF] text-[#0E8BC9]'
                        : 'border-[#E5E5E5] bg-[#F7F8FA] text-[#555555]'
                    }`}
                  >
                    {COLLOCATION_PATTERN_LABELS[pat]}
                  </button>
                ),
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-black uppercase text-[#777777]">Domain:</span>
              {(['ALL', 'everyday', 'spoken', 'academic', 'ielts', 'business', 'technical'] as const).map(
                (dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => {
                      setDomainFilter(dom);
                      setVisibleLimit(PAGE_LIMIT);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold capitalize border ${
                      domainFilter === dom
                        ? 'border-[#FF9600] bg-[#FFF4E0] text-[#D97706]'
                        : 'border-[#E5E5E5] bg-[#F7F8FA] text-[#555555]'
                    }`}
                  >
                    {dom === 'ALL' ? 'All Domains' : dom}
                  </button>
                ),
              )}
            </div>
          </div>
        )}
      </QuestCard>

      {/* PHRASAL VERBS LIST */}
      {section === 'phrasal_verbs' && (
        <div className="space-y-3">
          {pvLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading 805 phrasal verbs with separability patterns...
            </QuestCard>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredPhrasals.slice(0, visibleLimit).map((pv) => (
                  <QuestCard key={pv.id} className="p-4 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <PillBadge tone="green">{pv.cefrLevel}</PillBadge>
                            {pv.separability && (
                              <PillBadge tone="blue">
                                {SEPARABILITY_LABELS[pv.separability]}
                              </PillBadge>
                            )}
                            {pv.transitivity && (
                              <span className="rounded-md bg-[#F7F8FA] px-2 py-0.5 text-[11px] font-extrabold text-[#666666]">
                                {pv.transitivity}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-lg font-black text-[#222222]">{pv.word}</h3>
                          <p className="text-xs font-bold text-[#1CB0F6]">
                            UK {pv.ipaUk ?? pv.ipa}
                            {pv.ipaUs && pv.ipaUs !== (pv.ipaUk ?? pv.ipa) ? ` • US ${pv.ipaUs}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(pv.word, { accent, rate: speechRate })}
                          className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] p-2 hover:bg-[#DDF4FF]"
                          title={`Pronounce ${pv.word}`}
                          aria-label={`Pronounce ${pv.word}`}
                        >
                          <Volume2 className="h-4 w-4 text-[#1CB0F6]" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#444444]">{pv.definition}</p>
                      {bilingual && (
                        <p className="text-sm font-black text-[#1899D6]">
                          → {pv.vietnameseTranslation}
                        </p>
                      )}
                      <p className="text-xs font-semibold italic text-[#555555] border-l-2 border-[#BCE7FD] pl-2.5">
                        &ldquo;{pv.exampleSentence}&rdquo;
                      </p>
                      {pv.usageNote && (
                        <p className="rounded-lg bg-[#F7F8FA] px-2.5 py-1.5 text-xs font-semibold text-[#555555]">
                          {pv.usageNote}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between border-t border-[#F0F0F0] pt-2">
                      <span className="text-[11px] font-bold text-[#888888]">{pv.category}</span>
                      <button
                        type="button"
                        onClick={() => onInspectVocab(pv)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#E9FCD9] px-2.5 py-1 text-xs font-black text-[#46A302] hover:bg-[#d8f8bd]"
                      >
                        <Info className="h-3.5 w-3.5" />
                        Inspect Entry
                      </button>
                    </div>
                  </QuestCard>
                ))}
              </div>
              {filteredPhrasals.length > visibleLimit && (
                <div className="flex justify-center">
                  <TactileButton
                    size="sm"
                    variant="outline"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                  >
                    Show More Phrasal Verbs ({filteredPhrasals.length - visibleLimit} remaining)
                  </TactileButton>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* IDIOMS LIST */}
      {section === 'idioms' && (
        <div className="space-y-3">
          {idmLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading 546 idioms with register cautions and Vietnamese equivalents...
            </QuestCard>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredIdioms.slice(0, visibleLimit).map((idm) => (
                  <QuestCard key={idm.id} className="p-4 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <PillBadge tone="purple">{idm.cefrLevel}</PillBadge>
                            {idm.register && (
                              <PillBadge
                                tone={
                                  idm.register === 'formal'
                                    ? 'blue'
                                    : idm.register === 'informal' || idm.register === 'spoken'
                                      ? 'gold'
                                      : 'green'
                                }
                              >
                                {idm.register}
                              </PillBadge>
                            )}
                          </div>
                          <h3 className="mt-1.5 text-lg font-black text-[#222222]">{idm.word}</h3>
                          <p className="text-xs font-bold text-[#777777]">{idm.ipa}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(idm.word, { accent, rate: speechRate })}
                          className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] p-2 hover:bg-[#F6EBFF]"
                          title={`Pronounce ${idm.word}`}
                          aria-label={`Pronounce ${idm.word}`}
                        >
                          <Volume2 className="h-4 w-4 text-[#A855F7]" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#444444]">{idm.definition}</p>
                      {bilingual && (
                        <p className="text-sm font-black text-[#8B32D6]">
                          → {idm.vietnameseTranslation}
                        </p>
                      )}
                      <p className="text-xs font-semibold italic text-[#555555] border-l-2 border-[#E9D5FF] pl-2.5">
                        &ldquo;{idm.exampleSentence}&rdquo;
                      </p>
                      {idm.usageRestrictions && (
                        <p className="flex items-start gap-1.5 rounded-lg border border-[#FCD34D] bg-[#FFFBEB] px-2.5 py-1.5 text-xs font-bold text-[#92400E]">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#D97706]" />
                          <span>{idm.usageRestrictions}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between border-t border-[#F0F0F0] pt-2">
                      <span className="text-[11px] font-bold text-[#888888]">{idm.category}</span>
                      <button
                        type="button"
                        onClick={() => onInspectVocab(idm)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F6EBFF] px-2.5 py-1 text-xs font-black text-[#8B32D6] hover:bg-[#ebd6ff]"
                      >
                        <Info className="h-3.5 w-3.5" />
                        Inspect Idiom
                      </button>
                    </div>
                  </QuestCard>
                ))}
              </div>
              {filteredIdioms.length > visibleLimit && (
                <div className="flex justify-center">
                  <TactileButton
                    size="sm"
                    variant="outline"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                  >
                    Show More Idioms ({filteredIdioms.length - visibleLimit} remaining)
                  </TactileButton>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* COLLOCATIONS LIST */}
      {section === 'collocations' && (
        <div className="space-y-3">
          {colLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading 1,216 collocations across 8 syntactic patterns...
            </QuestCard>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredCollocations.slice(0, visibleLimit).map((col) => (
                  <QuestCard key={col.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <PillBadge tone="blue">{col.cefrLevel}</PillBadge>
                          <PillBadge tone="green">
                            {COLLOCATION_PATTERN_LABELS[col.pattern]}
                          </PillBadge>
                          <PillBadge tone="gold">{col.domain}</PillBadge>
                        </div>
                        <h3 className="mt-1.5 text-lg font-black text-[#222222]">{col.phrase}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(col.phrase, { accent, rate: speechRate })}
                        className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] p-2 hover:bg-[#DDF4FF]"
                        title={`Pronounce ${col.phrase}`}
                        aria-label={`Pronounce ${col.phrase}`}
                      >
                        <Volume2 className="h-4 w-4 text-[#1CB0F6]" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-[#444444]">{col.meaning}</p>
                    {bilingual && (
                      <p className="text-sm font-black text-[#1899D6]">→ {col.vietnamese}</p>
                    )}
                    <p className="text-xs font-semibold italic text-[#555555] border-l-2 border-[#BCE7FD] pl-2.5">
                      &ldquo;{col.example}&rdquo;
                    </p>
                    {col.unnaturalContrast && (
                      <div className="rounded-xl border border-[#FECACA] bg-[#FFF5F5] p-2.5 text-xs space-y-0.5">
                        <p className="font-black text-[#DC2626]">
                          Avoid L1 trap: <span className="line-through">{col.unnaturalContrast.unnatural}</span>
                        </p>
                        <p className="font-semibold text-[#7F1D1D]">{col.unnaturalContrast.why}</p>
                      </div>
                    )}
                  </QuestCard>
                ))}
              </div>
              {filteredCollocations.length > visibleLimit && (
                <div className="flex justify-center">
                  <TactileButton
                    size="sm"
                    variant="outline"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                  >
                    Show More Collocations ({filteredCollocations.length - visibleLimit} remaining)
                  </TactileButton>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* COMMUNICATIVE FUNCTION GROUPS */}
      {section === 'functions' && (
        <div className="space-y-4">
          {fnLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading 25 Communicative Function Expression Ladders...
            </QuestCard>
          ) : (
            filteredFunctions.map((group) => (
              <QuestCard key={group.id} className="p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F0F0F0] pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <PillBadge tone="blue">
                        {group.cefrRange[0]} → {group.cefrRange[1]}
                      </PillBadge>
                      <span className="text-xs font-extrabold uppercase text-[#888888]">
                        Pragmatic Ladder
                      </span>
                    </div>
                    <h3 className="mt-1 text-xl font-black text-[#222222]">
                      {group.communicativeFunction}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#555555]">{group.overview}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                  {(
                    [
                      ['basic', 'Tier 1 • Basic Clear', 'border-[#BBF7D0] bg-[#F0FDF4]'],
                      ['intermediate', 'Tier 2 • Intermediate', 'border-[#BAE6FD] bg-[#F0F9FF]'],
                      ['advanced', 'Tier 3 • C1–C2 Polish', 'border-[#E9D5FF] bg-[#FAF5FF]'],
                    ] as const
                  ).map(([tierKey, title, cardStyle]) => (
                    <div key={tierKey} className={`rounded-2xl border p-3.5 space-y-2.5 ${cardStyle}`}>
                      <p className="text-xs font-black uppercase tracking-wide text-[#333333]">
                        {title}
                      </p>
                      <div className="space-y-2.5">
                        {group.tiers[tierKey].map((item, idx) => (
                          <div key={idx} className="rounded-xl bg-white p-2.5 border border-black/5 space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-black text-[#222222]">{item.phrase}</p>
                              <button
                                type="button"
                                onClick={() => speakText(item.phrase, { accent, rate: speechRate })}
                                className="shrink-0 rounded-lg p-1 hover:bg-[#F3F4F6]"
                                title={`Speak "${item.phrase}"`}
                              >
                                <Volume2 className="h-3.5 w-3.5 text-[#1CB0F6]" />
                              </button>
                            </div>
                            <p className="text-[11px] font-bold text-[#666666]">{item.register}</p>
                            <p className="text-xs font-semibold italic text-[#444444]">
                              &ldquo;{item.example}&rdquo;
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini-Dialogue Progression */}
                <div className="rounded-2xl border border-[#E5E5E5] bg-[#F7F8FA] p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-black uppercase tracking-wide text-[#555555] flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#1CB0F6]" />
                      Register Progression Mini-Dialogue
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          group.miniDialogue.map((d) => `${d.speaker}: ${d.line}`).join('. '),
                          { accent, rate: speechRate },
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-black text-[#1CB0F6] border border-[#E5E5E5] hover:bg-[#DDF4FF]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Listen Dialogue
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {group.miniDialogue.map((turn, idx) => (
                      <p key={idx} className="text-sm font-semibold text-[#333333]">
                        <span className="font-black text-[#1899D6]">{turn.speaker}:</span>{' '}
                        &ldquo;{turn.line}&rdquo;
                      </p>
                    ))}
                  </div>
                </div>
              </QuestCard>
            ))
          )}
        </div>
      )}

      {/* INTERACTIVE MULTIWORD DRILLS */}
      {section === 'drills' && (
        <div className="space-y-4">
          <QuestCard className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['ALL', `All (${drills.length || 122})`],
                  ['pv', 'Phrasal Separability & Particles'],
                  ['col', 'Collocations & L1 Traps'],
                  ['idm', 'Idioms & Register'],
                  ['fn', 'Communicative Tiers'],
                  ['mix', 'Mixed Challenge'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectDrillTopic(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-black border ${
                    drillTopic === key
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

          {drillsLoading ? (
            <QuestCard className="p-8 text-center font-bold text-[#666666]">
              Loading multiword interactive practice drills...
            </QuestCard>
          ) : activeDrill ? (
            <QuestCard className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-black text-[#777777]">
                <span>
                  Drill {drillIdx + 1} of {filteredDrills.length}
                </span>
                <span>Knowledge Ref: {activeDrill.relatedKnowledgeId}</span>
              </div>

              <ExerciseRenderer
                exercise={activeDrill}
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
                  <TactileButton variant="outline" onClick={handleNextDrill}>
                    Skip Drill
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
                        <span className="text-[#46A302]">Spot-on! +{activeDrill.xpReward} XP</span>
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
                    {activeDrill.explanation}
                  </p>
                  {bilingual && activeDrill.explanationVi && (
                    <p className="text-sm font-bold text-[#1899D6]">{activeDrill.explanationVi}</p>
                  )}
                  <div className="pt-1">
                    <TactileButton variant="secondary" size="sm" onClick={handleNextDrill}>
                      Next Multiword Drill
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
