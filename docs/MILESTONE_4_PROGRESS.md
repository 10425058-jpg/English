# English Quest — Milestone 4 Progress Log

> Active Branch: `feature/massive-knowledge-expansion` | Last Updated: 2026-12-02

## Batch Execution Status

| Batch | Scope | Verification Status |
|---|---|---|
| **Batch 4A** | M3 IELTS Defect Audit & Scoring Repair (`full_exam` 40L+40R vs `practice_mini`, removal of heuristic Writing bands & default `6.5` Speaking, `Unassessed` productive gating), Extended Lexical Schemas, Pipeline Normalization/Dedup/License Tools, Sharded EN+VI Search Index (`2,911` entries) & Global Search UI | **Complete & Verified Green on CI (`b256100`)** |
| **Batch 4B** | Core Lexicon Scaling (`1,468 -> 6,421` verified A1–C2 entries with UK/US IPA, usage notes & collocations), `+50` Thematic Collections (`30 -> 80`), `DictionaryInspectorModal` + Dictation & Context Cloze Mastery Modes, refreshed `7,914`-entry EN+VI Sharded Search | **Complete & Verified Green on CI (`2d048eb`)** |
| **Batch 4C** | Multiword Expressions (`805` phrasal verbs w/ separability & transitivity, `546` idioms w/ register & constraints, `1,216` collocations across 8 patterns w/ L1 traps, `25` 3-tier communicative function groups, `122` interactive drills), `MultiwordExplorerSection`, refreshed `10,506`-entry Sharded Search | **Complete & Verified Green on CI (`afdc328`)** |
| **Batch 4D** | Word-Building Morphology (`292` families / `584` drills), `304` Confused-Words contrasts (`608` drills), `83` 4-tier Register Transformations (`166` drills), `76` Contrastive Grammar Matrices (`152` drills), Grammar `55 -> 163` Topics (`+324` quizzes), `MorphologyLabSection` & `ComparisonsAndRegisterSection`, `11,369`-entry Sharded Search | **Complete Locally (`TC=0`, `LN=0`, `VAL=0`, Vitest `21/21`, E2E `3/3`) — Pushing to CI** |
| **Batch 4E** | Thematic Collections (`-> 200`), Specialized Domains, Graded Reading (`200+`), Listening (`200+`), Speaking (`200+`), Writing (`150+`) | Next up |
| **Batch 4F** | Final Scaling to `15,000+` Headwords & `20,000+` Exercises, Interactive Knowledge Graph, Cross-Content Linking & Final PR | Pending |

## Batch 4D Verified Metrics

- `npm run typecheck` (`shared`, `frontend`, `backend`): **0 errors**
- `npm run lint` (`frontend`): **0 errors, 0 warnings**
- `validate:content` (`scripts/validate-content.ts`): **0 errors, 0 warnings**
- `vitest run` (`frontend`): **3 files, 21 passed**
- `npm run test:e2e` (Playwright desktop + mobile + SW): **3 passed**
- Verified Curated Core Vocabulary: **6,421** entries (`6,397` expanded A1–C2 + `24` core seed)
- Verified Multiword & Morphology Catalog: **2,567** multiword expressions + **292** word families + **304** confused-word contrasts = **9,584** combined lexical/precision entries (+ **25** `ExpressionFunctionGroup`s)
- Verified Grammar & Style Curriculum (`Batch 4D`): **163** Grammar Academy topics (`26` per CEFR level + `7` core), **76** Contrastive Grammar Matrices, **83** Register Transformation Ladders
- Combined Interactive Exercises: **6,498** (`+1,510` Batch 4D drills + `+324` new A1–C2 grammar academy quizzes = `476` total grammar quizzes)
- Indexed Sharded Search Metadata: **11,369** entries (`9,664` vocab/multiword/morphology/collections, `322` grammar/comparisons/register, `963` lessons/skills/functions, `420` IELTS/resources)
