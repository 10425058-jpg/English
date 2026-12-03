# English Quest — Implementation Status

> Updated: 2026-12-03 | Active Branch: `feature/massive-knowledge-expansion` (Milestone 4 Batch 4D Complete)

## Milestone Summary

- **Phase 1 — Core Product & Visual Foundation:** **Implemented & Verified (`main` @ `7e3b872`)**
  - Original Duolingo-inspired interface, Pip the Quest Finch mascot, 15 routes, reusable exercise engine, SM-2 scheduler, Local Smart AI Tutor, and local JSON backup/migration.
- **Milestone 1 — Vocabulary, Grammar & Resource Foundation:** **Complete** (`1,468` vocab, `55` grammar, `30` collections, `600` drill bank, `36` open resources).
- **Milestone 2 — Four-Skill Intensive Training (PR #4):** **Complete** (`126` Listening, `127` Speaking + `6` guides, `48` Pronunciation, `60` Shadowing, `60` Conversations, `30` Think in English, `24` Integrated 4-skill loops, `126` Reading, `97` Writing).
- **Milestone 3 — Advanced CEFR Learning Path & IELTS Mastery Center (PR #6):** **Complete** (`48` A1–C2 units / `264` lessons, `45` structured assessments, `382` M3 IELTS items, adaptive study planner, mistake clustering).
- **Milestone 4 — Batch 4A (Quality Repair & Knowledge Infrastructure):** **Completed & CI-Verified (`b256100`)**
  - Fixed M3 examination scoring defects (`40/40` vs `8L/15R` separation, removed Writing heuristic & default `6.5` Speaking, `Unassessed` productive gating), added normalized dedup pipeline, extended schemas, and `Ctrl+K` global bilingual search.
- **Milestone 4 — Batch 4B (Core Vocabulary & Dictionary Studio Expansion):** **Completed & CI-Verified (`2d048eb`)**
  - Expanded curated non-duplicate vocabulary from `1,468` → **`6,421`** entries (`+4,953` new entries across A1–C2 with UK/US IPA, Vietnamese glosses, examples, collocations, synonyms & word families) and thematic collections from `30` → **`80`**.
  - Added `DictionaryInspectorModal` (dual UK/US audio, grammar patterns, usage traps, sibling polysemous senses, knowledge links) plus **Audio Dictation Check** & **Context Cloze** mastery modes in `VocabularyPage.tsx`, and regenerated **`7,914`** sharded EN+VI search entries.
- **Milestone 4 — Batch 4C (Multiword Expression System & Collocations Lab):** **Completed & CI-Verified (`afdc328`)**
  - Authored **`805`** phrasal verbs (with `separability` and `transitivity`), **`546`** idioms (with `register` and `usageRestrictions`), **`1,216`** collocations across all 8 syntactic patterns with L1 contrast notes, **`25`** 3-tier communicative function groups, and **`122`** interactive drills (`4,664` total exercises), bringing total lexical + multiword catalog entries to **`8,988`** and indexed EN+VI search entries to **`10,506`**.
  - Built `MultiwordExplorerSection` integrated under `/vocabulary?tab=expressions` alongside updated search filtering and full Playwright + Vitest verification.
- **Milestone 4 — Batch 4D (Morphology, Contrastive Grammar & Register Transformation Lab):** **Implemented & Locally Verified**
  - Authored **`292`** word families (`584` drills), **`304`** commonly confused-word sets (`608` drills), **`83`** 4-tier register transformation ladders (`166` drills), **`76`** contrastive grammar matrices (`152` drills), and **`+108`** new deep A1–C2 Grammar Academy lessons (**`163`** total, `26` per CEFR level + `7` core, `+324` quizzes), raising verified exercises to **`6,498`** and indexed EN+VI search entries to **`11,369`**.
  - Built `MorphologyLabSection` (`/vocabulary?tab=word_building`), `ComparisonsAndRegisterSection` (`/grammar?tab=comparisons` / `register`), and shared `CompactExerciseList` inline practice engine.
  - Upcoming Batches **4E–4F** will expand Thematic Collections (`80 -> 200`), Specialized Domains & Four-Skill Academies (`200+/200+/200+/150+`), final scaling (`15,000+` lexical / `20,000+` exercises), and the bidirectional Knowledge Graph explorer.

## Known Limitations
1. Progress persists locally in browser `localStorage`; cross-device sync and teacher role auth await Phase 2 backend deployment.
2. IELTS Writing and Speaking simulations never auto-assign official or heuristic numeric Bands offline; learners use structured 4-criterion self-rubrics or optional human teacher entry while awaiting Phase 3 AI/tutor review workflows.
3. Browser speech synthesis & `MediaRecorder` playback provide offline accessibility without paid STT/TTS cloud APIs.
