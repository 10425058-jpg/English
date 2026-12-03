import type {
  CEFRLevel,
  Exercise,
  ExtendedSkillDomain,
  KnowledgeComponent,
  SkillTag,
} from '@english-quest/shared';

export const KNOWLEDGE_TAXONOMY_VERSION = '1.0.0';

export const KNOWLEDGE_COMPONENTS: KnowledgeComponent[] = [
  // ROOT
  {
    id: 'kc-english',
    title: 'English Language System',
    titleVi: 'Hệ thống Tiếng Anh Tổng quát',
    category: 'communication',
    parentId: null,
    prerequisiteIds: [],
    skillDomains: ['vocabulary', 'grammar', 'listening', 'speaking', 'reading', 'writing', 'pronunciation', 'communication'],
    defaultDifficulty: 1,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_comprehension'],
    contentRefPrefixes: [],
    theoryRoute: '/learn',
    practiceRoute: '/learn',
    description: 'Top-level English language curriculum hierarchy spanning productive, receptive, and structural subskills.',
  },

  // ================= VOCABULARY =================
  {
    id: 'kc-vocab',
    title: 'Vocabulary & Lexical Mastery',
    titleVi: 'Từ vựng & Hệ thống Diễn đạt',
    category: 'vocabulary',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['vocabulary'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_recall'],
    contentRefPrefixes: ['va1', 'va2', 'vb1', 'vb2', 'vc1', 'vc2', 'voc-'],
    theoryRoute: '/vocabulary',
    practiceRoute: '/vocabulary',
    description: 'Core headwords, word meaning, multiword expressions, collocations, morphology, and lexical accuracy.',
  },
  {
    id: 'kc-vocab-meaning',
    title: 'Core Word Meaning & Polysemy',
    titleVi: 'Nghĩa cốt lõi & Đa nghĩa từ vựng',
    category: 'vocabulary',
    parentId: 'kc-vocab',
    prerequisiteIds: [],
    skillDomains: ['vocabulary', 'reading'],
    defaultDifficulty: 1,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_recall'],
    contentRefPrefixes: ['va1', 'va2', 'vb1', 'vb2', 'vc1', 'vc2', 'voc-'],
    theoryRoute: '/vocabulary',
    practiceRoute: '/vocabulary?tab=flashcards',
    description: 'Form-meaning connections, bilingual equivalents, and secondary contextual senses.',
  },
  {
    id: 'kc-vocab-collocations',
    title: 'Collocations & Multiword Chunks',
    titleVi: 'Cụm từ cố định & Ngôn ngữ tự nhiên',
    category: 'vocabulary',
    parentId: 'kc-vocab',
    prerequisiteIds: ['kc-vocab-meaning'],
    skillDomains: ['vocabulary', 'writing', 'speaking'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_error_correction'],
    contentRefPrefixes: ['col-', 'idm-', 'pv-', 'exp-'],
    theoryRoute: '/vocabulary?tab=expressions&section=collocations',
    practiceRoute: '/vocabulary?tab=expressions&section=drills',
    description: 'Natural verb+noun, adjective+noun, adverb+adj partnerships, phrasal verbs, and idiomatic expressions.',
  },
  {
    id: 'kc-vocab-word-formation',
    title: 'Word Families, Prefixes & Suffixes',
    titleVi: 'Họ từ, Tiền tố & Hậu tố',
    category: 'vocabulary',
    parentId: 'kc-vocab',
    prerequisiteIds: ['kc-vocab-meaning'],
    skillDomains: ['vocabulary', 'grammar', 'writing'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A2', 'C2'],
    assessmentMethods: ['objective_recall', 'objective_transformation'],
    contentRefPrefixes: ['wf-', 'morph-'],
    theoryRoute: '/vocabulary?tab=word_building&section=families',
    practiceRoute: '/vocabulary?tab=word_building&section=drills',
    description: 'Parts-of-speech shifts across root families, affixes, stress shifts, and syntactic slots.',
  },
  {
    id: 'kc-vocab-contextual-usage',
    title: 'Contextual Lexical Precision & Confused Words',
    titleVi: 'Độ chính xác ngữ cảnh & Từ dễ nhầm',
    category: 'vocabulary',
    parentId: 'kc-vocab',
    prerequisiteIds: ['kc-vocab-meaning'],
    skillDomains: ['vocabulary', 'reading', 'writing'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['A2', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_error_correction'],
    contentRefPrefixes: ['cw-'],
    theoryRoute: '/vocabulary?tab=word_building&section=confused',
    practiceRoute: '/vocabulary?tab=word_building&section=drills',
    description: 'Resolving false friends, semantic near-synonyms, and Vietnamese-to-English lexical traps.',
  },

  // ================= GRAMMAR =================
  {
    id: 'kc-grammar',
    title: 'Grammar & Syntactic Control',
    titleVi: 'Ngữ pháp & Cấu trúc Câu',
    category: 'grammar',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['grammar', 'writing'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_error_correction', 'objective_transformation'],
    contentRefPrefixes: ['gram-', 'ex-bank-'],
    theoryRoute: '/grammar',
    practiceRoute: '/grammar?tab=drills',
    description: 'Tense/aspect systems, modality, clauses, prepositions, register shifts, and sentence architecture.',
  },
  {
    id: 'kc-grammar-tenses',
    title: 'Tenses & Aspectual Time Frames',
    titleVi: 'Các thì & Hệ thống Thời-Thể',
    category: 'grammar',
    parentId: 'kc-grammar',
    prerequisiteIds: [],
    skillDomains: ['grammar', 'writing', 'speaking'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C1'],
    assessmentMethods: ['objective_recognition', 'objective_error_correction', 'objective_transformation'],
    contentRefPrefixes: ['gram-a1-present', 'gram-a2-past', 'gram-b1-present-perfect', 'gram-b2-future-perfect'],
    theoryRoute: '/grammar',
    practiceRoute: '/grammar?tab=comparisons',
    description: 'Simple, continuous, and perfect time forms distinguishing finished events, routines, and ongoing relevance.',
  },
  {
    id: 'kc-grammar-perfect-vs-past',
    title: 'Present Perfect vs. Past Simple Contrast',
    titleVi: 'Phân biệt Hiện tại Hoàn thành & Quá khứ Đơn',
    category: 'grammar',
    parentId: 'kc-grammar-tenses',
    prerequisiteIds: ['kc-grammar-tenses'],
    skillDomains: ['grammar', 'writing'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['A2', 'B2'],
    assessmentMethods: ['objective_error_correction', 'objective_recognition'],
    contentRefPrefixes: ['gram-b1-', 'cmp-'],
    theoryRoute: '/grammar?tab=comparisons&q=Present%20Perfect',
    practiceRoute: '/grammar?tab=comparisons',
    description: 'Finished past anchors ("yesterday / in 2020") vs. ongoing state or unspecified life experience.',
  },
  {
    id: 'kc-grammar-modality',
    title: 'Modal Verbs, Advice, Deduction & Hedging',
    titleVi: 'Động từ khuyết thiếu & Suy đoán',
    category: 'grammar',
    parentId: 'kc-grammar',
    prerequisiteIds: ['kc-grammar-tenses'],
    skillDomains: ['grammar', 'speaking', 'writing'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A2', 'C2'],
    assessmentMethods: ['objective_recognition', 'objective_transformation'],
    contentRefPrefixes: ['gram-b1-modals', 'gram-b2-modal'],
    theoryRoute: '/grammar?q=Modal',
    practiceRoute: '/grammar?tab=drills',
    description: 'Obligation, polite requests, probability deductions (must/might/can’t have), and academic hedging.',
  },
  {
    id: 'kc-grammar-clauses',
    title: 'Relative, Noun, Adverbial & Conditional Clauses',
    titleVi: 'Mệnh đề Quan hệ, Danh ngữ & Điều kiện',
    category: 'grammar',
    parentId: 'kc-grammar',
    prerequisiteIds: ['kc-grammar-tenses'],
    skillDomains: ['grammar', 'reading', 'writing'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['objective_transformation', 'objective_error_correction'],
    contentRefPrefixes: ['gram-b1-relative', 'gram-b2-conditionals', 'gram-b2-mixed'],
    theoryRoute: '/grammar?q=Clause',
    practiceRoute: '/grammar?tab=comparisons',
    description: 'Defining/non-defining relative clauses, hypothetical conditionals (Types 1–3 & mixed), and subordination.',
  },
  {
    id: 'kc-grammar-articles-preps',
    title: 'Articles, Determiners & Prepositional Control',
    titleVi: 'Mạo từ, Hạn định từ & Giới từ',
    category: 'grammar',
    parentId: 'kc-grammar',
    prerequisiteIds: [],
    skillDomains: ['grammar', 'writing'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C1'],
    assessmentMethods: ['objective_error_correction', 'objective_recognition'],
    contentRefPrefixes: ['gram-a1-articles', 'gram-a1-prepositions'],
    theoryRoute: '/grammar?q=Articles',
    practiceRoute: '/grammar?tab=drills',
    description: 'Countability, a/an/the/zero article accuracy, and high-frequency time/place/partner prepositions.',
  },
  {
    id: 'kc-grammar-advanced-structures',
    title: 'Inversion, Clefting, Participles & Subjunctives',
    titleVi: 'Đảo ngữ, Câu chẻ & Giả định thức C1–C2',
    category: 'grammar',
    parentId: 'kc-grammar',
    prerequisiteIds: ['kc-grammar-clauses', 'kc-grammar-modality'],
    skillDomains: ['grammar', 'writing', 'reading'],
    defaultDifficulty: 6,
    recommendedCefrRange: ['C1', 'C2'],
    assessmentMethods: ['objective_transformation', 'objective_error_correction'],
    contentRefPrefixes: ['gram-c1-', 'gram-c2-'],
    theoryRoute: '/grammar',
    practiceRoute: '/grammar?tab=comparisons',
    description: 'Negative inversion, reduced participle clauses, cleft focus, and formal register shifts.',
  },

  // ================= LISTENING =================
  {
    id: 'kc-listening',
    title: 'Listening Comprehension & Auditory Processing',
    titleVi: 'Nghe hiểu & Xử lý Âm thanh',
    category: 'listening',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['listening'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_comprehension', 'listening_dictation'],
    contentRefPrefixes: ['lis-', 'xlm2-', 'il-'],
    theoryRoute: '/listening',
    practiceRoute: '/listening',
    description: 'Comprehending gist, specific details, speaker stance, connected speech, and spoken distractors.',
  },
  {
    id: 'kc-listening-main-idea',
    title: 'Listening Gist & Purpose Identification',
    titleVi: 'Nghe ý chính & Mục đích giao tiếp',
    category: 'listening',
    parentId: 'kc-listening',
    prerequisiteIds: [],
    skillDomains: ['listening'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['lis-'],
    theoryRoute: '/listening',
    practiceRoute: '/listening',
    description: 'Identifying primary topic, speaker objective, and core summary across dialogues and talks.',
  },
  {
    id: 'kc-listening-specific-detail',
    title: 'Specific Details, Numbers & Distractor Resistance',
    titleVi: 'Nghe chi tiết cụ thể & Tránh bẫy đổi ý',
    category: 'listening',
    parentId: 'kc-listening',
    prerequisiteIds: ['kc-listening-main-idea'],
    skillDomains: ['listening'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['A2', 'C2'],
    assessmentMethods: ['objective_comprehension', 'listening_dictation'],
    contentRefPrefixes: ['il-', 'xlm2-'],
    theoryRoute: '/listening',
    practiceRoute: '/ielts',
    description: 'Tracking exact prices, dates, corrections, and self-repairing distractors in real speech.',
  },
  {
    id: 'kc-listening-inference',
    title: 'Speaker Attitude, Irony & Implied Meaning',
    titleVi: 'Suy luận thái độ & Hàm ý người nói',
    category: 'listening',
    parentId: 'kc-listening',
    prerequisiteIds: ['kc-listening-specific-detail'],
    skillDomains: ['listening'],
    defaultDifficulty: 5,
    recommendedCefrRange: ['B2', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['lis-m2-b2', 'lis-m2-c1', 'lis-m2-c2'],
    theoryRoute: '/listening',
    practiceRoute: '/listening',
    description: 'Detecting hesitation, hedged disagreement, concessions, and implicit stance cues.',
  },
  {
    id: 'kc-listening-connected-speech',
    title: 'Connected Speech, Linking & Dictation Spelling',
    titleVi: 'Nối âm tự nhiên & Chính tả khi nghe',
    category: 'listening',
    parentId: 'kc-listening',
    prerequisiteIds: ['kc-listening-main-idea'],
    skillDomains: ['listening', 'pronunciation'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['A2', 'C2'],
    assessmentMethods: ['listening_dictation', 'objective_recognition'],
    contentRefPrefixes: ['pro-', 'shd-'],
    theoryRoute: '/speaking',
    practiceRoute: '/listening',
    description: 'Parsing reductions, linking, weak forms, and spelling multi-syllable words under spoken pace.',
  },

  // ================= READING =================
  {
    id: 'kc-reading',
    title: 'Reading Comprehension & Critical Literacy',
    titleVi: 'Đọc hiểu & Tư duy Phản biện Văn bản',
    category: 'reading',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['reading'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['rd-', 'xrm2-', 'ir-'],
    theoryRoute: '/reading',
    practiceRoute: '/reading',
    description: 'Skimming structure, scanning evidence, paraphrase mapping, and critical evaluation.',
  },
  {
    id: 'kc-reading-skimming',
    title: 'Skimming & Main Idea / Heading Mapping',
    titleVi: 'Đọc lướt ý chính & Nối tiêu đề',
    category: 'reading',
    parentId: 'kc-reading',
    prerequisiteIds: [],
    skillDomains: ['reading'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['rd-', 'ir-'],
    theoryRoute: '/reading',
    practiceRoute: '/reading',
    description: 'Synthesizing paragraph function and distinguishing main claims from supporting examples.',
  },
  {
    id: 'kc-reading-scanning',
    title: 'Scanning Facts, Paraphrases & Completion',
    titleVi: 'Đọc quét chi tiết & Ánh xạ diễn đạt tương đương',
    category: 'reading',
    parentId: 'kc-reading',
    prerequisiteIds: ['kc-reading-skimming'],
    skillDomains: ['reading', 'vocabulary'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['rd-', 'ir-'],
    theoryRoute: '/reading',
    practiceRoute: '/reading',
    description: 'Locating factual anchors and matching synonymous reformulations in passages.',
  },
  {
    id: 'kc-reading-critical',
    title: 'Inference & Evidence Verification (TFNG / YNNG)',
    titleVi: 'Suy luận & Đối chiếu Bằng chứng (True / False / Not Given)',
    category: 'reading',
    parentId: 'kc-reading',
    prerequisiteIds: ['kc-reading-scanning'],
    skillDomains: ['reading'],
    defaultDifficulty: 5,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['objective_comprehension'],
    contentRefPrefixes: ['rd-', 'ir-'],
    theoryRoute: '/ielts',
    practiceRoute: '/ielts',
    description: 'Separating contradicted statements (False/No) from unstated claims (Not Given) and writer tone.',
  },

  // ================= WRITING =================
  {
    id: 'kc-writing',
    title: 'Structured Writing & Academic Composition',
    titleVi: 'Kỹ năng Viết & Diễn đạt Học thuật',
    category: 'writing',
    parentId: 'kc-english',
    prerequisiteIds: ['kc-grammar'],
    skillDomains: ['writing', 'grammar'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_error_correction', 'productive_self_rubric', 'productive_teacher_review'],
    contentRefPrefixes: ['wrt-', 'xwm2-', 'iw-'],
    theoryRoute: '/writing',
    practiceRoute: '/writing',
    description: 'Sentence accuracy, cohesive paragraph development, argumentation, and genre control.',
  },
  {
    id: 'kc-writing-sentence-craft',
    title: 'Sentence Construction & Error Editing',
    titleVi: 'Xây dựng Câu & Biên tập Lỗi',
    category: 'writing',
    parentId: 'kc-writing',
    prerequisiteIds: ['kc-grammar-tenses'],
    skillDomains: ['writing', 'grammar'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C1'],
    assessmentMethods: ['objective_error_correction', 'objective_transformation'],
    contentRefPrefixes: ['wrt-m2-a1', 'wrt-m2-a2', 'xwm2-'],
    theoryRoute: '/writing',
    practiceRoute: '/writing',
    description: 'Eliminating comma splices, fragments, subject-verb mismatches, and clunky word order.',
  },
  {
    id: 'kc-writing-cohesion',
    title: 'Paragraph Flow, Cohesion & Register Control',
    titleVi: 'Mạch lạc Đoạn văn & Kiểm soát Văn phong',
    category: 'writing',
    parentId: 'kc-writing',
    prerequisiteIds: ['kc-writing-sentence-craft'],
    skillDomains: ['writing', 'communication'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['objective_transformation', 'productive_self_rubric', 'productive_teacher_review'],
    contentRefPrefixes: ['reg-', 'wrt-m2-b1', 'wrt-m2-b2'],
    theoryRoute: '/grammar?tab=register',
    practiceRoute: '/writing',
    description: 'Logical topic sentences, reference chains, concession signals, and formal vs. casual register shifts.',
  },
  {
    id: 'kc-writing-argumentation',
    title: 'Analytical Argumentation & IELTS Essays',
    titleVi: 'Lập luận Phân tích & Luận IELTS',
    category: 'writing',
    parentId: 'kc-writing',
    prerequisiteIds: ['kc-writing-cohesion'],
    skillDomains: ['writing'],
    defaultDifficulty: 6,
    recommendedCefrRange: ['B2', 'C2'],
    assessmentMethods: ['productive_self_rubric', 'productive_teacher_review'],
    contentRefPrefixes: ['wrt-m2-c1', 'wrt-m2-c2', 'iw-'],
    theoryRoute: '/ielts',
    practiceRoute: '/writing',
    description: 'Developing balanced claims, nuanced concessions, and synthesis memos (unassessed for bands offline unless externally graded).',
  },

  // ================= SPEAKING & PRONUNCIATION & COMMUNICATION =================
  {
    id: 'kc-speaking',
    title: 'Spoken Production, Fluency & Pragmatics',
    titleVi: 'Kỹ năng Nói & Giao tiếp Ứng biến',
    category: 'speaking',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['speaking', 'communication'],
    defaultDifficulty: 2,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['productive_self_rubric', 'productive_teacher_review', 'completion_engagement'],
    contentRefPrefixes: ['spk-', 'is-', 'conv-', 'tie-'],
    theoryRoute: '/speaking',
    practiceRoute: '/speaking',
    description: 'Fluency, idea structuring, communication repair, shadowing, and direct think-in-English retrieval.',
  },
  {
    id: 'kc-speaking-fluency',
    title: 'Fluency, Pace & Anti-Translation Retrieval',
    titleVi: 'Độ trôi chảy & Tư duy Trực tiếp',
    category: 'speaking',
    parentId: 'kc-speaking',
    prerequisiteIds: [],
    skillDomains: ['speaking', 'communication'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['productive_self_rubric', 'completion_engagement'],
    contentRefPrefixes: ['shd-', 'tie-', 'spk-'],
    theoryRoute: '/speaking',
    practiceRoute: '/speaking',
    description: 'Sustaining spoken turns smoothly using chunking, starter frames, and circumlocution without word-by-word translation.',
  },
  {
    id: 'kc-speaking-ideas',
    title: 'Idea Development & Extended Discourse',
    titleVi: 'Phát triển Ý & Lập luận Khi nói',
    category: 'speaking',
    parentId: 'kc-speaking',
    prerequisiteIds: ['kc-speaking-fluency'],
    skillDomains: ['speaking'],
    defaultDifficulty: 4,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['productive_self_rubric', 'productive_teacher_review'],
    contentRefPrefixes: ['spk-', 'is-'],
    theoryRoute: '/speaking',
    practiceRoute: '/speaking',
    description: 'Extending spontaneous responses cleanly with concrete examples, contrasts, and personal framing (self/teacher reviewed).',
  },
  {
    id: 'kc-pronunciation',
    title: 'Phonetics, Stress, Consonants & Intonation',
    titleVi: 'Phát âm, Trọng âm & Ngữ điệu',
    category: 'pronunciation',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['pronunciation', 'listening', 'speaking'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'listening_dictation', 'completion_engagement'],
    contentRefPrefixes: ['pro-'],
    theoryRoute: '/speaking',
    practiceRoute: '/speaking',
    description: 'Auditory discrimination of minimal pairs, final consonants, word/sentence stress, and intonation contours.',
  },
  {
    id: 'kc-communication',
    title: 'Practical Communication & Register Awareness',
    titleVi: 'Giao tiếp Thực tế & Chuyển đổi Văn phong',
    category: 'communication',
    parentId: 'kc-english',
    prerequisiteIds: [],
    skillDomains: ['communication', 'speaking', 'writing'],
    defaultDifficulty: 3,
    recommendedCefrRange: ['A1', 'C2'],
    assessmentMethods: ['objective_recognition', 'productive_self_rubric', 'completion_engagement'],
    contentRefPrefixes: ['conv-', 'exp-', 'reg-'],
    theoryRoute: '/vocabulary?tab=expressions&section=functions',
    practiceRoute: '/speaking',
    description: 'Navigating everyday dialogues, workplace negotiations, diplomatic softening, and register selection.',
  },

  // ================= IELTS QUESTION-TYPE SUBSKILLS =================
  {
    id: 'kc-ielts',
    title: 'IELTS Examination Strategies & Formats',
    titleVi: 'Chiến lược & Định dạng IELTS',
    category: 'ielts',
    parentId: 'kc-english',
    prerequisiteIds: ['kc-reading', 'kc-listening'],
    skillDomains: ['listening', 'reading', 'writing', 'speaking'],
    defaultDifficulty: 5,
    recommendedCefrRange: ['B1', 'C2'],
    assessmentMethods: ['objective_comprehension', 'productive_self_rubric', 'productive_teacher_review'],
    contentRefPrefixes: ['ielts-', 'il-', 'ir-', 'iw-', 'is-', 'ist-'],
    theoryRoute: '/ielts',
    practiceRoute: '/ielts',
    description: 'Targeted Academic & General Training task mechanics, timing awareness, and trap avoidance.',
  },
];

export const KNOWLEDGE_COMPONENT_BY_ID: Record<string, KnowledgeComponent> = Object.fromEntries(
  KNOWLEDGE_COMPONENTS.map((kc) => [kc.id, kc]),
);

/**
 * Validates taxonomy structural integrity: unique IDs, valid parents, valid prerequisites,
 * and acyclic prerequisite graph (no circular dependencies).
 */
export function validateKnowledgeTaxonomy(
  components: KnowledgeComponent[] = KNOWLEDGE_COMPONENTS,
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const byId = new Map<string, KnowledgeComponent>();

  for (const kc of components) {
    if (byId.has(kc.id)) errors.push(`Duplicate KC ID: ${kc.id}`);
    byId.set(kc.id, kc);
    if (!kc.title.trim() || !kc.titleVi.trim()) errors.push(`Empty title in KC: ${kc.id}`);
    if (kc.skillDomains.length === 0) errors.push(`KC ${kc.id} missing skillDomains`);
    if (kc.assessmentMethods.length === 0) errors.push(`KC ${kc.id} missing assessmentMethods`);
  }

  for (const kc of components) {
    if (kc.parentId !== null && !byId.has(kc.parentId)) {
      errors.push(`KC ${kc.id} references unknown parentId: ${kc.parentId}`);
    }
    for (const pre of kc.prerequisiteIds) {
      if (!byId.has(pre)) errors.push(`KC ${kc.id} references unknown prerequisiteId: ${pre}`);
      if (pre === kc.id) errors.push(`KC ${kc.id} cannot depend on itself`);
    }
  }

  // Detect cycles in parent + prerequisite edges
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const hasCycle = (id: string): boolean => {
    if (visited.has(id)) return false;
    if (visiting.has(id)) return true;
    visiting.add(id);
    const node = byId.get(id);
    if (node) {
      for (const dep of node.prerequisiteIds) {
        if (hasCycle(dep)) return true;
      }
    }
    visiting.delete(id);
    visited.add(id);
    return false;
  };
  for (const kc of components) {
    if (hasCycle(kc.id)) {
      errors.push(`Prerequisite cycle detected involving KC: ${kc.id}`);
      break;
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Maps an existing Exercise (without modifying source content) to high-confidence Knowledge Component IDs.
 * Intentionally avoids fabricating fine-grained tags when metadata does not support them cleanly.
 */
export function resolveKCsForExercise(
  exercise: Exercise,
  context?: {
    unitTopicTags?: string[];
    lessonGrammarIds?: string[];
    questionStyle?: string;
    category?: string;
  },
): string[] {
  const kcs = new Set<string>();
  const ref = exercise.relatedKnowledgeId ?? '';
  const lid = exercise.lessonId ?? '';
  const style = (context?.questionStyle ?? '').toLowerCase();
  const promptLower = exercise.prompt.toLowerCase();

  // Direct ID-based resolution (Batch 4A–4D & Bank & Grammar Academy)
  if (ref.startsWith('wf-') || lid.startsWith('wf-') || ref.startsWith('morph-')) {
    kcs.add('kc-vocab-word-formation');
  } else if (ref.startsWith('cw-') || lid.startsWith('cw-')) {
    kcs.add('kc-vocab-contextual-usage');
  } else if (ref.startsWith('col-') || lid.startsWith('exp-col') || ref.startsWith('idm-') || ref.startsWith('pv-')) {
    kcs.add('kc-vocab-collocations');
  } else if (ref.startsWith('reg-') || lid.startsWith('reg-')) {
    kcs.add('kc-writing-cohesion');
    kcs.add('kc-communication');
  } else if (ref.startsWith('cmp-') || lid.startsWith('cmp-')) {
    kcs.add(promptLower.includes('perfect') || promptLower.includes('since') ? 'kc-grammar-perfect-vs-past' : 'kc-grammar-tenses');
  } else if (ref.startsWith('gram-') || lid.startsWith('gram-')) {
    const joined = `${ref} ${lid} ${promptLower}`;
    if (joined.includes('perfect')) kcs.add('kc-grammar-perfect-vs-past');
    else if (joined.includes('tense') || joined.includes('past') || joined.includes('future') || joined.includes('continuous')) {
      kcs.add('kc-grammar-tenses');
    } else if (joined.includes('modal') || joined.includes('should') || joined.includes('might')) {
      kcs.add('kc-grammar-modality');
    } else if (joined.includes('relative') || joined.includes('conditional') || joined.includes('clause')) {
      kcs.add('kc-grammar-clauses');
    } else if (joined.includes('article') || joined.includes('preposition') || joined.includes('determiner')) {
      kcs.add('kc-grammar-articles-preps');
    } else if (joined.includes('inversion') || joined.includes('subjunctive') || joined.includes('c1-') || joined.includes('c2-')) {
      kcs.add('kc-grammar-advanced-structures');
    } else {
      kcs.add('kc-grammar');
    }
  } else if (/^(va|vb|vc|voc-)/.test(ref)) {
    kcs.add(exercise.type === 'collocation_selection' ? 'kc-vocab-collocations' : 'kc-vocab-meaning');
  }

  // Question-style and exercise-type resolution (Reading / Listening / Pronunciation / IELTS)
  if (style === 'true_false_not_given' || promptLower.includes('true, false, or not given')) {
    kcs.add('kc-reading-critical');
    kcs.add('kc-ielts');
  } else if (style === 'matching_headings') {
    kcs.add('kc-reading-skimming');
    kcs.add('kc-ielts');
  } else if (style === 'inference') {
    kcs.add(exercise.skills.includes('listening') ? 'kc-listening-inference' : 'kc-reading-critical');
  } else if (style === 'main_idea') {
    kcs.add(exercise.skills.includes('listening') ? 'kc-listening-main-idea' : 'kc-reading-skimming');
  } else if (style === 'sentence_completion' || style === 'summary_completion') {
    kcs.add('kc-reading-scanning');
  }

  if (exercise.type === 'dictation') {
    kcs.add('kc-listening-connected-speech');
  } else if (exercise.type === 'audio_recognition') {
    kcs.add('kc-listening-specific-detail');
  } else if (exercise.type === 'pronunciation_discrimination') {
    kcs.add('kc-pronunciation');
  } else if (exercise.type === 'error_correction' || exercise.type === 'error_identification') {
    if (kcs.size === 0) kcs.add('kc-writing-sentence-craft');
  } else if (exercise.type === 'collocation_selection') {
    kcs.add('kc-vocab-collocations');
  }

  // Lesson grammar links fallback (e.g., M3 exercises without item-level relatedKnowledgeId)
  if (kcs.size === 0 && context?.lessonGrammarIds && context.lessonGrammarIds.length > 0) {
    kcs.add('kc-grammar');
  }

  // Conservative skill fallback ONLY if nothing more specific matched cleanly
  if (kcs.size === 0) {
    for (const sk of exercise.skills) {
      if (sk === 'vocabulary') kcs.add('kc-vocab-meaning');
      else if (sk === 'grammar') kcs.add('kc-grammar');
      else if (sk === 'listening') kcs.add('kc-listening-main-idea');
      else if (sk === 'reading') kcs.add('kc-reading-scanning');
      else if (sk === 'writing') kcs.add('kc-writing-sentence-craft');
      else if (sk === 'speaking') kcs.add('kc-speaking-fluency');
    }
  }

  return Array.from(kcs);
}

export function mapRawCefrAndExerciseDifficulty(
  cefr: CEFRLevel | undefined,
  exerciseDifficulty: 1 | 2 | 3 = 2,
): 1 | 2 | 3 | 4 | 5 | 6 | 7 {
  const cefrBase: Record<CEFRLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  const base = cefr ? cefrBase[cefr] : 2;
  const shift = exerciseDifficulty === 3 ? 1 : exerciseDifficulty === 1 && base > 1 ? -1 : 0;
  const raw = Math.min(7, Math.max(1, base + shift));
  return raw as 1 | 2 | 3 | 4 | 5 | 6 | 7;
}

export function mapSkillTagToExtended(skill: SkillTag): ExtendedSkillDomain {
  return skill;
}
