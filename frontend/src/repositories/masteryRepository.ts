import type { AdaptiveDifficultyLevel, CEFRLevel, ExtendedSkillDomain } from '@english-quest/shared';
import {
  loadAllCurriculumUnits,
  loadAllGrammar,
  loadAllListening,
  loadAllReading,
  loadAllSpeaking,
  loadAllWriting,
  loadConfusedWords,
  loadGrammarComparisons,
  loadIeltsStrategies,
  loadPronunciationLessons,
  loadRegisterTransfers,
  loadWordFamilies,
} from '@content/index';
import { ALL_UNITS } from '@/data/curriculum';
import { GRAMMAR_TOPICS } from '@/data/grammarTopics';
import { LISTENING_LAB_TRACKS } from '@/data/listeningLabData';
import { READING_LIBRARY_PASSAGES } from '@/data/readingLibraryData';
import { SPEAKING_LAB_ACTIVITIES } from '@/data/speakingLabData';
import { WRITING_LAB_PROMPTS } from '@/data/writingPromptsData';
import { mapRawCefrAndExerciseDifficulty } from '@/data/knowledgeTaxonomy';

export interface IndexedCandidateContent {
  id: string;
  title: string;
  subtitle: string;
  domain: ExtendedSkillDomain;
  cefrLevel: CEFRLevel;
  difficulty: AdaptiveDifficultyLevel;
  estimatedMinutes: number;
  kcIds: string[];
  route: string;
  topics: string[];
  kind: 'lesson' | 'grammar' | 'listening' | 'speaking' | 'reading' | 'writing' | 'pronunciation' | 'ielts' | 'vocabulary';
}

let cachedIndex: IndexedCandidateContent[] | null = null;
let cachedFullPromise: Promise<IndexedCandidateContent[]> | null = null;

/**
 * Builds an immediate synchronous starter candidate index from core packs without blocking main thread.
 */
export function buildSyncCandidateContentIndex(): IndexedCandidateContent[] {
  const out: IndexedCandidateContent[] = [];

  for (const unit of ALL_UNITS) {
    for (const l of unit.lessons) {
      const domain: ExtendedSkillDomain = l.skills[0] ?? 'vocabulary';
      const kcIds = l.targetGrammarIds?.length ? ['kc-grammar'] : ['kc-vocab-meaning'];
      out.push({
        id: l.id,
        title: l.title,
        subtitle: `${unit.cefrLevel} • ${unit.title}`,
        domain,
        cefrLevel: l.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(l.cefrLevel, 2),
        estimatedMinutes: l.estimatedMinutes || 6,
        kcIds,
        route: `/lesson/${l.id}`,
        topics: l.topicTags ?? [],
        kind: 'lesson',
      });
    }
  }

  for (const g of GRAMMAR_TOPICS) {
    out.push({
      id: g.id,
      title: g.title,
      subtitle: `${g.cefrLevel} Core Grammar Guide`,
      domain: 'grammar',
      cefrLevel: g.cefrLevel,
      difficulty: mapRawCefrAndExerciseDifficulty(g.cefrLevel, 2),
      estimatedMinutes: 8,
      kcIds: g.title.toLowerCase().includes('perfect') ? ['kc-grammar-perfect-vs-past'] : ['kc-grammar'],
      route: `/grammar?q=${encodeURIComponent(g.title)}`,
      topics: [g.title.toLowerCase()],
      kind: 'grammar',
    });
  }

  for (const lis of LISTENING_LAB_TRACKS) {
    out.push({
      id: lis.id,
      title: lis.title,
      subtitle: `${lis.cefrLevel} • ${lis.category.replace('_', ' ')}`,
      domain: 'listening',
      cefrLevel: lis.cefrLevel,
      difficulty: mapRawCefrAndExerciseDifficulty(lis.cefrLevel, 2),
      estimatedMinutes: 7,
      kcIds: ['kc-listening-main-idea', 'kc-listening-specific-detail'],
      route: '/listening',
      topics: [lis.category],
      kind: 'listening',
    });
  }

  for (const rd of READING_LIBRARY_PASSAGES) {
    out.push({
      id: rd.id,
      title: rd.title,
      subtitle: `${rd.cefrLevel} • ${rd.category}`,
      domain: 'reading',
      cefrLevel: rd.cefrLevel,
      difficulty: mapRawCefrAndExerciseDifficulty(rd.cefrLevel, 2),
      estimatedMinutes: rd.estimatedMinutes || 8,
      kcIds: ['kc-reading-skimming', 'kc-reading-scanning'],
      route: '/reading',
      topics: [rd.category],
      kind: 'reading',
    });
  }

  for (const spk of SPEAKING_LAB_ACTIVITIES) {
    out.push({
      id: spk.id,
      title: spk.title,
      subtitle: `${spk.cefrLevel} • ${spk.activityType.replace('_', ' ')}`,
      domain: 'speaking',
      cefrLevel: spk.cefrLevel,
      difficulty: mapRawCefrAndExerciseDifficulty(spk.cefrLevel, 2),
      estimatedMinutes: 6,
      kcIds: ['kc-speaking-fluency', 'kc-speaking-ideas'],
      route: '/speaking',
      topics: [spk.activityType],
      kind: 'speaking',
    });
  }

  for (const wrt of WRITING_LAB_PROMPTS) {
    out.push({
      id: wrt.id,
      title: wrt.title,
      subtitle: `${wrt.cefrLevel} • ${wrt.category.replace('_', ' ')}`,
      domain: 'writing',
      cefrLevel: wrt.cefrLevel,
      difficulty: mapRawCefrAndExerciseDifficulty(wrt.cefrLevel, 2),
      estimatedMinutes: 12,
      kcIds: ['kc-writing-sentence-craft', 'kc-writing-cohesion'],
      route: '/writing',
      topics: [wrt.category],
      kind: 'writing',
    });
  }

  return out;
}

