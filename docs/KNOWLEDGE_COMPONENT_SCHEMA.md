# Knowledge Component (KC) Taxonomy Schema

- **Schema Version:** `KNOWLEDGE_TAXONOMY_VERSION = '1.0.0'`
- **Source File:** [`knowledgeTaxonomy.ts`](../frontend/src/data/knowledgeTaxonomy.ts)
- **Type Definitions:** [`adaptive.ts`](../packages/shared/src/types/adaptive.ts)

## 1. Design Goals

- Provide a fine-grained hierarchical skill graph (`parentId` + DAG `prerequisiteIds`) rooted at `kc-english`.
- Avoid ungrounded guesses: `resolveKCsForExercise()` uses high-confidence structural prefixes (`relatedKnowledgeId`, `lessonId`, grammar IDs, question style like `true_false_not_given` / `matching_headings`, exercise type like `dictation` / `pronunciation_discrimination`) rather than fabricating micro-KC tags when item-level metadata is absent (documented in [`MILESTONE_5_AUDIT.md`](./MILESTONE_5_AUDIT.md)).

## 2. Fields of `KnowledgeComponent`

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Unique stable KC identifier (e.g., `kc-vocab-collocations`) |
| `title` / `titleVi` | `string` | English title and bilingual Vietnamese label |
| `category` | `KnowledgeCategory` | One of `vocabulary`, `grammar`, `listening`, `speaking`, `reading`, `writing`, `pronunciation`, `communication`, `ielts` |
| `parentId` | `string \| null` | Parent KC in the hierarchy (`null` only for `kc-english`) |
| `prerequisiteIds` | `string[]` | Directed acyclic prerequisites validated by `validateKnowledgeTaxonomy()` |
| `skillDomains` | `ExtendedSkillDomain[]` | Linked domains (`vocabulary`, `grammar`, `listening`, `speaking`, `reading`, `writing`, `pronunciation`, `communication`) |
| `defaultDifficulty` | `1..7` | Initial difficulty anchor across the 7-tier scale |
| `recommendedCefrRange` | `[CEFRLevel, CEFRLevel]` | Applicable CEFR band |
| `assessmentMethods` | `KnowledgeAssessmentMethod[]` | Honest valid measurement paths |
| `contentRefPrefixes` | `string[]` | ID prefixes used for content attribution |
| `theoryRoute` / `practiceRoute` | `string` | Direct navigation links into English Quest theory & practice modules |

## 3. Validation Guarantees

`validateKnowledgeTaxonomy()` runs automatically in unit tests and verifies:
1. Zero duplicate KC IDs.
2. Every `parentId` and `prerequisiteId` resolves cleanly to a real KC.
3. No self-dependencies and zero cycles across prerequisite edges.
4. Non-empty bilingual titles, skill domains, and assessment methods on every node.
