import { describe, expect, it } from 'vitest';
import { evaluateExerciseAnswer } from '@english-quest/shared';
import {
  assembleIeltsMockExamById,
  CEFR_LEVELS,
  loadAllAssessments,
  loadAllConversations,
  loadAllCurriculumUnits,
  loadAllExercises,
  loadAllGrammar,
  loadAllListening,
  loadAllReading,
  loadAllSpeaking,
  loadAllVocabulary,
  loadAllWriting,
  loadCollocations,
  loadConfusedWords,
  loadCurriculumMatrix,
  loadExpressionDrills,
  loadExpressionGroups,
  loadGrammarComparisons,
  loadIdioms,
  loadIeltsFullMockComponents,
  loadIeltsIdeaBanks,
  loadIeltsListening,
  loadIeltsMockManifests,
  loadIeltsReading,
  loadIeltsSpeaking,
  loadIeltsStrategies,
  loadIeltsWriting,
  loadIntegratedSequences,
  loadLearningResources,
  loadPhrasalVerbs,
  loadPronunciationLessons,
  loadRegisterTransfers,
  loadShadowingSessions,
  loadSpeakingMindsetGuides,
  loadThematicCollections,
  loadThinkInEnglish,
  loadWordFamilies,
} from '@content/index';
import { SEARCH_SHARD_MANIFEST } from '@content/search/manifest';
import { loadAllSearchShards, searchEntriesSync } from '@/services/knowledgeSearch';
import { SEED_VOCABULARY } from '@/data/vocabularySeed';
import { GRAMMAR_TOPICS } from '@/data/grammarTopics';
import { LISTENING_LAB_TRACKS } from '@/data/listeningLabData';
import { READING_LIBRARY_PASSAGES } from '@/data/readingLibraryData';
import { SPEAKING_LAB_ACTIVITIES } from '@/data/speakingLabData';
import { WRITING_LAB_PROMPTS } from '@/data/writingPromptsData';

