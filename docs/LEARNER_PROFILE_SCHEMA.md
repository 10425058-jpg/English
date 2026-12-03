# Learner Profile Schema

- **Schema Version:** `ADAPTIVE_SCHEMA_VERSION = 1`
- **Type Source:** [`adaptive.ts`](../packages/shared/src/types/adaptive.ts)
- **Migration Builder:** [`profileMigration.ts`](../frontend/src/services/adaptive/profileMigration.ts)

## 1. Profile Separation Guarantees

Unlike simplistic single-level apps, `LearnerProfile` keeps self-perception, objective diagnosis, target goals, study constraints, and manual overrides explicitly separated:

1. **`selfReportedCefr` vs. `diagnosticCefrEstimate` + `diagnosticConfidence`:**
   - What the learner chooses during onboarding (`selfReportedCefr`) never overwrites evidence-based placement estimates (`diagnosticCefrEstimate`), and incomplete/short diagnostics mark `diagnosticConfidence: 'none' | 'low'`.
2. **Goal Constraints (`dailyBudgetMinutes`, `availableDays`, `preferredScheduleSlot`):**
   - Supports `15`, `30`, `45`, `60`, `90`, `120`, or custom minute budgets, weekday availability (`mon`–`sun`), and flexible time slots.
3. **Separated IELTS Target Subscores (`ieltsTargets`):**
   - Stores independent `listeningTarget`, `readingTarget`, `writingTarget`, and `speakingTarget` alongside `overallTarget`, `pathway` (`academic` | `general`), `targetExamDate`, and `planDurationDays` (`30` | `60` | `90` | `180`).
4. **Learner Control & Overridability:**
   - `manualDifficultyOverride`: Per-skill (`ExtendedSkillDomain`) overrides (`1..7`) take precedence over automated difficulty adjustments.
   - `excludedTopics` & `excludedContentIds` (+ `rejectedRecommendationIds` in `AdaptiveStoreState`) ensure rejected suggestions are respected immediately.
   - `interests`: Includes `university_english`, `academic_reading`, `academic_writing`, `academic_speaking`, `computer_science`, `programming`, `cybersecurity`, `technical_interviews`, `international_workplace`, `research_presentations`, `everyday_fluency`, `travel_culture`.
   - `dailyReviewCap`: Bounds spaced-repetition review backlog pressure per day (default `25`).
