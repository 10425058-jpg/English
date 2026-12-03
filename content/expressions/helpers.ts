import type { CollocationEntry, Vocabulary } from '@english-quest/shared';

export type PhrasalTuple = [
  idSuffix: string,
  word: string,
  cefrLevel: Vocabulary['cefrLevel'],
  ipa: string,
  separability: NonNullable<Vocabulary['separability']>,
  transitivity: NonNullable<Vocabulary['transitivity']>,
  definition: string,
  vietnamese: string,
  example: string,
  exampleVi: string,
  category: string,
  collocations?: string[],
  synonyms?: string[],
  usageNote?: string,
  register?: Vocabulary['register'],
  ipaUs?: string,
];

export type IdiomTuple = [
  idSuffix: string,
  word: string,
  cefrLevel: Vocabulary['cefrLevel'],
  ipa: string,
  register: NonNullable<Vocabulary['register']>,
  definition: string,
  vietnamese: string,
  example: string,
  exampleVi: string,
  category: string,
  synonyms?: string[],
  usageNote?: string,
  usageRestrictions?: string,
];

export type CollocationTuple = [
  idSuffix: string,
  phrase: string,
  pattern: CollocationEntry['pattern'],
  domain: CollocationEntry['domain'],
  cefrLevel: CollocationEntry['cefrLevel'],
  meaning: string,
  vietnamese: string,
  example: string,
  unnaturalWrong?: string,
  unnaturalWhy?: string,
];

/** Builds validated phrasal-verb entries with separability and transitivity metadata. */
export function buildPhrasalVerbList(idPrefix: string, rows: PhrasalTuple[]): Vocabulary[] {
  return rows.map((row) => {
    const [
      idSuffix,
      word,
      cefrLevel,
      ipa,
      separability,
      transitivity,
      definition,
      vietnameseTranslation,
      exampleSentence,
      exampleTranslationVi,
      category,
      collocations = [],
      synonyms = [],
      usageNote,
      register = 'neutral',
      ipaUs,
    ] = row;

    return {
      id: `${idPrefix}${idSuffix}`,
      word,
      lemma: word,
      partOfSpeech: 'phrasal verb',
      ipa,
      ipaUk: ipa,
      ipaUs: ipaUs ?? ipa,
      definition,
      vietnameseTranslation,
      exampleSentence,
      exampleTranslationVi,
      synonyms,
      antonyms: [],
      collocations,
      wordFamily: [],
      cefrLevel,
      category,
      register,
      separability,
      transitivity,
      lexicalType: 'phrasal_verb',
      usageNote,
      sourceLicense: 'English Quest Original',
      editorialStatus: 'authored',
    };
  });
}

/** Builds validated idiom and figurative expression entries with register & caution notes. */
export function buildIdiomList(idPrefix: string, rows: IdiomTuple[]): Vocabulary[] {
  return rows.map((row) => {
    const [
      idSuffix,
      word,
      cefrLevel,
      ipa,
      register,
      definition,
      vietnameseTranslation,
      exampleSentence,
      exampleTranslationVi,
      category,
      synonyms = [],
      usageNote,
      usageRestrictions,
    ] = row;

    return {
      id: `${idPrefix}${idSuffix}`,
      word,
      lemma: word,
      partOfSpeech: 'idiom',
      ipa,
      ipaUk: ipa,
      ipaUs: ipa,
      definition,
      vietnameseTranslation,
      exampleSentence,
      exampleTranslationVi,
      synonyms,
      antonyms: [],
      collocations: [],
      wordFamily: [],
      cefrLevel,
      category,
      register,
      lexicalType: 'idiom',
      usageNote,
      usageRestrictions,
      sourceLicense: 'English Quest Original',
      editorialStatus: 'authored',
    };
  });
}

/** Builds validated collocation entries across the 8 canonical syntactic patterns. */
export function buildCollocationList(idPrefix: string, rows: CollocationTuple[]): CollocationEntry[] {
  return rows.map((row) => {
    const [
      idSuffix,
      phrase,
      pattern,
      domain,
      cefrLevel,
      meaning,
      vietnamese,
      example,
      unnaturalWrong,
      unnaturalWhy,
    ] = row;

    return {
      id: `${idPrefix}${idSuffix}`,
      phrase,
      pattern,
      domain,
      cefrLevel,
      meaning,
      vietnamese,
      example,
      unnaturalContrast:
        unnaturalWrong && unnaturalWhy ? { unnatural: unnaturalWrong, why: unnaturalWhy } : undefined,
    };
  });
}
