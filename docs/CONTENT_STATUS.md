# English Quest — Current Content Status

> Updated: 2026-12-03 | Synchronized with regenerated [CONTENT_QUALITY_REPORT.md](./CONTENT_QUALITY_REPORT.md) (`0` errors, `0` warnings; Milestone 4 Batch 4D Complete on `feature/massive-knowledge-expansion`)

This document records **exact observed repository counts** only—never counting planned later-batch items as finished work.

## Cumulative Content Inventory

| Content Category | Baseline (Phase 1) | Milestone 1 + 2 Added | Milestone 3 + 4A–4D Added | Combined Total | Long-Term Blueprint Target | Completion Status |
|---|---:|---:|---:|---:|---:|---|
| Learning Path CEFR Units | 12 *(A1–B1 u1–4)* | 0 | 36 *(M3: A1–B1 u5–8 + B2–C2 u1–8)* | **48** *(8 per level)* | 48+ | **Complete (All A1–C2 Active)** |
| Learning Path Lessons | 48 | 0 | 216 *(M3: 6 per unit)* | **264** | 264+ | **Complete** |
| Structured Assessments & CEFR Exams | 0 | 0 | 45 *(M3: 36 unit + 6 level exams + 3 diag/review)* | **45** | 45+ | **Complete** |
| Vocabulary & Lexical Entries | 24 | 1,444 | 4,953 *(Batch 4B A1–C2)* | **6,421** | 15,000 | **Batch 4B Target Exceeded (`6,421`)** |
| Phrasal Verbs, Idioms & Collocations | 0 | 0 | 2,567 *(Batch 4C: 805 PV, 546 Idioms, 1,216 Collocations)* | **2,567** | 2,100+ | **Batch 4C Exceeded (`8,988` lexical + multiword)** |
| Word Families & Commonly Confused Words | 0 | 0 | 596 *(Batch 4D: 292 Word Families + 304 Confused Contrasts)* | **596** | 370+ | **Batch 4D Exceeded (`9,584` combined lexical/precision)** |
| Expression Function Groups | 0 | 0 | 25 *(Batch 4C: 3-tier pragmatic ladders + dialogues)* | **25** | 24+ | **Batch 4C Complete (`25`)** |
| Grammar Lessons, Contrasts & Registers | 7 | 48 | 108 *(+108 deep lessons, +76 Contrasts, +83 Register Ladders)* | **163 lessons (+159 labs)** | 160+ | **Batch 4D Complete (`163` lessons + `76` comparisons + `83` registers)** |
| Thematic Vocabulary Collections | 0 | 30 | 50 *(Batch 4B)* | **80** | 200 | **Batch 4B Complete (`80/200`; Batch 4E -> 200)** |
| Interactive Exercises & Quizzes | 200 | 744 *(M1)* + 1,830 *(M2)* | 1,608 *(M3)* + 160 *(40/40)* + 122 *(4C)* + 1,834 *(4D drills & quizzes)* | **6,498** | 20,000 | M1–M4D Verified (`6,498`) |
| Curated Open Educational Resources | 0 | 36 | 0 | **36** | 30+ | **Milestone Target Met** |
| CEFR Matrix Specifications | 3 active | 6 full A1–C2 | All 6 interactive tracks unlocked | **6 levels** | 6 levels | **Complete (A1–C2 Active)** |
| Listening Lessons | 6 | 120 | 0 | **126** | 600 | **M2 Target Met (Batch 4E -> 200+)** |
| Speaking Lessons | 7 | 120 *(+6 guides)* | 0 | **127** | 600 | **M2 Target Met (Batch 4E -> 200+)** |
| Pronunciation Academy Lessons | 0 | 48 | 0 | **48** | 150 | **M2 Target Met** |
| Shadowing Studio Sessions | 0 | 60 | 0 | **60** | — | **M2 Target Met** |
| Practical Conversation Scenarios | 0 | 60 | 0 | **60** | 300 | **M2 Target Met** |
| Think in English Drills | 0 | 30 | 0 | **30** | — | **M2 Target Met** |
| Integrated 4-Skill Units | 0 | 24 | 0 | **24** | — | **Complete (24 loops)** |
| Reading Passages | 6 | 120 | 0 | **126** | 600 | **M2 Target Met (Batch 4E -> 200+)** |
| Writing Activities | 7 | 90 | 0 | **97** | 400 | **M2 Target Met (Batch 4E -> 150+)** |
| IELTS Mastery Center & Mock Exams | 7 | 0 | 384 *(80 L, 100 S, 60 R, 60 W, 10 Idea, 60 Strategy, 2 Full 40/40 Mocks, 12 Mini-Mocks)* | **391** | 500 | **Batch 4A Repaired & Expanded** |
| Sharded Global Search Entries | 0 | 0 | 11,369 *(4 lazy domain shards refreshed for Batch 4D)* | **11,369** | All entities | **Batch 4D Refreshed (`Ctrl+K`)** |

## Bundle & Integration Architecture

- All `content/` datasets and `content/search/` index shards load **lazily** via dynamic `import()` in [content/index.ts](../content/index.ts) and [knowledgeSearch.ts](../frontend/src/services/knowledgeSearch.ts).
- Full 40Q Listening + 40Q Reading mocks isolate their large passage/script payloads inside [mock_full_ac.ts](../content/ielts/mock_full_ac.ts) and [mock_full_gt.ts](../content/ielts/mock_full_gt.ts).
