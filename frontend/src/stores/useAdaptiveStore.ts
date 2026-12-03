import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ADAPTIVE_SCHEMA_VERSION,
  type AdaptiveDifficultyLevel,
  type AdaptiveMistakeRecord,
  type AdaptiveSkillEvidence,
  type DailyStudyPlan,
  type ExtendedReviewItem,
  type ExtendedSkillDomain,
  type KnowledgeMasteryRecord,
  type LearnerProfile,
  type LearningEvent,
  type OrchestratedSessionState,
  type WeeklyStudyPlan,
} from '@english-quest/shared';
import { KNOWLEDGE_COMPONENT_BY_ID, KNOWLEDGE_COMPONENTS } from '@/data/knowledgeTaxonomy';
import { analyzeRecallContext } from '@/services/adaptive/knowledgeTracing';
import { learningEventRepository } from '@/services/adaptive/learningEventRepository';
import {
  applyLearningEventToMastery,
  buildAllSkillEvidenceSummaries,
  createEmptyMasteryRecord,
} from '@/services/adaptive/masteryEngine';
import {
  buildDefaultLearnerProfile,
  inferErrorPatternFromMistake,
  migrateFromQuestStore,
} from '@/services/adaptive/profileMigration';
import type { QuestStoreState } from './useQuestStore';

export interface AdaptiveStoreState {
  schemaVersion: number;
  hasMigratedFromM4: boolean;
  profile: LearnerProfile;
  masteryByKc: Record<string, KnowledgeMasteryRecord>;
  skillEvidence: Record<ExtendedSkillDomain, AdaptiveSkillEvidence>;
  extendedReviews: Record<string, ExtendedReviewItem>;
  adaptiveMistakes: AdaptiveMistakeRecord[];
  dailyPlan: DailyStudyPlan | null;
  weeklyPlan: WeeklyStudyPlan | null;
  activeSession: OrchestratedSessionState | null;
  rejectedRecommendationIds: string[];
  recentEventCount: number;

  // Actions
  ensureMigratedFromQuestStore: (questState: QuestStoreState) => void;
  updateProfile: (patch: Partial<LearnerProfile>) => void;
  recordLearningEvent: (
    input: Omit<
      LearningEvent,
      'id' | 'schemaVersion' | 'timestamp' | 'attemptNumber' | 'isDelayedRecall' | 'delayHoursSinceLastSeen' | 'isTransferContext'
    > & { timestamp?: string; itemKey?: string },
  ) => { recorded: boolean; duplicateIgnored: boolean };
  setManualDifficulty: (domain: ExtendedSkillDomain, level: AdaptiveDifficultyLevel | null) => void;
  rejectRecommendation: (contentId: string) => void;
  toggleExcludedTopic: (topic: string) => void;
  upsertExtendedReviewItem: (item: ExtendedReviewItem) => void;
  setAdaptivePlans: (daily: DailyStudyPlan | null, weekly: WeeklyStudyPlan | null) => void;
  saveActiveSession: (session: OrchestratedSessionState | null) => void;
  advanceMistakeStage: (
    mistakeId: string,
    stage: AdaptiveMistakeRecord['stage'],
    timestamp?: string,
  ) => void;
  resetAdaptiveState: () => void;
}

function buildInitialMasteryMap(): Record<string, KnowledgeMasteryRecord> {
  const map: Record<string, KnowledgeMasteryRecord> = {};
  for (const kc of KNOWLEDGE_COMPONENTS) {
    map[kc.id] = createEmptyMasteryRecord(kc.id);
  }
  return map;
}

function createInitialAdaptiveState() {
  const profile = buildDefaultLearnerProfile({});
  const masteryByKc = buildInitialMasteryMap();
  const skillEvidence = buildAllSkillEvidenceSummaries(masteryByKc, []);
  return {
    schemaVersion: ADAPTIVE_SCHEMA_VERSION,
    hasMigratedFromM4: false,
    profile,
    masteryByKc,
    skillEvidence,
    extendedReviews: {} as Record<string, ExtendedReviewItem>,
    adaptiveMistakes: [] as AdaptiveMistakeRecord[],
    dailyPlan: null as DailyStudyPlan | null,
    weeklyPlan: null as WeeklyStudyPlan | null,
    activeSession: null as OrchestratedSessionState | null,
    rejectedRecommendationIds: [] as string[],
    recentEventCount: 0,
  };
}

