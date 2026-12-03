import type {
  CEFRLevel,
  ConfusedWordsPair,
  Exercise,
  GrammarComparisonItem,
  RegisterTransformationSet,
  WordFamilyGroup,
} from '@english-quest/shared';

export interface WordFamilySeed {
  id: string;
  root: string;
  meaning: string;
  meaningVi: string;
  cefrRange: [CEFRLevel, CEFRLevel];
  /** Tuple: [word, pos, ipaUk, ipaUs, stressNote, meaning, example, pattern] */
  members: Array<[string, string, string, string, string, string, string, string]>;
  notes: string[];
  mistakes: Array<[string, string, string]>;
  /** [promptWithBlank, options, answer, explanation, explanationVi, secondPromptFix, fixedSentence, secondExp, secondExpVi] */
  drill: [string, string[], string, string, string, string, string, string, string];
}

export function buildWordFamilyList(seeds: WordFamilySeed[]): WordFamilyGroup[] {
  return seeds.map((s) => {
    const id = `wf-${s.id}`;
    const [p1, opts1, ans1, exp1, expVi1, p2, fix2, exp2, expVi2] = s.drill;
    const ex1: Exercise = {
      id: `${id}-q1`,
      lessonId: id,
      type: 'multiple_choice',
      instruction: `Choose the right word family member of "${s.root}".`,
      prompt: p1,
      options: opts1,
      correctAnswer: ans1,
      explanation: exp1,
      explanationVi: expVi1,
      difficulty: 2,
      skills: ['vocabulary', 'grammar'],
      xpReward: 10,
      relatedKnowledgeId: id,
      reviewRecommendation: `Review the "${s.root}" word family`,
    };
    const ex2: Exercise = {
      id: `${id}-q2`,
      lessonId: id,
      type: 'error_correction',
      instruction: `Fix the wrong word form for root "${s.root}".`,
      prompt: p2,
      correctAnswer: fix2,
      explanation: exp2,
      explanationVi: expVi2,
      difficulty: 2,
      skills: ['vocabulary', 'grammar'],
      xpReward: 12,
      relatedKnowledgeId: id,
      reviewRecommendation: `Practise noun/verb/adj/adv slots for "${s.root}"`,
    };
    return {
      id,
      rootWord: s.root,
      coreMeaning: s.meaning,
      coreMeaningVi: s.meaningVi,
      cefrRange: s.cefrRange,
      members: s.members.map(([word, partOfSpeech, ipaUk, ipaUs, stressNote, meaning, example, grammaticalPattern]) => ({
        word,
        partOfSpeech,
        ipaUk,
        ipaUs,
        stressNote,
        meaning,
        example,
        grammaticalPattern,
      })),
      morphologyNotes: s.notes,
      commonMistakes: s.mistakes.map(([wrong, right, why]) => ({ wrong, right, why })),
      exercises: [ex1, ex2],
    };
  });
}

export interface ConfusedWordsSeed {
  id: string;
  title: string;
  cefr: CEFRLevel;
  words: [string, string, ...string[]];
  /** [word, pos, meaning, vietnamese, pattern, example] */
  distinctions: Array<[string, string, string, string, string, string]>;
  pitfallVi: string;
  /** [mcPrompt, mcOptions, mcAnswer, mcExp, mcExpVi, fixPrompt, fixAnswer, fixExp, fixExpVi] */
  drill: [string, string[], string, string, string, string, string, string, string];
}

export function buildConfusedWordList(seeds: ConfusedWordsSeed[]): ConfusedWordsPair[] {
  return seeds.map((s) => {
    const id = `cw-${s.id}`;
    const [p1, opts1, ans1, exp1, expVi1, p2, ans2, exp2, expVi2] = s.drill;
    const ex1: Exercise = {
      id: `${id}-q1`,
      lessonId: id,
      type: 'multiple_choice',
      instruction: `Select the accurate choice (${s.title}).`,
      prompt: p1,
      options: opts1,
      correctAnswer: ans1,
      explanation: exp1,
      explanationVi: expVi1,
      difficulty: 2,
      skills: ['vocabulary'],
      xpReward: 10,
      relatedKnowledgeId: id,
      reviewRecommendation: `Compare ${s.words.join(' vs ')}`,
    };
    const ex2: Exercise = {
      id: `${id}-q2`,
      lessonId: id,
      type: 'fill_blank',
      instruction: `Type the exact word that completes the context (${s.words.join(' / ')}).`,
      prompt: p2,
      correctAnswer: ans2,
      explanation: exp2,
      explanationVi: expVi2,
      difficulty: 2,
      skills: ['vocabulary'],
      xpReward: 10,
      relatedKnowledgeId: id,
      reviewRecommendation: `Review usage rule for ${s.title}`,
    };
    return {
      id,
      title: s.title,
      cefrLevel: s.cefr,
      words: s.words,
      distinctions: s.distinctions.map(([word, partOfSpeech, meaning, vietnamese, grammarPattern, example]) => ({
        word,
        partOfSpeech,
        meaning,
        vietnamese,
        grammarPattern,
        example,
      })),
      vietnameseLearnerPitfall: s.pitfallVi,
      exercises: [ex1, ex2],
    };
  });
}

