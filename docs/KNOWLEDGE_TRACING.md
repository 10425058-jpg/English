# Knowledge Tracing & Recall Context Specification

- **Module Source:** [`knowledgeTracing.ts`](../frontend/src/services/adaptive/knowledgeTracing.ts)

## 1. Purpose

Instead of treating ten identical clicks on the same quiz item within five minutes the same as recalling a rule across days in an unfamiliar passage, `analyzeRecallContext()` and `summarizeKnowledgeTrace()` track *temporal spacing*, *repeat attempts*, and *transfer across distinct content IDs*.

## 2. Recall Context Analysis (`analyzeRecallContext`)

Given prior `LearningEvent` records and an incoming `(kcIds, contentId, itemKey, timestamp)`:

1. **Immediate Repeat Window (`shortTermWindowHours = 1`):**
   - Counts matching `exercise_answered` attempts on `itemKey` (or `contentId`) within the preceding hour (`attemptNumber = recentSameItem.length + 1`).
   - Marks `isImmediateRepeat = recentSameItem.length > 0`.
2. **Delayed Recall Classification (`delayedRecallMinHours = 24`):**
   - Inspects the most recent `objective_auto` event sharing any KC in `kcIds`.
   - Sets `delayHoursSinceLastSeen` and marks `isDelayedRecall = delayHoursSinceLastSeen >= 24`.
3. **Transfer Context Detection (`isTransferContext`):**
   - True when prior objective evidence exists for those KCs on a **different** `contentId`, checking whether the learner applies knowledge to unfamiliar items.

## 3. Longitudinal Retention Stages (`summarizeKnowledgeTrace`)

Computed per Knowledge Component over chronological `objective_auto` events:

- **`unseen`**: Zero objective attempts.
- **`initial_learning`**: First objective contact in a single window (`objectiveCount === 1`).
- **`immediate_practice`**: `>= 2` objective attempts inside a brief study span (`< 2h`).
- **`short_term_recall`**: `>= 4` objective attempts spanning `>= 2h`, still awaiting verified `24h+` delayed recall.
- **`delayed_recall`**: At least `1` unassisted (`!hintUsed`) correct `isDelayedRecall` trial.
- **`long_term_retention`**: `>= 2` unassisted delayed recall passes spanning `>= 168h` (7 days) with `>= 1` unassisted transfer check (`transferSuccesses >= 1`).
