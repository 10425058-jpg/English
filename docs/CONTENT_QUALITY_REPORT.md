# Content Quality & Validation Report

Generated automatically by `npm run validate:content`.

## Verification Outcome

- **Errors:** 0
- **Warnings:** 0
- **Status:** PASSED

## Verified Live Content Counts

| Category | Core Seed / Phase 1 | Curriculum Expansion (M1 – M4D) | Total Verified |
|---|---:|---:|---:|
| Vocabulary & Lexical Entries | 24 | 6397 | 6421 |
| Phrasal Verbs (Separable / Transitive Metadata) | 0 | 805 | 805 |
| Idioms & Fixed Expressions (Register + Constraints) | 0 | 546 | 546 |
| Collocations (All 8 Syntactic Patterns + L1 Traps) | 0 | 1216 | 1216 |
| Expression Function Groups (3-Tier + Dialogues) | 0 | 25 | 25 |
| Word Families (Root + Derivative Networks) | 0 | 292 | 292 |
| Commonly Confused Words (Contrasts + L1 Traps) | 0 | 304 | 304 |
| **Total Lexical, Multiword & Precision Entries** | **24** | **9560** | **9584** |
| Grammar Academy Lessons | 7 | 156 | 163 |
| Contrastive Grammar Matrices | 0 | 76 | 76 |
| Register Transformation Ladders | 0 | 83 | 83 |
| Thematic Vocabulary Collections | 0 | 80 | 80 |
| Interactive Practice Bank Exercises | 0 | 600 | 600 |
| Grammar Academy Mini-Quizzes | 8 | 468 | 476 |
| Milestone 2 Academy Interactive Exercises | 0 | 1830 | 1830 |
| Milestone 3 Curriculum, Assessment & IELTS Exercises (Newly Authored) | 0 | 1608 | 1608 |
| Milestone 4A Full 40/40 Mock Listening & Reading Questions | 0 | 160 | 160 |
| Milestone 4C Expression & Collocation Drills | 0 | 122 | 122 |
| Milestone 4D Word-Building, Confused Words, Register & Comparison Drills | 0 | 1510 | 1510 |
| IELTS Mastery Center Activities & Banks | 7 | 384 | 391 |
| Sharded Search Index Entries | 0 | 11369 | 11369 |
| Core Learning Path Exercises | 192 | 0 | 192 |
| **Combined Interactive Exercises** | **200** | **6298** | **6498** |
| Learning Path CEFR Units | 12 | 36 | 48 |
| Learning Path Lessons | 48 | 216 | 264 |
| Structured Assessments & CEFR Exams | 0 | 45 | 45 |
| Listening Academy Lessons | 6 | 120 | 126 |
| Speaking Academy Lessons | 7 | 120 | 127 |
| Reading Academy Passages | 6 | 120 | 126 |
| Writing Academy Lessons | 7 | 90 | 97 |
| Pronunciation Academy Lessons | 0 | 48 | 48 |
| Shadowing Studio Sessions | 0 | 60 | 60 |
| Practical Conversation Scenarios | 0 | 60 | 60 |
| Think in English Drills | 0 | 30 | 30 |
| Integrated 4-Skill Units | 0 | 24 | 24 |
| Speaking Mindset Guides | 0 | 6 | 6 |
| Curated Open Educational Resources | 0 | 36 | 36 |
| CEFR Coverage Matrix Levels | 6 active A1–C2 tracks | 6 full A1–C2 specifications | 6 |

## Breakdown by CEFR Level (Milestone 1 Expansion Packs)

| CEFR Level | Vocabulary Entries | Grammar Academy Lessons | Interactive Exercise Bank |
|---|---:|---:|---:|
| A1 | 775 | 26 | 100 |
| A2 | 1002 | 26 | 100 |
| B1 | 1724 | 26 | 100 |
| B2 | 1292 | 26 | 100 |
| C1 | 1120 | 26 | 100 |
| C2 | 484 | 26 | 100 |
| **Total** | **6397** | **156** | **600** |

## Breakdown by CEFR Level (Milestone 2 Academies)

| CEFR Level | Listening | Speaking | Reading | Writing |
|---|---:|---:|---:|---:|
| A1 | 15 | 15 | 15 | 10 |
| A2 | 15 | 15 | 15 | 10 |
| B1 | 20 | 20 | 20 | 15 |
| B2 | 30 | 30 | 30 | 25 |
| C1 | 25 | 25 | 25 | 20 |
| C2 | 15 | 15 | 15 | 10 |
| **Total** | **120** | **120** | **120** | **90** |

## Interactive Format Distribution (600-Item Bank)

| Exercise Format | Count |
|---|---:|
| `multiple_choice` | 205 |
| `fill_blank` | 113 |
| `error_correction` | 53 |
| `collocation_selection` | 49 |
| `definition_matching` | 33 |
| `multiple_response` | 31 |
| `translation` | 30 |
| `vocabulary_recall` | 28 |
| `sentence_transformation` | 24 |
| `sentence_ordering` | 18 |
| `error_identification` | 8 |
| `grammar_application` | 7 |
| `pronunciation_discrimination` | 1 |

## Breakdown by CEFR Level (Milestone 3 Learning Path Expansion)

| CEFR Level | New Units Added | New Lessons Added | New Exercises (Lessons + Assessments) |
|---|---:|---:|---:|
| A1 | 4 | 24 | 100 |
| A2 | 4 | 24 | 100 |
| B1 | 4 | 24 | 104 |
| B2 | 8 | 48 | 196 |
| C1 | 8 | 48 | 192 |
| C2 | 8 | 48 | 196 |
| **Total New M3** | **36** | **216** | **1608** |

Note: Milestone 3 units additionally link **51 reused drill references** from the Exercise Bank (`reusedExerciseRefs`), tracked separately and never double-counted inside newly authored totals.

## Automated Invariants Verified

1. **Zero duplicate IDs** across all vocabulary entries, grammar topics, collections, exercises, Milestone 2 academies, Milestone 3 units/lessons/assessments, and external resources.
2. **Zero duplicate headwords** (normalized `word + senseLabel`) in expanded vocabulary packs.
3. **Zero duplicate prompts** inside any expanded level exercise bank, within any Listening/Reading/Pronunciation/Writing lesson, or within any Milestone 3 learning-path lesson or assessment.
4. **100% referential integrity**: every `vocabularyIds` reference inside all 80 thematic collections exists, every `relatedKnowledgeId` inside all 600 practice exercises resolves, every `IntegratedSequence` links valid assets, and every Milestone 3 `prerequisiteUnitIds`, `masteryAssessmentId`, `targetVocabIds`, `targetGrammarIds`, `reusedExerciseRefs`, and `linked*Ids` reference resolves.
5. **100% evaluator round-trip check**: every expanded quiz, bank, Milestone 2 academy, Milestone 3, and Milestone 4 exercise (6298 total) passes `evaluateExerciseAnswer(ex, ex.correctAnswer) === true`.
6. **100% valid external resource URLs**: all 36 resource URLs parse cleanly over HTTPS/HTTP with zero placeholder domains.
