# English Quest — Milestone 4 Progress Log

> Active Branch: `feature/massive-knowledge-expansion` | Last Updated: 2026-12-02

## Batch Execution Status

| Batch | Scope | Verification Status |
|---|---|---|
| **Batch 4A** | M3 IELTS Defect Audit & Scoring Repair (`full_exam` 40L+40R vs `practice_mini`, removal of heuristic Writing bands & default `6.5` Speaking, `Unassessed` productive gating), Extended Lexical Schemas, Pipeline Normalization/Dedup/License Tools, Sharded EN+VI Search Index (`2,911` entries) & Global Search UI | **Complete & Verified Green on CI (`b256100`)** |
| **Batch 4B** | Core Lexicon Scaling (`1,468 -> 6,421` verified A1–C2 entries with UK/US IPA, usage notes & collocations), `+50` Thematic Collections (`30 -> 80`), `DictionaryInspectorModal` + Dictation & Context Cloze Mastery Modes, refreshed `7,914`-entry EN+VI Sharded Search | **Complete & Verified Green on CI (`2d048eb`)** |
| **Batch 4C** | Multiword Expressions (`805` phrasal verbs w/ separability & transitivity, `546` idioms w/ register & constraints, `1,216` collocations across 8 patterns w/ L1 traps, `25` 3-tier communicative function groups, `122` interactive drills), `MultiwordExplorerSection`, refreshed `10,506`-entry Sharded Search | **Complete Locally (`TC=0`, `LN=0`, `VAL=0`, Vitest `20/20`, E2E `3/3`) — Pushing to CI** |
| **Batch 4D** | Word-Building Morphology, Register Upgrades, `250+` Confused-Words Sets, Grammar `55 -> 160+` Topics | Next up |
| **Batch 4E** | Thematic Collections (`-> 200`), Specialized Domains, Graded Reading (`200+`), Listening (`200+`), Speaking (`200+`), Writing (`150+`) | Pending |
| **Batch 4F** | Final Scaling to `15,000+` Headwords & `20,000+` Exercises, Interactive Knowledge Graph, Cross-Content Linking & Final PR | Pending |

## Batch 4C Verified Metrics

- `npm run typecheck` (`shared`, `frontend`, `backend`): **0 errors**
- `npm run lint` (`frontend`): **0 errors, 0 warnings**
- `validate:content` (`scripts/validate-content.ts`): **0 errors, 0 warnings**
- `vitest run` (`frontend`): **3 files, 20 passed**
- `npm run test:e2e` (Playwright desktop + mobile + SW): **3 passed**
- Verified Curated Core Vocabulary: **6,421** entries (**6,397** expanded A1–C2 + **24** core seed)
- Verified Multiword Expressions (`Batch 4C`): **2,567** entries (**805** phrasal verbs, **546** idioms, **1,216** collocations across all 8 patterns) + **25** `ExpressionFunctionGroup`s = **8,988** total lexical + multiword catalog entries
- Verified Thematic Collections: **80** (`30` M1 + `50` Batch 4B across `everyday`, `academic`, `professional`, `ielts_advanced`)
- Combined Interactive Exercises: **4,664** (`+122` new Batch 4C multiword drills)
- Indexed Sharded Search Metadata: **10,506** entries (`9,068` vocab/multiword/collections, `55` grammar, `963` lessons/skills/functions, `420` IELTS/resources)