export interface RegisterSeed {
  id: string;
  concept: string;
  conceptVi: string;
  cefrRange: [CEFRLevel, CEFRLevel];
  domain: RegisterTransformationSet['domain'];
  casual: [string, string, string];
  neutral: [string, string, string];
  formal: [string, string, string];
  academic: [string, string, string];
  warning: string;
  drill: [string, string[], string, string, string, string, string, string, string];
}

export function buildRegisterList(seeds: RegisterSeed[]): RegisterTransformationSet[] {
  return seeds.map((s) => {
    const id = `reg-${s.id}`;
    const [p1, opts1, ans1, exp1, expVi1, p2, fix2, exp2, expVi2] = s.drill;
    return {
      id,
      concept: s.concept,
      conceptVi: s.conceptVi,
      cefrRange: s.cefrRange,
      domain: s.domain,
      casual: { expression: s.casual[0], example: s.casual[1], toneNote: s.casual[2] },
      neutral: { expression: s.neutral[0], example: s.neutral[1], toneNote: s.neutral[2] },
      formal: { expression: s.formal[0], example: s.formal[1], toneNote: s.formal[2] },
      academicOrExecutive: { expression: s.academic[0], example: s.academic[1], toneNote: s.academic[2] },
      l1ShiftWarning: s.warning,
      exercises: [
        {
          id: `${id}-q1`,
          lessonId: id,
          type: 'multiple_choice',
          instruction: `Choose the register-appropriate phrasing for "${s.concept}".`,
          prompt: p1,
          options: opts1,
          correctAnswer: ans1,
          explanation: exp1,
          explanationVi: expVi1,
          difficulty: 2,
          skills: ['writing', 'vocabulary'],
          xpReward: 10,
          relatedKnowledgeId: id,
          reviewRecommendation: `Review register shifts for "${s.concept}"`,
        },
        {
          id: `${id}-q2`,
          lessonId: id,
          type: 'sentence_transformation',
          instruction: 'Upgrade the casual sentence to formal academic or professional register.',
          prompt: p2,
          correctAnswer: fix2,
          explanation: exp2,
          explanationVi: expVi2,
          difficulty: 3,
          skills: ['writing'],
          xpReward: 15,
          relatedKnowledgeId: id,
          reviewRecommendation: `Practise formal rewriting for "${s.concept}"`,
        },
      ],
    };
  });
}

export interface ComparisonSeed {
  id: string;
  title: string;
  cefr: CEFRLevel;
  structuresCompared: [string, string, ...string[]];
  summary: string;
  /** [structure, meaningNuance, timelineOrRule, example] */
  rows: Array<[string, string, string, string]>;
  guide: string[];
  drill: [string, string[], string, string, string, string, string, string, string];
}

export function buildGrammarComparisonList(seeds: ComparisonSeed[]): GrammarComparisonItem[] {
  return seeds.map((s) => {
    const id = `gcmp-${s.id}`;
    const [p1, opts1, ans1, exp1, expVi1, p2, fix2, exp2, expVi2] = s.drill;
    return {
      id,
      title: s.title,
      cefrLevel: s.cefr,
      structuresCompared: s.structuresCompared,
      coreContrastSummary: s.summary,
      sideBySide: s.rows.map(([structure, meaningNuance, timelineOrRule, example]) => ({
        structure,
        meaningNuance,
        timelineOrRule,
        example,
      })),
      decisionGuide: s.guide,
      exercises: [
        {
          id: `${id}-q1`,
          lessonId: id,
          type: 'multiple_choice',
          instruction: `Compare ${s.structuresCompared.join(' vs ')} accurately.`,
          prompt: p1,
          options: opts1,
          correctAnswer: ans1,
          explanation: exp1,
          explanationVi: expVi1,
          difficulty: 2,
          skills: ['grammar'],
          xpReward: 10,
          relatedKnowledgeId: id,
          reviewRecommendation: `Review contrast: ${s.title}`,
        },
        {
          id: `${id}-q2`,
          lessonId: id,
          type: 'error_correction',
          instruction: `Correct the structural mix-up (${s.title}).`,
          prompt: p2,
          correctAnswer: fix2,
          explanation: exp2,
          explanationVi: expVi2,
          difficulty: 2,
          skills: ['grammar'],
          xpReward: 12,
          relatedKnowledgeId: id,
          reviewRecommendation: `Compare decision cues for ${s.title}`,
        },
      ],
    };
  });
}
