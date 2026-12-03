# English Quest — Milestone 5 Initial Repository & Adaptive Audit

> Audit Date: 2026-12-03 | Base Branch: `origin/main` @ `13598e7` (PR #7 merged: Batches 4A–4D) | Target Branch: `feature/adaptive-learning-system`

## 1. Repository & Git State Verification

- **Merged Milestone 4 Scope on `origin/main` (`13598e7`)**:
  - Milestone 1–3 Foundations (`48` CEFR units, `264` lessons, `45` structured assessments, Four-Skill Academies).
  - Batch 4A: IELTS scoring integrity repair (`full_exam` 40L+40R vs `practice_mini` 8L+15R, removed fake heuristic Writing bands & initial default `6.5` Speaking band, unassessed productive gating, EN+VI sharded search).
  - Batch 4B–4D Content: `6,421` vocabulary entries, `805` phrasal verbs, `546` idioms, `1,216` collocations, `292` word families, `304` confused-word contrasts, `163` grammar lessons (`7` core + `156` CEFR), `76` contrastive matrices, `83` register ladders, `80` thematic collections, `6,498` verified exercises, `11,369` indexed search records.
- **Preserved Unfinished Milestone 4 Roadmap (Not Assumed Complete)**:
  - Milestone 4 Batches **4E–4F** remain unfinished (expanding Collections `80 -> 200`, Reading/Listening/Speaking/Writing `200+/200+/200+/150+`, scaling to `15,000+` lexical items & `20,000+` exercises, full `LexicalKnowledgeLink` bidirectional explorer, and expanding from `2` to `12` full IELTS mock packs). Partial uncommitted Batch 4E draft work was preserved safely on `feature/massive-knowledge-expansion` stash `wip-milestone4-batch4e-partial` and excluded cleanly from `feature/adaptive-learning-system`.
  - Remaining auto-6.0 UI selector defaults when switching assessment modes in [MockExamPlayerPage.tsx](../frontend/src/features/ielts/MockExamPlayerPage.tsx) require explicit guardrails during IELTS integration.

## 2. Audit of Existing Adaptive Capabilities

1. **Curriculum & Study Planning (`frontend/src/services/curriculumService.ts`)**:
   - Implemented: `getUnitLockState`, `getLessonNodeState`, `computeCefrMasteryProgress`, `findNextRecommendedLesson`, `clusterUnresolvedMistakes`, `buildPersonalizedDailyPlan`.
   - Verified strengths: `computeCefrMasteryProgress` strictly decouples CEFR mastery from XP (`65%` lessons, `25%` unit assessments, `10%` level exam); `getUnitLockState` supports both prerequisites and learner autonomy overrides (`unlockedUnitOverrides`).
2. **Spaced Repetition & Exercise Evaluation (`packages/shared/src/utils/sm2.ts`)**:
   - Implemented: Standard `calculateSM2Review` (ease factor `1.3+`, intervals `1d -> 6d -> round(interval * EF)` with Hard `0.8x` / Easy `1.2x`), `isDueForReview`, `evaluateExerciseAnswer` across 24 exercise types, `estimateSkillCEFR`.
3. **Learner Persistence & Mistake Notebook (`frontend/src/stores/useQuestStore.ts`, `ReviewPage.tsx`)**:
   - Implemented: `zustand` persisted store (`name: 'english-quest-state-v1'`, `version: 2`) with v1→v2 non-destructive migration for IELTS mock attempts, idempotency keys (`xpTransactions`), 6-skill `skillStats`, SM-2 `vocabularySchedules`, `mistakes`, `listeningHistory`, `readingHistory`, `speakingSessions`, `writingSubmissions`, `assessmentHistory`, `ieltsMockHistory`, JSON export/import.

## 3. Observed Gaps, Weaknesses & Risks

### 3.1 Missing Learner Knowledge Profile Dimensions
- `UserPreferences` lacks: separate **diagnostic CEFR estimate** vs. **self-reported CEFR**, separated **IELTS sub-band targets** (`listening`, `speaking`, `reading`, `writing`, `overall`), **academic/professional/topical interests**, **available study days & target date**, **study duration options** (`15/30/45/60/90/120/custom`), manual difficulty override, and excluded topics.
- `SkillTag` only models 6 skills (`vocabulary`, `grammar`, `listening`, `speaking`, `reading`, `writing`), omitting distinct skill tracking for **Pronunciation** and **Practical Communication**.
- No per-**Knowledge Component (KC)** evidence store exists anywhere in persisted state.

### 3.2 Recommendation & Study Planner Limitations
- `buildPersonalizedDailyPlan` caps output at a static `.slice(0, 5)` ignoring `dailyGoalMinutes` budget (`5..90+` min).
- Synchronous `ALL_UNITS` scan in `buildPersonalizedDailyPlan` (`curriculumService.ts:369,500`) misses the 36 lazily loaded B2–C2 Milestone 3 units when offline/synchronous helpers run without merged unit indexes.
- Zero 7-day weekly distribution, missed-day adaptation, or explicit priority/exclude controls.
- No "Why this activity?" feature-level transparency weights or rejection handling.

### 3.3 Mastery & Estimation Limitations
- `estimateSkillCEFR` (`sm2.ts:252-263`) caps progression rigidly at `'B2'` (`attempts >= 25 && accuracy >= 0.85`), unable to model `'C1'` or `'C2'`.
- `ReviewPage.tsx:89-91` calculates skill radar proficiency as `Math.min(100, Math.round((correct/attempts)*70 + Math.min(30, minutesPracticed*2)))`, letting time spent (`minutesPracticed`) inflate apparent skill mastery directly!
- No distinction between first-attempt independent recall, hint-assisted answers (`ExerciseRenderer.tsx` tracks `showHint` strictly in local ephemeral component state without logging `hint_requested`), repeated immediate retries on the same item, and delayed recall (`>= 24h`).

### 3.4 Diagnostic Assessment & Mistake Notebook Limitations
- `PLACEMENT_QUESTIONS` (`placementTest.ts`, 14 static items) runs linearly without difficulty adaptation, stopping criteria, KC coverage balance, or insufficient-evidence caveats—and returns `'C2'` purely from scoring `>= 90%` on 14 items.
- `useQuestStore.ts:529` truncates `mistakes` at `.slice(0, 100)`, silently losing older unresolved errors.
- `clusterUnresolvedMistakes` groups only by `${skill}:${source}`, with no KC grouping, IELTS question-style grouping, or error-pattern classification.
- `ReviewPage.tsx:151` immediately sets `resolved: true` after one inline typed retry (`resolveMistake`), skipping multi-stage retention confirmation (`Identify -> Understand -> Practice -> Delayed Review -> Confirm Retention`).

### 3.5 Content Metadata Coverage Audit (Measured Live)
Live inspection across core datasets (`audit-m5-metadata.mjs`):

| Dataset | Total Items | Has `relatedKnowledgeId` | Has `difficulty` | Has `skills` | Adaptive Audit Finding |
|---|---:|---:|---:|---:|---|
| Expanded Exercise Bank | 600 | 600 (100%) | 600 | 600 | Direct vocab/grammar refs available |
| Expanded Grammar Quizzes | 468 | 468 (100%) | 468 | 468 | Direct grammar topic refs available |
| Milestone 3 Unit Exercises | 648 | 0 (0%) | 648 | 648 | Mapped via parent Lesson `targetVocabIds`/`targetGrammarIds`/`topicTags` |
| Listening Academy Exercises | 720 | 0 (0%) | 720 | 720 | Mapped via track `category` + exercise `type` (`dictation`, `audio_recognition`) |
| Reading Academy Questions | 600 | 0 (0%) | 600 | 600 | Mapped via `questionStyle` (`tfng`, `matching_headings`, `inference`, `main_idea`) |
| Writing Academy Drills | 270 | 0 (0%) | 270 | 270 | Mapped via lesson `category` & drill `type` |
| IELTS Listening Exercises | 160 | 0 (0%) | 160 | 160 | Mapped via `part` & question focus |
| IELTS Reading Exercises | 300 | 0 (0%) | 300 | 300 | Mapped via `questionTypesCovered` / prompt markers |

Note: Existing `difficulty` uses coarse 3-tier integers (`1 | 2 | 3`) rather than a 7-band adaptive scale separated from CEFR.

### 3.6 Storage, Performance & Privacy Risks
- All learner state currently lives inside one `localStorage` entry (`english-quest-state-v1`), risking quota pressure once fine-grained learning events (`exercise_answered`, `hint_requested`, `review_completed`) accumulate over time.
- Appending high-frequency events directly into `useQuestStore` arrays would cause heavy `JSON.stringify` main-thread overhead on every click.
- **Architectural Mitigation**: Store compact derived profiles & KC mastery state inside a versioned store (`english-quest-adaptive-v1`) and offload detailed bounded learning events into an **IndexedDB + memory-buffered** repository (`learningEventRepository.ts`) with clean localStorage fallback for restricted environments, zero PII, zero external network transmission, and non-destructive migration preserving 100% of existing Milestone 4 `useQuestStore` records.

### 3.7 GitHub Actions Verification
- `.github/workflows/ci-cd.yml` runs on `push` (`main`, `feature/**`) and `pull_request` (`main`) on `ubuntu-latest` (Node 22): `typecheck`, `lint`, `test`, `validate:content`, `VITE_BASE_PATH=/English/ npm run build`, Chromium Playwright `test:e2e`, plus GitHub Pages deploy on `main`. Every Milestone 5 batch will be verified against this exact pipeline.