export const useAdaptiveStore = create<AdaptiveStoreState>()(
  persist(
    (set, get) => ({
      ...createInitialAdaptiveState(),

      ensureMigratedFromQuestStore: (questState) => {
        if (get().hasMigratedFromM4) return;
        const migrated = migrateFromQuestStore(questState);
        const events = learningEventRepository.getEventsSync();
        const skillEvidence = buildAllSkillEvidenceSummaries(
          migrated.masteryByKc,
          events,
          migrated.profile.manualDifficultyOverride,
        );
        set({
          hasMigratedFromM4: true,
          profile: migrated.profile,
          masteryByKc: migrated.masteryByKc,
          skillEvidence,
          extendedReviews: migrated.extendedReviews,
          adaptiveMistakes: migrated.adaptiveMistakes,
        });
      },

      updateProfile: (patch) => {
        set((state) => {
          const nextProfile: LearnerProfile = {
            ...state.profile,
            ...patch,
            ieltsTargets: {
              ...state.profile.ieltsTargets,
              ...(patch.ieltsTargets ?? {}),
            },
            updatedAt: new Date().toISOString(),
          };
          return {
            profile: nextProfile,
            skillEvidence: buildAllSkillEvidenceSummaries(
              state.masteryByKc,
              learningEventRepository.getEventsSync(),
              nextProfile.manualDifficultyOverride,
            ),
          };
        });
      },

      recordLearningEvent: (input) => {
        const state = get();
        if (input.idempotencyKey && learningEventRepository.hasIdempotencyKey(input.idempotencyKey)) {
          return { recorded: false, duplicateIgnored: true };
        }

        const timestamp = input.timestamp ?? new Date().toISOString();
        const validKcs = input.knowledgeComponentIds.filter((id) => Boolean(KNOWLEDGE_COMPONENT_BY_ID[id]));
        const kcIds = validKcs.length > 0 ? validKcs : ['kc-english'];

        const priorEvents = learningEventRepository.getEventsSync();
        const recallAnalysis = analyzeRecallContext(priorEvents, {
          kcIds,
          contentId: input.contentId,
          itemKey: input.itemKey ?? input.contentId,
          timestamp,
        });

        const fullEvent: LearningEvent = {
          ...input,
          knowledgeComponentIds: kcIds,
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          schemaVersion: ADAPTIVE_SCHEMA_VERSION,
          timestamp,
          attemptNumber: recallAnalysis.attemptNumber,
          isDelayedRecall: recallAnalysis.isDelayedRecall,
          delayHoursSinceLastSeen: recallAnalysis.delayHoursSinceLastSeen,
          isTransferContext: recallAnalysis.isTransferContext,
        };

        const repoRes = learningEventRepository.appendEvent(fullEvent);
        if (repoRes.duplicateIgnored) {
          return { recorded: false, duplicateIgnored: true };
        }

        const nextMastery = { ...state.masteryByKc };
        for (const kcId of kcIds) {
          const prev = nextMastery[kcId] ?? createEmptyMasteryRecord(kcId);
          nextMastery[kcId] = applyLearningEventToMastery(prev, fullEvent);
        }

        // Update structured mistakes if objective error recorded with prompt details
        let nextMistakes = state.adaptiveMistakes;
        if (
          fullEvent.assessmentSource === 'objective_auto' &&
          fullEvent.isCorrect === false &&
          typeof fullEvent.meta?.prompt === 'string' &&
          typeof fullEvent.meta?.expectedAnswer === 'string'
        ) {
          const promptText = fullEvent.meta.prompt;
          const expectedText = fullEvent.meta.expectedAnswer;
          const userAns = String(fullEvent.meta.userAnswer ?? '');
          const expl = String(fullEvent.meta.explanation ?? '');
          const explVi = typeof fullEvent.meta.explanationVi === 'string' ? fullEvent.meta.explanationVi : undefined;
          const existingIdx = nextMistakes.findIndex(
            (m) => m.prompt === promptText && m.expectedAnswer === expectedText,
          );
          if (existingIdx >= 0) {
            nextMistakes = nextMistakes.map((m, idx) =>
              idx === existingIdx
                ? {
                    ...m,
                    userAnswer: userAns,
                    lastOccurredAt: timestamp,
                    occurrenceCount: m.occurrenceCount + 1,
                    stage: 'identified',
                    delayedReviewConfirmedAt: undefined,
                  }
                : m,
            );
          } else {
            const firstKc = KNOWLEDGE_COMPONENT_BY_ID[kcIds[0]];
            const newMistake: AdaptiveMistakeRecord = {
              id: `amst-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              contentId: fullEvent.contentId,
              skill: fullEvent.skill,
              knowledgeComponentIds: kcIds,
              cefrLevel: fullEvent.cefrLevel ?? state.profile.selfReportedCefr,
              questionStyle: fullEvent.questionStyle,
              errorPattern: inferErrorPatternFromMistake(promptText, expl),
              prompt: promptText,
              userAnswer: userAns,
              expectedAnswer: expectedText,
              explanation: expl,
              explanationVi: explVi,
              createdAt: timestamp,
              lastOccurredAt: timestamp,
              occurrenceCount: 1,
              stage: 'identified',
              relatedTheoryRoute: firstKc?.theoryRoute ?? '/grammar',
              relatedPracticeRoute: firstKc?.practiceRoute ?? '/review',
            };
            nextMistakes = [newMistake, ...nextMistakes].slice(0, 300);
          }
        }

        const allEvents = learningEventRepository.getEventsSync();
        const skillEvidence = buildAllSkillEvidenceSummaries(
          nextMastery,
          allEvents,
          state.profile.manualDifficultyOverride,
        );

        set({
          masteryByKc: nextMastery,
          skillEvidence,
          adaptiveMistakes: nextMistakes,
          recentEventCount: allEvents.length,
        });

        return { recorded: true, duplicateIgnored: false };
      },

      setManualDifficulty: (domain, level) => {
        set((state) => {
          const nextOverride = { ...state.profile.manualDifficultyOverride };
          if (level === null) delete nextOverride[domain];
          else nextOverride[domain] = level;
          const nextProfile = { ...state.profile, manualDifficultyOverride: nextOverride, updatedAt: new Date().toISOString() };
          return {
            profile: nextProfile,
            skillEvidence: buildAllSkillEvidenceSummaries(
              state.masteryByKc,
              learningEventRepository.getEventsSync(),
              nextOverride,
            ),
          };
        });
      },

      rejectRecommendation: (contentId) => {
        set((state) => ({
          rejectedRecommendationIds: state.rejectedRecommendationIds.includes(contentId)
            ? state.rejectedRecommendationIds
            : [...state.rejectedRecommendationIds, contentId].slice(-100),
        }));
      },

      toggleExcludedTopic: (topic) => {
        set((state) => {
          const cur = state.profile.excludedTopics;
          const nextTopics = cur.includes(topic) ? cur.filter((t) => t !== topic) : [...cur, topic];
          return {
            profile: { ...state.profile, excludedTopics: nextTopics, updatedAt: new Date().toISOString() },
          };
        });
      },

      upsertExtendedReviewItem: (item) => {
        set((state) => ({
          extendedReviews: {
            ...state.extendedReviews,
            [item.itemId]: item,
          },
        }));
      },

      setAdaptivePlans: (dailyPlan, weeklyPlan) => {
        set({ dailyPlan, weeklyPlan });
      },

      saveActiveSession: (activeSession) => {
        set({ activeSession });
      },

      advanceMistakeStage: (mistakeId, stage, timestamp = new Date().toISOString()) => {
        set((state) => ({
          adaptiveMistakes: state.adaptiveMistakes.map((m) => {
            if (m.id !== mistakeId) return m;
            return {
              ...m,
              stage,
              understoodAt: stage === 'understood' ? timestamp : m.understoodAt,
              immediateRetryPassedAt:
                stage === 'practiced' || stage === 'awaiting_delayed_review'
                  ? timestamp
                  : m.immediateRetryPassedAt,
              delayedReviewDueAt:
                stage === 'awaiting_delayed_review'
                  ? new Date(new Date(timestamp).getTime() + 86_400_000).toISOString()
                  : m.delayedReviewDueAt,
              delayedReviewConfirmedAt:
                stage === 'confirmed_retained' ? timestamp : m.delayedReviewConfirmedAt,
            };
          }),
        }));
      },

      resetAdaptiveState: () => {
        learningEventRepository.clearAllEvents();
        set(createInitialAdaptiveState());
      },
    }),
    {
      name: 'english-quest-adaptive-v1',
      version: ADAPTIVE_SCHEMA_VERSION,
    },
  ),
);
