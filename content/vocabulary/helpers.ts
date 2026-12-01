import type { CEFRLevel, LexicalKnowledgeLink, Vocabulary } from '@english-quest/shared';

export interface CompactVocabInput {
  id: string;
  w: string;
  lemma?: string;
  pos: string;
  ipa: string;
  ipaUk?: string;
  ipaUs?: string;
  stress?: string;
  def: string;
  detail?: string;
  vi: string;
  ex: string;
  exVi: string;
  syn?: string[];
  ant?: string[];
  col?: string[];
  fam?: string[];
  inf?: string[];
  patterns?: string[];
  restrict?: string;
  reg?: Vocabulary['register'];
  err?: string[];
  note?: string;
  topics: string[];
  sense?: string;
  senseId?: string;
  senseCefr?: CEFRLevel;
  cat?: string;
  lexType?: Vocabulary['lexicalType'];
  links?: LexicalKnowledgeLink[];
}

export type VocabTuple = [
  idSuffix: string,
  word: string,
  pos: string,
  ipa: string,
  def: string,
  vi: string,
  ex: string,
  exVi: string,
  category: string,
  collocations?: string[],
  synonyms?: string[],
  wordFamily?: string[],
  sense?: string,
  register?: Vocabulary['register'],
  patterns?: string[],
  ipaUs?: string,
];

export function buildTupleVocabList(
  level: CEFRLevel,
  idPrefix: string,
  rows: VocabTuple[]
): Vocabulary[] {
  return buildVocabList(
    level,
    rows.map(
      ([
        idSuffix,
        w,
        pos,
        ipa,
        def,
        vi,
        ex,
        exVi,
        cat,
        col,
        syn,
        fam,
        sense,
        reg,
        patterns,
        ipaUs,
      ]): CompactVocabInput => ({
        id: `${idPrefix}${idSuffix}`,
        w,
        pos,
        ipa,
        ...(ipaUs ? { ipaUs } : {}),
        def,
        vi,
        ex,
        exVi,
        col,
        syn,
        fam,
        patterns,
        reg,
        sense,
        ...(sense ? { senseId: sense.toLowerCase().replace(/[^a-z0-9]+/g, '-') } : {}),
        topics: [cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')],
        cat,
      })
    )
  );
}

export function buildVocabList(level: CEFRLevel, items: CompactVocabInput[]): Vocabulary[] {
  return items.map((item) => ({
    id: item.id,
    word: item.w,
    ...(item.lemma ? { lemma: item.lemma } : {}),
    partOfSpeech: item.pos,
    ipa: item.ipa,
    ...(item.ipaUk ? { ipaUk: item.ipaUk } : {}),
    ...(item.ipaUs ? { ipaUs: item.ipaUs } : {}),
    ...(item.stress ? { stressPattern: item.stress } : {}),
    definition: item.def,
    ...(item.detail ? { detailedDefinition: item.detail } : {}),
    vietnameseTranslation: item.vi,
    exampleSentence: item.ex,
    exampleTranslationVi: item.exVi,
    examples: [{ english: item.ex, vietnamese: item.exVi }],
    synonyms: item.syn ?? [],
    antonyms: item.ant ?? [],
    collocations: item.col ?? [],
    wordFamily: item.fam ?? [],
    ...(item.inf ? { inflectedForms: item.inf } : {}),
    ...(item.patterns ? { grammaticalPatterns: item.patterns } : {}),
    register: item.reg ?? 'neutral',
    ...(item.restrict ? { usageRestrictions: item.restrict } : {}),
    ...(item.err ? { commonMistakes: item.err } : {}),
    ...(item.note ? { usageNote: item.note } : {}),
    topics: item.topics,
    ...(item.sense ? { senseLabel: item.sense } : {}),
    ...(item.senseId ? { senseId: item.senseId } : {}),
    ...(item.senseCefr ? { senseCefr: item.senseCefr } : {}),
    ...(item.lexType ? { lexicalType: item.lexType } : {}),
    ...(item.links ? { knowledgeLinks: item.links } : {}),
    sourceMetadata: 'Original curated English Quest lexical entry',
    sourceLicense: 'English Quest Original',
    editorialStatus: 'authored',
    cefrLevel: level,
    category: item.cat ?? item.topics[0] ?? 'General',
  }));
}