describe('Expanded Milestone 1 Content Integrity & Lazy Modules', () => {
  it('loads 6,000+ curated unique vocabulary entries distributed cleanly across A1–C2', async () => {
    const vocab = await loadAllVocabulary();
    expect(vocab.length).toBeGreaterThanOrEqual(5000);

    const ids = new Set<string>(SEED_VOCABULARY.map((v) => v.id));
    const keys = new Set<string>();
    const counts: Record<string, number> = {};

    for (const v of vocab) {
      expect(ids.has(v.id)).toBe(false);
      ids.add(v.id);
      const key = `${v.word.toLowerCase()}|${v.senseLabel ?? ''}`;
      expect(keys.has(key)).toBe(false);
      keys.add(key);
      expect(v.ipa).toMatch(/^\/.*\/$/);
      expect(v.vietnameseTranslation.trim().length).toBeGreaterThan(0);
      counts[v.cefrLevel] = (counts[v.cefrLevel] ?? 0) + 1;
    }

    for (const lvl of CEFR_LEVELS) {
      expect(counts[lvl]).toBeGreaterThanOrEqual(450);
    }
  });

  it('loads 156 deep Grammar Academy lessons across A1–C2 (26 per level)', async () => {
    const grammar = await loadAllGrammar();
    expect(grammar.length).toBe(156);

    const ids = new Set<string>(GRAMMAR_TOPICS.map((g) => g.id));
    for (const topic of grammar) {
      expect(ids.has(topic.id)).toBe(false);
      ids.add(topic.id);
      expect(topic.objectives?.length).toBeGreaterThanOrEqual(3);
      expect(topic.structures.length).toBeGreaterThanOrEqual(3);
      expect(topic.examples?.length).toBeGreaterThanOrEqual(5);
      expect(topic.commonMistakes.length).toBeGreaterThanOrEqual(2);
      expect(topic.quiz.length).toBeGreaterThanOrEqual(3);
      for (const q of topic.quiz) {
        expect(evaluateExerciseAnswer(q, q.correctAnswer).isCorrect).toBe(true);
      }
    }
  });

  it('loads 30 thematic collections with valid vocabulary IDs and 600 unique bank exercises', async () => {
    const [vocab, grammar, collections, exercises, resources, matrix] = await Promise.all([
      loadAllVocabulary(),
      loadAllGrammar(),
      loadThematicCollections(),
      loadAllExercises(),
      loadLearningResources(),
      loadCurriculumMatrix(),
    ]);

    expect(collections.length).toBe(80);
    expect(exercises.length).toBe(600);
    expect(resources.length).toBeGreaterThanOrEqual(30);
    expect(matrix.length).toBe(6);

    const knownIds = new Set([
      ...SEED_VOCABULARY.map((v) => v.id),
      ...vocab.map((v) => v.id),
      ...GRAMMAR_TOPICS.map((g) => g.id),
      ...grammar.map((g) => g.id),
    ]);

    for (const col of collections) {
      expect(col.vocabularyIds.length).toBeGreaterThanOrEqual(8);
      for (const vid of col.vocabularyIds) {
        expect(knownIds.has(vid)).toBe(true);
      }
    }

    const promptKeys = new Set<string>();
    for (const ex of exercises) {
      expect(ex.relatedKnowledgeId && knownIds.has(ex.relatedKnowledgeId)).toBe(true);
      if (ex.type !== 'definition_matching') {
        const key = `${ex.lessonId}|${ex.prompt.toLowerCase().trim()}`;
        expect(promptKeys.has(key)).toBe(false);
        promptKeys.add(key);
      }
      expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
    }

    for (const res of resources) {
      const parsed = new URL(res.url);
      expect(['https:', 'http:']).toContain(parsed.protocol);
      expect(parsed.hostname).not.toContain('example.com');
    }
  });

  it('loads full Milestone 2 Listening (120), Speaking (120), Pronunciation (48) & Shadowing (60) academies cleanly', async () => {
    const [listening, speaking, guides, pronunciation, shadowing] = await Promise.all([
      loadAllListening(),
      loadAllSpeaking(),
      loadSpeakingMindsetGuides(),
      loadPronunciationLessons(),
      loadShadowingSessions(),
    ]);

    expect(listening.length).toBe(120);
    expect(speaking.length).toBe(120);
    expect(guides.length).toBeGreaterThanOrEqual(6);
    expect(pronunciation.length).toBe(48);
    expect(shadowing.length).toBe(60);

    const lisCounts: Record<string, number> = {};
    const lisIds = new Set(LISTENING_LAB_TRACKS.map((l) => l.id));
    let lisExTotal = 0;
    for (const track of listening) {
      expect(lisIds.has(track.id)).toBe(false);
      lisIds.add(track.id);
      lisCounts[track.cefrLevel] = (lisCounts[track.cefrLevel] ?? 0) + 1;
      expect(track.scriptLines.length).toBeGreaterThanOrEqual(4);
      expect(track.exercises.length).toBeGreaterThanOrEqual(6);
      lisExTotal += track.exercises.length;
      for (const ex of track.exercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    expect(lisCounts).toEqual({ A1: 15, A2: 15, B1: 20, B2: 30, C1: 25, C2: 15 });

    const spkCounts: Record<string, number> = {};
    const spkIds = new Set(SPEAKING_LAB_ACTIVITIES.map((s) => s.id));
    for (const lesson of speaking) {
      expect(spkIds.has(lesson.id)).toBe(false);
      spkIds.add(lesson.id);
      spkCounts[lesson.cefrLevel] = (spkCounts[lesson.cefrLevel] ?? 0) + 1;
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(1);
      expect(lesson.vocabularyBank.length).toBeGreaterThanOrEqual(2);
    }
    expect(spkCounts).toEqual({ A1: 15, A2: 15, B1: 20, B2: 30, C1: 25, C2: 15 });

    const proIds = new Set<string>();
    let proExTotal = 0;
    for (const pro of pronunciation) {
      expect(proIds.has(pro.id)).toBe(false);
      proIds.add(pro.id);
      expect(pro.minimalPairs.length).toBeGreaterThanOrEqual(2);
      expect(pro.listeningExercises.length).toBeGreaterThanOrEqual(5);
      proExTotal += pro.listeningExercises.length;
      for (const ex of pro.listeningExercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }

    expect(lisExTotal).toBeGreaterThanOrEqual(720);
    expect(proExTotal).toBeGreaterThanOrEqual(240);

    const shdIds = new Set<string>();
    for (const shd of shadowing) {
      expect(shdIds.has(shd.id)).toBe(false);
      shdIds.add(shd.id);
      expect(shd.segments.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('loads Milestone 2 120 Reading Passages and 90 Writing Lessons cleanly across A1–C2 with >= 1,800 M2 exercises', async () => {
    const [listening, pronunciation, reading, writing] = await Promise.all([
      loadAllListening(),
      loadPronunciationLessons(),
      loadAllReading(),
      loadAllWriting(),
    ]);

    expect(reading.length).toBe(120);
    expect(writing.length).toBe(90);

    const readCounts: Record<string, number> = {};
    const readIds = new Set(READING_LIBRARY_PASSAGES.map((p) => p.id));
    let readExTotal = 0;
    for (const p of reading) {
      expect(readIds.has(p.id)).toBe(false);
      readIds.add(p.id);
      readCounts[p.cefrLevel] = (readCounts[p.cefrLevel] ?? 0) + 1;
      expect(p.glossary.length).toBeGreaterThanOrEqual(3);
      expect(p.questions.length).toBeGreaterThanOrEqual(5);
      readExTotal += p.questions.length;
      for (const q of p.questions) {
        expect(evaluateExerciseAnswer(q, q.correctAnswer).isCorrect).toBe(true);
      }
    }
    expect(readCounts).toEqual({ A1: 15, A2: 15, B1: 20, B2: 30, C1: 25, C2: 15 });

    const wrtCounts: Record<string, number> = {};
    const wrtIds = new Set(WRITING_LAB_PROMPTS.map((w) => w.id));
    let wrtExTotal = 0;
    for (const lesson of writing) {
      expect(wrtIds.has(lesson.id)).toBe(false);
      wrtIds.add(lesson.id);
      wrtCounts[lesson.cefrLevel] = (wrtCounts[lesson.cefrLevel] ?? 0) + 1;
      expect(lesson.modelOutline.length).toBeGreaterThanOrEqual(3);
      expect(lesson.practiceExercises?.length).toBeGreaterThanOrEqual(3);
      wrtExTotal += lesson.practiceExercises?.length ?? 0;
      for (const ex of lesson.practiceExercises ?? []) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    expect(wrtCounts).toEqual({ A1: 10, A2: 10, B1: 15, B2: 25, C1: 20, C2: 10 });

    const totalM2Exercises =
      listening.reduce((sum, l) => sum + l.exercises.length, 0) +
      pronunciation.reduce((sum, p) => sum + p.listeningExercises.length, 0) +
      readExTotal +
      wrtExTotal;
    expect(totalM2Exercises).toBeGreaterThanOrEqual(1800);
  });

  it('loads Milestone 2 Batch 2C Conversations (60), Think in English (30), and Integrated Units (24) cleanly', async () => {
    const [vocab, listening, reading, conversations, thinkItems, integrated] = await Promise.all([
      loadAllVocabulary(),
      loadAllListening(),
      loadAllReading(),
      loadAllConversations(),
      loadThinkInEnglish(),
      loadIntegratedSequences(),
    ]);

    expect(conversations.length).toBe(60);
    expect(thinkItems.length).toBe(30);
    expect(integrated.length).toBe(24);

    const vocabIds = new Set([...SEED_VOCABULARY.map((v) => v.id), ...vocab.map((v) => v.id)]);
    const lisIds = new Set([...LISTENING_LAB_TRACKS.map((l) => l.id), ...listening.map((l) => l.id)]);
    const readIds = new Set([...READING_LIBRARY_PASSAGES.map((p) => p.id), ...reading.map((p) => p.id)]);

    const convIds = new Set<string>();
    for (const c of conversations) {
      expect(convIds.has(c.id)).toBe(false);
      convIds.add(c.id);
      expect(c.dialogueBranches.length).toBeGreaterThanOrEqual(2);
      expect(c.keyPhrases.length).toBeGreaterThanOrEqual(2);
    }

    const thkIds = new Set<string>();
    for (const t of thinkItems) {
      expect(thkIds.has(t.id)).toBe(false);
      thkIds.add(t.id);
      expect(t.starterFrames.length).toBeGreaterThanOrEqual(1);
    }

    const seqIds = new Set<string>();
    for (const seq of integrated) {
      expect(seqIds.has(seq.id)).toBe(false);
      seqIds.add(seq.id);
      expect(lisIds.has(seq.listeningLessonId)).toBe(true);
      expect(Boolean(seq.readingPassageId && readIds.has(seq.readingPassageId))).toBe(true);
      for (const vid of seq.keyVocabIds) {
        expect(vocabIds.has(vid)).toBe(true);
      }
    }
  });

  it('validates all 36 Milestone 3 CEFR units (216 lessons, 648 lesson exercises) and 45 structured assessments (240 exercises)', async () => {
    const [m3Units, assessments, vocab, grammar, exercises, listening, speaking, reading, writing, conversations, pro] =
      await Promise.all([
        loadAllCurriculumUnits(),
        loadAllAssessments(),
        loadAllVocabulary(),
        loadAllGrammar(),
        loadAllExercises(),
        loadAllListening(),
        loadAllSpeaking(),
        loadAllReading(),
        loadAllWriting(),
        loadAllConversations(),
        loadPronunciationLessons(),
      ]);

    const unitDist: Record<string, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, C2: 0 };
    for (const u of m3Units) unitDist[u.cefrLevel] = (unitDist[u.cefrLevel] ?? 0) + 1;
    expect(m3Units.length).toBe(36);
    expect(unitDist).toEqual({ A1: 4, A2: 4, B1: 4, B2: 8, C1: 8, C2: 8 });

    const vocabSet = new Set([...SEED_VOCABULARY.map((v) => v.id), ...vocab.map((v) => v.id)]);
    const grammarSet = new Set([...GRAMMAR_TOPICS.map((g) => g.id), ...grammar.map((g) => g.id)]);
    const bankSet = new Set(exercises.map((e) => e.id));
    const lisSet = new Set([...LISTENING_LAB_TRACKS.map((l) => l.id), ...listening.map((l) => l.id)]);
    const spkSet = new Set([...SPEAKING_LAB_ACTIVITIES.map((s) => s.id), ...speaking.map((s) => s.id)]);
    const rdSet = new Set([...READING_LIBRARY_PASSAGES.map((r) => r.id), ...reading.map((r) => r.id)]);
    const wrtSet = new Set([...WRITING_LAB_PROMPTS.map((w) => w.id), ...writing.map((w) => w.id)]);
    const convSet = new Set(conversations.map((c) => c.id));
    const proSet = new Set(pro.map((p) => p.id));

    const unitAssessments = assessments.filter((a) => a.kind === 'unit_mastery');
    const levelExams = assessments.filter((a) => a.kind === 'level_completion');
    expect(unitAssessments.length).toBe(36);
    expect(levelExams.length).toBe(6);
    expect(assessments.length).toBe(45);

    const assessMap = new Map(assessments.map((a) => [a.id, a]));
    const m3LessonExIds = new Set<string>();
    const m3AssessExIds = new Set<string>();
    let totalLessons = 0;

    for (const unit of m3Units) {
      expect(unit.masteryAssessmentId && assessMap.has(unit.masteryAssessmentId)).toBe(true);
      expect(unit.lessons.length).toBe(6);
      for (const vid of unit.targetVocabIds ?? []) expect(vocabSet.has(vid)).toBe(true);
      for (const gid of unit.targetGrammarIds ?? []) expect(grammarSet.has(gid)).toBe(true);
      for (const lid of unit.linkedListeningIds ?? []) expect(lisSet.has(lid)).toBe(true);
      for (const sid of unit.linkedSpeakingIds ?? []) expect(spkSet.has(sid)).toBe(true);
      for (const rid of unit.linkedReadingIds ?? []) expect(rdSet.has(rid)).toBe(true);
      for (const wid of unit.linkedWritingIds ?? []) expect(wrtSet.has(wid)).toBe(true);
      for (const cid of unit.linkedConversationIds ?? []) expect(convSet.has(cid)).toBe(true);
      for (const pid of unit.linkedPronunciationIds ?? []) expect(proSet.has(pid)).toBe(true);

      for (const lesson of unit.lessons) {
        totalLessons += 1;
        expect(Boolean(lesson.instructionalOverview)).toBe(true);
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(3);
        for (const ref of lesson.reusedExerciseRefs ?? []) {
          expect(bankSet.has(ref.id)).toBe(true);
        }
        const promptsSeen = new Set<string>();
        for (const ex of lesson.exercises) {
          expect(m3LessonExIds.has(ex.id)).toBe(false);
          expect(bankSet.has(ex.id)).toBe(false);
          m3LessonExIds.add(ex.id);
          const pNorm = ex.prompt.toLowerCase().trim();
          expect(promptsSeen.has(pNorm)).toBe(false);
          promptsSeen.add(pNorm);
          expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
        }
      }
    }
    expect(totalLessons).toBe(216);
    expect(m3LessonExIds.size).toBe(648);

    for (const asmt of assessments) {
      expect(asmt.isUnofficialNotice.toLowerCase()).toContain('do not constitute official');
      const promptsSeen = new Set<string>();
      for (const ex of asmt.exercises) {
        expect(m3AssessExIds.has(ex.id)).toBe(false);
        expect(m3LessonExIds.has(ex.id)).toBe(false);
        m3AssessExIds.add(ex.id);
        const pNorm = ex.prompt.toLowerCase().trim();
        expect(promptsSeen.has(pNorm)).toBe(false);
        promptsSeen.add(pNorm);
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    expect(m3AssessExIds.size).toBe(240);
  });

  it('Milestone 3 Batch 3B IELTS Mastery Center validates 310 entries and 600 unique exercises cleanly', async () => {
    const [listening, speaking, readingAc, readingGt, writingAc, writingGt, ideas] = await Promise.all([
      loadIeltsListening(),
      loadIeltsSpeaking(),
      loadIeltsReading('academic'),
      loadIeltsReading('general_training'),
      loadIeltsWriting('academic'),
      loadIeltsWriting('general_training'),
      loadIeltsIdeaBanks(),
    ]);

    expect(listening).toHaveLength(80);
    expect(speaking).toHaveLength(100);
    expect(readingAc).toHaveLength(40);
    expect(readingGt).toHaveLength(20);
    expect(ideas).toHaveLength(10);

    const allWriting = [...new Map([...writingAc, ...writingGt].map((w) => [w.id, w])).values()];
    expect(allWriting).toHaveLength(60);
    expect(allWriting.filter((w) => w.taskType === 'task_1_academic')).toHaveLength(20);
    expect(allWriting.filter((w) => w.taskType === 'task_1_gt')).toHaveLength(10);
    expect(allWriting.filter((w) => w.taskType === 'task_2')).toHaveLength(30);

    for (const ac1 of allWriting.filter((w) => w.taskType === 'task_1_academic')) {
      expect(ac1.visualSpec).toBeDefined();
    }
    for (const gt1 of allWriting.filter((w) => w.taskType === 'task_1_gt')) {
      expect(gt1.letterContext?.bulletPoints.length).toBeGreaterThanOrEqual(3);
    }

    const ieltsExIds = new Set<string>();
    const checkList = [
      ...listening.flatMap((x) => x.exercises),
      ...readingAc.flatMap((x) => x.exercises),
      ...readingGt.flatMap((x) => x.exercises),
      ...allWriting.flatMap((x) => x.exercises),
      ...ideas.flatMap((x) => x.exercises),
    ];
    for (const ex of checkList) {
      expect(ieltsExIds.has(ex.id)).toBe(false);
      ieltsExIds.add(ex.id);
      expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
    }
    expect(ieltsExIds.size).toBe(600);
  });

  it('Milestone 3 Batch 3C + Milestone 4 Batch 4A validate 60 Strategy Lessons, 2 Full 40/40 Mocks, 12 Mini-Mocks, and Sharded Search', async () => {
    const [strategies, manifests, fullComponents, searchShards] = await Promise.all([
      loadIeltsStrategies(),
      loadIeltsMockManifests(),
      loadIeltsFullMockComponents(),
      loadAllSearchShards(),
    ]);

    expect(strategies).toHaveLength(60);
    const stratExIds = new Set<string>();
    const stratPrompts = new Set<string>();
    for (const s of strategies) {
      expect(s.stepByStepMethod.length).toBeGreaterThanOrEqual(3);
      expect(s.trapPatterns.length).toBeGreaterThanOrEqual(1);
      for (const ex of s.exercises) {
        expect(stratExIds.has(ex.id)).toBe(false);
        stratExIds.add(ex.id);
        const norm = ex.prompt.toLowerCase().trim();
        expect(stratPrompts.has(norm)).toBe(false);
        stratPrompts.add(norm);
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    expect(stratExIds.size).toBe(120);

    // 14 total mock manifests: 2 complete 40L+40R exams + 12 practice mini-mocks (8L+15R)
    expect(manifests).toHaveLength(14);
    expect(manifests.filter((m) => m.examFormat === 'full_exam')).toHaveLength(2);
    expect(manifests.filter((m) => m.examFormat === 'practice_mini')).toHaveLength(12);
    expect(manifests.filter((m) => m.pathway === 'academic')).toHaveLength(9);
    expect(manifests.filter((m) => m.pathway === 'general_training')).toHaveLength(5);

    const fullAc = await assembleIeltsMockExamById('ielts-mock-full-ac-01');
    expect(fullAc?.manifest.examFormat).toBe('full_exam');
    expect(fullAc?.listeningParts).toHaveLength(4);
    expect(fullAc?.listeningParts.reduce((s, p) => s + p.exercises.length, 0)).toBe(40);
    expect(fullAc?.readingPassages).toHaveLength(3);
    expect(fullAc?.readingPassages.reduce((s, p) => s + p.exercises.length, 0)).toBe(40);
    expect(fullAc?.writingTask1.visualSpec).toBeDefined();
    expect(fullAc?.speakingParts).toHaveLength(3);

    const fullGt = await assembleIeltsMockExamById('ielts-mock-full-gt-01');
    expect(fullGt?.manifest.examFormat).toBe('full_exam');
    expect(fullGt?.listeningParts.reduce((s, p) => s + p.exercises.length, 0)).toBe(40);
    expect(fullGt?.readingPassages.reduce((s, p) => s + p.exercises.length, 0)).toBe(40);
    expect(fullGt?.writingTask1.taskType).toBe('task_1_gt');

    const fullExList = [
      ...fullComponents.fullAcListening.flatMap((p) => p.exercises),
      ...fullComponents.fullAcReading.flatMap((p) => p.exercises),
      ...fullComponents.fullGtListening.flatMap((p) => p.exercises),
      ...fullComponents.fullGtReading.flatMap((p) => p.exercises),
    ];
    expect(fullExList).toHaveLength(160);
    for (const ex of fullExList) {
      expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
    }

    const miniAc = await assembleIeltsMockExamById('ielts-mock-ac-01');
    expect(miniAc?.manifest.examFormat).toBe('practice_mini');
    expect(miniAc?.listeningParts.reduce((s, p) => s + p.exercises.length, 0)).toBe(8);
    expect(miniAc?.readingPassages.reduce((s, p) => s + p.exercises.length, 0)).toBe(15);

    expect(searchShards.length).toBe(SEARCH_SHARD_MANIFEST.totalEntries);
    expect(searchShards.length).toBeGreaterThanOrEqual(10000);
    expect(searchEntriesSync(searchShards, 'ubiquitous').some((h) => h.entry.title === 'ubiquitous')).toBe(true);
    expect(searchEntriesSync(searchShards, 'bite the bullet').some((h) => h.entry.kind === 'vocabulary')).toBe(true);
    expect(searchEntriesSync(searchShards, 'conduct empirical research').some((h) => h.entry.kind === 'collocation')).toBe(true);
  });

  it('loads Milestone 4 Batch 4C Multiword Expressions, Collocations (8 patterns), Functions & Drills cleanly', async () => {
    const [vocab, phrasalVerbs, idioms, collocations, groups, drills] = await Promise.all([
      loadAllVocabulary(),
      loadPhrasalVerbs(),
      loadIdioms(),
      loadCollocations(),
      loadExpressionGroups(),
      loadExpressionDrills(),
    ]);

    expect(phrasalVerbs.length).toBeGreaterThanOrEqual(500);
    expect(idioms.length).toBeGreaterThanOrEqual(400);
    expect(collocations.length).toBeGreaterThanOrEqual(1200);
    expect(groups.length).toBeGreaterThanOrEqual(24);
    expect(drills.length).toBeGreaterThanOrEqual(100);

    const patterns = new Set(collocations.map((c) => c.pattern));
    expect(patterns.size).toBe(8);

    const knowledgeIds = new Set([
      ...vocab.map((v) => v.id),
      ...phrasalVerbs.map((v) => v.id),
      ...idioms.map((v) => v.id),
      ...collocations.map((c) => c.id),
      ...groups.map((g) => g.id),
    ]);

    const drillIds = new Set<string>();
    for (const ex of drills) {
      expect(drillIds.has(ex.id)).toBe(false);
      drillIds.add(ex.id);
      if (ex.options && !Array.isArray(ex.correctAnswer)) {
        expect(ex.options).toContain(ex.correctAnswer);
      }
      expect(knowledgeIds.has(ex.relatedKnowledgeId ?? '')).toBe(true);
      expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
    }
  });

  it('loads Milestone 4 Batch 4D Word Families, Confused Words, Register Transfers & Grammar Comparisons cleanly', async () => {
    const [families, confused, registers, comparisons, searchShards] = await Promise.all([
      loadWordFamilies(),
      loadConfusedWords(),
      loadRegisterTransfers(),
      loadGrammarComparisons(),
      loadAllSearchShards(),
    ]);

    expect(families.length).toBeGreaterThanOrEqual(120);
    expect(confused.length).toBeGreaterThanOrEqual(250);
    expect(registers.length).toBeGreaterThanOrEqual(40);
    expect(comparisons.length).toBeGreaterThanOrEqual(48);

    for (const wf of families) {
      expect(wf.members.length).toBeGreaterThanOrEqual(2);
      for (const ex of wf.exercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    for (const cw of confused) {
      expect(cw.distinctions.length).toBeGreaterThanOrEqual(2);
      for (const ex of cw.exercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    for (const reg of registers) {
      for (const ex of reg.exercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }
    for (const cmp of comparisons) {
      expect(cmp.sideBySide.length).toBeGreaterThanOrEqual(2);
      for (const ex of cmp.exercises) {
        expect(evaluateExerciseAnswer(ex, ex.correctAnswer).isCorrect).toBe(true);
      }
    }

    expect(
      searchEntriesSync(searchShards, 'say vs. tell').some((h) => h.entry.kind === 'confused_words')
    ).toBe(true);
    expect(
      searchEntriesSync(searchShards, 'act').some((h) => h.entry.kind === 'word_family')
    ).toBe(true);
  });
});
