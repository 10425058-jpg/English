# English Quest — Milestone 4 Progress Log

> Active Branch: `feature/massive-knowledge-expansion` | Last Updated: 2026-12-01

## Batch Execution Status

| Batch | Scope | Verification Status |
|---|---|---|
| **Batch 4A** | M3 IELTS Defect Audit & Scoring Repair (`full_exam` 40L+40R vs `practice_mini`, removal of heuristic Writing bands & default `6.5` Speaking, `Unassessed` productive gating), Extended Lexical Schemas, Pipeline Normalization/Dedup/License Tools, Sharded EN+VI Search Index (`2,911` entries) & Global Search UI | **Complete & Verified Green on CI (`b256100`)** |
| **Batch 4B** | Core Lexicon Scaling (`1,468 -> 6,421` verified A1–C2 entries with UK/US IPA, usage notes & collocations), `+50` Thematic Collections (`30 -> 80`), `DictionaryInspectorModal` + Dictation & Context Cloze Mastery Modes, refreshed `7,914`-entry EN+VI Sharded Search | **Complete Locally (`TC=0`, `LN=0`, `VAL=0`) — Pending CI Push** |
| **Batch 4C** | Multiword Expressions (`500+` phrasal verbs, `400+` idioms, `1,200+` collocations, communicative functions) | Next up |
| **Batch 4D** | Word-Building Morphology, Register Upgrades, `250+` Confused-Words Sets, Grammar `55 -> 160+` Topics | Pending |
| **Batch 4E** | Thematic Collections (`-> 200`), Specialized Domains, Graded Reading (`200+`), Listening (`200+`), Speaking (`200+`), Writing (`150+`) | Pending |
| **Batch 4F** | Final Scaling to `15,000+` Headwords & `20,000+` Exercises, Interactive Knowledge Graph, Cross-Content Linking & Final PR | Pending |

## Batch 4B Verified Metrics

- `npm run typecheck` (`shared`, `frontend`, `backend`): **0 errors**
- `npm run lint` (`frontend`): **0 errors, 0 warnings**
- `runValidation(true)` (`scripts/validate-content.ts`): **0 errors, 0 warnings**
- Verified Curated Vocabulary Inventory: **6,421** entries (**6,397** expanded A1–C2 + **24** core seed across `A1: 775+24`, `A2: 1,002`, `B1: 1,724`, `B2: 1,292`, `C1: 1,120`, `C2: 484`)
- Verified Thematic Collections: **80** (`30` M1 + `50` Batch 4B across `everyday`, `academic`, `professional`, `ielts_advanced`)
- Combined Interactive Exercises: **4,542**
- Indexed Sharded Search Metadata: **7,914** entries (`6,501` vocab/collections, `55` grammar, `938` lessons/skills, `420` IELTS/resources)
