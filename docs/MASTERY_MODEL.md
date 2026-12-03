# Mastery Model Specification (`masteryEngine.ts`)

- **Engine Source:** [`masteryEngine.ts`](../frontend/src/services/adaptive/masteryEngine.ts)
- **Configuration Constants:** [`config.ts`](../frontend/src/services/adaptive/config.ts)

## 1. Disclosure Notice

`ADAPTIVE_MODEL_DISCLOSURE`:
> Mastery scores (0–100%) and recommendation rankings use a deterministic, weighted-evidence heuristic initialized without external cohort calibration. They indicate internal practice progress—not certified CEFR grades or official IELTS bands.

## 2. Mastery State Machine (`deriveMasteryState`)

| State | Entry Rule |
|---|---|
| `not_studied` | `evidenceCount === 0 && provenance.length === 0` |
| `insufficient_evidence` | `evidenceCount < 3` (`minEvidenceForDecision: 3`) |
| `learning` | `evidenceCount >= 3` and `masteryScore < 45` |
| `developing` | `45 <= masteryScore < 70` |
| `proficient` | `masteryScore >= 70` (or `>= 85` prior to earning delayed recall) |
| `mastered` | `masteryScore >= 85` AND `confidence >= 0.68` AND `delayedRecallCorrect >= 1` (`>= 24h` gap) |
| `review_needed` | Last practiced `>= 14` days ago (`reviewNeededAgeDays`) with proficient score or `recentAccuracyPct < 75` |

## 3. Weighted Evidence Update (`applyLearningEventToMastery`)

| Event / Condition | Gain / Penalty Rule | Anti-Inflation Safeguard |
|---|---|---|
| `engagement_only`, `lesson_started`, `hint_requested`, or unassessed `speaking_recorded` / `writing_submitted` | `deltaApplied = 0` | Never raises `masteryScore` or `evidenceCount` |
| First-attempt independent `objective_auto` correct | `+round(13 * (0.9 + difficulty * 0.05))` | Starts from `initialBaselineScore: 20` on first item |
| Hint-assisted `objective_auto` correct | `0.38x` factor (`hintAssistedGainFactor`) | Logged in `hintAssistedCount`; does not unlock delayed mastery |
| Immediate retry (`attemptNumber === 2` within `1h`) | `0.2x` factor (`immediateRepeatAttemptFactor`) | Prevents short-term retry loops from mimicking competence |
| Repeated attempt (`attemptNumber >= 3` within `1h`) | `0x` factor (`subsequentRepeatFactor: 0`) | Does not increment `evidenceCount` |
| Delayed recall (`>= 24h` gap, no hint) | `1.55x` factor (`delayedRecallBonusFactor`) | Unlocks `delayedRecallCorrect` toward `'mastered'` |
| Transfer check (unfamiliar `contentId`, no hint) | `1.2x` factor (`transferContextBonusFactor`) | Increments `transferChecks` / `transferCorrect` |
| Incorrect first / repeat attempt | `-11` / `-6` points | Lowers recent accuracy window and increases `reviewUrgency` |
| `self_assessed` / `teacher_assessed` | `0.45x` / `1.0x` conservative rubric scaling | Distinct provenance tags (`assessmentSourcesSeen`) |