/**
 * Lazily hydrates the full expanded candidate content index once and caches it in memory
 * so recommendation scoring runs in O(candidates) memory lookups without repeated disk/bundle scans.
 */
export async function ensureFullCandidateContentIndex(): Promise<IndexedCandidateContent[]> {
  if (cachedIndex) return cachedIndex;
  if (cachedFullPromise) return cachedFullPromise;

  cachedFullPromise = (async () => {
    const base = buildSyncCandidateContentIndex();
    const seen = new Set(base.map((x) => x.id));
    const items: IndexedCandidateContent[] = [...base];

    const [
      m3Units,
      expandedGrammar,
      expandedListening,
      expandedReading,
      expandedSpeaking,
      expandedWriting,
      pronunciations,
      strategies,
      comparisons,
      registers,
      wordFamilies,
      confusedWords,
    ] = await Promise.all([
      loadAllCurriculumUnits(),
      loadAllGrammar(),
      loadAllListening(),
      loadAllReading(),
      loadAllSpeaking(),
      loadAllWriting(),
      loadPronunciationLessons(),
      loadIeltsStrategies(),
      loadGrammarComparisons(),
      loadRegisterTransfers(),
      loadWordFamilies(),
      loadConfusedWords(),
    ]);

    const push = (row: IndexedCandidateContent) => {
      if (seen.has(row.id)) return;
      seen.add(row.id);
      items.push(row);
    };

    for (const u of m3Units) {
      for (const l of u.lessons) {
        push({
          id: l.id,
          title: l.title,
          subtitle: `${u.cefrLevel} • ${u.title}`,
          domain: l.skills[0] ?? 'grammar',
          cefrLevel: l.cefrLevel,
          difficulty: mapRawCefrAndExerciseDifficulty(l.cefrLevel, 2),
          estimatedMinutes: l.estimatedMinutes || 8,
          kcIds: [
            ...(l.targetGrammarIds?.length ? ['kc-grammar'] : []),
            ...(l.targetVocabIds?.length ? ['kc-vocab-meaning'] : []),
          ],
          route: `/lesson/${l.id}`,
          topics: l.topicTags ?? [],
          kind: 'lesson',
        });
      }
    }

    for (const g of expandedGrammar) {
      const lower = g.title.toLowerCase();
      const kc =
        lower.includes('perfect')
          ? 'kc-grammar-perfect-vs-past'
          : lower.includes('modal')
            ? 'kc-grammar-modality'
            : lower.includes('clause') || lower.includes('conditional')
              ? 'kc-grammar-clauses'
              : lower.includes('inversion') || lower.includes('subjunctive') || g.cefrLevel === 'C1' || g.cefrLevel === 'C2'
                ? 'kc-grammar-advanced-structures'
                : 'kc-grammar-tenses';
      push({
        id: g.id,
        title: g.title,
        subtitle: `${g.cefrLevel} Grammar Academy`,
        domain: 'grammar',
        cefrLevel: g.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(g.cefrLevel, 2),
        estimatedMinutes: 10,
        kcIds: [kc, 'kc-grammar'],
        route: `/grammar?q=${encodeURIComponent(g.title)}`,
        topics: ['grammar', lower],
        kind: 'grammar',
      });
    }

    for (const lis of expandedListening) {
      push({
        id: lis.id,
        title: lis.title,
        subtitle: `${lis.cefrLevel} • ${lis.category.replace('_', ' ')}`,
        domain: 'listening',
        cefrLevel: lis.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(lis.cefrLevel, 2),
        estimatedMinutes: 8,
        kcIds: ['kc-listening-main-idea', 'kc-listening-specific-detail'],
        route: '/listening',
        topics: [lis.category, lis.title.toLowerCase()],
        kind: 'listening',
      });
    }

    for (const rd of expandedReading) {
      push({
        id: rd.id,
        title: rd.title,
        subtitle: `${rd.cefrLevel} • ${rd.category}`,
        domain: 'reading',
        cefrLevel: rd.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(rd.cefrLevel, 2),
        estimatedMinutes: rd.estimatedMinutes || 9,
        kcIds: ['kc-reading-skimming', 'kc-reading-scanning', 'kc-reading-critical'],
        route: '/reading',
        topics: [rd.category, rd.title.toLowerCase()],
        kind: 'reading',
      });
    }

    for (const spk of expandedSpeaking) {
      push({
        id: spk.id,
        title: spk.title,
        subtitle: `${spk.cefrLevel} • ${spk.category.replace('_', ' ')}`,
        domain: spk.category === 'workplace' || spk.category === 'social_situations' ? 'communication' : 'speaking',
        cefrLevel: spk.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(spk.cefrLevel, 2),
        estimatedMinutes: 7,
        kcIds: ['kc-speaking-fluency', 'kc-speaking-ideas'],
        route: '/speaking',
        topics: [spk.category, spk.activityType],
        kind: 'speaking',
      });
    }

    for (const wrt of expandedWriting) {
      push({
        id: wrt.id,
        title: wrt.title,
        subtitle: `${wrt.cefrLevel} • ${wrt.category.replace('_', ' ')}`,
        domain: 'writing',
        cefrLevel: wrt.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(wrt.cefrLevel, 2),
        estimatedMinutes: 14,
        kcIds: ['kc-writing-sentence-craft', 'kc-writing-cohesion', 'kc-writing-argumentation'],
        route: '/writing',
        topics: [wrt.category],
        kind: 'writing',
      });
    }

    for (const pro of pronunciations) {
      push({
        id: pro.id,
        title: pro.title,
        subtitle: `${pro.cefrLevel} Pronunciation Clinic`,
        domain: 'pronunciation',
        cefrLevel: pro.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(pro.cefrLevel, 2),
        estimatedMinutes: 7,
        kcIds: ['kc-pronunciation', 'kc-listening-connected-speech'],
        route: '/speaking',
        topics: [pro.category, 'pronunciation'],
        kind: 'pronunciation',
      });
    }

    for (const st of strategies) {
      const dom: ExtendedSkillDomain =
        st.category === 'listening' || st.category === 'reading' || st.category === 'writing' || st.category === 'speaking'
          ? st.category
          : 'reading';
      push({
        id: st.id,
        title: st.title,
        subtitle: `IELTS Strategy (${st.category})`,
        domain: dom,
        cefrLevel: st.cefrTarget,
        difficulty: 5,
        estimatedMinutes: 10,
        kcIds: ['kc-ielts', dom === 'reading' ? 'kc-reading-critical' : 'kc-listening-specific-detail'],
        route: '/ielts',
        topics: ['ielts', st.category],
        kind: 'ielts',
      });
    }

    for (const cmp of comparisons.slice(0, 40)) {
      push({
        id: `cmp-${cmp.id}`,
        title: cmp.title,
        subtitle: `${cmp.cefrLevel} Contrastive Matrix`,
        domain: 'grammar',
        cefrLevel: cmp.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(cmp.cefrLevel, 2),
        estimatedMinutes: 6,
        kcIds: [cmp.title.toLowerCase().includes('perfect') ? 'kc-grammar-perfect-vs-past' : 'kc-grammar-tenses'],
        route: `/grammar?tab=comparisons&q=${encodeURIComponent(cmp.title)}`,
        topics: ['grammar', 'contrast'],
        kind: 'grammar',
      });
    }

    for (const reg of registers.slice(0, 30)) {
      push({
        id: `reg-${reg.id}`,
        title: reg.concept,
        subtitle: `${reg.cefrRange[0]}–${reg.cefrRange[1]} Register Upgrade`,
        domain: 'communication',
        cefrLevel: reg.cefrRange[0],
        difficulty: mapRawCefrAndExerciseDifficulty(reg.cefrRange[0], 2),
        estimatedMinutes: 6,
        kcIds: ['kc-communication', 'kc-writing-cohesion'],
        route: `/grammar?tab=register&q=${encodeURIComponent(reg.concept)}`,
        topics: ['register', reg.domain],
        kind: 'grammar',
      });
    }

    for (const wf of wordFamilies.slice(0, 40)) {
      push({
        id: `wf-${wf.id}`,
        title: `Word Family: ${wf.rootWord}`,
        subtitle: `${wf.cefrRange[0]}–${wf.cefrRange[1]} Morphology`,
        domain: 'vocabulary',
        cefrLevel: wf.cefrRange[0],
        difficulty: mapRawCefrAndExerciseDifficulty(wf.cefrRange[0], 2),
        estimatedMinutes: 5,
        kcIds: ['kc-vocab-word-formation'],
        route: `/vocabulary?tab=word_building&section=families&q=${encodeURIComponent(wf.rootWord)}`,
        topics: ['word_family', wf.rootWord],
        kind: 'vocabulary',
      });
    }

    for (const cw of confusedWords.slice(0, 40)) {
      push({
        id: `cw-${cw.id}`,
        title: cw.title,
        subtitle: `${cw.cefrLevel} Confused Contrast`,
        domain: 'vocabulary',
        cefrLevel: cw.cefrLevel,
        difficulty: mapRawCefrAndExerciseDifficulty(cw.cefrLevel, 2),
        estimatedMinutes: 5,
        kcIds: ['kc-vocab-contextual-usage'],
        route: `/vocabulary?tab=word_building&section=confused&q=${encodeURIComponent(cw.title)}`,
        topics: ['confused_words', cw.title.toLowerCase()],
        kind: 'vocabulary',
      });
    }

    cachedIndex = items;
    return items;
  })();

  return cachedFullPromise;
}

export function clearCandidateIndexCache(): void {
  cachedIndex = null;
  cachedFullPromise = null;
}
