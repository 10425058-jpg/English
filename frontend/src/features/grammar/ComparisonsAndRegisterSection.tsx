import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, GitCompare, Search, Sparkles } from 'lucide-react';
import type { CEFRLevel, RegisterTransformationSet } from '@english-quest/shared';
import {
  CEFR_LEVELS,
  loadGrammarComparisons,
  loadRegisterTransfers,
} from '@content/index';
import { PillBadge, QuestCard } from '@/components/ui/QuestUI';
import { TactileButton } from '@/components/ui/TactileButton';
import { CompactExerciseList } from '@/features/learning/CompactExerciseList';

interface ComparisonsAndRegisterSectionProps {
  mode: 'comparisons' | 'register';
  initialQuery?: string;
}

const DOMAIN_OPTIONS: Array<'ALL' | RegisterTransformationSet['domain']> = [
  'ALL',
  'everyday',
  'workplace',
  'academic',
  'policy',
  'media',
];

const PAGE_LIMIT = 24;

/**
 * Interactive Contrastive Grammar Matrix (Comparisons) & 4-Tier Register Shift Lab
 * with integrated live-checked precision drills.
 */
export function ComparisonsAndRegisterSection({
  mode,
  initialQuery = '',
}: ComparisonsAndRegisterSectionProps) {
  const [query, setQuery] = useState(initialQuery);
  const [levelFilter, setLevelFilter] = useState<'ALL' | CEFRLevel>('ALL');
  const [domainFilter, setDomainFilter] = useState<'ALL' | RegisterTransformationSet['domain']>(
    'ALL',
  );
  const [visibleLimit, setVisibleLimit] = useState(PAGE_LIMIT);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data: comparisons = [], isLoading: cmpLoading } = useQuery({
    queryKey: ['grammar-comparisons'],
    queryFn: loadGrammarComparisons,
    enabled: mode === 'comparisons',
    staleTime: Infinity,
  });

  const { data: registers = [], isLoading: regLoading } = useQuery({
    queryKey: ['grammar-register-transfers'],
    queryFn: loadRegisterTransfers,
    enabled: mode === 'register',
    staleTime: Infinity,
  });

  const normQ = query.trim().toLowerCase();

  const filteredComparisons = useMemo(() => {
    return comparisons.filter((item) => {
      if (levelFilter !== 'ALL' && item.cefrLevel !== levelFilter) return false;
      if (!normQ) return true;
      return (
        item.title.toLowerCase().includes(normQ) ||
        item.coreContrastSummary.toLowerCase().includes(normQ) ||
        item.structuresCompared.some((s) => s.toLowerCase().includes(normQ))
      );
    });
  }, [comparisons, levelFilter, normQ]);

  const filteredRegisters = useMemo(() => {
    return registers.filter((item) => {
      if (domainFilter !== 'ALL' && item.domain !== domainFilter) return false;
      if (levelFilter !== 'ALL' && item.cefrRange[0] !== levelFilter && item.cefrRange[1] !== levelFilter) {
        return false;
      }
      if (!normQ) return true;
      return (
        item.concept.toLowerCase().includes(normQ) ||
        item.conceptVi.toLowerCase().includes(normQ) ||
        item.casual.expression.toLowerCase().includes(normQ) ||
        item.neutral.expression.toLowerCase().includes(normQ) ||
        item.formal.expression.toLowerCase().includes(normQ) ||
        item.academicOrExecutive.expression.toLowerCase().includes(normQ)
      );
    });
  }, [registers, domainFilter, levelFilter, normQ]);

  return (
    <div className="space-y-4">
      <QuestCard className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-black text-[#222222] flex items-center gap-2">
              {mode === 'comparisons' ? (
                <>
                  <GitCompare className="h-5 w-5 text-[#1CB0F6]" />
                  Contrastive Grammar Matrices ({comparisons.length || 76})
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 text-[#CE82FF]" />
                  Register Transformation Lab ({registers.length || 83})
                </>
              )}
            </h2>
            <p className="text-xs font-semibold text-[#666666]">
              {mode === 'comparisons'
                ? 'Resolve stubborn form-meaning contrasts side by side with clear decision rules and targeted drills.'
                : 'Shift naturally from everyday casual speech to polished workplace, formal, and academic/executive phrasing.'}
            </p>
          </div>
        </div>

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
              placeholder={
                mode === 'comparisons'
                  ? 'Search contrast (e.g. Present Perfect, used to, passive, inversion)...'
                  : 'Search concept or phrase (e.g. apologize, mitigate, follow up)...'
              }
              className="w-full rounded-xl border-2 border-[#E5E5E5] bg-white pl-10 pr-4 py-2 text-sm font-bold outline-none focus:border-[#1CB0F6]"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {(['ALL', ...CEFR_LEVELS] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl);
                  setVisibleLimit(PAGE_LIMIT);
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

        {mode === 'register' && (
          <div className="flex flex-wrap gap-1.5">
            {DOMAIN_OPTIONS.map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => {
                  setDomainFilter(dom);
                  setVisibleLimit(PAGE_LIMIT);
                }}
                className={`rounded-xl border px-2.5 py-1 text-xs font-black capitalize ${
                  domainFilter === dom
                    ? 'border-[#CE82FF] bg-[#F7EBFF] text-[#892CDC]'
                    : 'border-[#E5E5E5] bg-white text-[#666666]'
                }`}
              >
                {dom === 'ALL' ? 'All Domains' : dom}
              </button>
            ))}
          </div>
        )}
      </QuestCard>

      {/* CONTRASTIVE COMPARISONS */}
      {mode === 'comparisons' &&
        (cmpLoading ? (
          <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
            Loading Contrastive Grammar Matrices...
          </QuestCard>
        ) : filteredComparisons.length === 0 ? (
          <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
            No grammar contrasts match your search.
          </QuestCard>
        ) : (
          <div className="space-y-3">
            {filteredComparisons.slice(0, visibleLimit).map((cmp) => {
              const isOpen = expandedId === cmp.id;
              return (
                <QuestCard key={cmp.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <PillBadge tone="blue">{cmp.cefrLevel}</PillBadge>
                        {cmp.structuresCompared.map((st) => (
                          <span
                            key={st}
                            className="rounded-lg bg-[#F7F8FA] border border-[#E5E5E5] px-2 py-0.5 text-xs font-black text-[#4B4B4B]"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-black text-[#222222]">{cmp.title}</h3>
                      <p className="text-sm font-semibold text-[#555555]">
                        {cmp.coreContrastSummary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : cmp.id)}
                      className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] px-3 py-1.5 text-xs font-black text-[#4B4B4B] hover:border-[#1CB0F6]"
                    >
                      {isOpen ? 'Hide Drills' : `Practice (${cmp.exercises.length})`}
                    </button>
                  </div>

                  <div className="grid gap-2.5 md:grid-cols-2">
                    {cmp.sideBySide.map((row) => (
                      <div
                        key={`${cmp.id}-${row.structure}`}
                        className="rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-3.5 space-y-1.5"
                      >
                        <p className="text-sm font-black text-[#0E8BC9]">{row.structure}</p>
                        <p className="text-xs font-bold text-[#3C3C3C]">{row.meaningNuance}</p>
                        <p className="rounded bg-white px-2 py-1 text-[11px] font-black text-[#46A302] border border-[#E5E5E5]">
                          {row.timelineOrRule}
                        </p>
                        <p className="text-xs font-semibold italic text-[#555555]">
                          &ldquo;{row.example}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="rounded-xl border border-[#BFE7FF] bg-[#F2FAFF] p-3 text-xs font-semibold text-[#3C3C3C] space-y-1 list-disc pl-6">
                    {cmp.decisionGuide.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>

                  {isOpen && (
                    <CompactExerciseList
                      exercises={cmp.exercises}
                      source="grammar"
                      skill="grammar"
                      cefrLevel={cmp.cefrLevel}
                      xpPrefix={`cmp-${cmp.id}`}
                    />
                  )}
                </QuestCard>
              );
            })}

            {visibleLimit < filteredComparisons.length && (
              <div className="flex justify-center">
                <TactileButton
                  variant="outline"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                >
                  Show More Contrasts ({visibleLimit} / {filteredComparisons.length})
                </TactileButton>
              </div>
            )}
          </div>
        ))}

      {/* REGISTER SHIFTS */}
      {mode === 'register' &&
        (regLoading ? (
          <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
            Loading Register Transformation Lab...
          </QuestCard>
        ) : filteredRegisters.length === 0 ? (
          <QuestCard className="p-8 text-center text-sm font-bold text-[#666666]">
            No register ladders match your filter.
          </QuestCard>
        ) : (
          <div className="space-y-3">
            {filteredRegisters.slice(0, visibleLimit).map((reg) => {
              const isOpen = expandedId === reg.id;
              const tiers = [
                { key: 'Casual', tone: 'bg-[#FFF8E6] border-[#FFD89C]', data: reg.casual },
                { key: 'Neutral', tone: 'bg-[#F7F8FA] border-[#E5E5E5]', data: reg.neutral },
                { key: 'Formal', tone: 'bg-[#F2FAFF] border-[#BFE7FF]', data: reg.formal },
                {
                  key: 'Academic / Exec',
                  tone: 'bg-[#F7EBFF] border-[#E2BEFF]',
                  data: reg.academicOrExecutive,
                },
              ];
              return (
                <QuestCard key={reg.id} className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <PillBadge tone="purple">
                          {reg.cefrRange[0]}–{reg.cefrRange[1]}
                        </PillBadge>
                        <PillBadge tone="green">{reg.domain}</PillBadge>
                      </div>
                      <h3 className="mt-1 text-lg font-black text-[#222222]">{reg.concept}</h3>
                      <p className="text-xs font-bold text-[#0E8BC9]">{reg.conceptVi}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : reg.id)}
                      className="rounded-xl border-2 border-[#E5E5E5] bg-[#F7F8FA] px-3 py-1.5 text-xs font-black text-[#4B4B4B] hover:border-[#1CB0F6]"
                    >
                      {isOpen ? 'Hide Drills' : `Practice (${reg.exercises.length})`}
                    </button>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {tiers.map((tier) => (
                      <div
                        key={tier.key}
                        className={`rounded-2xl border p-3 space-y-1.5 ${tier.tone}`}
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase text-[#555555]">
                          {tier.key}
                          <ArrowRight className="h-3 w-3" />
                        </span>
                        <p className="text-sm font-black text-[#222222]">
                          {tier.data.expression}
                        </p>
                        <p className="text-xs font-semibold italic text-[#3C3C3C]">
                          &ldquo;{tier.data.example}&rdquo;
                        </p>
                        <p className="text-[11px] font-bold text-[#666666]">{tier.data.toneNote}</p>
                      </div>
                    ))}
                  </div>

                  <p className="rounded-xl border border-[#FFD89C] bg-[#FFF8E6] px-3 py-2 text-xs font-semibold text-[#92400E]">
                    <span className="font-black">Shift Caution:</span> {reg.l1ShiftWarning}
                  </p>

                  {isOpen && (
                    <CompactExerciseList
                      exercises={reg.exercises}
                      source="grammar"
                      skill="grammar"
                      cefrLevel={reg.cefrRange[0]}
                      xpPrefix={`reg-${reg.id}`}
                    />
                  )}
                </QuestCard>
              );
            })}

            {visibleLimit < filteredRegisters.length && (
              <div className="flex justify-center">
                <TactileButton
                  variant="outline"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_LIMIT)}
                >
                  Show More Register Shifts ({visibleLimit} / {filteredRegisters.length})
                </TactileButton>
              </div>
            )}
          </div>
        ))}
    </div>
  );
}
