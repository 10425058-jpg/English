# English Quest — Implementation Status

> Updated: 2026-12-01 | Active Branch: `feature/massive-knowledge-expansion` (Milestone 4 Batch 4B Complete)

## Milestone Summary

- **Phase 1 — Core Product & Visual Foundation:** **Implemented & Verified (`main` @ `7e3b872`)**
  - Original Duolingo-inspired interface, Pip the Quest Finch mascot, 15 routes, reusable exercise engine, SM-2 scheduler, Local Smart AI Tutor, and local JSON backup/migration.
- **Milestone 1 — Vocabulary, Grammar & Resource Foundation:** **Complete** (`1,468` vocab, `55` grammar, `30` collections, `600` drill bank, `36` open resources).
- **Milestone 2 — Four-Skill Intensive Training (PR #4):** **Complete** (`126` Listening, `127` Speaking + `6` guides, `48` Pronunciation, `60` Shadowing, `60` Conversations, `30` Think in English, `24` Integrated 4-skill loops, `126` Reading, `97` Writing).
- **Milestone 3 — Advanced CEFR Learning Path & IELTS Mastery Center (PR #6):** **Complete** (`48` A1–C2 units / `264` lessons, `45` structured assessments, `382` M3 IELTS items, adaptive study planner, mistake clustering).
- **Milestone 4 — Batch 4A (Quality Repair & Knowledge Infrastructure):** **Completed & CI-Verified (`b256100`)**
  - Fixed M3 examination scoring defects (`40/40` vs `8L/15R` separation, removed Writing heuristic & default `6.5` Speaking, `Unassessed` productive gating), added normalized dedup pipeline, extended schemas, and `Ctrl+K` global bilingual search.
- **Milestone 4 — Batch 4B (Core Vocabulary & Dictionary Studio Expansion):** **Implemented & Locally Verified**
  - Expanded curated non-duplicate vocabulary from `1,468` → **`6,421`** entries (`+4,953` new entries across A1–C2 with UK/US IPA, Vietnamese glosses, examples, collocations, synonyms & word families) and thematic collections from `30` → **`80`**.
  - Added `DictionaryInspectorModal` (dual UK/US audio, grammar patterns, usage traps, sibling polysemous senses, knowledge links) plus **Audio Dictation Check** & **Context Cloze** mastery modes in `VocabularyPage.tsx`, and regenerated **`7,914`** sharded EN+VI search entries.
  - Upcoming Batches **4C–4F** will add Multiword Expressions, Morphology & Grammar, Domain Collections & Readings, and the bidirectional Knowledge Graph explorer sequentially.

## Known Limitations
1. Progress persists locally in browser `localStorage`; cross-device sync and teacher role auth await Phase 2 backend deployment.
2. IELTS Writing and Speaking simulations never auto-assign official or heuristic numeric Bands offline; learners use structured 4-criterion self-rubrics or optional human teacher entry while awaiting Phase 3 AI/tutor review workflows.
3. Browser speech synthesis & `MediaRecorder` playback provide offline accessibility without paid STT/TTS cloud APIs.
