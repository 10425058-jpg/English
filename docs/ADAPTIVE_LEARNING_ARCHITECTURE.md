# English Quest — Adaptive Learning Architecture (Milestone 5)

## 1. Architectural Principles

English Quest's Adaptive Learning Engine runs **100% locally offline** (React + TypeScript + Zustand + IndexedDB/localStorage) so the platform functions cleanly on static hosting (`/English/` on GitHub Pages) with zero paid AI APIs, zero external telemetry calls, and zero unconsented network requests.

### Core Separation Guarantees

1. **Mastery vs. XP / Streaks / Clicks:**
   - XP (`useQuestStore`), gems, streaks, clicks, and video/audio playback durations measure **consistency and engagement**, never **knowledge mastery**.
   - Engagement-only events (`lesson_started`, `lesson_completed` summary completion, `hint_requested`, unassessed `speaking_recorded`, local heuristic `writing_submitted`) record `deltaApplied: 0` inside `KnowledgeMasteryRecord` provenance and never inflate objective mastery.
2. **Evidence Source Discipline:**
   - Every `LearningEvent` records an explicit `assessmentSource`:
     - `objective_auto`: Machine-scored multiple choice, cloze, typing, dictation, SM-2 vocabulary recall, error identification.
     - `self_assessed`: Guided rubric self-review (strictly weighted at `0.45x` conservative confidence).
     - `teacher_assessed`: Reserved for verified instructor evaluation (`1.0x`).
     - `engagement_only`: Study logs, reading/speaking duration, local mechanical writing checks (`deltaApplied: 0`).
3. **Unverified Productive & IELTS Honesty:**
   - Browser STT transcripts, self-check rubrics, and local mechanical/heuristic writing analysis **never** fabricate official IELTS band scores or objective CEFR writing/speaking proficiency grades.

## 2. Layered Data & Engine Flow

```
UI Players & Stores (LessonPlayerPage, AssessmentPlayerPage, useQuestStore actions)
        │
        ▼  typed dispatch via eventDispatcher.ts (duplicate-safe idempotencyKey)
useAdaptiveStore (persisted 'english-quest-adaptive-v1' + IndexedDB/mirror event repo)
        │
        ├──► knowledgeTracing.ts   (analyzeRecallContext, short-term retry vs >=24h delayed recall vs transfer)
        ├──► masteryEngine.ts      (applyLearningEventToMastery -> KnowledgeMasteryRecord + provenance)
        ├──► weaknessDetector.ts   (Batch 5B: KC, skill, question-style & error-pattern clustering)
        ├──► difficultyEngine.ts   (Batch 5B: 7-level adaptive stepping + manual override)
        ├──► recommendationEngine.ts (Batch 5B: normalized feature scoring + "Why this activity?")
        ├──► reviewScheduler.ts    (Batch 5C: unified SM-2 + multi-type review queues + delayed confirm)
        ├──► studyPlanEngine.ts    (Batch 5D: curriculumService extension for daily/weekly/IELTS budgets)
        └──► learningAnalytics.ts  (Batch 5E: deterministic progress & honest provenance reports)
```

## 3. Storage & Startup Budget Strategy

- **Compact Profile + Aggregated Mastery Store (`localStorage` via Zustand `english-quest-adaptive-v1`):**
  - Stores learner preferences/goals (`LearnerProfile`), aggregated `masteryByKc` (with sliding `recentOutcomes` capped at 10 and `provenance` capped at 12 entries), `skillEvidence`, `extendedReviews`, `adaptiveMistakes` (capped at 300), and active/daily/weekly plans.
- **Append-Only Bounded Event Store (`learningEventRepository.ts`):**
  - Keeps up to `180` recent events synchronously in a bounded `localStorage` ring buffer (`english-quest-event-mirror-v1`) for instant cold start without blocking React render.
  - Persists up to `1,500` chronological `LearningEvent` records asynchronously in IndexedDB (`english-quest-adaptive-db` -> store `learning_events`).
- **Cached Candidate Index (`masteryRepository.ts`):**
  - Separates synchronous lightweight curriculum candidate indexing (`buildSyncCandidateContentIndex()`) from deferred lazy module indexing (`ensureFullCandidateContentIndex()`).

## 4. Non-Destructive Milestone 4 -> Milestone 5 Migration

- On app startup (`App.tsx`), `useAdaptiveStore.getState().ensureMigratedFromQuestStore(useQuestStore.getState())` runs once (`hasMigratedFromM4`).
- Preserves 100% of existing M1–M4 XP, streaks, lesson completion states, SM-2 vocabulary schedules, `mistakes`, `ieltsMockHistory`, `assessmentHistory`, and preferences.
- Existing backups via `SettingsPage.tsx` (`exportBackupJson` / `importBackupJson` / `resetAllProgress`) seamlessly include and restore or reset adaptive state cleanly without breaking prior `english-quest-backup-v1` files.
