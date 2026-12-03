import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const C2_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-c2-09-fossilized-subjunctives',
    cefrLevel: 'C2',
    title: 'Formulaic & Concessive Subjunctives (Be It / Come What May / Far Be It / Suffice It)',
    summary: 'Deploy classic English rhetorical expressions gracefully with accurate punctuation and nuanced register.',
    summaryVi: 'Các cấu trúc giả định cổ điển hóa thạch (Formulaic Subjunctives): Be it... or..., Come what may, Far be it from me, Suffice it to say.',
    objectives: [
      'Balance disjunctive concessions cleanly with "be it [A] or [B]" / "whether it be [A] or [B]".',
      'Apply idiomatic stance softeners ("Far be it from me to judge", "Suffice it to say that...") naturally in formal essays and commentary.',
      'Spot fixed uninflected verbs inside "Come what may", "So be it", and "Lest + Subject + bare V1 / should".',
    ],
    detailedExplanation:
      'High-register C2 prose retains compact historic subjunctive idioms where "be" or bare verbs appear uninflected regardless of tense or number. "Be it [noun/adj] or [noun/adj]" serves as an ultra-concise substitute for "Whether it is A or B..." ("Every artisan craft—be it lacquerware or bamboo weaving—requires steady hands"). Likewise, "Suffice it to say (that)..." condenses long evidence cleanly, while "Lest [sb] (should) + V1" expresses formal preventative fear ("for fear that...").',
    structures: [
      { label: 'Inverted Whether-Range', formula: '..., be it + Option A + or + Option B, ...', example: 'Daily study—be it five minutes or thirty—builds streaks.' },
      { label: 'Rhetorical Disclaimers', formula: 'Far be it from me to + V1 | Suffice it to say (that)...', example: 'Suffice it to say, ferry maintenance paid off cleanly.' },
      { label: 'Precautionary "Lest"', formula: 'Main Clause + LEST + S + (should) + Bare V1 / Be (NO "not"!)', example: 'Write labels clearly lest vials be mixed up.' },
    ],
    usageRules: [
      'Remember "Lest" ALREADY means "in order that ... NOT", so NEVER follow "lest" with a negative word (*"lest he shouldn’t forget"* crashes logically -> "lest he forget")!',
      'Keep "Far be it from me TO..." paired strictly with "to + V1" ("Far be it from me to criticize...").',
    ],
    exceptions: [
      'Avoid piling stiff formulaic subjunctives into everyday small talk ("Come what may" fits solemn vows; casual chats say "No matter what happens").',
    ],
    examples: [
      { english: 'Every coastal livelihood, be it shrimping or salt farming, hinges on calm tides.', vietnamese: 'Mọi sinh kế ven biển, dù là nuôi tôm hay làm muối, đều nương tựa vào con nước êm.' },
      { english: 'Come what may during monsoon months, morning radio broadcasts stay crisp.', vietnamese: 'Dẫu chuyện gì xảy ra suốt mùa mưa bão, bản tin phát thanh sáng vẫn luôn sắc nét.' },
      { english: 'Far be it from me to question veteran carpenters’ timber seasoning steps!', vietnamese: 'Tôi đâu dám mạo muội chất vấn quy trình phơi gỗ của các bác thợ mộc lão luyện!' },
      { english: 'Keep backup notebooks inside dry pouches lest sudden spray smudge pencil ink.', vietnamese: 'Giữ sổ dự phòng trong túi khô kẻo bọt sóng bất ngờ làm nhòe nét mực bút chì.' },
      { english: 'Suffice it to say, adding evening bus loops cut tardiness sharply.', vietnamese: 'Chỉ cần nói ngắn gọn rằng việc thêm chuyến xe buýt tối đã giảm trễ giờ rõ rệt.' },
    ],
    commonMistakes: [
      { wrong: 'Pack spare batteries carefully lest your field recorder doesn’t stop.', right: 'Pack spare batteries carefully lest your field recorder stop.', why: '"Lest" already means "so that ... not" and pairs with bare subjunctive positive "stop" (or "should stop").' },
      { wrong: 'Suffice to saying, clean diagrams clarify dense proofs fast.', right: 'Suffice it to say, clean diagrams clarify dense proofs fast.', why: 'Fixed idiomatic opener retains dummy "it" + infinitive: "Suffice it to say".' },
    ],
    comparisons: [
      { structure: 'be it ... or ... vs. whether it is ... or ...', difference: 'Identical logical scope; "be it A or B" creates crisp rhythmic compression mid-sentence.', example: 'Be it summer or winter vs. Whether it is summer or winter.' },
    ],
    speakingTip: 'Drop "Suffice it to say..." once in formal presentations when skipping dull technical tables to deliver the punchline cleanly!',
    writingTip: 'Use "be it economic or environmental," once cleanly inside IELTS Task 2 multi-factor essays to display effortless C2 syntax.',
    reviewSummary: 'be it A or B = whether A or B; Far be it from me to...; Suffice it to say...; lest + S + bare V1 (NO negative after lest!).',
    quiz: [
      gEx({ id: 'qc2-09-1', topicId: 'gram-c2-09-fossilized-subjunctives', type: 'multiple_choice', instruction: 'Apply inverted subjunctive range.', prompt: 'Consistent language immersion—___ focused listening or casual reading—slowly sharpens intuition.', options: ['was it', 'be it', 'is it', 'should be it'], correctAnswer: 'be it', explanation: 'Formulaic mid-sentence concession covering two options uses "be it A or B".', explanationVi: 'Cụm nhượng bộ gộp hai khả năng chuẩn C2 ở giữa câu là "be it ... or ...".', difficulty: 3 }),
      gEx({ id: 'qc2-09-2', topicId: 'gram-c2-09-fossilized-subjunctives', type: 'fill_blank', instruction: 'Apply precautionary bare subjunctive cleanly.', prompt: 'Tie folding awnings tightly at dusk lest sudden squalls ___ (tear) canvas corners.', correctAnswer: 'tear', acceptableAnswers: ['should tear'], explanation: 'Formal "lest" takes positive bare subjunctive V1 "tear" (or "should tear").', explanationVi: 'Sau liên từ phòng ngừa "lest" dùng động từ nguyên mẫu không chia (hoặc should + V1): "tear".', difficulty: 3 }),
      gEx({ id: 'qc2-09-3', topicId: 'gram-c2-09-fossilized-subjunctives', type: 'error_correction', instruction: 'Remove double negative inside lest.', prompt: 'Rewrite accurately: "Label glass spice bottles cleanly lest cooks won’t mistake salt for sugar."', correctAnswer: 'Label glass spice bottles cleanly lest cooks mistake salt for sugar.', acceptableAnswers: ['Label glass spice bottles cleanly lest cooks should mistake salt for sugar.'], explanation: '"Lest" carries built-in negative precaution ("for fear that... not"), forbidding negative "won’t".', explanationVi: '"Lest" đã hàm ý phủ định ("kẻo lại...") nên động từ theo sau giữ khẳng định nguyên mẫu "mistake".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-10-subtle-modal-perfects',
    cefrLevel: 'C2',
    title: 'Nuanced Modal Expressions (May Well / Might Just As Well / Would Sooner Have V3)',
    summary: 'Express subtle probability boosts, pragmatic resignation, and hindsight preferences with idiomatic C2 precision.',
    summaryVi: 'Cụm khuyết thiếu sắc thái tinh tế trình độ C2: may well (rất có thể), might just as well (thà làm luôn cho rồi), would sooner (thà... hơn).',
    objectives: [
      'Intensify genuine plausibility neatly using "may/might WELL + V1 / have V3" (= quite likely indeed!).',
      'Spot "might as well / might just as well" expressing practical "there’s nothing better to lose" resignation.',
      'Compare counterfactual hindsight preferences with "would rather / would sooner have + V3".',
    ],
    detailedExplanation:
      'Small adverbs wedged inside modal phrases shift pragmatic meaning sharply at C2! "She MAY know" = 50% neutral chance; "She MAY WELL know" jumps upward to ~75% "quite likely true — don’t be surprised!" Conversely, "We might AS WELL walk" carries zero probability sense — it means "Since the bus is stuck anyway, walking makes equal/better practical sense!". Watch time shifts too: "I would sooner HAVE stayed home" expresses deep preference about a PAST choice!',
    structures: [
      { label: 'High Plausibility Boost', formula: 'S + may / might + WELL + V1 / HAVE + V3', example: 'Early fog may well have delayed morning boats.' },
      { label: 'Pragmatic Equal Option', formula: 'S + may / might (just) AS WELL + V1 (also: as well HAVE V3!)', example: 'Hold on—shops shut early, so we might as well cook!' },
      { label: 'Past Counterfactual Preference', formula: 'S + would rather / sooner + HAVE + V3 (+ than...)', example: 'I’d sooner have walked than waited an hour.' },
    ],
    usageRules: [
      'Notice "may NOT well..." is invalid for probability — to say something is likely NOT true, say "may well NOT + V1" ("Fares may well NOT drop soon")!',
      '"Would sooner" acts as an elevated stylish twin to "would rather" — place subjects after it identically in Past/Past Perfect ("I’d sooner you hadn’t said that").',
    ],
    exceptions: [
      'Notice irony in "You might as well talk to a brick wall!" (= effort feels totally pointless!).',
    ],
    examples: [
      { english: 'That unusually bright halo around noon light may well signal incoming showers.', vietnamese: 'Vầng hào quang sáng quanh mặt trời giữa trưa đó rất có thể báo hiệu mưa rào sắp tới.' },
      { english: 'Since tea water is already boiling, we might just as well steep extra jasmine.', vietnamese: 'Vì nước trà đun sôi sẵn rồi, tụi mình tiện tay pha thêm ít hoa nhài luôn cho rồi.' },
      { english: 'Honestly, travelers would sooner have sailed overnight than crawled on mud roads.', vietnamese: 'Thật lòng thì du khách thà đi tàu thủy qua đêm còn hơn bò chậm trên đường bùn lầy.' },
      { english: 'Older ferry schedules might well have confused guests unfamiliar with tidal charts.', vietnamese: 'Lịch phà cũ rất có khả năng đã khiến những vị khách chưa rành lịch thủy triều bối rối.' },
      { english: 'Waiters noticed evening regulars may well not return once noisy drills start.', vietnamese: 'Nhân viên quán nhận ra khách quen buổi tối rất có thể sẽ không quay lại nếu tiếng khoan ồn vang.' },
    ],
    commonMistakes: [
      { wrong: 'These sudden spring delays might not well boost confidence -> fix position!', right: 'These sudden spring delays might well not boost confidence.', why: 'Keep "well" directly after "might/may" and BEFORE "not" ("might well not").' },
      { wrong: 'Yesterday we would sooner stay inside than hike through sleet.', right: 'Yesterday we would sooner have stayed inside than hiked through sleet.', why: 'Past preference about yesterday requires "would sooner have + V3".' },
    ],
    comparisons: [
      { structure: 'might well vs. might as well', difference: '"might well" = quite probable ("likely!"); "might as well" = practical resignation ("why not / since...").', example: 'Prices may well climb (likely!) vs. We may as well buy now (pragmatic!).' },
    ],
    speakingTip: 'Use "may well" naturally when hedging nuanced predictions ("Remote hybrid work may well reshape mid-tier towns over this decade").',
    writingTip: '"Early critics might well have underestimated..." adds scholarly modesty without sounding indecisive in C2 essays.',
    reviewSummary: 'may/might WELL (+ not) = quite probable; might (just) as well = nothing to lose / practical choice; would sooner have V3 = past preference.',
    quiz: [
      gEx({ id: 'qc2-10-1', topicId: 'gram-c2-10-subtle-modal-perfects', type: 'multiple_choice', instruction: 'Separate probability vs. pragmatic resignation.', prompt: 'Since every café along Pier Two closed early for repairs, cyclists ___ brew fresh coffee back at camp.', options: ['may well', 'might as well', 'would rather have', 'must have'], correctAnswer: 'might as well', explanation: 'Practical "since A happened, let’s simply do B" option takes "might as well".', explanationVi: 'Sắc thái "đằng nào cũng thế rồi, thôi làm B luôn cho tiện" dùng "might as well".', difficulty: 3 }),
      gEx({ id: 'qc2-10-2', topicId: 'gram-c2-10-subtle-modal-perfects', type: 'fill_blank', instruction: 'Position negative "not" cleanly after may well.', prompt: 'Hold on—short ungraded quizzes may ___ not predict steady exam stamina cleanly.', correctAnswer: 'well', explanation: 'Elevated plausibility of negative outcome uses word order "may well not + V1".', explanationVi: 'Diễn đạt khả năng cao sẽ KHÔNG xảy ra dùng đúng trật tự "may well not".', difficulty: 3 }),
      gEx({ id: 'qc2-10-3', topicId: 'gram-c2-10-subtle-modal-perfects', type: 'error_correction', instruction: 'Shift preference back into yesterday’s past.', prompt: 'Rewrite accurately: "Looking back at last weekend’s flood, they would sooner stay indoors."', correctAnswer: 'Looking back at last weekend’s flood, they would sooner have stayed indoors.', explanation: 'Counterfactual past preference takes "would sooner have + V3" ("have stayed").', explanationVi: 'Lựa chọn tiếc nuối hướng về quá khứ cuối tuần trước phải dùng "would sooner have stayed".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-11-rhetorical-inversion-mastery',
    cefrLevel: 'C2',
    title: 'Extended Rhetorical Inversion (So Clear An Argument Did... / Little Did They Know)',
    summary: 'Wield C2 rhetorical inversions across modified noun phrases, negative conditions, and narrative foresight effortlessly.',
    summaryVi: 'Đảo ngữ tu từ đỉnh cao: "So + adj + a/an + Noun + trợ động từ + S...", "Little did they realize...", và "Not once / In no way / Under no circumstances".',
    objectives: [
      'Handle singular noun phrasing inside fronted "So"-inversion ("So compelling a case did she make that...").',
      'Spot dramatic hindsight inversion ("Little did crews realize..." = they had NO idea at the time!).',
      'Contrast "At no time / Under no circumstances / On no account" negative policy bans accurately.',
    ],
    detailedExplanation:
      'At C2, inversion moves cleanly beyond plain "Never have I..." into nuanced rhetorical emphasis. Notice TWO high-value structures: (1) Fronting "Little did + Subject + suspect / realize / know..." creates vivid narrative foreshadowing ("Little did travelers suspect how calm the pass would look!"); (2) Pulling a singular countable noun phrase forward with "So" splits the article right between adjective and noun ("So compelling an essay did Minh draft..." — contrast "Such a compelling essay...").',
    structures: [
      { label: 'Split-Article "So" Inversion', formula: 'SO + Adjective + a/an + Singular Noun + Aux + S + V + THAT...', example: 'So crisp a tone did she achieve that crowds hushed.' },
      { label: 'Foreshadowing "Little"', formula: 'Little + did/do + S + realize / know / suspect + Wh-/that...', example: 'Little did engineers know valves had rusted!' },
      { label: 'Policy Prohibition Fronting', formula: 'Under no circumstances / On no account / At no point + Aux/Should + S + V', example: 'Under no circumstances should seals be cracked.' },
    ],
    usageRules: [
      '"Little" here works as a pure NEGATIVE ("almost none / zero awareness"), completely distinct from positive "A little did..." (which NEVER inverts!).',
      'Keep "do / does / did" base verb forms strictly clean after inversion ("Little did she KNOW", NEVER *"did she knew"*!).',
    ],
    exceptions: [
      'Notice "Only too..." or "Not a little..." stays positive and NEVER triggers inversion!',
    ],
    examples: [
      { english: 'Little did island elders imagine that solar boats would double visitors safely.', vietnamese: 'Các bậc cao niên trên đảo đâu ngờ tàu năng lượng mặt trời lại giúp lượng khách tăng gấp đôi êm ái.' },
      { english: 'So gentle an introduction did the cellist play that tears welled calmly.', vietnamese: 'Nghệ sĩ cello tấu khúc dạo êm ái đến nỗi nước mắt lặng lẽ chực trào.' },
      { english: 'Under no circumstances should wet wool blankets sit touching warm heaters.', vietnamese: 'Trong bất kỳ hoàn cảnh nào cũng không được để chăn len ướt chạm máy sưởi nóng.' },
      { english: 'In no way does quiet regional accent limit crystal-clear global speech.', vietnamese: 'Giọng vùng miền mộc mạc không hề cản trở lời nói rõ ràng tầm quốc tế chút nào.' },
      { english: 'Not a single safety seal did night wardens leave unchecked before departure.', vietnamese: 'Không một niêm phong an toàn nào bị nhân viên gác đêm bỏ sót chưa kiểm tra trước khi xuất bến.' },
    ],
    commonMistakes: [
      { wrong: 'So clear explanation did tutors offer that everyone passed cleanly.', right: 'So clear an explanation did tutors offer that everyone passed cleanly.', why: 'Singular countable "explanation" keeps indefinite article "an" after "clear": "So clear an explanation".' },
      { wrong: 'On no account drivers must overtake buses near sharp foggy bends.', right: 'On no account must drivers overtake buses near sharp foggy bends.', why: 'Negative policy opener "On no account" inverts modal "must" before subject "drivers".' },
    ],
    comparisons: [
      { structure: 'Little did he know vs. A little I knew', difference: '"Little" (without "a") = zero suspicion -> INVERTS ("Little did he guess"); "A little" = slight knowledge -> NO inversion!', example: 'Little did we realize (No idea!) vs. A little did -> invalid! Use We knew a little.' },
    ],
    speakingTip: 'Drop "In no way does that imply..." neatly during lively formal debates to challenge sweeping straw-man claims politely.',
    writingTip: 'Use "Under no circumstances should..." strictly once inside strong policy warnings or ethics sections so punch stays authentic.',
    reviewSummary: 'SO + Adj + a/an + Singular Noun + Aux + S; Little did S know; Under no circumstances / In no way + Aux + S.',
    quiz: [
      gEx({ id: 'qc2-11-1', topicId: 'gram-c2-11-rhetorical-inversion-mastery', type: 'multiple_choice', instruction: 'Match split article inside fronted "So"-inversion.', prompt: '___ convincing an argument did the town botanist present that dredging stopped immediately.', options: ['Such', 'So', 'How', 'Very'], correctAnswer: 'So', explanation: 'Pattern "[SO + Adjective + a/an + Noun]" places "So" before "convincing an argument".', explanationVi: 'Mẫu tách mạo từ "[So + Tính từ + a/an + Danh từ]" đứng đầu đảo ngữ dùng "So".', difficulty: 3 }),
      gEx({ id: 'qc2-11-2', topicId: 'gram-c2-11-rhetorical-inversion-mastery', type: 'fill_blank', instruction: 'Use uninflected base verb after inverted did.', prompt: 'Little did early planners ___ (foresee) how fast electric bike demand would surge.', correctAnswer: 'foresee', explanation: 'Inverted past auxiliary "did" requires bare infinitive V1 "foresee".', explanationVi: 'Sau trợ động từ đảo ngữ "did" dùng động từ nguyên mẫu V1 "foresee".', difficulty: 2 }),
      gEx({ id: 'qc2-11-3', topicId: 'gram-c2-11-rhetorical-inversion-mastery', type: 'error_correction', instruction: 'Invert after negative phrase "In no way".', prompt: 'Rewrite accurately: "In no way brief setbacks weaken disciplined long-term focus."', correctAnswer: 'In no way do brief setbacks weaken disciplined long-term focus.', explanation: 'Fronted negative "In no way" requires auxiliary inversion "do brief setbacks weaken".', explanationVi: 'Cụm phủ định "In no way" đứng đầu câu bắt buộc đảo trợ động từ "do" trước "brief setbacks".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-12-resumptive-summative-modifiers',
    cefrLevel: 'C2',
    title: 'Resumptive & Summative Modifiers (Rhetorical Echoes & Thesis Capsules)',
    summary: 'Elevate complex multi-clause sentences cleanly without messy ", which" confusion using summative nouns and crisp resumptive echoes.',
    summaryVi: 'Cụm bổ nghĩa tóm tắt (Summative: "...a discovery that...") và lặp từ nhịp điệu (Resumptive: "...patient, patient in a way that...") tránh lỗi câu dài lê thê.',
    objectives: [
      'Replace vague sentential ", which" with precision SUMMATIVE NOUNS (", an achievement that / , a policy likely to...").',
      'Create dramatic rhetorical balance using RESUMPTIVE MODIFIERS (repeating the key keyword cleanly before extending it!).',
      'Distinguish periodic climax sentences (holding main point at end) vs. loose cumulative sentences.',
    ],
    detailedExplanation:
      'Notice how ", which" at the end of long clauses often confuses readers over WHAT "which" refers to! At C2 mastery, fix that instantly with a SUMMATIVE MODIFIER: pick one sharp summary noun (", a breakthrough that...", ", a discrepancy which...", ", an assumption that...") encapsulating the ENTIRE previous clause, then launch your relative extension cleanly! Meanwhile, a RESUMPTIVE MODIFIER echoes one vivid noun or adjective right after a comma ("She practiced patiently—patiently enough to quiet doubt") for lyrical balance.',
    structures: [
      { label: 'Summative Capsule Noun', formula: 'Full Clause, + a/an [Summary Noun: outcome / shift / obstacle] + that/which...', example: 'Fares fell cleanly, a shift that drew families to rail.' },
      { label: 'Resumptive Rhetorical Echo', formula: '... KEY WORD, KEY WORD + modifier extending meaning cleanly', example: 'Good speech demands clarity—clarity rooted in listening.' },
      { label: 'Periodic vs. Cumulative Focus', formula: 'Suspend main S+V until end (Periodic) vs. Expand right after main point (Cumulative)', example: 'Despite glare, mud, and heat, hikers pressed upward.' },
    ],
    usageRules: [
      'Avoid vague standalone ", which" whenever three different nouns sit just ahead of it — insert a summative capsule noun ("a setback that...", "a milestone that...") instead!',
      'Keep resumptive echoes rare (one per speech or essay!) so poetic punch stays genuinely moving rather than repetitive.',
    ],
    exceptions: [
      'Colon + summary noun works smoothly too ("Our craft boils down to one habit: daily deliberate spacing").',
    ],
    examples: [
      { english: 'Coastal villages wired every schoolroom with clean solar backup, an investment that kept lights bright during gales.', vietnamese: 'Các xã ven biển lắp điện mặt trời dự phòng cho mọi phòng học, một khoản đầu tư giúp đèn luôn sáng suốt mùa bão.' },
      { english: 'Fluency grows through small quiet habits, habits repeated patiently across ordinary weeks.', vietnamese: 'Sự lưu loát nảy nở từ những thói quen nhỏ thầm lặng, những thói quen được lặp đi lặp lại qua tuần tháng bình dị.' },
      { english: 'City ridership climbed forty percent, a milestone suggesting reliable buses convert hesitant drivers.', vietnamese: 'Lượng khách công cộng toàn thành phố tăng bốn mươi phần trăm, cột mốc cho thấy xe buýt chuẩn giờ sẽ thu hút người lái xe.' },
      { english: 'The apprentice sought mastery—mastery built not on speed, yet on clean intonation.', vietnamese: 'Người học việc khao khát sự tinh thông—sự tinh thông không xây trên tốc độ, mà trên ngữ điệu chuẩn xác.' },
      { english: 'Across steep valleys, misty bridges, and cobbled turns, hikers walked steadily toward shelter.', vietnamese: 'Qua thung lũng dốc, cầu sương mù và khúc cua đá sỏi, người đi bộ vẫn vững bước hướng về lán trú.' },
    ],
    commonMistakes: [
      { wrong: 'Ferry engines switched silently to battery power on Tuesday, which reduced fish market smog dramatically -> vague antecedent if crowded; polish cleanly!', right: 'Ferry engines switched to quiet battery power on Tuesday, a transition that sharply cut harbor smog.', why: 'Replacing ", which" with a crisp summative noun ("a transition that...") sharpens exact reference cleanly.' },
      { wrong: 'Volunteers stayed patient, a patience that won anxious tourists calmly -> align noun vs adj!', right: 'Volunteers stayed patient—patient with an empathy that calmed anxious tourists smoothly.', why: 'Resumptive echoes mirror exact word class cleanly ("patient — patient with...") rather than abrupt shifts.' },
    ],
    comparisons: [
      { structure: ', which... vs. , a consequence that...', difference: '", which" leaves listeners scanning backwards; ", a consequence that..." names the exact lens immediately!', example: 'Rain fell hard, which stopped play vs. Rain fell hard, an interruption that spared dry boots.' },
    ],
    speakingTip: 'Resumptive echoes ("We need calm cities—cities where kids can walk...") shine naturally during closing arguments of speeches!',
    writingTip: 'Use ONE ", a development that..." or ", an outcome underscoring..." in IELTS Task 2 paragraphs to lift Band 8+ lexical-grammatical cohesion.',
    reviewSummary: 'Summative ", [summary noun] + that..." cures vague ", which"; Resumptive repeats the key noun/adj smoothly; Periodic holds climax till end.',
    quiz: [
      gEx({ id: 'qc2-12-1', topicId: 'gram-c2-12-resumptive-summative-modifiers', type: 'multiple_choice', instruction: 'Eliminate vague clause antecedent neatly.', prompt: 'Solar microgrids replaced noisy diesel drums across five islands, ___ cut monthly clinic fuel bills in half.', options: ['that cleanly', 'a transition that', 'what immediately', 'it smoothly'], correctAnswer: 'a transition that', explanation: 'Summative modifier "a transition that" names the shift concisely and avoids vague pronoun errors.', explanationVi: 'Cụm danh từ tóm tắt "a transition that..." gói gọn cả ý phía trước, rõ nghĩa hơn nhiều so với "that/which" mơ hồ.', difficulty: 3 }),
      gEx({ id: 'qc2-12-2', topicId: 'gram-c2-12-resumptive-summative-modifiers', type: 'fill_blank', instruction: 'Create clean resumptive lexical echo.', prompt: 'Careful editors cherish precision—___ (precise) that reveals subtle meaning in six words.', correctAnswer: 'precision', explanation: 'Resumptive modifier mirrors the exact anchor noun "precision" immediately after the dash.', explanationVi: 'Phép lặp nhịp điệu (Resumptive) lặp lại chính xác danh từ trọng tâm "precision" ngay sau gạch ngang.', difficulty: 3 }),
      gEx({ id: 'qc2-12-3', topicId: 'gram-c2-12-resumptive-summative-modifiers', type: 'error_correction', instruction: 'Upgrade comma splice into summative noun capsule.', prompt: 'Rewrite accurately: "Morning trains skipped unnecessary depot halts, this measure trimmed commutes cleanly."', correctAnswer: 'Morning trains skipped unnecessary depot halts, a measure that trimmed commutes cleanly.', explanation: 'Two independent clauses separated only by a comma splice turn smoothly into a summative appositive ", a measure that...".', explanationVi: 'Chuyển cụm "this measure trimmed..." (lỗi nối bằng dấu phẩy) thành cụm tóm tắt ", a measure that trimmed...".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-13-extraposition-end-weight',
    cefrLevel: 'C2',
    title: 'Complex Extraposition & End-Weight Architecture (It Strikes Observers As...)',
    summary: 'Balance heavy multi-clause research findings cleanly by placing short anchors first and complex clauses last.',
    summaryVi: 'Cấu trúc đẩy mệnh đề nặng về cuối câu (Extraposition & End-Weight): dùng chủ ngữ giả "It..." nâng cao ("It strikes one as telling that...") để tránh câu nặng đầu.',
    objectives: [
      'Spot top-heavy clumsy openers ("That municipal transit, zoning reform, and fuel taxes must coordinate clearly goes without saying" -> extrapose behind "It goes without saying that...")!',
      'Master elevated C2 extraposition frames: "It strikes [sb] as telling that...", "It remains open to question whether...", "It stands to reason that...".',
      'Distinguish false vs. true extraposition (some verbs like "seem, appear, turn out, chance" REQUIRE extraposition: NEVER say *"That he survived turned out"*!).',
    ],
    detailedExplanation:
      'Long English noun subjects strain reader memory before reaching the main verb! Experienced C2 writers follow End-Weight Architecture: keep the sentence opener light, push long heavy "that/whether/wh-" clauses cleanly toward the period behind dummy "It". Notice a crucial syntactic rule too: several high-frequency academic verbs (SEEM, APPEAR, TURN OUT, CHANCE, HAPPEN, FOLLOW) DEMAND mandatory extraposition—you can say "It turned out that ferries docked safely", NEVER *"That ferries docked safely turned out"*!',
    structures: [
      { label: 'Mandatory Extraposition Verbs', formula: 'It seems / appears / turns out / stands to reason + THAT + Clause', example: 'It turns out that coastal winds helped solar cooling.' },
      { label: 'Evaluative C2 Frame', formula: 'It strikes observers as telling / ironic + THAT + Clause', example: 'It strikes analysts as telling that savings climbed.' },
      { label: 'Prepositional Extraposition', formula: 'Verb + IT + to/as + Noun/Adj + THAT-Clause', example: 'I owe it to mentors that I speak calmly today.' },
    ],
    usageRules: [
      'NEVER write *"That trains delayed seemed / appeared"* — "seem" and "appear" reject clausal subjects outright, requiring preparatory "It seemed that...".',
      'Maintain clean parallel rhythm when extraposing two coordinated "that"-clauses: repeat "that" on BOTH ("It appears that costs rose AND that quality fell", preventing misreading!).',
    ],
    exceptions: [
      'Deliberate top-heavy "That"-subjects CAN work cleanly right before crisp short conclusions ("That spacing works is clear"), yet extrapose whenever the clause exceeds 8–10 words!',
    ],
    examples: [
      { english: 'It stands to reason that quieter streets attract walkers and neighborhood diners.', vietnamese: 'Hoàn toàn hợp lý khi đường phố yên tĩnh hơn sẽ thu hút người đi bộ và thực khách địa phương.' },
      { english: 'It struck visiting planners as telling that even tiny alleys kept bike racks full.', vietnamese: 'Điều khiến các nhà quy hoạch khách mời thấy đáng chú ý là ngay cả ngõ nhỏ giá xe đạp cũng kín chỗ.' },
      { english: 'It remains open to debate whether weekend rail passes outweigh road repairs.', vietnamese: 'Việc liệu vé tàu cuối tuần có vượt trội hơn sửa đường bộ hay không vẫn còn nhiều ý kiến khác nhau.' },
      { english: 'It turned out that mist cleared right before the harbor boats lifted anchor.', vietnamese: 'Hóa ra sương tan ngay đúng lúc mấy chiếc thuyền cảng vừa kéo neo lên.' },
      { english: 'It goes without saying that well-lit pedestrian crossings protect elder residents.', vietnamese: 'Chẳng cần nói cũng rõ rằng vạch qua đường đủ sáng bảo vệ người cao tuổi rất tốt.' },
    ],
    commonMistakes: [
      { wrong: 'That coastal reeds filter silt efficiently appears clearly.', right: 'It appears clearly that coastal reeds filter silt efficiently.', why: 'Verb "appear" cannot take a fronted "that"-clause subject; extrapose behind "It".' },
      { wrong: 'Hold on—we found surprising that nobody brought extra water flasks.', right: 'We found it surprising that nobody brought extra water flasks.', why: 'Object extraposition after "find / deem / consider + adj + that" requires dummy "it".' },
    ],
    comparisons: [
      { structure: 'It turns out that... vs. That... turned out', difference: '"It turns out..." is 100% grammatical; putting the heavy "that"-clause first before "turns out" crashes completely!', example: 'It transpired that schedules changed (YES) vs. *That schedules changed transpired (NO).' },
    ],
    speakingTip: 'Drop "It goes without saying that..." and "It turns out that..." naturally into IELTS Part 3 analytical points!',
    writingTip: 'Extraposing two coordinated findings behind "It seems evident not only that... but also that..." lifts academic readability effortlessly.',
    reviewSummary: 'seem/appear/turn out/happen DEMAND extraposed "It ... that"; find/make + IT + adj + that; follow End-Weight with heavy subjects.',
    quiz: [
      gEx({ id: 'qc2-13-1', topicId: 'gram-c2-13-extraposition-end-weight', type: 'multiple_choice', instruction: 'Spot mandatory extraposition verb rule.', prompt: 'Choose the grammatically valid sentence reporting an unexpected outcome:', options: ['That solar arrays lowered roof heat by four degrees turned out.', 'How solar arrays cooled roofs appeared clearly.', 'It turned out that solar arrays lowered roof heat by four degrees.', 'Because solar arrays lowered heat seemed obvious.'], correctAnswer: 'It turned out that solar arrays lowered roof heat by four degrees.', explanation: 'Verb "turn out" requires mandatory extraposition with preparatory "It".', explanationVi: 'Động từ "turn out" bắt buộc đẩy mệnh đề "that" về cuối sau chủ ngữ giả "It".', difficulty: 3 }),
      gEx({ id: 'qc2-13-2', topicId: 'gram-c2-13-extraposition-end-weight', type: 'fill_blank', instruction: 'Insert object extraposition dummy pronoun.', prompt: 'Review panels deemed ___ essential that emergency lanterns stay charged daily.', correctAnswer: 'it', explanation: 'Pattern "deem / consider + IT + Adj + that..." strictly requires dummy "it".', explanationVi: 'Cấu trúc "deem / find / consider + IT + tính từ + that" bắt buộc giữ tân ngữ giả "it".', difficulty: 2 }),
      gEx({ id: 'qc2-13-3', topicId: 'gram-c2-13-extraposition-end-weight', type: 'error_correction', instruction: 'Fix ungrammatical clausal subject before seems.', prompt: 'Rewrite accurately: "That afternoon ferries halt earlier during winter months seems likely."', correctAnswer: 'It seems likely that afternoon ferries halt earlier during winter months.', explanation: 'Extrapose the heavy "That"-clause after "It seems likely" since "seem" bans clausal subjects.', explanationVi: '"Seem" không nhận mệnh đề "That..." làm chủ ngữ; đưa ra sau dùng "It seems likely that...".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-14-precision-policy-prepositions',
    cefrLevel: 'C2',
    title: 'Precision Legal & Academic Prepositions (Notwithstanding / Pursuant To / Barring / Vis-à-Vis)',
    summary: 'Interpret and use high-register policy, legal, and academic connectors cleanly without misplacing prepositional objects.',
    summaryVi: 'Giới từ nâng cao trong văn bản học thuật, pháp lý & chính sách: notwithstanding (bất chấp), pursuant to (theo đúng), barring (trừ phi), vis-à-vis (so với/đối diện với).',
    objectives: [
      'Use "notwithstanding" cleanly both BEFORE nouns ("Notwithstanding initial delays...") and formally AFTER ("delays notwithstanding").',
      'Distinguish "barring + obstacle" (= except if X happens!) from "owing to / pursuant to + rule".',
      'Keep object structure clean (Noun Phrases or Gerunds ONLY — NEVER bare conjugated clauses right after these prepositions!).',
    ],
    detailedExplanation:
      'C2 texts—policy reports, legal contracts, scholarly articles—compress full concession or conditional clauses down into precision single-word prepositions. "Notwithstanding" works like an elevated "despite" ("Notwithstanding budget limits, clean libraries thrived"). "Barring" condenses "unless X prevents it" cleanly ("Barring gales, ferries depart at noon"). "Pursuant to" ties directly to an official regulation ("Pursuant to Article 4..."), and "irrespective of" ignores variable factors ("irrespective of income").',
    structures: [
      { label: 'Elevated Concession', formula: 'NOTWITHSTANDING + Noun Phrase (OR Noun + notwithstanding)', example: 'Notwithstanding brisk frosts, orchards thrived.' },
      { label: 'Exceptional Blocker', formula: 'BARRING + Potential Obstacle, Future Clause', example: 'Barring technical snags, boats dock at nine.' },
      { label: 'Policy & Comparison', formula: 'PURSUANT TO [rule] | IRRESPECTIVE OF [factor] | VIS-À-VIS [counterpart]', example: 'Transit discounts apply irrespective of age.' },
    ],
    usageRules: [
      'Treat "notwithstanding, barring, pursuant to, irrespective of" strictly as PREPOSITIONS — never follow them straight with Subject + Verb (*"Notwithstanding fuel prices climbed"* crashes -> "Notwithstanding rising fuel prices...")!',
      'Notice "regardless of / irrespective of" smoothly pair with Wh-noun clauses too ("irrespective of whether tickets rise").',
    ],
    exceptions: [
      'Archaic "Notwithstanding that + clause" still survives occasionally in court opinions, yet stick to clean Noun Phrases in essays.',
    ],
    examples: [
      { english: 'Notwithstanding modest grant funding, village volunteers built twelve footbridges.', vietnamese: 'Bất chấp kinh phí tài trợ khiêm tốn, tình nguyện viên địa phương đã dựng mười hai cây cầu đi bộ.' },
      { english: 'Barring unexpected monsoon floods, bridge paving concludes cleanly by August.', vietnamese: 'Trừ trường hợp lũ gió mùa bất ngờ, việc lát mặt cầu sẽ hoàn tất gọn vào tháng Tám.' },
      { english: 'Pursuant to updated harbor safety codes, lifejackets hang outside every cabin.', vietnamese: 'Theo đúng quy chuẩn an toàn cảng mới, áo phao được treo ngay bên ngoài từng khoang tàu.' },
      { english: 'Equal clean-water access stays vital irrespective of rural distance from hubs.', vietnamese: 'Quyền tiếp cận nước sạch bình đẳng vẫn thiết yếu bất kể khoảng cách nông thôn xa trung tâm.' },
      { english: 'Solar boat reliability now compares favorably vis-à-vis aging diesel craft.', vietnamese: 'Độ tin cậy của tàu năng lượng mặt trời nay sánh ngang thuận lợi so với tàu dầu cũ.' },
    ],
    commonMistakes: [
      { wrong: 'Notwithstanding coastal gusts intensified sharply, fishermen anchored calmly.', right: 'Notwithstanding sharp coastal gusts, fishermen anchored calmly.', why: 'Preposition "Notwithstanding" needs a noun phrase ("sharp coastal gusts") or "the fact that...", never a bare clause.' },
      { wrong: 'Despite irrespective of age, every rider wears protective vests.', right: 'Irrespective of age, every rider wears protective vests.', why: 'Never stack redundant "Despite" in front of "irrespective of".' },
    ],
    comparisons: [
      { structure: 'barring vs. owing to', difference: '"Barring snow, trails stay open" = EXCEPT if snow happens; "Owing to snow, trails shut" = BECAUSE snow already happened!', example: 'Barring failure (if none!) vs. Owing to failure (caused by!).' },
    ],
    speakingTip: '"Regardless of..." and "Barring last-minute traffic..." sound natural and sharp in fluent speech without sounding bookish like "pursuant to".',
    writingTip: 'One crisp "Notwithstanding these logistical constraints," at a C2 Task 2 paragraph pivot shows commanding academic command.',
    reviewSummary: 'Notwithstanding = elevated despite (+ Noun); Barring = unless obstacle strikes; Irrespective of = regardless of; Pursuant to = per regulation.',
    quiz: [
      gEx({ id: 'qc2-14-1', topicId: 'gram-c2-14-precision-policy-prepositions', type: 'multiple_choice', instruction: 'Select exact legal/conditional preposition.', prompt: '___ unforeseen electrical transformer failures, evening concert lighting runs brightly till midnight.', options: ['Owing to', 'Barring', 'Pursuant to', 'Whereas'], correctAnswer: 'Barring', explanation: 'Meaning "except in the event of an unexpected blocker" selects "Barring".', explanationVi: 'Giới từ mang nghĩa "trừ phi có sự cố cản trở xảy ra" dùng "Barring".', difficulty: 3 }),
      gEx({ id: 'qc2-14-2', topicId: 'gram-c2-14-precision-policy-prepositions', type: 'fill_blank', instruction: 'Complete formal regulatory link ("in accordance with").', prompt: '___ to Clause Nine of the marine accord, bicycles travel free offshore.', correctAnswer: 'Pursuant', explanation: 'Fixed formal regulatory link meaning "in compliance with" is "Pursuant to".', explanationVi: 'Cụm giới từ hành chính pháp lý "tuân theo quy định nào" là "Pursuant to".', difficulty: 3 }),
      gEx({ id: 'qc2-14-3', topicId: 'gram-c2-14-precision-policy-prepositions', type: 'error_correction', instruction: 'Convert finite clause after preposition to noun phrase.', prompt: 'Rewrite accurately: "Notwithstanding maintenance costs increased by twelve percent, service hours expanded."', correctAnswer: 'Notwithstanding a twelve-percent increase in maintenance costs, service hours expanded.', acceptableAnswers: ['Notwithstanding the twelve-percent increase in maintenance costs, service hours expanded.', 'Although maintenance costs increased by twelve percent, service hours expanded.'], explanation: 'Preposition "Notwithstanding" governs a noun phrase ("a twelve-percent increase...") or switches cleanly to conjunction "Although".', explanationVi: 'Giới từ "Notwithstanding" chỉ đi với cụm danh từ ("a twelve-percent increase..."); muốn giữ mệnh đề động từ thì đổi sang "Although".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-15-syntactic-ambiguity-diagnostics',
    cefrLevel: 'C2',
    title: 'Syntactic Ambiguity Repair (Squinting Modifiers, Negation Scope & Pronoun Referents)',
    summary: 'Spot and fix subtle C2 meaning splits caused by ambiguous pronouns, squinting adverbs, and "All ... not" traps.',
    summaryVi: 'Khử nhập nhằng cú pháp C2: trạng từ đứng kẹt giữa hai vế (Squinting Modifier), phạm vi phủ định "All ... not", và đại từ mơ hồ nhiều vật trước đó.',
    objectives: [
      'Spot SQUINTING MODIFIERS ("Mentors who correct essays QUICKLY lose patience" -> does quickly modify "correct" OR "lose"?) and reposition cleanly!',
      'Distinguish total negation ("None of the boats arrived") from ambiguous partial negation ("All boats did not arrive" -> clarify as "Not all boats arrived"!).',
      'Cure ambiguous pronoun "it / they / this" when two same-number antecedents appear ahead.',
    ],
    detailedExplanation:
      'Grammatically spotless sentences can STILL mislead readers when structure points TWO ways at once! Watch three subtle C2 clarity traps: (1) Squinting Adverbs sitting midway between TWO verbs ("Learners who review flashcards OFTEN boost scores" — review often, OR boost often?); (2) Ambiguous "It/This" when two candidate nouns exist ("When tea poured into mugs, THEY cracked" -> wait, teapots or mugs? Repeat the exact noun!); (3) Negation scope ("Every train doesn’t stop here" blurs; specify either "No trains stop here" OR "Not every train stops here").',
    structures: [
      { label: 'Squinting Adverb Fix', formula: 'Move ambiguous adverb ("frequently / quickly") cleanly BEFORE or AFTER exact target verb!', example: 'Students who often read vs. Students often succeed.' },
      { label: 'Negation Scope Clarity', formula: 'NO / NONE (0%) vs. NOT ALL / NOT EVERY (Partial <100%)', example: 'Not every wooden bridge allows trucks. (NEVER *All bridges don’t...)' },
      { label: 'Clear Antecedent Rule', formula: 'Repeat short concrete noun or "the latter/former" when two plurals compete!', example: 'Washers touch glass lids; keep the glass spotless.' },
    ],
    usageRules: [
      'Never leave vague bare "This" opening a sentence after a multi-idea paragraph without attaching a sharp summary noun ("This finding...", "This discrepancy...").',
      'Watch misplaced prepositional attachments ("Watch hawks soaring through binoculars" -> wait, are hawks wearing binoculars?! Move "Through binoculars, watch hawks soaring").',
    ],
    exceptions: [
      'Proverbs preserve traditional "All ... not" ("All that glitters is not gold"), yet modern C2 prose strictly replaces it with "Not all...".',
    ],
    examples: [
      { english: 'Not every coastal bamboo ferry runs past sunset during winter months.', vietnamese: 'Không phải chuyến phà tre ven biển nào cũng chạy qua lúc mặt trời lặn vào mùa đông.' },
      { english: 'Using clean binoculars, birdwatchers spotted rare storks wading in lagoons.', vietnamese: 'Nhìn qua ống nhòm trong rõ, người ngắm chim phát hiện đàn cò quý đang lội đầm.' },
      { english: 'Instructors who praise effort promptly help shy apprentices stay motivated.', vietnamese: 'Những người thầy khen ngợi nỗ lực kịp thời giúp học trò rụt rè giữ vững động lực.' },
      { english: 'Minh packed two cameras before handing Lan the strap; she admired the camera.', vietnamese: 'Minh xếp hai chiếc máy ảnh trước khi đưa dây đeo cho Lan; cô ngắm chiếc máy ảnh.' },
      { english: 'Few drivers realized that wet leaves hid potholes—an oversight causing flat tires.', vietnamese: 'Ít tài xế nhận ra lá ướt che mất ổ gà—một sự sơ suất dẫn tới xẹp lốp.' },
    ],
    commonMistakes: [
      { wrong: 'Inspectors told builders on Tuesday that faulty gates must close -> did they tell them on Tuesday, OR close on Tuesday?', right: 'On Tuesday, inspectors told builders that faulty gates must close.', why: 'Front "On Tuesday" if naming the announcement day (or place at end cleanly if closing date).' },
      { wrong: 'All students in rural academies do not commute by ferry -> meant only some do not!', right: 'Not all students in rural academies commute by ferry.', why: 'Clarify partial negation explicitly with fronted "Not all...", avoiding ambiguous "All ... not".' },
    ],
    comparisons: [
      { structure: 'All X are not vs. Not all X are', difference: '"All books aren’t crisp" risks implying 0% or <100%; "Not all books are crisp" unmistakably means some aren’t!', example: 'Not every boat carries sonar vs. No boat carries sonar.' },
    ],
    speakingTip: 'Notice comedic attachment traps when talking fast ("I saw an owl driving to Hue" -> clarify "While driving to Hue, I saw an owl!").',
    writingTip: 'Run the "Noun Repeat Test" during final essay proofreading: whenever "this / it / they" leaves even 1 second of hesitation, plug the exact short noun back in.',
    reviewSummary: 'Fix squinting modifiers cleanly by pinning to one verb; replace vague "All ... not" with "Not all..." vs. "None"; eliminate vague "it/they/this".',
    quiz: [
      gEx({ id: 'qc2-15-1', topicId: 'gram-c2-15-syntactic-ambiguity-diagnostics', type: 'multiple_choice', instruction: 'Eliminate humorous prepositional modifier attachment.', prompt: 'Pick the sentence free of unintended misplaced attachment:', options: ['Minh photographed golden lotus blossoms strolling along the timber dock.', 'Strolling along the timber dock, Minh photographed golden lotus blossoms.', 'Minh photographed strolling lotus blossoms along the dock cleanly.', 'Golden lotus blossoms photographed Minh strolling along the dock.'], correctAnswer: 'Strolling along the timber dock, Minh photographed golden lotus blossoms.', explanation: 'Moving "Strolling along the timber dock," to front beside "Minh" shows Minh—not the flowers—strolled.', explanationVi: 'Đưa cụm phân từ "Strolling along the timber dock" lên đầu đứng sát ngay bên chủ ngữ "Minh" để tránh hiểu nhầm hoa sen đang đi dạo.', difficulty: 2 }),
      gEx({ id: 'qc2-15-2', topicId: 'gram-c2-15-syntactic-ambiguity-diagnostics', type: 'fill_blank', instruction: 'Clarify partial negation cleanly.', prompt: '___ all coastal wooden piers withstand category-four typhoons cleanly.', correctAnswer: 'Not', acceptableAnswers: ['not'], explanation: 'Fronted "Not all..." unmistakably expresses partial truth ("some do not") without negation ambiguity.', explanationVi: 'Phủ định bộ phận rõ nghĩa tuyệt đối dùng "Not all..." đứng đầu câu.', difficulty: 2 }),
      gEx({ id: 'qc2-15-3', topicId: 'gram-c2-15-syntactic-ambiguity-diagnostics', type: 'error_correction', instruction: 'Cure squinting adverb ambiguity clearly.', prompt: 'Clarify (meaning: regular practice heals nerves): "Trainees who record dialogues frequently overcome stage fear."', correctAnswer: 'Trainees who frequently record dialogues overcome stage fear.', acceptableAnswers: ['Trainees who record dialogues often overcome stage fear.'], explanation: 'Move "frequently" straight before "record" so it unambiguously modifies recording (or qualify clearly).', explanationVi: 'Kéo trạng từ "frequently" đặt ngay trước "record" ("who frequently record dialogues") để tránh hiểu nhầm sang "frequently overcome".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-16-cohesive-shell-nouns',
    cefrLevel: 'C2',
    title: 'Anaphoric Cohesion & Shell Nouns (This Discrepancy / Such A Premise / The Former)',
    summary: 'Weave long paragraphs together tightly using smart demonstrative noun capsules instead of bare "This / That".',
    summaryVi: 'Liên kết mạch lạc bằng Danh từ vỏ bọc (Shell Nouns): thay vì viết cộc lốc "This shows...", dùng "This discrepancy / Such an approach / This oversight...".',
    objectives: [
      'Diagnose and cure vague paragraph links ("This proves..." -> "This seasonal shift proves...").',
      'Pick exact attitude-carrying shell nouns ("discrepancy, oversight, milestone, constraint, premise, predicament, phenomenon").',
      'Deploy "the former ... the latter" accurately ONLY when referencing TWO clean nearby options.',
    ],
    detailedExplanation:
      'Examiners spot Band 8.5 academic writing in two seconds simply by reading the opening words of each sentence! Weak essays start sentences with bare floating "This shows...", leaving readers asking "Hold on—this WHAT?". Master writers attach an analytical SHELL NOUN directly onto "This / These / Such": if sentence 1 showed an error, sentence 2 opens with "This oversight..."; if sentence 1 noted contradictory numbers, sentence 2 opens with "This discrepancy...". The noun both summarizes sentence 1 AND guides sentence 2’s exact angle!',
    structures: [
      { label: 'Neutral Capsule Links', formula: 'This development / shift / trend / pattern / phenomenon + Verb', example: 'This gradual shift reshaped coastal housing.' },
      { label: 'Critical / Evaluative Shells', formula: 'This oversight / discrepancy / constraint / shortcoming / flaw', example: 'Such an oversight leaves boats exposed to gales.' },
      { label: 'Two-Item Reference', formula: 'the former (1st mentioned) ... the latter (2nd mentioned)', example: 'Between ferries and rails, the latter cuts rain delays.' },
    ],
    usageRules: [
      'Use "the former / the latter" strictly for TWO items ("between tea and coffee")—for THREE items, use "the first... the last"!',
      'Notice "Such a [noun]" captures a TYPE/QUALITY already described ("Such a bottleneck..." = bottlenecks of that kind).',
    ],
    exceptions: [
      '"This" CAN stand alone neatly in crisp conversational dialogue ("Hold on—hear this! That settles it!"), reserving shell nouns primarily for academic and workplace prose.',
    ],
    examples: [
      { english: 'Ticket revenue rose twelve percent while trips dipped; this discrepancy puzzled clerks.', vietnamese: 'Doanh thu vé tăng mười hai phần trăm trong khi lượt chuyến giảm; sự chênh lệch này khiến nhân viên bối rối.' },
      { english: 'Inspectors skipped testing rubber gaskets during cold checks—an oversight that proved costly.', vietnamese: 'Thanh tra bỏ qua bước kiểm gioăng cao su khi chạy nguội—một sơ suất về sau rất tốn kém.' },
      { english: 'Coastal villages face both tidal salt intrusion and shrinking soil—the latter hurts orchards fastest.', vietnamese: 'Làng ven biển vừa đối mặt xâm nhập mặn vừa thu hẹp đất trồng—yếu tố sau làm hại vườn cây nhanh nhất.' },
      { english: 'Such a constraint forces engineers to design lighter battery packs from scratch.', vietnamese: 'Rào cản như vậy buộc các kỹ sư phải thiết kế cụm pin nhẹ hơn ngay từ đầu.' },
      { english: 'This encouraging milestone confirms that steady spacing multiplies retention.', vietnamese: 'Cột mốc đáng khích lệ này khẳng định rằng việc ôn giãn cách đều đặn giúp tăng ghi nhớ bội phần.' },
    ],
    commonMistakes: [
      { wrong: 'Entrepreneurs balance cost, speed, and waste; the latter determines recycling plans.', right: 'Entrepreneurs balance cost, speed, and waste; the final factor determines recycling plans.', why: 'When three items appear ("cost, speed, waste"), replace "the latter" with "the final factor / the last".' },
      { wrong: 'Bare opener fix: Buses lacked ramps. This alienated elderly commuters badly.', right: 'Buses lacked low ramps. This design flaw alienated elderly commuters.', why: 'Attach precise shell noun ("This design flaw") directly to "This" for sharp academic cohesion.' },
    ],
    comparisons: [
      { structure: 'This vs. This phenomenon/oversight', difference: 'Bare "This" floats ambiguously; "This [shell noun]" frames your reader’s exact interpretation smoothly!', example: 'This worries planners vs. This demographic trend worries planners.' },
    ],
    speakingTip: 'Summarize your own Part 3 argument cleanly mid-answer using "That kind of approach works because..." or "This shift helps..."!',
    writingTip: 'Replace EVERY standalone sentence-initial "This + verb" in IELTS Task 2 drafts with "This [trend / policy / constraint / measure] + verb"!',
    reviewSummary: 'Replace bare "This..." with "This [discrepancy/oversight/trend/shift]"; reserve "former/latter" strictly for TWO items.',
    quiz: [
      gEx({ id: 'qc2-16-1', topicId: 'gram-c2-16-cohesive-shell-nouns', type: 'multiple_choice', instruction: 'Pick the exact evaluative shell noun.', prompt: 'Two weather sensors recorded conflicting humidity readings across the exact same bay; ___ puzzled researchers.', options: ['this discrepancy', 'this former', 'this latter', 'that cleanly'], correctAnswer: 'this discrepancy', explanation: 'Mismatching contradictory data figures are summarized crisply by "this discrepancy".', explanationVi: 'Sự sai lệch trái ngược giữa hai số liệu được gói gọn chính xác bằng danh từ vỏ bọc "this discrepancy".', difficulty: 2 }),
      gEx({ id: 'qc2-16-2', topicId: 'gram-c2-16-cohesive-shell-nouns', type: 'fill_blank', instruction: 'Apply two-item order reference accurately.', prompt: 'Travelers weigh overnight ferries against hillside trains; the ___ (second choice) spares sea sickness.', correctAnswer: 'latter', explanation: 'The second of two listed alternatives is "the latter".', explanationVi: 'Đối tượng được nhắc tới thứ hai trong cặp hai lựa chọn gọi là "the latter".', difficulty: 2 }),
      gEx({ id: 'qc2-16-3', topicId: 'gram-c2-16-cohesive-shell-nouns', type: 'error_correction', instruction: 'Repair 3-item misuse of the latter.', prompt: 'Rewrite accurately: "Planners evaluate gravel depth, pipe width, and ditch slope; the latter controls runoff."', correctAnswer: 'Planners evaluate gravel depth, pipe width, and ditch slope; the final factor controls runoff.', acceptableAnswers: ['Planners evaluate gravel depth, pipe width, and ditch slope; the third controls runoff.', 'Planners evaluate gravel depth, pipe width, and ditch slope; slope controls runoff.'], explanation: 'Reserve "the latter" solely for pairs of two; with three items, specify "the final factor / the third / ditch slope".', explanationVi: '"The latter" chỉ dùng khi có đúng 2 vế; khi liệt kê 3 yếu tố phải dùng "the final factor / ditch slope".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-17-emphatic-do-litotes-nuance',
    cefrLevel: 'C2',
    title: 'Rhetorical Restraint (Emphatic Do, Litotes "Not Uncommon", & "Not So Much X As Y")',
    summary: 'Wield understated precision and sharpened binary contrasts cleanly like veteran essayists.',
    summaryVi: 'Nghệ thuật nhấn mạnh tinh tế C2: trợ động từ nhấn mạnh "do/did", nói giảm phủ định kép (Litotes: "not uncommon"), và tương phản chính xác "not so much X as Y".',
    objectives: [
      'Spot when understated double-negative Litotes ("not uncommonly", "not negligible", "by no means trivial") softens diplomatic prose purposefully.',
      'Recalibrate misleading absolutes cleanly using "not so much [A] as [B]" ("Success stems not so much from luck as from daily spacing").',
      'Deploy emphatic "do/does/did + base verb" selectively to confirm surprising truth ("Hold on—it DID rain softly overnight, though grass dried fast!").',
    ],
    detailedExplanation:
      'Strong persuasive voices rarely shout with capital letters or stacks of "very, really, definitely"! C2 elegance uses restrained contrast instead. Emphatic "do/does/did" confirms reality gently against prior skepticism ("She DOES practice daily, despite claiming otherwise!"). Litotes ("not uncommon / far from trivial / no small feat") pairs a negative marker with an opposite root to convey measured understatement. Best of all, "not so much [X] as [Y]" corrects an audience’s false diagnosis gracefully without harsh contradiction!',
    structures: [
      { label: 'Emphatic Auxiliary', formula: 'S + DO / DOES / DID + Base V1 (replaces weak "really" when confirming!)', example: 'Slow spacing genuinely DOES double recall!' },
      { label: 'Measured Litotes', formula: 'not uncommon / not without risk / by no means insignificant', example: 'Achieving Band 8 writing is no small achievement.' },
      { label: 'Reframing Contrast', formula: 'not so much + Noun/Prep X + AS + Noun/Prep Y', example: 'Errors arise not so much from laziness as from rush.' },
    ],
    usageRules: [
      'Remember Litotes softens intensity slightly ("not unhappy" = reasonably content, slightly quieter than ecstatic!), so pick positive wording when pure enthusiasm fits better.',
      'Keep parallel parts inside "not so much X as Y": "not so much BECAUSE costs fell AS BECAUSE transit speed rose"!',
    ],
    exceptions: [
      'Notice "no less than forty volunteers" spotlights impressive surprisingly high scale (positive amazement!), contrasting with "no fewer than..." for countable clarity!',
    ],
    examples: [
      { english: 'Afternoon fluency stalls arise not so much from vocabulary gaps as from hesitation.', vietnamese: 'Sự khựng lại khi nói buổi chiều không hẳn do thiếu từ vựng mà do tâm lý rụt rè nhiều hơn.' },
      { english: 'Restoring antique hand-carved temple shutters in under two seasons was no small feat.', vietnamese: 'Phục dựng toàn bộ cửa chớp đình chạm khắc cổ trong chưa đầy hai mùa chẳng phải chiến công nhỏ.' },
      { english: 'Although initial test numbers dipped slightly, long-term accuracy did climb steadily.', vietnamese: 'Dù điểm kiểm tra ban đầu có chùng xuống nhẹ, độ chính xác dài hạn thực sự đã tăng đều.' },
      { english: 'Mild sea mist along limestone cliffs in April is by no means uncommon.', vietnamese: 'Sương biển nhẹ dọc vách đá vôi vào tháng Tư hoàn toàn không hề hiếm gặp chút nào.' },
      { english: 'That coastal workshop drew no fewer than sixty dedicated rural mentors Saturday.', vietnamese: 'Hội thảo vùng biển thứ Bảy rồi thu hút không dưới sáu mươi cố vấn nông thôn tâm huyết.' },
    ],
    commonMistakes: [
      { wrong: 'Victory owed not so much on raw speed than calm balance -> fix prepositions & linker!', right: 'Victory relied not so much on raw speed as on calm balance.', why: '"Not so much ... AS ..." always pairs with "as", mirroring identical preposition "on".' },
      { wrong: 'No less than twelve electric bikes queued neatly outside Pier One.', right: 'No fewer than twelve electric bikes queued neatly outside Pier One.', why: 'Strict C2 academic count clarity prefers "no fewer than" before plural countables.' },
    ],
    comparisons: [
      { structure: 'It’s not wrong vs. It’s spotless', difference: '"not wrong" concedes modest validity politely (Litotes); "spotless" awards full unreserved praise.', example: 'Not ungrateful (moderately fair) vs. Deeply grateful (full praise).' },
    ],
    speakingTip: 'Drop "It’s not so much X, really, it’s more Y..." in Part 3 nuances to pivot smoothly away from weak stereotypes!',
    writingTip: '"Public frustration stems not so much from transit cost as from unpredictability" shines cleanly inside Task 2 body arguments.',
    reviewSummary: 'Emphatic do/did + V1 confirms truth cleanly; Litotes ("not uncommon / no small feat") softens politely; "not so much X AS Y" keeps parallel frames.',
    quiz: [
      gEx({ id: 'qc2-17-1', topicId: 'gram-c2-17-emphatic-do-litotes-nuance', type: 'multiple_choice', instruction: 'Complete exact reframing correlative.', prompt: 'Morning commuter delays grow not so much from narrow road width ___ from unpredictable double-parking.', options: ['than', 'as', 'that', 'like'], correctAnswer: 'as', explanation: 'Reframing contrast idiom strictly closes with "as" ("not so much X as Y").', explanationVi: 'Cấu trúc nắn lại nhận định ("không phải do X mà do Y") dùng cặp cố định "not so much ... as ...".', difficulty: 2 }),
      gEx({ id: 'qc2-17-2', topicId: 'gram-c2-17-emphatic-do-litotes-nuance', type: 'fill_blank', instruction: 'Use countable strict modifier cleanly.', prompt: 'No ___ than thirty hand-carved sampans sailed safely through the morning mist.', correctAnswer: 'fewer', acceptableAnswers: ['less'], explanation: 'Formal precision pairs plural countable nouns ("thirty... sampans") with "fewer".', explanationVi: 'Với danh từ đếm được số nhiều ("thirty sampans"), văn phong chuẩn C2 dùng "No fewer than".', difficulty: 2 }),
      gEx({ id: 'qc2-17-3', topicId: 'gram-c2-17-emphatic-do-litotes-nuance', type: 'error_correction', instruction: 'Restore parallel balance inside "not so much ... as".', prompt: 'Rewrite accurately: "She succeeded not so much because her luck, but rather her steady habit."', correctAnswer: 'She succeeded not so much because of luck as because of her steady habit.', acceptableAnswers: ['She succeeded not so much because of her luck as because of her steady habit.'], explanation: 'Match parallel prepositional phrases ("because of ... as because of ...") cleanly inside "not so much ... as".', explanationVi: 'Giữ cấu trúc hai vế song hành sau "not so much ... as ..." ("because of ... as because of ...").', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-18-punctuation-rhetoric',
    cefrLevel: 'C2',
    title: 'Editorial Punctuation Rhetoric (Colons, Semicolons for Complex Lists & Em-Dashes)',
    summary: 'Control pace, suspense, and multi-layered series clarity effortlessly with colons, heavy semicolons, and em-dashes.',
    summaryVi: 'Dấu câu tu từ cao cấp C2: Dấu hai chấm dẫn chứng/kết quả (:), dấu chấm phẩy cho danh sách lồng phẩy (;), và dấu gạch ngang dài nhấn mạnh (—).',
    objectives: [
      'Use COLONS cleanly strictly AFTER a complete sentence to unveil an explanation, surprise twist, or structured list.',
      'Switch list separators from commas to SEMICOLONS whenever items themselves contain internal commas ("Hanoi, Vietnam; Kyoto, Japan; and Seoul").',
      'Wield EM-DASHES (—) skillfully for emphatic parenthetical asides or crisp dramatic endings.',
    ],
    detailedExplanation:
      'Beginner punctuation marks sentence pauses; C2 punctuation conducts semantic focus! Remember ONE golden Colon Law: whatever sits BEFORE a colon MUST stand as a complete independent clause (avoid breaking verbs from their objects like *"Our hobbies include: hiking, tea..."* — drop that colon!). When a sentence lists three cities/roles that ALREADY contain inner commas ("Mr. Hung, captain; Mrs. Hoa, navigator; and Minh, mechanic"), swap outer commas for bold SEMICOLONS so readers never tangle boundaries!',
    structures: [
      { label: 'Complete-Setup Colon', formula: 'Complete Sentence : Explanation / Proof / Unpacked List', example: 'One quiet truth emerged: consistency beats speed.' },
      { label: 'Complex-Series Semicolon', formula: 'Item 1, detail; Item 2, detail; and Item 3, detail.', example: 'Stops include Hue, historic citadel; Hoi An, lantern town; and Nha Trang.' },
      { label: 'Emphatic Em-Dash', formula: 'Sentence—sharp interruption—continuation. | Sentence—dramatic reveal.', example: 'Only one item survived—Grandma’s cast-iron kettle.' },
    ],
    usageRules: [
      'NEVER insert a colon straight after "including, such as, are, was, or prepositions" (*"Pack items such as: gloves, socks"* -> omit the colon cleanly!).',
      'Notice spacing conventions: keep em-dashes closed cleanly in US style ("tea—a soothing habit—calms") without random spaces on one side only!',
    ],
    exceptions: [
      'Formal American business guides capitalize the first word AFTER a colon if a full multi-sentence quote/rule follows, whereas single explanations stay lowercase cleanly.',
    ],
    examples: [
      { english: 'Three cities shaped coastal trade: Hue, the former capital; Hoi An, the river port; and Quy Nhon, the quiet cove.', vietnamese: 'Ba đô thị định hình thương mại duyên hải: Huế, cố đô xưa; Hội An, thương cảng sông; và Quy Nhơn, vịnh biển êm.' },
      { english: 'One factor outweighed every minor budget gain: long-term commuter reliability.', vietnamese: 'Một yếu tố vượt trên mọi khoản tiết kiệm vặt: độ ổn định đúng giờ cho người đi làm.' },
      { english: 'The morning craft fair offered rare treasures—hand-planed cedar flutes—without steep markups.', vietnamese: 'Hội chợ sáng bày bán báu vật hiếm có—những cây sáo gỗ tuyết tùng bào tay—mà không hề đội giá.' },
      { english: 'Check three essentials cleanly before pushing boats off: dry paddles, bright vests, and tight plugs.', vietnamese: 'Kiểm tra gọn ba vật thiết yếu trước khi đẩy thuyền: mái chèo khô, áo phao sáng màu và nút bịt chặt.' },
      { english: 'Notice the silence at dawn: no engine rumble, only distant lapping tides.', vietnamese: 'Lắng nghe sự tĩnh lặng lúc hừng đông: chẳng tiếng động cơ ầm ĩ, chỉ có tiếng triều vỗ xa xăm.' },
    ],
    commonMistakes: [
      { wrong: 'Our kitchen shelves stock staples including: jasmine rice, ginger, and coarse salt.', right: 'Our kitchen shelves stock staples including jasmine rice, ginger, and coarse salt.', why: 'Do not place a colon directly after preposition "including" or verb "are" before completing the sentence.' },
      { wrong: 'Delegates flew from Hue, Vietnam, Kyoto, Japan, and Penang, Malaysia.', right: 'Delegates flew from Hue, Vietnam; Kyoto, Japan; and Penang, Malaysia.', why: 'Use semicolons to separate major list pairs containing internal commas.' },
    ],
    comparisons: [
      { structure: 'Colon vs. Semicolon', difference: 'Semicolons balance two equal independent clauses (A ; B); Colons turn forward as an arrow unveiling what A promised (A : explanation/list).', example: 'Tea soothed hands; shade cooled eyes vs. Tea offered one gift: calm warmth.' },
    ],
    speakingTip: 'Match punctuation pauses aloud naturally—let a half-second expectant silence signal a spoken colon before delivering your surprise punchline!',
    writingTip: 'Fixing stray colons after "include:" or "are:" and applying semicolons across complex city/role lists instantly sets C2 prose apart cleanly.',
    reviewSummary: 'Colon requires COMPLETE clause ahead (never "include: / are:"); Semicolon separates lists holding inner commas; Em-dash highlights asides cleanly.',
    quiz: [
      gEx({ id: 'qc2-18-1', topicId: 'gram-c2-18-punctuation-rhetoric', type: 'multiple_choice', instruction: 'Respect the complete-clause rule before a colon.', prompt: 'Which sentence punctuates its list with a colon cleanly?', options: ['Hiking supplies should include: woolen socks, crisp maps, and headlamps.', 'For safe night treks, pack three essentials: woolen socks, crisp maps, and headlamps.', 'Such handy essentials as: socks, maps, and lamps sit ready.', 'Pack cleanly: such as wool socks and lamps.'], correctAnswer: 'For safe night treks, pack three essentials: woolen socks, crisp maps, and headlamps.', explanation: 'Only complete setup clause "pack three essentials:" validly introduces a colon list.', explanationVi: 'Trước dấu hai chấm phải là một mệnh đề hoàn chỉnh đủ chủ vị ("pack three essentials:").', difficulty: 2 }),
      gEx({ id: 'qc2-18-2', topicId: 'gram-c2-18-punctuation-rhetoric', type: 'fill_blank', instruction: 'Separate internal-comma list items clearly.', prompt: 'Inspectors toured Da Nang, coastal port___ Da Lat, misty plateau; and Hue, royal citadel.', correctAnswer: ';', explanation: 'Items containing descriptive commas require semicolon ";" boundaries between series elements.', explanationVi: 'Khi các mục liệt kê có sẵn dấu phẩy giải thích bên trong, ngăn cách các mục lớn bằng dấu chấm phẩy ";".', difficulty: 2 }),
      gEx({ id: 'qc2-18-3', topicId: 'gram-c2-18-punctuation-rhetoric', type: 'error_correction', instruction: 'Remove broken colon after verb.', prompt: 'Rewrite accurately: "Our daily morning aims are: crisp vowels, smooth pacing, and natural calm."', correctAnswer: 'Our daily morning aims are crisp vowels, smooth pacing, and natural calm.', acceptableAnswers: ['Our daily morning schedule has three aims: crisp vowels, smooth pacing, and natural calm.'], explanation: 'Omit the colon splitting verb "are" from its predicate nouns (or insert complete setup noun "three aims:").', explanationVi: 'Không đặt dấu hai chấm chia cắt động từ nối "are" khỏi danh từ bổ ngữ phía sau (hoặc thêm cụm "three aims:").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-19-register-calibration-syntax',
    cefrLevel: 'C2',
    title: 'Register Calibration (Spoken Executive vs. Academic Prose vs. Concise Dialogue)',
    summary: 'Shift grammar effortlessly across registers without mixing slang contractions into essays or stiff archaisms into friendly chats.',
    summaryVi: 'Hiệu chỉnh văn phong chuẩn xác giữa Giao tiếp tự nhiên, Văn viết học thuật IELTS/Báo cáo, và Trao đổi công sở trang trọng.',
    objectives: [
      'Convert phrasal idioms & contractions cleanly into Latinate academic verbs in essays ("put up with" -> "tolerate"; "looked into" -> "examined").',
      'Keep friendly chats lively and warm using contractions, front-shifted prepositions, and natural phrasal verbs instead of stiff "hereby/whom" jargon!',
      'Avoid "hyper-corrections" like *"between you and I"* or misplaced *"whom"* acting as a clause subject.',
    ],
    detailedExplanation:
      'True C2 fluency means knowing WHY two grammatically valid sentences do NOT swap contexts freely! Saying "The committee could not put up with the delay no more? — wait: put up with delays" fits spoken complaints, whereas an audit report upgrades smoothly to "could no longer tolerate prolonged delays". Conversely, calling a friend "To whom did you lend my lantern?" sounds playfully theatrical at dinner! Match syntax level cleanly across every sentence inside one text without jarring register clashes.',
    structures: [
      { label: 'Dialogue / Casual Idiom', formula: 'Contractions + End-Prepositions + Everyday Phrasal Verbs', example: 'Who’d you pass the keys to? We’ll catch up soon!' },
      { label: 'Executive / Diplomatic Formal', formula: 'Full Auxiliaries + Modal Hedges + Concise Transitives', example: 'We appreciate your early notice; could we schedule Friday?' },
      { label: 'Academic Research Prose', formula: 'Zero Contractions + Nominal Heads + Preposition + Whom/Which', example: 'The findings upon which municipal policy draws confirm...' },
    ],
    usageRules: [
      'Guard hyper-correction on WHOM: test "he vs. him"! In "the candidate WHO/WHOM mentors agree will excel", the candidate WILL excel ("HE will excel") -> keep WHO, never false *"whom"*!',
      'Never use contractions ("don’t, can’t, won’t") inside printed IELTS Writing Task 1/2 essays or thesis abstracts.',
    ],
    exceptions: [
      'Verbatim spoken quotes cited inside formal reports keep original authentic contractions accurately inside quotation marks.',
    ],
    examples: [
      { english: 'The pilot whom regulators trusted most safely guided ships through thick silt.', vietnamese: 'Vị hoa tiêu được cơ quan quản lý tin cậy nhất đã dẫn tàu an toàn qua vùng bùn cạn.' },
      { english: 'The candidate who we believe will revitalize island transit speaks softly.', vietnamese: 'Ứng viên mà chúng tôi tin sẽ vực dậy giao thông đảo lại ăn nói rất nhẹ nhàng.' },
      { english: 'Formal upgrade: Investigators examined why early sensors misread humidity.', vietnamese: 'Nâng cấp văn phong: Các điều tra viên đã xem xét nguyên nhân cảm biến sớm đọc sai độ ẩm.' },
      { english: 'Natural chat: Hey, who’d you leave the extra bike lock key with?', vietnamese: 'Giao tiếp tự nhiên: Này, lúc nãy bạn gửi chìa khóa xe đạp dự phòng cho ai đấy?' },
      { english: 'Authorities cannot tolerate uninspected cargo boats bypassing night checkpoints.', vietnamese: 'Nhà chức trách không thể dung thứ cho tàu hàng chưa kiểm định né trạm gác đêm.' },
    ],
    commonMistakes: [
      { wrong: 'Hire the technician whom our lead engineer confirmed holds coastal licenses.', right: 'Hire the technician who our lead engineer confirmed holds coastal licenses.', why: 'The pronoun acts as SUBJECT of "holds coastal licenses" ("HE holds..."), requiring "who", not *"whom"*.' },
      { wrong: 'IELTS Task 2 clash: Cities shouldn’t put up with smoky engines anymore.', right: 'Municipalities should no longer tolerate excessive exhaust emissions.', why: 'Replace spoken contraction "shouldn’t", phrasal "put up with", and trailing "anymore" in formal essays.' },
    ],
    comparisons: [
      { structure: 'who (Subject) vs. whom (Object)', difference: 'Even when an interjected "I think / they believe" follows, ask: DOES IT DO THE NEXT VERB? ("who I think [IS ready]" -> HE is -> WHO!).', example: 'The guide WHO we know lives nearby (HE lives!) vs. WHOM we met (met HIM!).' },
    ],
    speakingTip: 'Use contractions ("it’s, don’t, haven’t") freely throughout ALL spoken IELTS parts—never force stiff essay language into conversation!',
    writingTip: 'Notice how keeping register uniform from intro sentence 1 to final conclusion avoids sudden slang bumps inside Band 8 essays.',
    reviewSummary: 'Match contractions/phrasals to spoken warmth vs. formal transitive verbs + full words to essays; guard "who I think IS..." vs. "whom".',
    quiz: [
      gEx({ id: 'qc2-19-1', topicId: 'gram-c2-19-register-calibration-syntax', type: 'multiple_choice', instruction: 'Solve "who/whom + interjection" cleanly.', prompt: 'Select the coordinator ___ our board agrees possesses calm crisis judgment.', options: ['whom', 'who', 'whose', 'which'], correctAnswer: 'who', explanation: 'Pronoun is subject of "possesses" ("our board agrees HE possesses"), requiring subject form "who".', explanationVi: 'Bỏ cụm chen "our board agrees", đại từ làm chủ ngữ cho "possesses" ("HE possesses") nên dùng chuẩn "who" (tránh lỗi bẫy "whom").', difficulty: 3 }),
      gEx({ id: 'qc2-19-2', topicId: 'gram-c2-19-register-calibration-syntax', type: 'fill_blank', instruction: 'Upgrade casual "looked into" into a concise single-word past academic verb.', prompt: 'Engineers systematically ___ morning valve pressure drops throughout June.', correctAnswer: 'investigated', acceptableAnswers: ['examined'], explanation: 'Formal academic prose replaces conversational "looked into" cleanly with "investigated / examined".', explanationVi: 'Văn phong học thuật trang trọng thay cụm động từ "look into" bằng động từ đơn "investigated" hoặc "examined".', difficulty: 2 }),
      gEx({ id: 'qc2-19-3', topicId: 'gram-c2-19-register-calibration-syntax', type: 'error_correction', instruction: 'Lift casual Task 2 register.', prompt: 'Upgrade into formal Task 2 register: "Cities can’t put off fixing leaky mains anymore."', correctAnswer: 'Municipalities can no longer delay repairing aging water mains.', acceptableAnswers: ['Cities can no longer postpone repairing leaky water mains.'], explanation: 'Expand "can’t", swap "put off" -> "postpone / delay", and swap trailing "anymore" -> "no longer".', explanationVi: 'Chuyển sang văn phong nghị luận: mở rộng từ viết tắt, đổi "put off" thành "delay/postpone", và dùng "no longer".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-20-academic-literature-tenses',
    cefrLevel: 'C2',
    title: 'Tense Architecture in Research & Literature Reviews (Present vs. Past vs. Present Perfect)',
    summary: 'Switch cleanly among Present Simple, Past Simple, and Present Perfect across scholarly findings, experiments, and enduring truths.',
    summaryVi: 'Hệ thống phối thì trong bài nghiên cứu & học thuật: Hiện tại đơn (chân lý/kết luận), Quá khứ đơn (thí nghiệm đã làm), Hiện tại hoàn thành (xu hướng nghiên cứu đến nay).',
    objectives: [
      'Apply Present Simple strictly to established scientific facts, literary plot states, and tables ("Table 2 illustrates...").',
      'Apply Past Simple accurately to specific past methods and test runs ("Patel measured temperatures across 40 trials").',
      'Apply Present Perfect gracefully to broad evolving scholarship ("Recent studies have demonstrated...").',
    ],
    detailedExplanation:
      'Academic writers never mix tenses randomly—each tense conveys a deliberate scholarly claim! When naming what ONE historical study DID inside its lab ("In 2019, Tran interviewed fifty nurses"), use Past Simple because that trial ended in 2019. Switch to Present Simple ("Tran notes that...", "Table 3 demonstrates...") when citing enduring living insights or what a chart actively displays to readers right now! Open broad literature synthesis sections with Present Perfect ("Decades of coastal trials have confirmed...").',
    structures: [
      { label: 'Literature Trend Synthesis', formula: 'Recent studies / Decades of research + HAVE / HAS + V3 + that...', example: 'Field trials have repeatedly shown spacing works.' },
      { label: 'Specific Lab Methods/Findings', formula: 'In [year], [Author] + PAST SIMPLE V2 (tested / found / recorded)', example: 'Lee (2021) surveyed eighty rural riders.' },
      { label: 'Enduring Claims & Charts', formula: '[Theory / Author / Figure 1] + PRESENT SIMPLE (-s) + that + General Truth', example: 'Figure 2 shows how shading lowers heat gain.' },
    ],
    usageRules: [
      'Avoid tense whiplash mid-claim: notice how "Nguyen (2022) **reported** [past experiment] that reeds **filter** [enduring botanical law!] nitrates" uses BOTH tenses meaningfully—one past act, one timeless truth!',
      'Reserve "will" in proposals ("Phase two will evaluate...") rather than completed reports ("The final chapter concludes...").',
    ],
    exceptions: [
      'If a once-believed theory has been strictly DISPROVEN, shift even the inner claim to Past Simple ("Early models assumed heat flowed like fluid").',
    ],
    examples: [
      { english: 'Numerous longitudinal studies have linked steady sleep rhythm with recall gains.', vietnamese: 'Nhiều nghiên cứu dọc thời gian đã chứng minh mối liên hệ giữa nhịp ngủ đều và cải thiện trí nhớ.' },
      { english: 'In their 2020 pilot, highland agronomists tested three natural compost blends.', vietnamese: 'Trong thử nghiệm năm 2020, các nhà nông học vùng cao đã kiểm tra ba công thức phân ủ tự nhiên.' },
      { english: 'Table 4 illustrates cleanly how shaded pergolas shave midday heat peaks.', vietnamese: 'Bảng 4 minh họa rõ ràng cách giàn leo che nắng làm giảm đỉnh nhiệt giữa trưa.' },
      { english: 'Early nineteenth-century theorists falsely assumed stagnant marshes always spread malaria.', vietnamese: 'Các học giả đầu thế kỷ XIX từng ngộ nhận sai lầm rằng đầm lầy tù tự phát sinh bệnh sốt rét.' },
      { english: 'As Lin (2023) demonstrates, structured oral shadowing bridges listening speed gaps.', vietnamese: 'Như Lin (2023) chứng minh, việc nói đuổi có hệ thống bắc cầu qua khoảng cách tốc độ nghe.' },
    ],
    commonMistakes: [
      { wrong: 'In her 2018 field survey, Dr. Mai has interviewed 120 island skippers.', right: 'In her 2018 field survey, Dr. Mai interviewed 120 island skippers.', why: 'Specific completed study anchored at a past year ("2018") requires Past Simple "interviewed".' },
      { wrong: 'As shown right below, Chart 1 was comparing bus vs. train fares across 2024.', right: 'As shown right below, Chart 1 compares bus vs. train fares across 2024.', why: 'Diagrams and tables currently in front of readers use enduring Present Simple ("compares").' },
    ],
    comparisons: [
      { structure: 'Smith found water BOILS vs. early myths held earth WAS flat', difference: 'Keep true scientific conclusions in Present Simple ("boils"); shift discredited obsolete myths to Past Simple ("was flat")!', example: 'She proved copper conducts heat vs. They thought it floated.' },
    ],
    speakingTip: 'Cite trends cleanly in speaking Part 3 ("Experts have found that green streets calm traffic nicely")—effortless natural tense switching.',
    writingTip: 'Use "has been widely documented" once cleanly when opening broad background contexts in Task 2 essays before narrowing to your argument.',
    reviewSummary: 'Trends to date -> Present Perfect; Specific dated experiment -> Past Simple; Enduring law / live figures -> Present Simple; Disproven myth -> Past Simple.',
    quiz: [
      gEx({ id: 'qc2-20-1', topicId: 'gram-c2-20-academic-literature-tenses', type: 'multiple_choice', instruction: 'Pick scholar tense matching enduring vs. dated context.', prompt: 'Across the past two decades, hydrologists ___ consistently that mangrove belts blunt coastal storm surges.', options: ['demonstrated', 'have demonstrated', 'were demonstrating', 'had demonstrated'], correctAnswer: 'have demonstrated', explanation: 'Ongoing scholarly consensus up to present ("Across the past two decades") selects Present Perfect "have demonstrated".', explanationVi: 'Tổng quan xu hướng nghiên cứu tích lũy kéo dài tới hiện tại ("Across the past two decades") dùng Hiện tại hoàn thành "have demonstrated".', difficulty: 2 }),
      gEx({ id: 'qc2-20-2', topicId: 'gram-c2-20-academic-literature-tenses', type: 'fill_blank', instruction: 'Respect timeless physical fact vs. dated trial.', prompt: 'In 2017, oceanographers verified cleanly that dense kelp canopies ___ (absorb) fierce wave force.', correctAnswer: 'absorb', explanation: 'Universal enduring natural physics truth keeps Present Simple "absorb" even after past verb "verified".', explanationVi: 'Chân lý khoa học tự nhiên luôn đúng giữ nguyên Hiện tại đơn "absorb" dù động từ tường thuật "verified" chia quá khứ.', difficulty: 3 }),
      gEx({ id: 'qc2-20-3', topicId: 'gram-c2-20-academic-literature-tenses', type: 'error_correction', instruction: 'Fix dated study tense.', prompt: 'Rewrite accurately: "During the summer 2021 trial, botanists have cataloged fourteen wild orchid habitats."', correctAnswer: 'During the summer 2021 trial, botanists cataloged fourteen wild orchid habitats.', explanation: 'Finished historical trial with explicit year ("summer 2021") takes Past Simple "cataloged".', explanationVi: 'Cuộc khảo sát đã khép lại có mốc năm cụ thể ("summer 2021") dùng Quá khứ đơn "cataloged".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-21-generic-the-vs-zero-article',
    cefrLevel: 'C2',
    title: 'Generic Articles Precision (The Telescope / The Elderly / Truth vs. A Truth)',
    summary: 'Navigate subtle abstract and species generalization rules cleanly: inventions, social groups, instruments, and plural abstractions.',
    summaryVi: 'Mạo từ khái quát hóa nâng cao C2: "the" + phát minh/loài/nhóm xã hội ("the telescope, the elderly"), vs. danh từ không đếm được thuần ("Truth, silence") và "a truth".',
    objectives: [
      'Separate FOUR ways to express generics: Bare Plural ("Whales migrate"), Singular "The" ("The blue whale faces..."), Singular "A" ("A whale needs air"), and Collective "The + Adj" ("the elderly = PLURAL verb!").',
      'Spot the agreement rule on "THE + Adjective" groups ("The unemployed NEED support" -> ALWAYS plural verb, NEVER *"needs"* or *"the elderlies"*!).',
      'Explain abstract nouns turning countable ("a difficult truth", "a warm silence", "a subtle beauty").',
    ],
    detailedExplanation:
      'While beginners learn "skip THE before general plurals", C2 writing deploys TWO formal "THE" generics deftly: (1) "THE + Singular Noun" naming a whole species, musical instrument, or milestone invention ("Since the invention of the compass...", "The Siberian tiger faces habitat loss"); (2) "THE + Adjective" naming a broad human category ("the young, the elderly, the disadvantaged"). Remember the strict number rule: "THE + Adjective" for human groups is ALWAYS PLURAL in verb agreement ("The elderly DESERVE shaded sidewalks", and NEVER add *"-s"* to the adjective!).',
    structures: [
      { label: 'Inventions & Species', formula: 'THE + Singular Noun (scientific/formal genre)', example: 'The bicycle transformed rural women’s mobility.' },
      { label: 'Human Social Groups', formula: 'THE + Adjective (no "-s"!) + PLURAL Verb ("are / need")', example: 'Calm ramps benefit the elderly and the visually impaired.' },
      { label: 'Concrete Instance of Abstract', formula: 'a / an + Descriptive Adj + Abstract Mass Noun', example: 'She felt a deep peace / a stubborn curiosity.' },
    ],
    usageRules: [
      'NEVER write *"the poors"* or *"the elderlies"* — adjectives stay completely uninflected ("the poor, the elderly") while taking PLURAL verbs ("The poor face higher transit costs")!',
      'Notice exceptions: to refer to ONE single elderly person, add a noun ("an elderly resident", NEVER *"an elderly"*!).',
    ],
    exceptions: [
      'Formal nationalities ending in "-sh / -ch / -ese" follow the exact same rule ("The Vietnamese cherish community meals", plural verb!).',
    ],
    examples: [
      { english: 'The printed dictionary fundamentally accelerated independent self-study centuries ago.', vietnamese: 'Cuốn từ điển in đã thúc đẩy mạnh mẽ việc tự học độc lập từ nhiều thế kỷ trước.' },
      { english: 'Shaded rest benches along steep parks visibly support the elderly safely.', vietnamese: 'Các băng ghế nghỉ có bóng râm dọc công viên dốc hỗ trợ người cao tuổi an toàn rõ rệt.' },
      { english: 'A sudden, comforting silence settled softly across the rain-washed courtyard.', vietnamese: 'Một khoảng lặng êm dịu bất chợt buông xuống khoảng sân vừa được mưa gội sạch.' },
      { english: 'Access to pure drinking water remains an undeniable truth of civic dignity.', vietnamese: 'Quyền tiếp cận nước uống tinh khiết vẫn là chân lý không thể phủ nhận về phẩm giá công dân.' },
      { english: 'Many educators emphasize that the disabled require barrier-free rail stations.', vietnamese: 'Nhiều nhà giáo dục nhấn mạnh người khuyết tật cần những nhà ga đường sắt không rào cản.' },
    ],
    commonMistakes: [
      { wrong: 'The disabled requires accessible clinic ramps to travel safely.', right: 'The disabled need accessible clinic ramps to travel safely.', why: 'Collective adjective "the disabled" acts as a plural human group taking plural verb "need", never *"requires"* or *"needs"*.' },
      { wrong: 'Dedicated city grants support the youngs and the poors.', right: 'Dedicated city grants support the young and the poor.', why: 'Generic adjective groups ("the young, the poor, the elderly") never take plural "-s".' },
    ],
    comparisons: [
      { structure: 'The elephant IS large vs. The elderly ARE active', difference: 'Generic "The + singular NOUN" takes singular verb ("The telescope HAS changed..."); "The + ADJECTIVE" for people groups always takes PLURAL verb ("The young ARE eager")!', example: 'The bicycle saves space vs. The disadvantaged need grants.' },
    ],
    speakingTip: 'Switch gracefully between casual "Older people deserve..." and formal "The elderly benefit noticeably from..." depending on panel seriousness.',
    writingTip: 'Using "a profound sense of...", "a remarkable patience", or "the bicycle’s democratization of..." brings rich Band 8+ abstract nuance.',
    reviewSummary: 'The + Singular Invention/Species -> Singular Verb; The + People Adjective (no "-s"!) -> PLURAL Verb; a + Adj + Abstract Mass Noun -> countable feeling/truth.',
    quiz: [
      gEx({ id: 'qc2-21-1', topicId: 'gram-c2-21-generic-the-vs-zero-article', type: 'multiple_choice', instruction: 'Match agreement to collective adjective group.', prompt: 'Throughout cold mountain winters, the elderly in remote communes often ___ warm thermal heating grants.', options: ['receives', 'is receiving', 'require', 'requires'], correctAnswer: 'require', explanation: '"The elderly" acts as a plural human collective requiring plural verb "require" without "-s".', explanationVi: 'Cụm danh từ tập hợp "The + tính từ" ("the elderly") luôn được tính là số nhiều nên chia "require" (không chia "-s").', difficulty: 2 }),
      gEx({ id: 'qc2-21-2', topicId: 'gram-c2-21-generic-the-vs-zero-article', type: 'fill_blank', instruction: 'Use generic singular technology phrasing cleanly (include article).', prompt: '___ ("compass" — generic navigation invention) guided coastal mariners long before satellite maps.', correctAnswer: 'The compass', explanation: 'Generic historical invention in singular takes definite article "The compass".', explanationVi: 'Phát minh khoa học khái quát ở dạng số ít dùng mạo từ "The": "The compass".', difficulty: 2 }),
      gEx({ id: 'qc2-21-3', topicId: 'gram-c2-21-generic-the-vs-zero-article', type: 'error_correction', instruction: 'Remove illegal -s on generic people adjective.', prompt: 'Rewrite accurately: "Community literacy programs warmly empower the unemployeds across port districts."', correctAnswer: 'Community literacy programs warmly empower the unemployed across port districts.', explanation: '"The unemployed" remains uninflected without "-s", functioning already as plural.', explanationVi: 'Không bao giờ thêm "-s" vào tính từ tập hợp ("the unemployed").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-22-clausal-nominal-ellipsis',
    cefrLevel: 'C2',
    title: 'Sophisticated Clausal & Verb-Phrase Ellipsis ("To Do So / Vice Versa / If Any")',
    summary: 'Trim bulky repetitions transparently across formal arguments while safeguarding crisp auxiliary endings.',
    summaryVi: 'Phép tỉnh lược phức hợp C2: "to do so / thus far / if any / if so / not only ... though still" và bảo toàn trợ từ "to" cuối câu tránh cụt nghĩa.',
    objectives: [
      'Substitute full formal actions cleanly using "do so / doing so / to have done so" instead of clumsy *"do it"* when no direct object fits!',
      'Deploy compact conditional tags gracefully mid-clause: "rare, if ever", "few, if any", "slowly, if at all", "If so / If not".',
      'Respect the Strand-"To" Guard: keep trailing "to" after infinitive-taking verbs ("I’d love TO!", "forgot TO!") while dropping repeated verbs.',
    ],
    detailedExplanation:
      'Think of ellipsis as linguistic minimalism: delete ONLY what readers recover with 100% certainty! Notice three gold rules at C2: (1) Swap repeated action phrases cleanly using "do so" ("Few volunteers climbed higher, and those who DID SO packed crampons"); (2) Insert razor-sharp conditional mini-tags mid-sentence ("Few mistakes, IF ANY, escaped notice"; "Drivers rarely, IF EVER, speed past schools"); (3) When cutting a repeated "to + V1" clause, preserve the tiny word "to" at the end ("Come along! — I’d love TO", NEVER *"I’d love!"*)!',
    structures: [
      { label: 'Formal Action Proxy', formula: 'do so / doing so / to do so / having done so (formal "do it")', example: 'We urged everyone to test mics; several declined to do so.' },
      { label: 'Compact Conditional Micro-Tags', formula: 'little, if any | few, if any | rarely, if ever | If so, ... / If not, ...', example: 'Few coastal wooden piers, if any, stayed wholly dry.' },
      { label: 'Stranded "To" Preservation', formula: 'want / mean / hope / love / try / used + TO (drop repeated V1!)', example: 'Didn’t you pack keys? — Oh no, I forgot TO!' },
    ],
    usageRules: [
      'NEVER omit "to" at the end of "want to / hope to / used to / meant to" when cutting the repeated verb (*"Yes, I’d like"* -> "Yes, I’d like TO")!',
      'Notice one "do so" limitation: ONLY use "do so" for deliberate VOLUNTARY ACTIONS (never stative "know, resemble, cost": avoid *"Coffee costs more, and tea does so"* -> write "tea DOES TOO"!).',
    ],
    exceptions: [
      'Notice "like / want" after "as / if / than" ("Stay as long as you want / Take whatever you like") comfortably drops trailing "to"!',
    ],
    examples: [
      { english: 'Safety inspectors advise testing alarms monthly; failing to do so risks fines.', vietnamese: 'Thanh tra an toàn khuyên kiểm tra chuông báo hằng tháng; bỏ sót việc đó dễ bị phạt.' },
      { english: 'Few rural commuters, if any, regretted switching to early electric rail loops.', vietnamese: 'Rất ít người đi làm nông thôn, nếu có chăng nữa, hối tiếc khi chuyển sang tàu điện sớm.' },
      { english: 'Did they ask you to carry wooden chairs downstairs? Yes, I’m happy to!', vietnamese: 'Họ nhờ bạn khiêng ghế gỗ xuống cầu thang à? Ừ, mình sẵn lòng!' },
      { english: 'Tourists seldom, if ever, spot wild sea otters along busy ferry docks.', vietnamese: 'Du khách hiếm khi, hầu như chẳng bao giờ, bắt gặp rái cá biển gần bến phà đông đúc.' },
      { english: 'Coastal breeze cools daytime heat cleanly, and night dew does too.', vietnamese: 'Gió biển làm dịu cái nóng ban ngày êm ái, và sương đêm cũng vậy.' },
    ],
    commonMistakes: [
      { wrong: 'Did you remember to water the hallway ferns? Sorry, I meant, yet rushed out!', right: 'Did you remember to water the hallway ferns? Sorry, I meant to, yet rushed out!', why: 'Retain infinitive particle "to" cleanly at the end after "meant / forgot / hoped": "meant to".' },
      { wrong: 'The oak chest weighs forty pounds, and that steel trunk does so.', right: 'The oak chest weighs forty pounds, and that steel trunk does too.', why: 'Non-action stative verbs like "weigh / cost / resemble" use "does too", never voluntary action proxy "does so".' },
    ],
    comparisons: [
      { structure: 'do so vs. does too', difference: '"do so" summarizes VOLUNTARY human/agentive actions concisely ("chose to do so"); "does too / did too" matches ANY verb including stative facts!', example: 'Asked him to stay -> agreed to do so vs. Looks bright -> sounds bright too / feels so too.' },
    ],
    speakingTip: 'Sound effortlessly native in daily chats simply by keeping trailing "to" alive ("Want to join? — I’d love to! Did you call? — I tried to!").',
    writingTip: 'Pairs like "little, if any," and "seldom, if ever," add razor-sharp critical accuracy to IELTS Task 1/2 concessions without hedging vaguely!',
    reviewSummary: 'do so = voluntary action proxy (NEVER states like weigh/own); Preserve trailing "to" ("meant to"); Micro-tags: few, if any / seldom, if ever.',
    quiz: [
      gEx({ id: 'qc2-22-1', topicId: 'gram-c2-22-clausal-nominal-ellipsis', type: 'multiple_choice', instruction: 'Spot stative restriction on "do so".', prompt: 'Pick the sentence with valid formal ellipsis:', options: ['Ancient harbor bricks weigh ten kilos, and these basalt blocks do so.', 'Planners recommended planting salt-tolerant reeds; local teams agreed to do so.', 'The hillside smells strongly of eucalyptus, and our coats do so.', 'Both ferries resemble twin swans cleanly, and sails do so.'], correctAnswer: 'Planners recommended planting salt-tolerant reeds; local teams agreed to do so.', explanation: 'Voluntary action ("planting...") accepts proxy "to do so", whereas statives ("weigh, smell, resemble") reject "do so".', explanationVi: '"To do so" chỉ thay thế cho hành động có chủ ý ("planting..."), không dùng thay cho động từ tĩnh ("weigh, smell, resemble").', difficulty: 3 }),
      gEx({ id: 'qc2-22-2', topicId: 'gram-c2-22-clausal-nominal-ellipsis', type: 'fill_blank', instruction: 'Complete idiomatic scarcity qualifier.', prompt: 'After triple proofing by two copyeditors, few typos, if ___, survived final print.', correctAnswer: 'any', explanation: 'Scarcity caveat after plural countable "few typos" uses "few, if any".', explanationVi: 'Cụm rào đón nhấn mạnh hầu như không còn sót lại ("rất ít, nếu có chăng...") là "few, if any".', difficulty: 2 }),
      gEx({ id: 'qc2-22-3', topicId: 'gram-c2-22-clausal-nominal-ellipsis', type: 'error_correction', instruction: 'Preserve stranded infinitive marker.', prompt: 'Rewrite accurately: "Can you walk uphill at five? Honestly, I used, though stiff knees stop me now."', correctAnswer: 'Can you walk uphill at five? Honestly, I used to, though stiff knees stop me now.', explanation: 'Keep trailing "to" intact in ellipsis after semi-modal "used to".', explanationVi: 'Khi tỉnh lược động từ lặp lại sau "used to / want to / mean to", bắt buộc giữ lại chữ "to" ("I used to").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-23-correlative-proportion-syntax',
    cefrLevel: 'C2',
    title: 'Complex Correlative & Causal Linkers (Inasmuch As / No More...Than / Scarcely...Before)',
    summary: 'Handle subtle C2 logical balances cleanly including "inasmuch as", equal-negation "no more... than", and inverted time pairs.',
    summaryVi: 'Liên từ tương quan nâng cao C2: "inasmuch as / insofar as" (xét ở khía cạnh là), "no more X than Y" (X cũng không hơn gì Y), và "in that" (ở chỗ là).',
    objectives: [
      'Separate causal justification "in that / inasmuch as" (= to the exact extent/respect that) from sloppy "because".',
      'Scope balanced negation accurately with "No more [adj/noun] than..." ("I’m no more a pilot than you are!" = NEITHER of us is!).',
      'Spot "no less ... than" (astonishing equality) vs. "more ... than" vs. "other ... than".',
    ],
    detailedExplanation:
      'High-stakes C2 reading passages love subtle qualifying subordinators! "IN THAT" and "INASMUCH AS" pinpoint the SPECIFIC SENSE in which a broad statement holds true ("Electric cars feel green IN THAT tailpipe smoke drops—yet battery mining matters too!"). Meanwhile, "no more ... than" fools readers constantly: saying "My dog is no more afraid of rain than my duck is!" means NEITHER feels afraid (zero fear both sides!), whereas "more... than" gives inequality!',
    structures: [
      { label: 'Qualified Causal Respect', formula: 'Main Claim + IN THAT / INSOFAR AS / INASMUCH AS + Qualifying Evidence', example: 'Reading helps fluency in that patterns repeat.' },
      { label: 'Equal Zero-Degree Pair', formula: 'A + verb + NO MORE + Adj/Noun + THAN + B (+ verb)', example: 'She is no more late than her punctual sister.' },
      { label: 'Clean Alternative Exclusion', formula: 'nothing / nowhere / no one / none + OTHER THAN + Noun', example: 'We seek nothing other than reliable buses.' },
    ],
    usageRules: [
      'Never precede "that" with "which" inside *"in that"* — use fixed phrase "in that + S + V", NOT *"in which that"* or bare *"in"*!',
      'Notice "insofar as" takes optional "that" cleanly yet stays sharpest without it ("insofar as budgets permit...").',
    ],
    exceptions: [
      '"Not so much... as..." works cleanly with nouns, adjectives, and whole "because"-clauses ("not so much because A as because B").',
    ],
    examples: [
      { english: 'The new coastal ferry schedule shines in that late night workers ride home safely.', vietnamese: 'Lịch phà mới tỏa sáng ở chỗ những người làm đêm muộn vẫn về nhà an toàn.' },
      { english: 'Inasmuch as calm phrasing softens conflicts, diplomatic hedging earns its keep.', vietnamese: 'Xét ở khía cạnh diễn đạt mềm mỏng giúp dịu mâu thuẫn, cách nói chừng mực thật sự đáng giá.' },
      { english: 'Honestly, quiet bamboo scooters are no more silent than smooth electric rail!', vietnamese: 'Thật lòng mà nói, xe lướt êm cũng chẳng tĩnh lặng hơn tàu điện mượt chút nào!' },
      { english: 'Our volunteer clinic relies on no donor other than local town craft guilds.', vietnamese: 'Trạm y tế thiện nguyện không dựa vào nhà tài trợ nào khác ngoài các hội nghề địa phương.' },
      { english: 'These acoustic metrics matter only insofar as listeners grasp spoken clarity effortlessly.', vietnamese: 'Các thông số âm thanh này chỉ đáng kể xét tới mức độ người nghe nắm bắt giọng nói tự nhiên.' },
    ],
    commonMistakes: [
      { wrong: 'Good flashcards succeed because that they match your daily context cleanly.', right: 'Good flashcards succeed in that they match your daily context cleanly.', why: 'Specify respect/dimension cleanly via "in that" (or drop "that" after "because").' },
      { wrong: 'No more the lantern glows brightly than a damp candle burns outdoors -> fix placement!', right: 'The damp lantern glows no more brightly than a flickering match.', why: 'Keep subject ahead or invert properly if fronting negative "No more did X than Y".' },
    ],
    comparisons: [
      { structure: 'in that vs. because', difference: '"because" states external physical cause ("missed bus because rain"); "in that" unpacks the exact intellectual respect justifying a claim!', example: 'Successful in that costs fell (= explains HOW it qualifies as successful).' },
    ],
    speakingTip: 'Use "I mean, it’s clever in that it saves time..." smoothly in reviews—natural, crisp, zero stiffness!',
    writingTip: '"Insofar as + [constraint]..., public transport remains indispensable" showcases calibrated C2 reasoning inside Task 2 essays.',
    reviewSummary: 'in that / inasmuch as = specifically in the respect that; A is no more X than B = NEITHER is X; nothing OTHER THAN.',
    quiz: [
      gEx({ id: 'qc2-23-1', topicId: 'gram-c2-23-correlative-proportion-syntax', type: 'multiple_choice', instruction: 'Select exact qualifying respect linker.', prompt: 'The compact pocket dictionary stands out ___ it packs crisp regional usage notes beside bare IPA.', options: ['so that', 'in that', 'provided that', 'in which'], correctAnswer: 'in that', explanation: 'Explaining the exact respect/aspect that makes a claim true requires "in that".', explanationVi: 'Giải thích rõ khía cạnh tạo nên điểm nổi bật của nhận định dùng cụm liên từ "in that" ("ở chỗ là").', difficulty: 3 }),
      gEx({ id: 'qc2-23-2', topicId: 'gram-c2-23-correlative-proportion-syntax', type: 'fill_blank', instruction: 'Complete exclusion correlative cleanly.', prompt: 'Waiters served nothing ___ than warm jasmine tea and crispy sesame bites.', correctAnswer: 'other', explanation: 'Fixed exclusionary phrase is "nothing other than".', explanationVi: 'Cụm loại trừ trang trọng mang nghĩa "chẳng có gì ngoài..." là "nothing other than".', difficulty: 2 }),
      gEx({ id: 'qc2-23-3', topicId: 'gram-c2-23-correlative-proportion-syntax', type: 'error_correction', instruction: 'Fix preposition + that overlap.', prompt: 'Rewrite accurately: "This study stays limited inasmuch its field trials ran only eight weeks."', correctAnswer: 'This study stays limited inasmuch as its field trials ran only eight weeks.', acceptableAnswers: ['This study stays limited insofar as its field trials ran only eight weeks.', 'This study stays limited in that its field trials ran only eight weeks.'], explanation: 'Always retain "as" inside full conjunction "inasmuch as".', explanationVi: 'Liên từ chuẩn phải có đủ chữ "as": "inasmuch as" (hoặc đổi sang "in that").', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-24-evaluative-concession-cycles',
    cefrLevel: 'C2',
    title: 'Evaluative Stance Framing (Admittedly... Yet / Arguably / Tellingly / Granted)',
    summary: 'Construct mature, balanced scholarly arguments using three-step concession cycles without contradicting yourself.',
    summaryVi: 'Xây dựng chu kỳ lập luận học thuật cân bằng: Nhượng bộ ("Admittedly / Granted...") -> Phản biện/Trọng tâm ("Nevertheless / Tellingly...") -> Giới hạn ("Arguably...").',
    objectives: [
      'Execute crisp 2-sentence concession turns cleanly: [Granted / Admittedly + Conceded Point] -> [Nevertheless / Still + Stronger Counterpoint].',
      'Prevent self-contradiction (*"Admittedly cars pollute, yet buses aren’t electric -> clear clash"*) by matching exact logical weight.',
      'Select nuanced stance adverbs accurately: "Tellingly" (= reveals deep clue!), "Arguably" (= strongly defensible yet open to debate), "Admittedly" (= I concede fair point X).',
    ],
    detailedExplanation:
      'One-sided rants score weakly on critical reasoning; mature Band 8.5–9 essays advance THROUGH fair counterarguments cleanly! A Concession Cycle does two swift steps: Step 1 acknowledges a real opposing concern using "Admittedly," or "Granted," ("Admittedly, buried rail tunnels demand high upfront capital"). Step 2 immediately pivots with "Nevertheless," or "Yet..." to show WHY your central claim outweighs it ("Yet amortizing costs across fifty years makes rail cheaper per passenger-mile!"). Keep stance adverbs sharp: "Tellingly," introduces your strongest revealing clue!',
    structures: [
      { label: 'Two-Step Concession Cycle', formula: 'Admittedly / Granted, [Fair Counterpoint]. Nevertheless / Yet, [Stronger Main Claim].', example: 'Granted, solar roofs cost more upfront; yet bills halve within five years.' },
      { label: 'Telling Evidence Frame', formula: 'Tellingly, / Revealingly, + Evidence confirming deeper thesis', example: 'Tellingly, even sunny towns filled new covered walkways!' },
      { label: 'Measured Claim Tag', formula: 'S + be + arguably / demonstrably + the most ...', example: 'Spacing is arguably the surest free retention tool.' },
    ],
    usageRules: [
      'Never pair "Admittedly... but" in the same single clause (*"Admittedly it’s costly, yet..."* keeps semicolon/period cleanly rather than sloppy comma+but after fronted "Admittedly,"!). Wait: "Admittedly it’s costly, yet..." IS valid with coordinate "yet/but" after a comma when kept short, OR cleaner with semicolon "; however,"!',
      'Verify stance truthfulness: never use "Undeniably," on an opinion topic people sharply argue over—switch safely to "Arguably,"!',
    ],
    exceptions: [
      '"True, ..." can serve as an extra-punchy single-word spoken concession opener ("True, electric bikes take maintenance, yet fuel savings win quickly!").',
    ],
    examples: [
      { english: 'Admittedly, carving shaded mountain bike paths demands steep initial stone work.', vietnamese: 'Phải thừa nhận rằng mở lối xe đạp râm mát trên núi đòi hỏi công làm đá ban đầu khá tốn.' },
      { english: 'Granted, electric ferries run slower in swells; nevertheless, zero engine hum calms trips.', vietnamese: 'Đành rằng phà điện chạy chậm hơn khi có sóng; dẫu vậy, không tiếng ồn máy giúp chuyến đi thật êm.' },
      { english: 'Tellingly, once bus signs showed live minutes, neighborhood ridership jumped within weeks.', vietnamese: 'Đáng chú ý thay, ngay khi bảng xe buýt hiện số phút thực tế, lượng khách tăng vọt chỉ sau vài tuần.' },
      { english: 'Spaced audio shadowing remains arguably the fastest route toward relaxed vocal cadence.', vietnamese: 'Nói đuổi âm thanh giãn cách có lẽ là con đường nhanh nhất hướng tới nhịp giọng tự nhiên.' },
      { english: 'True, printed booklets fill bags; still, glowing screen glare rarely rivals crisp paper clarity.', vietnamese: 'Đúng là sách in chiếm chỗ ba lô; song ánh sáng chói màn hình khó bì được độ sắc nét của trang giấy.' },
    ],
    commonMistakes: [
      { wrong: 'Undeniably, afternoon naps always double adult salary growth everywhere -> sweeping overstatement!', right: 'Arguably, brief afternoon rest sharpens late-day focus measurably.', why: 'Replace indefensible sweeping claim "Undeniably ... always everywhere" with measured "Arguably" + scoped claim.' },
      { wrong: 'Admittedly coastal winds cool summer terraces, and yet tourists also love shaded courtyards -> not contrasting!', right: 'Admittedly coastal winds feel crisp; nonetheless, sudden autumn squalls require indoor awnings.', why: 'Pair "Admittedly" concession cleanly with a genuinely contrasting or limiting counterpoint.' },
    ],
    comparisons: [
      { structure: 'Undeniably vs. Arguably', difference: '"Undeniably" claims settled consensus (facts/gravity); "Arguably" signals "I’ve strong backing for this opinion, even if debated".', example: 'Water boils at 100°C undeniably vs. Buses are arguably wiser than widening highways.' },
    ],
    speakingTip: 'Drop "True, ...; still, ..." or "Admittedly, ...; mind you, ..." in lively Part 3 discussions to handle tricky examiner counter-questions gracefully!',
    writingTip: 'Start paragraph #3 (counter-argument body) cleanly with "Granted," or "Admittedly," followed by "; however," or "; yet" — textbook Band 9 persuasive architecture.',
    reviewSummary: 'Admittedly/Granted + Fair Counterpoint -> Nevertheless/Yet + Stronger Thesis; Arguably = strong debatable opinion; Tellingly = revealing proof.',
    quiz: [
      gEx({ id: 'qc2-24-1', topicId: 'gram-c2-24-evaluative-concession-cycles', type: 'multiple_choice', instruction: 'Select precise stance adverb for debatable priority.', prompt: 'Expanding shaded walking boulevards is ___ the wisest long-term measure to cool humid concrete wards.', options: ['undeniably always', 'tellingly not', 'arguably', 'admittedly never'], correctAnswer: 'arguably', explanation: 'Defensible policy value judgment ("the wisest...") uses calibrated C2 stance adverb "arguably".', explanationVi: 'Đánh giá mang tính lập luận có thể tranh luận ("biện pháp khôn ngoan nhất") dùng trạng từ chừng mực "arguably".', difficulty: 2 }),
      gEx({ id: 'qc2-24-2', topicId: 'gram-c2-24-evaluative-concession-cycles', type: 'fill_blank', instruction: 'Open formal concession cleanly.', prompt: '___, battery recycling plants remain scarce today; nevertheless, modular standardization is spreading.', correctAnswer: 'Admittedly', acceptableAnswers: ['Granted'], explanation: 'Conceding a genuine opposing limitation before pivoting uses "Admittedly," or "Granted,".', explanationVi: 'Mở đầu thừa nhận khách quan điểm hạn chế trước khi phản biện dùng "Admittedly," hoặc "Granted,".', difficulty: 2 }),
      gEx({ id: 'qc2-24-3', topicId: 'gram-c2-24-evaluative-concession-cycles', type: 'error_correction', instruction: 'Match contrast cycle logic cleanly.', prompt: 'Fix incoherent concession: "Granted, heavy cedar beams resist rot; however, builders prefer durable cedar over pine."', correctAnswer: 'Granted, heavy cedar beams cost slightly more; however, builders prefer durable cedar over pine.', explanation: 'Ensure "Granted," acknowledges a genuine drawback/cost that contrasts cleanly with the "however" preference.', explanationVi: 'Vế sau "Granted," phải nêu điểm nhược/hạn chế thực sự để tạo thế tương phản hợp lý với vế "however".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-25-verb-complement-subtleties',
    cefrLevel: 'C2',
    title: 'Precision Verb Complements (Forbid From vs. Prevent + O + V-ing vs. Compel To)',
    summary: 'Eliminate high-level preposition slips around prevention, permission, and obligation verbs ("prohibit, prevent, forbid, compel").',
    summaryVi: 'Tinh tế bổ ngữ động từ C2: forbid (O + to V1 / from V-ing), prohibit/prevent/deter (+ O + from + V-ing), compel/oblige (+ O + to V1).',
    objectives: [
      'Contrast "forbid + O + TO V1" (traditional gold!) vs. "prohibit / bar / ban + O + FROM + V-ing" (NEVER *"prohibit guests to enter"*!).',
      'Spot modern concise "prevent + O + V-ing" vs. formal "prevent + O + FROM + V-ing".',
      'Match obligation verbs accurately: "compel / oblige / force + O + TO V1" vs. bare "make".',
    ],
    detailedExplanation:
      'Advanced legal and policy sentences trip constantly over subtle verb frames! Notice TWO contrasting camps around prohibition vs. obligation: "COMPEL, OBLIGE, FORBID, ENJOIN" follow infinitives ("forbid guests TO touch paintings", "compel firms TO test seals"); whereas "PROHIBIT, BAN, BAR, DETER, DISCOURAGE, PREVENT" strictly prefer "Object + FROM + V-ing" ("prohibit vessels FROM dumping fuel", NEVER *"prohibit vessels to dump"*!). For "PREVENT", inserting a possessive ("prevent HIS leaving") lets you drop "from" cleanly in crisp C2 prose.',
    structures: [
      { label: 'Infinitive Prohibition / Duty', formula: 'forbid / compel / oblige / entitle + Person + (not) + TO + V1', example: 'Park ordinances forbid hikers to light campfires.' },
      { label: 'Prepositional Barrier', formula: 'prohibit / ban / bar / deter / keep / prevent + Person/Thing + FROM + V-ing', example: 'Mesh grates deter leaves from clogging drains.' },
      { label: 'Possessive Shortcut', formula: 'prevent + POSSESSIVE + V-ing (no "from" needed!)', example: 'Heavy mist prevented their docking before dawn.' },
    ],
    usageRules: [
      'NEVER write *"prohibit visitors to film"* or *"ban trucks to enter"* — switch strictly to "...visitors FROM filming" / "...trucks FROM entering"!',
      'Watch "forbid": even though "forbid + from + V-ing" appears informally, exams favor EITHER "forbid someone TO V1" OR "prohibit someone FROM V-ing"!',
    ],
    exceptions: [
      '"Forbid" already means NOT allow, so NEVER combine it with negative *"not"* (*"forbade us not to enter"* = told us we MUST enter!!).',
    ],
    examples: [
      { english: 'Harbor bylaws strictly prohibit private boats from mooring inside ferry lanes.', vietnamese: 'Nội quy cảng nghiêm cấm thuyền tư nhân neo đậu bên trong luồng phà chạy.' },
      { english: 'Heavy timber latches deter curious monkeys from opening kitchen coolers.', vietnamese: 'Chốt gỗ nặng ngăn lũ khỉ tò mò mở thùng giữ lạnh ngoài bếp.' },
      { english: 'The museum warden courteously forbade photographers to use harsh flashes.', vietnamese: 'Bảo vệ bảo tàng lịch sự cấm thợ ảnh sử dụng đèn flash chói gắt.' },
      { english: 'Sudden storm swells compelled northern fishing fleets to harbor early.', vietnamese: 'Sóng bão bất ngờ buộc các đội tàu cá phía bắc phải vào cảng trú ẩn sớm.' },
      { english: 'Hold on—steep muddy ruts prevented our cycling cleanly along upper ridges.', vietnamese: 'À—vết bánh xe bùn dốc khiến tụi mình không đạp xe gọn dọc sống núi trên được.' },
    ],
    commonMistakes: [
      { wrong: 'Strict forestry rules prohibit visitors to pick rare orchids.', right: 'Strict forestry rules prohibit visitors from picking rare orchids.', why: '"Prohibit" requires "Object + from + V-ing" (unlike "forbid", which allows "to V1").' },
      { wrong: 'The librarian forbade students not to whisper inside quiet booths.', right: 'The librarian forbade students to whisper inside quiet booths.', why: '"Forbid" carries built-in negation ("order NOT to"), so drop "not" after it.' },
    ],
    comparisons: [
      { structure: 'forbid sb to V1 vs. prohibit sb from V-ing', difference: 'Same regulatory meaning, opposite grammar slots ("forbid + to" vs. "prohibit + from + V-ing")!', example: 'Forbid guests to smoke = Prohibit guests from smoking.' },
    ],
    speakingTip: 'In everyday speaking, stick cleanly to natural "ban/stop/prevent people FROM + V-ing" — 100% crisp and zero risk!',
    writingTip: 'Ensure formal legal/policy sentences pair "entitle citizens TO...", "prohibit firms FROM...", and "deter violations FROM...".',
    reviewSummary: 'compel / oblige / forbid + O + to V1 (NO extra "not" after forbid!); prohibit / bar / deter / prevent + O + FROM + V-ing.',
    quiz: [
      gEx({ id: 'qc2-25-1', topicId: 'gram-c2-25-verb-complement-subtleties', type: 'multiple_choice', instruction: 'Pick accurate prohibition complement.', prompt: 'Updated port charters strictly bar uncertified wooden barges ___ into deep tanker channels.', options: ['to sail', 'from sailing', 'not sailing', 'sailing to'], correctAnswer: 'from sailing', explanation: '"Bar / prohibit / ban" require preposition "from" + gerund "-ing": "from sailing".', explanationVi: 'Động từ cấm cản "bar / prohibit / ban" luôn đi với mẫu "from + V-ing": "from sailing".', difficulty: 2 }),
      gEx({ id: 'qc2-25-2', topicId: 'gram-c2-25-verb-complement-subtleties', type: 'fill_blank', instruction: 'Apply duty verb frame cleanly.', prompt: 'Unforeseen mudslides compelled coastal coaches ___ (reroute) past mountain passes.', correctAnswer: 'to reroute', explanation: '"Compel / oblige" require infinitive "to + V1": "to reroute".', explanationVi: 'Động từ ép buộc "compel / oblige" theo sau bởi "to V1": "to reroute".', difficulty: 2 }),
      gEx({ id: 'qc2-25-3', topicId: 'gram-c2-25-verb-complement-subtleties', type: 'error_correction', instruction: 'Eliminate double-negative "forbade ... not".', prompt: 'Rewrite accurately: "Ferry marshals forbade passengers not to stand outside life-rail chains."', correctAnswer: 'Ferry marshals forbade passengers to stand outside life-rail chains.', acceptableAnswers: ['Ferry marshals prohibited passengers from standing outside life-rail chains.'], explanation: '"Forbid" already forbids ("not allow"); drop redundant "not" ("forbade passengers to stand").', explanationVi: '"Forbade" đã mang nghĩa "cấm không được", bỏ chữ "not" thừa phía sau: "forbade passengers to stand".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c2-26-conciseness-pruning-bloat',
    cefrLevel: 'C2',
    title: 'Stylistic Conciseness — Pruning Expletives, Nominal Stack Bloat & Weak Passives',
    summary: 'Cut hollow academic wordiness by 40% while elevating clarity, active energy, and direct rhetorical force.',
    summaryVi: 'Kỹ thuật cô đọng văn phong C2: cắt bỏ khung câu rỗng ("There are many people who..."), chuỗi danh từ hóa chồng chéo, và bị động yếu thừa chữ.',
    objectives: [
      'Spot and prune bloated expletive openers ("It is often said by many educators that there is a need for..." -> "Educators often urge...").',
      'Flatten 4-noun bureaucratic stacks ("implementation evaluation system optimization") back into active verbs + concrete nouns.',
      'Replace sluggish passive "is/was + vague noun + of" ("conducted an investigation of") with crisp direct verbs ("investigated").',
    ],
    detailedExplanation:
      'Many learners confuse "long wordy sentences" with "C2 sophistication"! Actually, top editors cut weak filler ruthlessly: watch out for "It is important to note that there are many cyclists who believe..." (12 hollow words before ONE single verb "believe"!). Replace sluggish nominal noun-stacks ("the facilitation of commuter movement acceleration") with clean concrete agents and muscular verbs ("Electric loops speed daily commutes"). Clarity, not syllable count, defines true mastery!',
    structures: [
      { label: 'Prune Dummy Filler', formula: 'CUT "There are many people who believe" -> "Many people believe"', example: 'Delete hollow warm-up throats-clearing!' },
      { label: 'Unpack Nominal Bloat', formula: 'Verb + Weak Action Noun ("make an improvement of / conduct an analysis") -> Single Strong Verb ("improve / analyze")', example: 'Rather than *undertake a reduction of waste*, say "curb waste".' },
      { label: 'Convert Clumsy Wordy Phrases', formula: 'due to the fact that -> because | in the event that -> if | at this point in time -> now', example: 'Cut 4-word prepositions cleanly to 1 sharp word!' },
    ],
    usageRules: [
      'Always keep ONE strong concrete agent ("Cities, Buses, Teachers, Sensors") whenever real-world responsibility matters—skip vague anonymous passives!',
      'Contrast purposeful conciseness (cutting waste!) vs. rich detail (concrete sensory nouns & numbers NEVER count as bloat!).',
    ],
    exceptions: [
      'Notice diplomatic hedging ("It appears reasonable to conclude...") stays valuable intentionally when softening blunt accusations—keep deliberate diplomacy while cutting mindless padding!',
    ],
    examples: [
      { english: 'Wordy: There are numerous commuters who think trains move slow -> Tight: Numerous commuters consider local trains slow.', vietnamese: 'Cắt gọn khung thừa "There are... who..." giúp câu vào thẳng trọng tâm.' },
      { english: 'Wordy: Conduct a thorough verification of valve seals -> Tight: Thoroughly verify valve seals.', vietnamese: 'Đổi cụm "thực hiện việc kiểm tra" thành động từ trực tiếp mạnh mẽ "verify".' },
      { english: 'Wordy: Due to the fact that rain poured -> Tight: Because monsoon rain poured...', vietnamese: 'Gọn ngay cụm 4 từ rườm rà "due to the fact that" thành một chữ sắc sảo "because".' },
      { english: 'Wordy: The utilization of wooden tools is practiced -> Tight: Potters deftly use wooden ribs.', vietnamese: 'Thay danh từ trừu tượng nặng nề "the utilization of" bằng chủ thể thực "Potters... use".' },
      { english: 'In spite of the fact that passes grew misty -> Tight: Although mountain passes grew misty...', vietnamese: 'Chuyển cụm 5 từ cồng kềnh thành liên từ "Although" súc tích.' },
    ],
    commonMistakes: [
      { wrong: 'At the present time, our team performs an evaluation regarding solar grid efficiency improvements.', right: 'Our team is now evaluating solar grid efficiency.', why: 'Prune "at the present time" (-> now) and unpack "performs an evaluation regarding... improvements" (-> evaluating).' },
      { wrong: 'In the event that heavy fog returns, it is necessary that ferries make a cancellation.', right: 'If heavy fog returns, ferries must cancel sailings.', why: 'Replace inflated "In the event that / make a cancellation" directly with "If / cancel".' },
    ],
    comparisons: [
      { structure: '4-Word Filler vs. 1-Word Precision', difference: '"for the purpose of" = "to"; "in close proximity to" = "near"; "has the capability to" = "can"; "regardless of the fact that" = "although"!', example: 'Every pruned sentence saves 3–6 words while gaining clarity!' },
    ],
    speakingTip: 'Notice how natural spoken rhythm instantly improves when dropping throat-clearing openers like "It is well known that in modern society nowadays..." — jump straight into your point!',
    writingTip: 'Do ONE final "10% Trim Pass" after finishing any Task 2 essay: cut dead "due to the fact that", "make an improvement", and "it is undeniable that there are"!',
    reviewSummary: 'Prune "There are X who...", 4-word fillers ("due to the fact that -> because"), and weak "make an X of" noun stacks -> 1 vivid active verb!',
    quiz: [
      gEx({ id: 'qc2-26-1', topicId: 'gram-c2-26-conciseness-pruning-bloat', type: 'multiple_choice', instruction: 'Pick the tightest Band 9 concise revision.', prompt: 'Cut wordiness without losing any meaning from: "In the event that heavy morning mists persist, captains will make a postponement of departures until noon."', options: ['In the event mists persist, captains do a postponement until noon.', 'If morning mists persist, captains will postpone departures until noon.', 'Should there be an existence of mists persisting, departures are postponed.', 'Due to the fact mists stay, postponement happens cleanly until noon.'], correctAnswer: 'If morning mists persist, captains will postpone departures until noon.', explanation: 'Replaces inflated "In the event that" with "If" and unpacks "make a postponement of" into crisp "will postpone".', explanationVi: 'Thay thế cụm rườm rà "In the event that" bằng "If" và đổi "make a postponement of" thành động từ trực tiếp "postpone".', difficulty: 2 }),
      gEx({ id: 'qc2-26-2', topicId: 'gram-c2-26-conciseness-pruning-bloat', type: 'fill_blank', instruction: 'Condense "due to the fact that" to 1 sharp word.', prompt: '___ heavy clay washed down overnight, morning mountain cycles paused until noon.', correctAnswer: 'Because', acceptableAnswers: ['Since', 'As'], explanation: 'Clean single conjunction "Because / Since / As" trims bulky "due to the fact that".', explanationVi: 'Rút gọn cụm 4 chữ "due to the fact that" thành một liên từ sắc gọn: "Because / Since / As".', difficulty: 1 }),
      gEx({ id: 'qc2-26-3', topicId: 'gram-c2-26-conciseness-pruning-bloat', type: 'error_correction', instruction: 'Prune expletive bloat and weak passive nominalization.', prompt: 'Tighten concisely: "There are many city cyclists who conduct a daily check of their brakes."', correctAnswer: 'Many city cyclists check their brakes daily.', explanation: 'Cut empty opener "There are ... who" and simplify "conduct a daily check of" straight to "check ... daily".', explanationVi: 'Bỏ khung mở thừa "There are... who" và chuyển "conduct a daily check of" thành động từ trực tiếp "check ... daily".', difficulty: 2 }),
    ],
  }),
];
