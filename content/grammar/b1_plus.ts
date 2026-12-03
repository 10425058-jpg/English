import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const B1_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-b1-09-had-better-would-rather-prefer',
    cefrLevel: 'B1',
    title: 'Had Better vs. Would Rather vs. Prefer (Advice, Warnings & Choices)',
    summary: 'Express urgent practical warnings cleanly vs. personal or polite other-person preferences.',
    summaryVi: 'Phân biệt sắc thái lời khuyên khẩn cấp (had better), lựa chọn ưu tiên của bản thân (would rather / prefer) và muốn người khác làm gì.',
    objectives: [
      'Form "had better (not) + bare V1" accurately for pressing immediate advice.',
      'Master both "would rather V1 than V1" (personal) and "would rather S + V2" (different subject!).',
      'Keep prepositions distinct across "prefer X TO Y" vs. "prefer to V1 RATHER THAN V1".',
    ],
    detailedExplanation:
      'Although "had better" contains the word "had", it ALWAYS refers to NOW or the immediate future ("We’d better hurry or we’ll miss the boat!"). Negate AFTER "better": "You’d better NOT forget sunscreen". For preferences, "would rather + bare V1" expresses what YOU want ("I’d rather walk than wait"); however, the instant you insert ANOTHER person after "would rather", shift the next verb to Past Simple ("I’d rather you didn’t open that window yet")!',
    structures: [
      { label: 'Urgent Warning', formula: 'Subject + had better (not) + V1', example: 'You’d better carry dry socks in your pack.' },
      { label: 'Personal Choice', formula: 'Subject + would rather (not) + V1 (+ than V1)', example: 'I’d rather sip ginger tea than drink soda.' },
      { label: 'Another Person Preference', formula: 'S1 + would rather + S2 + Past Simple V2 (didn’t V1)', example: 'I’d rather they arrived at eight, not ten.' },
    ],
    usageRules: [
      'NEVER insert "to" after "had better" or "would rather" (*"had better to check"* is wrong!).',
      'Compare nouns/gerunds with "prefer ... TO ..." ("prefer cycling TO driving"), NEVER *"prefer tea than coffee"*!',
    ],
    exceptions: [
      '"Would prefer TO + V1" DOES require "to" ("I’d prefer to stay outdoors") — contrast strictly against zero-"to" "I’d rather stay outdoors"!',
    ],
    examples: [
      { english: 'The last island ferry docks soon—we’d better head straight downstairs.', vietnamese: 'Chuyến phà đảo cuối cùng sắp cập bến—tụi mình tốt hơn hết đi xuống tầng ngay.' },
      { english: 'I’d rather take the shaded hillside route than rush down asphalt roads.', vietnamese: 'Mình thà đi lối mòn râm mát bên sườn đồi còn hơn lao vội theo đường nhựa.' },
      { english: 'Grandma would rather we didn’t wash painted tea bowls inside dishwashers.', vietnamese: 'Bà muốn tụi mình đừng cho mấy chiếc bát trà vẽ tay vào máy rửa chén.' },
      { english: 'You’d better not skip stretching knees after running downhill.', vietnamese: 'Bạn tốt nhất đừng bỏ qua bước giãn cơ gối sau khi chạy xuống dốc.' },
      { english: 'Many remote designers prefer working mornings to staying late past dusk.', vietnamese: 'Nhiều nhà thiết kế từ xa thích làm buổi sáng hơn ngồi muộn quá tối.' },
    ],
    commonMistakes: [
      { wrong: 'She had not better leave her laptop beside open rain.', right: 'She had better not leave her laptop beside open rain.', why: 'Place "not" cleanly AFTER "had better", never between "had" and "better".' },
      { wrong: 'I prefer reading paper books than scrolling bright screens.', right: 'I prefer reading paper books to scrolling bright screens.', why: 'Verb "prefer" links two nouns/gerunds with "to", never "than".' },
    ],
    comparisons: [
      { structure: 'had better vs. should', difference: '"should" gives calm general advice anytime; "had better" warns of negative trouble if ignored right now.', example: 'Everyone should read daily. vs. You’d better brake right now!' },
    ],
    speakingTip: 'Contract "had" and "would" both to "’d" smoothly ("I’d rather stay", "We’d better hurry")—listeners split them by hearing "better" vs. "rather".',
    writingTip: 'Use "prefer [noun] to [noun]" cleanly in IELTS Task 1/2 comparisons instead of repetitive "like more than".',
    reviewSummary: 'had better (not) + V1 (warning); would rather + V1 / S2 + V2 (choice); prefer A TO B.',
    quiz: [
      gEx({ id: 'qb1-09-1', topicId: 'gram-b1-09-had-better-would-rather-prefer', type: 'multiple_choice', instruction: 'Pick the accurate preference verb.', prompt: 'Thanks for inviting me downtown, though I’d rather you ___ mention my surprise visit yet.', options: ['don’t', 'didn’t', 'not', 'wouldn’t'], correctAnswer: 'didn’t', explanation: 'Switching subjects after "would rather" ("you") requires Past Simple "didn’t".', explanationVi: 'Khi đổi sang chủ ngữ khác ("you") sau "would rather", động từ phải lùi về Quá khứ đơn ("didn’t").', difficulty: 2 }),
      gEx({ id: 'qb1-09-2', topicId: 'gram-b1-09-had-better-would-rather-prefer', type: 'fill_blank', instruction: 'Pair prefer with the right preposition.', prompt: 'Waiters here notice foreign hikers often prefer sparkling mineral water ___ ice cold cola.', correctAnswer: 'to', explanation: 'Verb "prefer" links compared items using "to" ("prefer A to B").', explanationVi: 'Cấu trúc so sánh thích hơn với "prefer" nối hai danh từ bằng giới từ "to".', difficulty: 1 }),
      gEx({ id: 'qb1-09-3', topicId: 'gram-b1-09-had-better-would-rather-prefer', type: 'error_correction', instruction: 'Fix the warning negative.', prompt: 'Rewrite accurately: "They had not better ignore sudden thunder near exposed boat piers."', correctAnswer: 'They had better not ignore sudden thunder near exposed boat piers.', explanation: 'Negative "not" follows AFTER the fixed phrase "had better".', explanationVi: 'Phủ định đặt "not" ngay sau cả cụm "had better": "had better not".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-10-verb-object-infinitive',
    cefrLevel: 'B1',
    title: 'Verb + Object + Infinitive vs. Bare V1 (make / let / allow / want / encourage)',
    summary: 'Distinguish causatives dropping "to" from everyday reporting and encouragement verbs requiring "to + V1".',
    summaryVi: 'Phân biệt nhóm động từ + Tân ngữ + V1 (make/let/help) và nhóm + Tân ngữ + to V1 (allow/want/advise/encourage).',
    objectives: [
      'Keep bare V1 cleanly after active "make, let, have" ("made us laugh", "let her try").',
      'Insert mandatory "to" after "want, advise, allow, permit, encourage, expect, remind, warn".',
      'Restore "to" whenever "make" converts into passive ("we were made TO apologize").',
    ],
    detailedExplanation:
      'After a person object ("ask Minh..."), most English verbs demand "TO + V1" ("ask Minh TO help", "want guests TO stay", "encourage teens TO read"). NEVER translate *"Muốn tôi làm gì"* as *"want that I do"* — always say "want ME TO do"! Only a tiny elite group—LET, MAKE, HAVE (person), and sensory watch/hear verbs—forbid "to" in active voice ("let us rest", "made her smile"). Flip "make" passive, however, and "to" pops right back ("She was made TO run")!',
    structures: [
      { label: 'No "to" (Active Bare V1)', formula: 'make / let + Person + BARE V1 (zero "to"!)', example: 'Kind coaches let beginners test steps calmly.' },
      { label: 'With "to" (Standard Group)', formula: 'want / expect / allow / encourage / remind + Person + TO + V1', example: 'Mentors encouraged him to speak louder.' },
      { label: 'Passive Make Exception', formula: 'Person + be MADE + TO + V1', example: 'Tourists were made to wear safety vests.' },
    ],
    usageRules: [
      'Verb "help" works BOTH ways cleanly ("help me carry" AND "help me to carry").',
      'Watch negative infinitives carefully: place "not" BEFORE "to" ("warned kids NOT to swim near ships", never *"to not swim"* awkwardly in tests).',
    ],
    exceptions: [
      'Remember verbs banning Person + to V1 completely: NEVER say *"suggest me to try"* or *"recommend us to visit"* — use "advise us to" or "suggest that we try"!',
    ],
    examples: [
      { english: 'The lively mentor made every nervous beginner smile calmly.', vietnamese: 'Người hướng dẫn vui tính khiến mọi học viên mới rụt rè đều mỉm cười nhẹ nhõm.' },
      { english: 'Library signs politely remind visitors to silence mobile ringers.', vietnamese: 'Biển báo thư viện lịch sự nhắc khách giữ chuông điện thoại ở chế độ im lặng.' },
      { english: 'Heavy crosswinds made ferries cancel late departures, and riders were made to wait.', vietnamese: 'Gió ngang mạnh khiến phà hủy chuyến muộn và hành khách buộc phải chờ.' },
      { english: 'Waiters rarely allow playful dogs to step onto dining rugs.', vietnamese: 'Nhân viên quán ít khi cho phép chó nghịch ngợm bước lên thảm khu ăn.' },
      { english: 'Good instructors encourage shy students not to fear small pronunciation slips.', vietnamese: 'Giáo viên giỏi khuyến khích học viên ngại nói đừng sợ lỗi phát âm nhỏ.' },
    ],
    commonMistakes: [
      { wrong: 'My uncle wants that I learn bike maintenance.', right: 'My uncle wants me to learn bike maintenance.', why: '"Want" never takes a "that"-clause with another person; use "want + object + to V1".' },
      { wrong: 'Our guide didn’t let us to pick roadside lotus buds.', right: 'Our guide didn’t let us pick roadside lotus buds.', why: 'Active "let + person" forbids "to": use bare V1 "pick".' },
    ],
    comparisons: [
      { structure: 'make/let (bare) vs. force/allow (to V1)', difference: 'Informal/causative verbs drop "to" in active; formal verbs require "to".', example: 'Made us sit vs. Forced us to sit.' },
    ],
    speakingTip: 'Replace *"He suggested me to..."* immediately with "He encouraged me to..." or "He advised me to..." during speaking tests!',
    writingTip: 'Use "enable citizens to...", "allow planners to...", and "compel firms to..." for strong B2+ formal body paragraphs.',
    reviewSummary: 'Active make/let -> Person + V1; allow/want/advise/warn -> Person + (not) to V1; Passive be made -> TO V1.',
    quiz: [
      gEx({ id: 'qb1-10-1', topicId: 'gram-b1-10-verb-object-infinitive', type: 'multiple_choice', instruction: 'Choose active bare vs. passive to-infinitive.', prompt: 'Whenever safety helmets looked cracked, young cyclists were made ___ back down quietly.', options: ['turn', 'to turn', 'turning', 'turned'], correctAnswer: 'to turn', explanation: 'Passive "were made" requires infinitive marker "to" ("were made to turn").', explanationVi: 'Thể bị động của "make" ("were made") bắt buộc khôi phục chữ "to": "to turn".', difficulty: 2 }),
      gEx({ id: 'qb1-10-2', topicId: 'gram-b1-10-verb-object-infinitive', type: 'fill_blank', instruction: 'Use the exact negative infinitive order.', prompt: 'Park rangers warned campers ___ (not leave) open food bags outside tents.', correctAnswer: 'not to leave', explanation: 'Negative infinitives place "not" directly before "to": "not to leave".', explanationVi: 'Phủ định nguyên mẫu có to luôn đặt "not" ra trước: "not to leave".', difficulty: 2 }),
      gEx({ id: 'qb1-10-3', topicId: 'gram-b1-10-verb-object-infinitive', type: 'error_correction', instruction: 'Fix the "want" syntax.', prompt: 'Rewrite accurately: "My mentor wants that we record two speaking answers daily."', correctAnswer: 'My mentor wants us to record two speaking answers daily.', explanation: '"Want" takes "object pronoun (us) + to V1", never a "that"-clause.', explanationVi: 'Động từ "want" đi với mẫu "want + tân ngữ (us) + to V1", không dùng mệnh đề "that".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-11-used-to-vs-be-get-used-to',
    cefrLevel: 'B1',
    title: 'Used To V1 vs. Be Used To V-ing vs. Get Used To V-ing',
    summary: 'Conquer English’s top look-alike trio by checking whether "am/is/are/get" appears before "used to".',
    summaryVi: 'Bộ ba dễ gây nhầm lẫn nhất trình độ B1: used to + V1 (đã từng) vs. be used to + V-ing (đã quen với) vs. get used to + V-ing (đang quen dần).',
    objectives: [
      'Separate discontinued past habits ("used to + V1") from current familiarity ("be used to + V-ing").',
      'Treat "to" inside "be/get used to" strictly as a PREPOSITION taking Noun or Gerund "-ing".',
      'Track change over time smoothly using "get used to" in present, past, and future tenses.',
    ],
    detailedExplanation:
      'Look at the TWO words sitting around "used to": if ZERO linking verb stands before it ("I used to walk"), "to" leads a BARE VERB V1 meaning a finished past habit. The instant "be, seem, feel" OR "get, become" appears before "used to" ("I AM used to...", "We’re GETTING used to..."), the phrase flips into an adjective meaning "accustomed/comfortable with", and "to" becomes a PREPOSITION! Therefore, only NOUNS, PRONOUNS, or V-ING gerunds can follow it ("getting used to waking early").',
    structures: [
      { label: 'Discontinued Past', formula: 'S + used to + V1 (past only)', example: 'That river used to freeze solid in winter.' },
      { label: 'Existing Familiarity (State)', formula: 'S + am/is/are/was + used to + NOUN / V-ing', example: 'Bakers are used to waking up at four a.m.' },
      { label: 'Adapting Process', formula: 'S + get / getting / got + used to + NOUN / V-ing', example: 'You’ll soon get used to left-side driving!' },
    ],
    usageRules: [
      'Notice "be/get used to" works across ALL tenses ("was used to it", "am getting used to it", "will get used to it")!',
      'Negative familiarity adds "not" right after "be" or "didn’t" before "get" ("She isn’t used to spicy food").',
    ],
    exceptions: [
      'Do not mix up literal passive "This knife is used TO cut herbs" (= used in order to cut!) with familiarity "Chefs are used to cutting herbs"!',
    ],
    examples: [
      { english: 'Waiters used to write orders slowly on small pink paper slips.', vietnamese: 'Nhân viên phục vụ ngày xưa từng ghi món bằng tay lên tờ giấy hồng nhỏ.' },
      { english: 'Minh is quite used to speaking aloud on quiet audio podcasts.', vietnamese: 'Minh đã quen hẳn với việc nói to rõ trong các buổi podcast nhẹ nhàng.' },
      { english: 'New highland students quickly got used to misty 12-degree dawns.', vietnamese: 'Sinh viên mới lên vùng cao nhanh chóng quen dần với sương sớm 12 độ.' },
      { english: 'Did it take you long to get used to cycling past lively roundabouts?', vietnamese: 'Bạn có mất lâu để quen với việc đạp xe qua vòng xoay đông đúc không?' },
      { english: 'Nurses aren’t worried—they’re totally used to overnight shifts.', vietnamese: 'Các y tá chẳng hề lo—họ đã quá quen với ca trực xuyên đêm rồi.' },
    ],
    commonMistakes: [
      { wrong: 'After two months in Hanoi, Maya is used to commute by metro.', right: 'After two months in Hanoi, Maya is used to commuting by metro.', why: 'Preposition "to" after "is used" strictly takes V-ing ("commuting"), never bare V1.' },
      { wrong: 'I’m living here ten years, so I use to rainy summers.', right: 'I’ve lived here ten years, so I’m used to rainy summers.', why: 'Being accustomed to something uses "be used to + noun", never *"use to"*.' },
    ],
    comparisons: [
      { structure: 'used to cook vs. is used to cooking', difference: 'No "be/get" = old past habit stopped now; With "be/get" = familiar habit comfortable now.', example: 'He used to bake (stopped) vs. He is used to baking (normal for him!).' },
    ],
    speakingTip: 'Use "I wasn’t used to [V-ing] at first, but now I love it!" in IELTS Speaking Part 2 stories about adapting abroad.',
    writingTip: 'Verify "used to + passive tool" cleanly: "This dial is used TO ADJUST volume" (tool function = to V1) vs. "Staff are used to ADJUSTING volume" (human familiarity = V-ing).',
    reviewSummary: 'No be/get -> used to + V1 (past stopped); With be/get -> be/get used to + V-ing / Noun (accustomed).',
    quiz: [
      gEx({ id: 'qb1-11-1', topicId: 'gram-b1-11-used-to-vs-be-get-used-to', type: 'multiple_choice', instruction: 'Match verb form to the meaning.', prompt: 'Moving from quiet villages to busy megacities takes months before newcomers get used to ___.', options: ['commute', 'commuted', 'commuting', 'to commute'], correctAnswer: 'commuting', explanation: 'In "get used to", "to" is a preposition requiring a gerund ("commuting").', explanationVi: 'Trong "get used to" (quen dần), "to" là giới từ nên sau nó dùng V-ing ("commuting").', difficulty: 2 }),
      gEx({ id: 'qb1-11-2', topicId: 'gram-b1-11-used-to-vs-be-get-used-to', type: 'fill_blank', instruction: 'Distinguish passive purpose from personal habit.', prompt: 'This brass thermometer is used to ___ (measure) syrup heat cleanly.', correctAnswer: 'measure', explanation: 'Object + passive "is used to + V1" expresses tool purpose ("in order to measure").', explanationVi: 'Đồ vật + "is used to + V1" mang nghĩa bị động "được dùng để làm gì" (đo lường).', difficulty: 2 }),
      gEx({ id: 'qb1-11-3', topicId: 'gram-b1-11-used-to-vs-be-get-used-to', type: 'error_correction', instruction: 'Fix missing verb and "-ing".', prompt: 'Rewrite accurately: "Doctors working ER halls used to handle stress calmly." (meaning: they are accustomed)', correctAnswer: 'Doctors working ER halls are used to handling stress calmly.', explanation: 'Express current familiarity using "are used to + V-ing" ("are used to handling").', explanationVi: 'Diễn đạt trạng thái đã quen thuộc hiện tại phải dùng "are used to + V-ing" ("are used to handling").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-12-gerund-subject-preposition',
    cefrLevel: 'B1',
    title: 'Gerunds as Sentence Subjects & After Prepositions (V-ing Rule)',
    summary: 'Turn actions gracefully into sentence subjects ("Reading builds focus") and avoid bare verbs after prepositions.',
    summaryVi: 'Cách dùng danh động từ V-ing làm chủ ngữ đầu câu (luôn chia động từ số ít) và đứng ngay sau mọi giới từ.',
    objectives: [
      'Open strong English sentences using "V-ing + singular verb" ("Walking briskly keeps lungs strong").',
      'Spot tricky preposition "to" traps ("look forward to", "object to", "in addition to", "devote time to") requiring "-ing"!',
      'Link ideas cleanly after "before, after, while, without, instead of, by".',
    ],
    detailedExplanation:
      'Whenever an action itself becomes the topic of your sentence, transform that verb into a noun ending in "-ing" (a gerund): "Listening carefully helps memory". Treat ANY gerund subject—even one holding plural words like "Studying old exam essays"—as SINGULAR ("Studying old essays HELPS", never *"HELP"*!). Second golden rule: English prepositions NEVER touch bare V1. Even expressions ending in "to" like "look forward TO" or "be committed TO" require "-ing" when "to" works as a preposition!',
    structures: [
      { label: 'Gerund Subject', formula: 'Verb-ing (+ Object) + SINGULAR Verb', example: 'Packing spare batteries saves time outdoors.' },
      { label: 'Preposition Connectors', formula: 'by / without / instead of / before / after / despite + V-ing', example: 'Save energy by unplugging idle chargers.' },
      { label: 'Deceptive "To + V-ing" Group', formula: 'look forward to / be used to / object to / in addition to + V-ing', example: 'We look forward to welcoming your team!' },
    ],
    usageRules: [
      'Negate a gerund simply by putting "not" straight in front: "Not checking tires before riding risks flats".',
      'Keep "by + V-ing" ("how you do something") clear from "without + V-ing" ("skipping something").',
    ],
    exceptions: [
      'How do you test "look forward TO"? Replace the verb slot with a NOUN ("I look forward to Friday"). Fits noun? Then "to" is a preposition, so any verb uses "-ing" ("looking forward to seeing")!',
    ],
    examples: [
      { english: 'Practicing five short dialogues daily dramatically boosts spoken confidence.', vietnamese: 'Luyện năm đoạn hội thoại ngắn mỗi ngày tăng mạnh sự tự tin giao tiếp.' },
      { english: 'I look forward to reading your thoughtful comments on Monday!', vietnamese: 'Mình rất mong chờ đọc những góp ý sâu sắc của bạn vào thứ Hai!' },
      { english: 'Instead of rushing through slides, pause calmly between main points.', vietnamese: 'Thay vì lướt vội qua các trang chiếu, hãy dừng nhẹ giữa những ý chính.' },
      { english: 'You can keep leather shoes supple by wiping mud off early.', vietnamese: 'Bạn giữ giày da mềm bền bằng cách lau sạch bùn đất sớm.' },
      { english: 'Not drinking enough plain water makes afternoon headaches worse.', vietnamese: 'Không uống đủ nước lọc khiến cơn đau đầu buổi chiều nặng thêm.' },
    ],
    commonMistakes: [
      { wrong: 'I’m really looking forward to meet you in Da Nang.', right: 'I’m really looking forward to meeting you in Da Nang.', why: '"To" inside "look forward to" is a preposition requiring V-ing ("meeting").' },
      { wrong: 'Planting coastal mangroves protect shorelines from high tides.', right: 'Planting coastal mangroves protects shorelines from high tides.', why: 'Gerund subject "Planting..." is singular, requiring "-s" verb "protects".' },
    ],
    comparisons: [
      { structure: 'before leaving vs. before we leave', difference: 'Same subject can use concise "before/after + V-ing"; changing subjects requires a full clause.', example: 'Wash hands before cooking. vs. Lock doors before guests leave.' },
    ],
    speakingTip: 'Start Part 3 answers gracefully with a gerund topic opener ("Improving public buses encourages fewer private cars!").',
    writingTip: 'Use "By + V-ing" in IELTS Task 2 solutions paragraphs for crisp, economical phrasing.',
    reviewSummary: 'V-ing Subject -> SINGULAR verb; ALL prepositions (including "look forward to / instead of / without") -> V-ing.',
    quiz: [
      gEx({ id: 'qb1-12-1', topicId: 'gram-b1-12-gerund-subject-preposition', type: 'multiple_choice', instruction: 'Apply the preposition "to" rule.', prompt: 'Waiters and kitchen staff truly look forward to ___ seasonal summer visitors.', options: ['greet', 'greeting', 'greeted', 'be greet'], correctAnswer: 'greeting', explanation: '"Look forward to" contains preposition "to" governing gerund "greeting".', explanationVi: 'Trong "look forward to", chữ "to" là giới từ nên động từ theo sau luôn thêm "-ing": "greeting".', difficulty: 2 }),
      gEx({ id: 'qb1-12-2', topicId: 'gram-b1-12-gerund-subject-preposition', type: 'fill_blank', instruction: 'Match singular verb to the gerund subject.', prompt: 'Checking tire gauges before mountain climbs ___ (keep) every rider safe.', correctAnswer: 'keeps', explanation: 'Subject "Checking tire gauges" is a singular gerund action, taking "keeps".', explanationVi: 'Chủ ngữ là danh động từ ("Checking...") luôn chia động từ số ít "keeps".', difficulty: 2 }),
      gEx({ id: 'qb1-12-3', topicId: 'gram-b1-12-gerund-subject-preposition', type: 'error_correction', instruction: 'Fix verb form after without.', prompt: 'Rewrite accurately: "She memorized twenty street names without look at any paper."', correctAnswer: 'She memorized twenty street names without looking at any paper.', explanation: 'Preposition "without" strictly requires gerund "looking".', explanationVi: 'Sau giới từ "without" bắt buộc dùng V-ing: "looking".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-13-causative-have-get-done',
    cefrLevel: 'B1',
    title: 'Causative Services (Have / Get Something Done)',
    summary: 'Explain clearly when you arrange for a mechanic, dentist, barber, or technician to fix or prepare something for you.',
    summaryVi: 'Thể sai khiến / nhờ dịch vụ (Have / Get + vật + V3): nói về việc thuê thợ, bác sĩ hoặc người khác làm hộ mình.',
    objectives: [
      'Form "have/get + Object + Past Participle V3" across present, past, future, and continuous tenses.',
      'Spot the massive meaning difference between "I cut my hair" (DIY!) vs. "I had my hair cut" (at a salon!).',
      'Also apply "have + object + V3" when unwanted mishaps occur ("She had her bike stolen").',
    ],
    detailedExplanation:
      'In Vietnamese, saying "Hôm qua tôi đi cắt tóc" rarely names the barber, tempting learners to write *"Yesterday I cut my hair"* (meaning you grabbed kitchen scissors and trimmed it yourself!). Whenever you hire or arrange for a pro to perform a task, keep BOTH the object AND past participle V3 in exact order: [HAVE/GET] + [THING] + [V3] ("Yesterday I had my hair cut / had my brakes checked"). Change tense ONLY on "have" or "get"!',
    structures: [
      { label: 'Arranged Service', formula: 'S + have / get (any tense) + Object + Past Participle V3', example: 'We are getting our solar panels cleaned Friday.' },
      { label: 'Questions & Negatives', formula: 'Did you have / get + Object + V3?', example: 'Where did she have that passport photo taken?' },
      { label: 'Unfortunate Accident', formula: 'S + had + Possession + V3 (unplanned)', example: 'Two tourists had their wallets stolen downtown.' },
    ],
    usageRules: [
      'NEVER swap word order to *"had cut my hair"* — that turns into Past Perfect ("I had cut it earlier myself")!',
      '"Get something done" works identically to "have something done", feeling slightly livelier in everyday speech ("Hold on—let’s get those tires checked!").',
    ],
    exceptions: [
      'Compare naming the DOER cleanly too: "have + PERSON + bare V1" ("I had the mechanic test the horn") vs. "get + PERSON + TO V1" ("I got Minh to check my slides")!',
    ],
    examples: [
      { english: 'Before rainy season starts, we always have our gutters cleared.', vietnamese: 'Trước khi mùa mưa tới, nhà mình luôn nhờ thợ khơi thông máng nước.' },
      { english: 'Minh got his folding bicycle brake cables tightened yesterday.', vietnamese: 'Hôm qua Minh mang chiếc xe đạp gấp đi siết lại dây phanh.' },
      { english: 'Where did you have those bamboo courtyard lanterns repaired?', vietnamese: 'Bạn mang mấy chiếc đèn lồng tre ngoài sân đi sửa ở đâu thế?' },
      { english: 'Poor Uncle Hung had his scooter headlight cracked during parking.', vietnamese: 'Tội chú Hùng bị làm nứt đèn pha xe tay ga lúc đỗ xe.' },
      { english: 'Are you going to get your wisdom teeth checked before graduation?', vietnamese: 'Bạn định đi khám kiểm tra răng khôn trước khi tốt nghiệp không?' },
    ],
    commonMistakes: [
      { wrong: 'She had repaired her laptop at that shop.', right: 'She had her laptop repaired at that shop.', why: 'Place object ("her laptop") BEFORE V3 ("repaired") inside causatives.' },
      { wrong: 'I got my eyes examine by an optometrist.', right: 'I got my eyes examined by an optometrist.', why: 'Always convert the service verb into Past Participle V3 ("examined").' },
    ],
    comparisons: [
      { structure: 'I had repaired it vs. I had it repaired', difference: 'First = Past Perfect (I fixed it earlier myself); Second = Causative (a technician fixed it for me).', example: 'He had washed his coat (earlier, himself) vs. He had his coat dry-cleaned.' },
    ],
    speakingTip: 'Contrast DIY hobbies and hired chores effortlessly ("I cook dinner myself, though I get my motorbike serviced downtown!").',
    writingTip: 'Verify irregular V3 endings carefully inside causatives ("had my glasses REPAIRED / my portrait TAKEN / teeth CHECKED").',
    reviewSummary: 'Service arranged: [have/get] + [OBJECT] + [V3]; watch order carefully vs. Past Perfect!',
    quiz: [
      gEx({ id: 'qb1-13-1', topicId: 'gram-b1-13-causative-have-get-done', type: 'multiple_choice', instruction: 'Pick valid causative word order.', prompt: 'Every autumn, cautious harbor captains ___ inspected before monsoon winds pick up.', options: ['have their boat engines', 'their boat engines have', 'have checked their engines', 'got to inspect engines'], correctAnswer: 'have their boat engines', explanation: 'Causative pattern requires "have + Object + V3" ("have their boat engines inspected").', explanationVi: 'Cấu trúc nhờ dịch vụ sắp xếp đúng thứ tự là "have + Tân ngữ (their boat engines) + V3 (inspected)".', difficulty: 2 }),
      gEx({ id: 'qb1-13-2', topicId: 'gram-b1-13-causative-have-get-done', type: 'fill_blank', instruction: 'Supply the V3 participle.', prompt: 'My cousin got two vintage film lenses ___ (clean) gently in Hue last month.', correctAnswer: 'cleaned', explanation: 'Causative "got + object" takes Past Participle V3 "cleaned".', explanationVi: 'Cấu trúc "got + đồ vật + V3" chia quá khứ phân từ "cleaned".', difficulty: 1 }),
      gEx({ id: 'qb1-13-3', topicId: 'gram-b1-13-causative-have-get-done', type: 'error_correction', instruction: 'Fix the person vs. DIY trap.', prompt: 'Rewrite clearly (she used a tailor): "Lan sewed her linen ao dai altered before Tet."', correctAnswer: 'Lan had her linen ao dai altered before Tet.', acceptableAnswers: ['Lan got her linen ao dai altered before Tet.'], explanation: 'Arranged tailoring service uses "had/got + object + V3".', explanationVi: 'Mang đồ ra tiệm sửa may dùng mẫu "had / got + đồ vật + altered".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-14-used-to-would-past-simple',
    cefrLevel: 'B1',
    title: 'Past Habits Precision (Used to vs. Would + V1 vs. Past Simple)',
    summary: 'Know when "would" enriches nostalgic storytelling and when ONLY "used to" or Past Simple fits grammatically.',
    summaryVi: 'So sánh 3 cách kể chuyện quá khứ: Past Simple (số lần/mốc cụ thể), Used to (thói quen & trạng thái), Would (chỉ hành động lặp lại).',
    objectives: [
      'Use "would + V1" strictly for repeated nostalgic PAST ACTIONS after time framing ("Whenever winter arrived, we would roast chestnuts").',
      'Block "would" completely before past STATE verbs (be, live, love, have, own, know) — use "used to" instead!',
      'Choose simple Past Simple (V2) whenever giving exact counts ("visited three times") or a one-time past event.',
    ],
    detailedExplanation:
      'English offers three past tools for old memories. Whenever you give a SPECIFIC NUMBER OF TIMES ("visited Hue twice") or describe a single one-off event ("lost my ticket in 2018"), use ordinary Past Simple (NEVER "used to" for one-time actions!). For ongoing repeated habits or old states ("We lived on Pine Street"), choose "used to". Finally, once your story establishes a nostalgic past timeframe, swap repetitive "used to" smoothly to poetic "would + V1" — ONLY for physical actions, NEVER for static states like *"I would be short"*!',
    structures: [
      { label: 'One-Off or Counted Past', formula: 'Past Simple V2 (e.g., last year / four times)', example: 'We visited Con Dao twice in 2021. (NOT *used to visit twice)' },
      { label: 'Repeated Action OR State', formula: 'used to + V1 / be / live / have / know', example: 'Minh used to live downtown and own a red scooter.' },
      { label: 'Nostalgic Action Sequence', formula: 'Past Time Frame + would + Action Verb V1', example: 'Every dusk, Grandpa would sit outside and whistle tunes.' },
    ],
    usageRules: [
      'Test every "would" carefully: can you replace the verb with a camera snapshot of DOING something? ("would bike, would bake, would argue" -> YES! "would have, would be, would believe" -> NO, switch to "used to"!).',
      'Keep "used to" in negatives and questions cleanly rather than confusing *"wouldn’t"* (= refused!).',
    ],
    exceptions: [
      '"Would always" or "never would" adds vivid rhythm inside memoirs once past context stands clear in sentence one.',
    ],
    examples: [
      { english: 'When I was eight, my family used to have a small bamboo library.', vietnamese: 'Hồi lên tám, nhà mình từng có một tủ sách bằng tre nho nhỏ.' },
      { english: 'Every Saturday morning, we would wake early and cycle toward river markets.', vietnamese: 'Mỗi sáng thứ Bảy, tụi mình hay dậy sớm rồi đạp xe ra chợ sông.' },
      { english: 'She visited Ha Long Bay three times during university holidays.', vietnamese: 'Bạn ấy đã đi Vịnh Hạ Long ba lần trong những kỳ nghỉ đại học.' },
      { english: 'There used to be cool palm shade along that whole sand dike.', vietnamese: 'Ngày trước dọc con đê cát đó từng rợp bóng dừa mát lắm.' },
      { english: 'Whenever drizzle started, the old radio shop would brew steaming tea.', vietnamese: 'Cứ hễ mưa phùn rắc hạt là tiệm radio cũ lại pha ấm trà nghi ngút khói.' },
    ],
    commonMistakes: [
      { wrong: 'During childhood, she would live near snowy pine forests.', right: 'During childhood, she used to live near snowy pine forests.', why: 'Static state verb "live" rejects past habitual "would"; use "used to live".' },
      { wrong: 'Grandpa used to go to Paris once in 1995.', right: 'Grandpa went to Paris once in 1995.', why: 'One-off counted event ("once in 1995") takes Past Simple "went", not "used to".' },
    ],
    comparisons: [
      { structure: 'used to vs. would', difference: '"used to" opens BOTH actions and states without time framing; "would" requires past time setup and ACTIONS only.', example: 'Used to own a cat (State!) -> Every evening the cat would curl up (Action!).' },
    ],
    speakingTip: 'In IELTS Part 2 ("Describe a childhood memory"), open with "We used to live..." then continue naturally with "...we would always ride bikes past..." — Band 8 control!',
    writingTip: 'Avoid repeating "used to" five times in one paragraph; vary between "used to", "would", and Past Simple.',
    reviewSummary: 'One-time/counted -> Past Simple; States & habits -> used to; Nostalgic repeated actions (NO states!) -> would.',
    quiz: [
      gEx({ id: 'qb1-14-1', topicId: 'gram-b1-14-used-to-would-past-simple', type: 'multiple_choice', instruction: 'Respect the stative-verb guard.', prompt: 'Twenty summers ago, that quiet hillside café ___ only four small wooden tables.', options: ['would have', 'used to have', 'use to have', 'would had'], correctAnswer: 'used to have', explanation: 'Possession verb "have" is stative and refuses habitual "would"; use "used to have".', explanationVi: 'Động từ trạng thái sở hữu "have" không đi với "would" kể quá khứ—phải dùng "used to have".', difficulty: 2 }),
      gEx({ id: 'qb1-14-2', topicId: 'gram-b1-14-used-to-would-past-simple', type: 'fill_blank', instruction: 'Pick simple past for a one-off counted year.', prompt: 'My elder uncle ___ (sail) across the narrow strait exactly once in 1989.', correctAnswer: 'sailed', explanation: 'A single counted event in a closed past year ("once in 1989") uses Past Simple.', explanationVi: 'Sự việc chỉ xảy ra đúng 1 lần xác định ("once in 1989") dùng Quá khứ đơn "sailed".', difficulty: 1 }),
      gEx({ id: 'qb1-14-3', topicId: 'gram-b1-14-used-to-would-past-simple', type: 'error_correction', instruction: 'Correct the stative "would".', prompt: 'Rewrite accurately: "Before moving south, my parents would know everyone on Maple Lane."', correctAnswer: 'Before moving south, my parents used to know everyone on Maple Lane.', explanation: 'Mental state verb "know" cannot use habitual "would"; convert to "used to know".', explanationVi: 'Động từ tĩnh "know" không chia với "would"; đổi sang "used to know".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-15-adjective-order-compound',
    cefrLevel: 'B1',
    title: 'Adjective Stacking Order & Hyphenated Compound Modifiers (two-hour / well-known)',
    summary: 'Line up descriptive adjectives naturally and drop plural "-s" inside hyphenated compound modifiers.',
    summaryVi: 'Trật tự sắp xếp nhiều tính từ (OSASCOMP) và quy tắc ghép tính từ có gạch nối không thêm "s" (two-hour walk, well-known chef).',
    objectives: [
      'Place subjective opinion adjectives BEFORE objective facts (size, age, color, origin, material).',
      'Form clean hyphenated compound numbers/times dropping plural "-s" ("a five-minute break", never *"a five-minutes break"*!).',
      'Also apply "-ed / -ing" compounds smoothly ("well-lit corridor", "English-speaking guide").',
    ],
    detailedExplanation:
      'When two or three adjectives describe one noun, English speakers follow a predictable mental sequence: Opinion -> Size -> Age -> Shape -> Color -> Origin -> Material -> Purpose (memory aid: OSASCOMP). More importantly for daily precision, when numbers + time/money/weight modify another noun directly ("a walk lasting ten minutes"), lock them together with hyphens and REMOVE plural "-s": "a ten-minute walk", "a four-story house", "a two-hundred-year-old tree"!',
    structures: [
      { label: 'Natural Opinion-First Sequence', formula: 'Opinion -> Size -> Age -> Color -> Origin -> Material + NOUN', example: 'a cozy tiny antique green lacquer box' },
      { label: 'Number Compound (No -s!)', formula: 'a / an + Number-SINGULAR UNIT + Noun', example: 'a three-day mountain trek (NOT *three-days)' },
      { label: 'Participle Compound', formula: 'Adverb/Noun-PastParticiple/V-ing + Noun (Hyphen BEFORE noun!)', example: 'a well-written guide | brightly lit hall (no hyphen AFTER noun)' },
    ],
    usageRules: [
      'Avoid piling more than THREE descriptive adjectives onto one noun — split extra facts into a smooth "with..." or "made of..." phrase.',
      'Drop hyphens whenever "well-known / handmade / five-star" slides AFTER verb "be" ("It is a well-known book" -> "That book is well known").',
    ],
    exceptions: [
      'A tiny set of plural modifiers always stays irregular even before nouns, notably "a savings account" or "a sports hall".',
    ],
    examples: [
      { english: 'Let’s pause for a peaceful ten-minute tea break beside the garden.', vietnamese: 'Mình dừng lại nghỉ uống trà mười phút thật thư thái bên vườn nhé.' },
      { english: 'Grandmother kept a lovely small antique silver teapot in velvet.', vietnamese: 'Bà ngoại giữ một ấm trà bạc cổ nhỏ xinh trong hộp nhung.' },
      { english: 'We booked an affordable three-bedroom wooden cabin overlooking pines.', vietnamese: 'Tụi mình đặt một căn nhà gỗ ba phòng ngủ giá hợp lý nhìn ra rừng thông.' },
      { english: 'English-speaking ferry guides pointed out rare limestone sea arches.', vietnamese: 'Các hướng dẫn viên phà nói tiếng Anh chỉ cho xem những vòm đá vôi hiếm.' },
      { english: 'Notice the brightly lit lobby stairs stay clean and clearly marked.', vietnamese: 'Chú ý cầu thang sảnh sáng đèn luôn sạch sẽ và đánh dấu rõ ràng.' },
    ],
    commonMistakes: [
      { wrong: 'Our class went on a three-hours coastal boat trip.', right: 'Our class went on a three-hour coastal boat trip.', why: 'Hyphenated number modifiers drop plural "-s" before a noun ("three-hour").' },
      { wrong: 'She owns a bamboo handmade sleek basket.', right: 'She owns a sleek handmade bamboo basket.', why: 'Opinion ("sleek") comes first, and material ("bamboo") waits closest to noun ("basket").' },
    ],
    comparisons: [
      { structure: 'five minutes vs. a five-minute break', difference: 'Standing alone as a time noun uses plural "five minutes"; modifying "break" uses singular hyphenated "five-minute".', example: 'Walks take ten minutes. vs. Take a ten-minute walk.' },
    ],
    speakingTip: 'Stick to two vivid contrasting modifiers ("a crisp handwoven bag", "a scenic two-hour ride") instead of reciting five adjectives!',
    writingTip: 'Watch "three-year-old boy" (modifying noun = hyphens, singular year) vs. "The boy is three years old" (after "is" = no hyphens, plural years).',
    reviewSummary: 'Opinion before Facts (Origin/Material closest to noun); Number+Unit modifiers drop "-s" ("a two-week trip").',
    quiz: [
      gEx({ id: 'qb1-15-1', topicId: 'gram-b1-15-adjective-order-compound', type: 'multiple_choice', instruction: 'Select valid compound modifier grammar.', prompt: 'Tired students welcomed a quiet ___ stretch break between listening sets.', options: ['fifteen-minutes', 'fifteen-minute', 'fifteens-minute', 'fifteen minute’s'], correctAnswer: 'fifteen-minute', explanation: 'Hyphenated number+unit modifiers drop plural "-s": "fifteen-minute".', explanationVi: 'Tính từ ghép số đếm + đơn vị trước danh từ luôn bỏ "-s": "fifteen-minute".', difficulty: 1 }),
      gEx({ id: 'qb1-15-2', topicId: 'gram-b1-15-adjective-order-compound', type: 'fill_blank', instruction: 'Write the post-be form without plural slip.', prompt: 'Those twins living next door are now twelve ___ old.', correctAnswer: 'years', explanation: 'Standing after "are" as predicate noun phrase (not modifying a following noun) uses plural "years".', explanationVi: 'Đứng sau "are" không kẹp danh từ phía sau thì vẫn dùng số nhiều "twelve years old".', difficulty: 2 }),
      gEx({ id: 'qb1-15-3', topicId: 'gram-b1-15-adjective-order-compound', type: 'error_correction', instruction: 'Fix adjective stacking order.', prompt: 'Rewrite accurately: "They packed tea inside a steel Japanese shiny flask."', correctAnswer: 'They packed tea inside a shiny Japanese steel flask.', explanation: 'Place Opinion ("shiny") -> Origin ("Japanese") -> Material ("steel") before "flask".', explanationVi: 'Sắp xếp thứ tự đúng: Cảm nhận ("shiny") -> Xuất xứ ("Japanese") -> Chất liệu ("steel").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-16-so-such-results',
    cefrLevel: 'B1',
    title: 'Result Intensity (So...That vs. Such...That)',
    summary: 'Connect vivid degree causes to dramatic outcomes accurately across adjectives, adverbs, quantities, and nouns.',
    summaryVi: 'Cấu trúc chỉ mức độ đến nỗi mà: "so + tính/trạng + that" vs. "such + (a/an) + danh từ + that".',
    objectives: [
      'Match "so" directly to adjectives, adverbs, and quantity words ("so many / so much / so few / so little").',
      'Wrap full noun phrases cleanly inside "such" (including "a/an" before singular countable nouns).',
      'Spot the famous "so + adj + a + noun" literary order safely vs. everyday "such + a + adj + noun".',
    ],
    detailedExplanation:
      'Both "so" and "such" mean "very/extreme... with the result that...", yet they attach to different word types. "So" modifies BARE adjectives ("so calm"), adverbs ("so smoothly"), or the four quantity words ("so many, so much, so few, so little"). "Such" ALWAYS introduces a NOUN PHRASE ("such a gentle breeze that...", "such warm rice that...", "such clean trails that..."). Look for the noun at the end before "that" to test "such" instantly!',
    structures: [
      { label: 'Adjective / Adverb / Quantifier', formula: 'so + Adj / Adv / many / much / few / little + that + Clause', example: 'He spoke so clearly that everyone took easy notes.' },
      { label: 'Singular Countable Noun', formula: 'such + a / an + Adj + Singular Noun + that + Clause', example: 'It was such a clear lecture that notes flowed smoothly.' },
      { label: 'Plural / Uncountable Noun', formula: 'such + Adj + Plural / Uncountable Noun + that + Clause', example: 'She shared such helpful tips that anxiety dropped.' },
    ],
    usageRules: [
      'Countable singular nouns MUST keep "a/an" after "such" ("such a long wait", NEVER *"such long wait"*!). Mass/plural nouns drop "a/an" ("such fresh air", "such friendly locals").',
      'Quantity nouns ("so much noise, so many cars, so few buses") ALWAYS take SO — NEVER *"such many cars"*!',
    ],
    exceptions: [
      'Formal C1 inversion can shift both forward ("So heavy was the fog that ferries stopped" / "Such was the storm that trees leaned").',
    ],
    examples: [
      { english: 'The hillside breeze felt so crisp that nobody felt rushed.', vietnamese: 'Ngọn gió sườn đồi mát lành đến nỗi chẳng ai thấy vội vã cả.' },
      { english: 'It was such a welcoming tea shop that travelers stayed two hours.', vietnamese: 'Đó là quán trà hiếu khách đến mức du khách ngồi lại tận hai tiếng.' },
      { english: 'There were so many wild sunflowers that slopes glowed solid gold.', vietnamese: 'Hoa dã quỳ nở nhiều đến nỗi sườn đồi rực sáng một màu vàng óng.' },
      { english: 'Waiters served such delicate pho broth that bowls emptied cleanly.', vietnamese: 'Quán nấu nước dùng phở thanh ngọt đến nỗi bát nào cũng hết sạch.' },
      { english: 'They packed so little luggage that boarding took under ninety seconds.', vietnamese: 'Họ mang ít hành lý đến mức lên tàu chỉ mất chưa đầy chín mươi giây.' },
    ],
    commonMistakes: [
      { wrong: 'We had so nice weather yesterday that we picnicked.', right: 'We had such nice weather yesterday that we picnicked.', why: 'Uncountable noun phrase "nice weather" requires "such" (no "a").' },
      { wrong: 'I’ve never seen such many lanterns at once!', right: 'I’ve never seen so many lanterns at once!', why: '"Many / much / few / little" always select "so", never "such".' },
    ],
    comparisons: [
      { structure: 'so vs. such a', difference: '"So quiet" ends with adjective; "such a quiet town" introduces noun "town".', example: 'The café was so noisy vs. It was such a noisy café.' },
    ],
    speakingTip: 'Drop "that" casually in excited conversation ("He’s such a good mentor! It felt so relaxing!").',
    writingTip: 'Use "so... that" or "such... that" cleanly in Task 2 cause-effect sentences ("Housing grew so costly that young families moved outward").',
    reviewSummary: 'so + Adj/Adv/many/much/few/little; such + (a/an) + Noun phrase.',
    quiz: [
      gEx({ id: 'qb1-16-1', topicId: 'gram-b1-16-so-such-results', type: 'multiple_choice', instruction: 'Match quantifier rule cleanly.', prompt: 'Morning fog brought ___ few fishing boats into the pier that markets opened quietly.', options: ['such', 'such a', 'so', 'too'], correctAnswer: 'so', explanation: 'Quantifier "few" pairs exclusively with "so" ("so few boats that...").', explanationVi: 'Từ chỉ lượng "few / little / many / much" luôn đi với "so", không đi với "such".', difficulty: 2 }),
      gEx({ id: 'qb1-16-2', topicId: 'gram-b1-16-so-such-results', type: 'fill_blank', instruction: 'Insert so or such (a/an).', prompt: 'Minh offered ___ generous encouragement that shy speakers spoke proudly.', correctAnswer: 'such', explanation: 'Uncountable abstract noun phrase "generous encouragement" takes "such" without "a".', explanationVi: 'Trước cụm danh từ không đếm được ("generous encouragement") dùng "such" (không có "a").', difficulty: 2 }),
      gEx({ id: 'qb1-16-3', topicId: 'gram-b1-16-so-such-results', type: 'error_correction', instruction: 'Restore missing article and swap.', prompt: 'Rewrite accurately: "Yesterday brought a so sunny sky that coastal water sparkled."', correctAnswer: 'Yesterday brought such a sunny sky that coastal water sparkled.', explanation: 'Modify singular countable noun phrase ("a sunny sky") with "such a sunny sky", never *"a so"*!', explanationVi: 'Cụm danh từ số ít đếm được dùng "such a + adj + noun", không viết *"a so..."*.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-17-future-continuous',
    cefrLevel: 'B1',
    title: 'Future Continuous (will be + V-ing) — Mid-Action Future & Polite Questions',
    summary: 'Picture activities unfolding at a specific future clock time and ask gentle non-pushy questions about others’ plans.',
    summaryVi: 'Thì Tương lai tiếp diễn (will be + V-ing): diễn tả hành động đang diễn ra tại thời điểm tương lai và câu hỏi thăm dò kế hoạch cực lịch sự.',
    objectives: [
      'Form positive, negative ("won’t be V-ing"), and questions ("Will you be + V-ing?") effortlessly.',
      'Target exact future points ("At 8 p.m. tonight, I’ll be landing in Da Nang").',
      'Use "Will you be using...?" cleanly as an extra-polite indirect favor opener.',
    ],
    detailedExplanation:
      'Think of Future Continuous as freezing a snapshot at an exact hour tomorrow or next month ("This time Friday, we’ll be cycling past lotus ponds!"). Simply plug in: [will / won’t] + [be] + [Verb-ing]. Beyond time snapshots, native speakers love Future Continuous for ultra-polite questions about someone’s natural routine so it doesn’t sound pushy ("Will you be passing the post office later?" — meaning "No pressure, just wondering!").',
    structures: [
      { label: 'Positive / Negative', formula: 'S + will / won’t + be + V-ing', example: 'Don’t call at two—I’ll be teaching an audio workshop then.' },
      { label: 'Exact Time Cues', formula: 'this time tomorrow / at [clock time] next week / in an hour', example: 'In ten minutes, we’ll be gliding over coastal islets!' },
      { label: 'Polite Routine Check (?)', formula: 'Will + S + be + V-ing ...?', example: 'Will you be needing the spare charger this afternoon?' },
    ],
    usageRules: [
      'Never use Future Continuous with stative verbs (*"Tomorrow I’ll be knowing the score"* -> switch to "will know")!',
      'Keep "when / while" time sub-clauses in Present Continuous instead of Future Continuous ("I’ll watch carefully WHILE you ARE speaking", NOT *"while you will be speaking"*).',
    ],
    exceptions: [
      '"He won’t be joining" or "They’ll be waiting right outside" also states smooth scheduled routine expectations naturally.',
    ],
    examples: [
      { english: 'This time next Sunday, our cohort will be hiking bamboo ridges.', vietnamese: 'Giờ này Chủ nhật tuần sau, nhóm mình sẽ đang leo dốc qua các triền tre.' },
      { english: 'Please text rather than calling at nine—we’ll be recording dialogue.', vietnamese: 'Nhắn tin thay vì gọi lúc chín giờ nhé—lúc đó tụi mình đang thu âm hội thoại.' },
      { english: 'Excuse me, will you be using that bamboo tripod this afternoon?', vietnamese: 'Xin lỗi, chiều nay bạn có dùng tới chân máy bằng tre đó không?' },
      { english: 'Ferry captains won’t be crossing shallow bars until tide rises.', vietnamese: 'Thuyền trưởng sẽ chưa đi qua bãi cạn đâu cho tới khi thủy triều lên.' },
      { english: 'She’ll be wearing a bright yellow canvas scarf so you spot her easily.', vietnamese: 'Cô ấy sẽ đeo chiếc khăn vải bố vàng tươi để bạn dễ nhận ra ngay.' },
    ],
    commonMistakes: [
      { wrong: 'At eight tomorrow evening, I will watch the astronomy talk.', right: 'At eight tomorrow evening, I will be watching the astronomy talk.', why: 'Action already unfolding right across a specific future time takes "will be watching".' },
      { wrong: 'Hold on—we’ll tidy up while guests will be sleeping.', right: 'We’ll tidy up while guests are sleeping.', why: 'Drop "will" inside "while / when" time clauses; use Present Continuous "are sleeping".' },
    ],
    comparisons: [
      { structure: 'Will you help me? vs. Will you be passing town?', difference: 'First asks a direct favor; second politely probes natural plans before asking!', example: 'Will you carry my bag? vs. Will you be driving near my street?' },
    ],
    speakingTip: 'Use "Will you be using [item]?" whenever borrowing space or tools from colleagues—it softens every request gently!',
    writingTip: 'Contrast "At 10 a.m. I’ll be flying" (in mid-air!) vs. "By noon I’ll have landed" (finished!) for crystal-clear scheduling.',
    reviewSummary: 'will be + V-ing = snapshot in progress at a future hour OR non-pushy polite routine question; zero "will" after while/when!',
    quiz: [
      gEx({ id: 'qb1-17-1', topicId: 'gram-b1-17-future-continuous', type: 'multiple_choice', instruction: 'Pick the future mid-action snapshot.', prompt: 'Don’t worry about locking gates at four tomorrow—garden volunteers ___ outside planting ferns then.', options: ['will work', 'will be working', 'are worked', 'worked'], correctAnswer: 'will be working', explanation: 'In-progress event at exact future time ("at four tomorrow ... then") uses Future Continuous.', explanationVi: 'Hành động đang diễn ra ngay tại một thời điểm tương lai xác định dùng Tương lai tiếp diễn.', difficulty: 2 }),
      gEx({ id: 'qb1-17-2', topicId: 'gram-b1-17-future-continuous', type: 'fill_blank', instruction: 'Complete the polite inquiry.', prompt: 'Excuse me—will you be ___ (stay) past Friday evening?', correctAnswer: 'staying', explanation: '"Will + you + be + V-ing?" smoothly probes plans politely.', explanationVi: 'Cấu trúc hỏi thăm dò kế hoạch lịch sự dùng "will you be + V-ing".', difficulty: 1 }),
      gEx({ id: 'qb1-17-3', topicId: 'gram-b1-17-future-continuous', type: 'error_correction', instruction: 'Remove future tense inside time clause.', prompt: 'Rewrite accurately: "I’ll quietly brew tea while grandma will be resting."', correctAnswer: 'I’ll quietly brew tea while grandma is resting.', explanation: 'After time conjunction "while", use Present Continuous "is resting", not future "will be".', explanationVi: 'Sau liên từ thời gian "while", bỏ "will" và chia Hiện tại tiếp diễn "is resting".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-18-future-time-clauses',
    cefrLevel: 'B1',
    title: 'Future Time Clauses (when / as soon as / until / after + Present Tense)',
    summary: 'Prevent *"When I will arrive"* errors by keeping Present Simple or Present Perfect inside future time clauses.',
    summaryVi: 'Mệnh đề trạng ngữ chỉ thời gian tương lai (when, as soon as, before, after, until): CẤM đặt "will" sau từ nối, luôn chia Hiện tại.',
    objectives: [
      'Use Present Simple right after "when, as soon as, before, after, until, once" even when talking about tomorrow or next year.',
      'Distinguish when Present Perfect ("after I’ve finished") sharpens completed sequence before the next step.',
      'Spot the rare exception when "when" introduces a noun clause/question (where "will" IS allowed!).',
    ],
    detailedExplanation:
      'Vietnamese puts "sẽ" freely inside both halves (*"Khi bạn sẽ tới..."*). English STRICTLY FORBIDS "will / going to" immediately inside future time clauses introduced by WHEN, AS SOON AS, ONCE, BEFORE, AFTER, UNTIL, WHILE! Always keep the time clause in Present Simple ("Call me as soon as the train ARRIVES tonight") or Present Perfect to stress total completion first ("I’ll lend you this book once I’ve finished reading Chapter 5"). Only the MAIN clause takes "will"!',
    structures: [
      { label: 'Core Time Clause', formula: 'When / As soon as / Once / Until + PRESENT SIMPLE, S + will + V1', example: 'I’ll text you as soon as I reach Gate Two.' },
      { label: 'Completed First Sequence', formula: 'Once / After / When + PRESENT PERFECT (has/have V3), S + will + V1', example: 'Once you’ve cooled the syrup, pour it smoothly.' },
      { label: 'Future Imperative Pair', formula: 'Stay indoors until + rain STOPS!', example: 'Wait patiently until light turns green.' },
    ],
    usageRules: [
      'Even for next week or 2030, keep the trigger verb Present Simple ("Before winter hits...", "After exams end...").',
      'Watch tricky dual "when" & "if": in direct/indirect QUESTIONS ("Do you know WHEN she will arrive?"), "when" IS NOT a time conjunction, so "will" stays valid!',
    ],
    exceptions: [
      'Compare: "Call me WHEN the train ARRIVES" (time conjunction -> NO will) vs. "Ask guards WHEN the train WILL ARRIVE" (indirect question noun object -> WILL stays!).',
    ],
    examples: [
      { english: 'Please lock both side shutters before dark monsoon gusts arrive.', vietnamese: 'Nhớ khóa chặt hai cánh chớp bên trước khi gió mùa tối tràn về nhé.' },
      { english: 'As soon as water boils briskly, drop the heat down low.', vietnamese: 'Ngay khi nước sôi bùng lên thì hạ nhỏ lửa xuống nhé.' },
      { english: 'Wait on the dry stone bench until the harbor bus turns around.', vietnamese: 'Ngồi đợi trên ghế đá khô cho tới khi xe buýt cảng quay đầu nhé.' },
      { english: 'Once we have saved enough funds, our club will upgrade mics.', vietnamese: 'Một khi gom đủ kinh phí, câu lạc bộ mình sẽ nâng cấp micro ngay.' },
      { english: 'Nobody knows yet when the northern bridge will reopen.', vietnamese: 'Chưa ai biết chắc khi nào cây cầu phía bắc sẽ mở lại.' },
    ],
    commonMistakes: [
      { wrong: 'I’ll call Mom immediately when my flight will touch down.', right: 'I’ll call Mom immediately when my flight touches down.', why: 'Future time conjunctions ("when, as soon as") never take "will"; use Present Simple "touches".' },
      { wrong: 'Once you will finish chapter two, the rules feel natural.', right: 'Once you finish chapter two, the rules will feel natural.', why: 'Drop "will" after "Once", keeping future tense cleanly in the main clause.' },
    ],
    comparisons: [
      { structure: 'when she arrives vs. know when she will arrive', difference: 'Time condition (when = at the moment) bans "will"; Noun question object ("know what time...") allows "will".', example: 'Tell me when dinner starts (call me then!) vs. Tell me when dinner will start (what clock hour?).' },
    ],
    speakingTip: 'Notice how natural instructions flow smoothly with "Once you’ve [V3], just [imperative]!" in tutorials and cooking explanations.',
    writingTip: 'Use "Once" + Present Perfect cleanly in Task 1 process diagrams ("Once tea leaves have withered, rollers shape them").',
    reviewSummary: 'when / as soon as / once / before / after / until -> PRESENT Simple/Perfect (NEVER "will" unless asking a question!).',
    quiz: [
      gEx({ id: 'qb1-18-1', topicId: 'gram-b1-18-future-time-clauses', type: 'multiple_choice', instruction: 'Select valid time-clause grammar.', prompt: 'Don’t unplug USB drives prematurely—wait until the backup indicator ___ blinking cleanly.', options: ['will stop', 'stops', 'stopped', 'going to stop'], correctAnswer: 'stops', explanation: 'Time conjunction "until" describing a future moment takes Present Simple "stops".', explanationVi: 'Mệnh đề thời gian tương lai sau "until" luôn dùng Hiện tại đơn ("stops").', difficulty: 2 }),
      gEx({ id: 'qb1-18-2', topicId: 'gram-b1-18-future-time-clauses', type: 'fill_blank', instruction: 'Spot the indirect question exception cleanly.', prompt: 'Excuse me—do you know when the express boat ___ (depart) tomorrow morning?', correctAnswer: 'will depart', acceptableAnswers: ['departs'], explanation: 'Inside an indirect question object of "know", "will depart" is valid (timetabled "departs" also fits).', explanationVi: 'Trong câu hỏi gián tiếp ("biết khi nào...") được phép dùng thì tương lai "will depart" (hoặc lịch trình "departs").', difficulty: 2 }),
      gEx({ id: 'qb1-18-3', topicId: 'gram-b1-18-future-time-clauses', type: 'error_correction', instruction: 'Strip future modal from the trigger clause.', prompt: 'Rewrite accurately: "As soon as Minh will finish packing, we’ll carry bags outside."', correctAnswer: 'As soon as Minh finishes packing, we’ll carry bags outside.', acceptableAnswers: ['As soon as Minh has finished packing, we’ll carry bags outside.'], explanation: 'After "As soon as", replace "will finish" with Present Simple "finishes" (or "has finished").', explanationVi: 'Sau "As soon as" không dùng "will"; chia Hiện tại đơn "finishes" hoặc Hiện tại hoàn thành.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-19-countable-uncountable-shifts',
    cefrLevel: 'B1',
    title: 'Dual Nouns Switching Meaning (paper/a paper, work/works, experience/experiences)',
    summary: 'Understand why uncountable material/abstract nouns sometimes accept "a/an" or "-s" with a sharp change of sense.',
    summaryVi: 'Hiện tượng danh từ chuyển nghĩa khi đếm được và không đếm được: paper vs. a paper, experience vs. an experience, coffee vs. two coffees.',
    objectives: [
      'Compare mass material vs. single item/document ("paper" material vs. "a paper" = newspaper/research essay).',
      'Separate general background ("work experience" -> uncountable) from specific events ("an unforgettable experience").',
      'Master key café/everyday shortcuts ("two teas please", "a glass of water vs. glasses").',
    ],
    detailedExplanation:
      'While words like "advice, information, luggage, furniture, news" NEVER become plural, dozens of other nouns flip cleanly depending on meaning! Think MATERIAL/CONCEPT (uncountable, no a/-s) vs. UNIT/INSTANCE/ARTWORK (countable!). For instance: "glass" = transparent material; "a glass" = drinking cup; "glasses" = spectacles! "Work" = daily employment effort; "works" = paintings or literature ("the complete works of Nguyen Du"); "room" = open space vs. "a room" = bedroom.',
    structures: [
      { label: 'Material vs. Object', formula: 'paper (material) vs. a paper (newspaper/article) | glass vs. a glass | wood vs. a wood (forest)', example: 'I need paper (sheets) vs. Grandpa buys a daily paper.' },
      { label: 'Abstract Mass vs. Event', formula: 'experience (career skill) vs. an experience (event) | time (clock) vs. three times (count)', example: 'Three years’ experience vs. What a fun experience!' },
      { label: 'Substance vs. Café Cup / Dish', formula: 'coffee (liquid/beans) vs. two coffees (cups) | chicken (meat) vs. three chickens (live birds)', example: 'We don’t eat much chicken, yet keep four hens!' },
    ],
    usageRules: [
      'Notice "hair" works identically: uncountable collective head hair ("Her hair IS long") vs. countable single strand ("Hold on—there’s a grey hair on my coat!").',
      'Never use *"many experiences"* when talking about job resume years — job skill always says "a lot of experience".',
    ],
    exceptions: [
      'A tiny group changes meaning wholly as plural: "light" vs. "lights" (lamps), "damage" (harm — never *damages* for storm!) vs. "damages" (court compensation money!).',
    ],
    examples: [
      { english: 'The journalist has eight years of editing experience.', vietnamese: 'Nhà báo này có tám năm kinh nghiệm biên tập.' },
      { english: 'Crossing misty cloud passes at dawn was an unforgettable experience!', vietnamese: 'Đi qua đèo mây mù lúc bình minh là một trải nghiệm khó quên!' },
      { english: 'Waiters balanced two hot coffees and a cold lemonade smoothly.', vietnamese: 'Nhân viên bưng khéo léo hai ly cà phê nóng và một ly chanh lạnh.' },
      { english: 'Notice there isn’t enough room inside trunks for five boxes.', vietnamese: 'Chú ý không còn đủ chỗ trống trong cốp cho năm thùng hàng đâu.' },
      { english: 'Please wrap fragile crystal cups inside clean recycled paper.', vietnamese: 'Vui lòng gói mấy chiếc cốc pha lê dễ vỡ bằng giấy tái chế sạch.' },
    ],
    commonMistakes: [
      { wrong: 'Our supervisor brings many teaching experiences to the lab.', right: 'Our supervisor brings much teaching experience to the lab.', why: 'Resume career experience is uncountable ("a lot of experience", never *"experiences"*).' },
      { wrong: 'Heavy monsoon waves caused terrible damages to stone piers.', right: 'Heavy monsoon waves caused terrible damage to stone piers.', why: 'Physical destruction is always singular uncountable "damage" (plural "damages" = legal fine money).' },
    ],
    comparisons: [
      { structure: 'a room vs. plenty of room', difference: '"a room" = walled chamber with walls/door; uncountable "room" = elbow space inside a car/bag/schedule.', example: 'Book a quiet room vs. Leave room for dessert.' },
    ],
    speakingTip: 'Order casually in cafés cleanly using "Two iced teas and one black coffee, please!" rather than wordy "two cups of iced tea".',
    writingTip: 'Watch IELTS Writing Task 2 precision: use "damage" (singular!) for storm/pollution harm, and "research" (singular!) for studies.',
    reviewSummary: 'Mass/skill/harm -> uncountable ("experience, paper, glass, damage, room"); Single unit/event -> countable ("an experience, a glass, a paper").',
    quiz: [
      gEx({ id: 'qb1-19-1', topicId: 'gram-b1-19-countable-uncountable-shifts', type: 'multiple_choice', instruction: 'Pick countable vs. uncountable accurately.', prompt: 'Sliding wooden desks backward gives shy presenters plenty of ___ to stand comfortably.', options: ['a room', 'rooms', 'room', 'rooming'], correctAnswer: 'room', explanation: 'Empty elbow space/area uses uncountable singular "room" (with no article "a").', explanationVi: 'Nghĩa "khoảng trống để di chuyển" dùng danh từ không đếm được "room" (không có "a").', difficulty: 2 }),
      gEx({ id: 'qb1-19-2', topicId: 'gram-b1-19-countable-uncountable-shifts', type: 'fill_blank', instruction: 'Select experience with or without article.', prompt: 'Camping silently beside glowing fireflies was ___ unforgettable experience!', correctAnswer: 'an', explanation: 'One memorable life episode takes singular countable "an experience".', explanationVi: 'Một kỷ niệm sự kiện đáng nhớ cụ thể dùng đếm được "an experience".', difficulty: 1 }),
      gEx({ id: 'qb1-19-3', topicId: 'gram-b1-19-countable-uncountable-shifts', type: 'error_correction', instruction: 'Correct the physical-harm noun.', prompt: 'Rewrite accurately: "Strong coastal winds caused severe damages to bamboo fences."', correctAnswer: 'Strong coastal winds caused severe damage to bamboo fences.', explanation: 'Physical harm uses strictly uncountable singular "damage".', explanationVi: 'Thiệt hại hư hại vật chất luôn dùng danh từ không đếm được "damage", bỏ "-s".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-20-articles-geography-institutions',
    cefrLevel: 'B1',
    title: 'Articles with Geography & Institutions (the Mekong vs. Lake Hoan Kiem; school vs. the school)',
    summary: 'Master when geographical names drop vs. require "the" and how omitting "the" before "school/hospital" alters meaning.',
    summaryVi: 'Mạo từ "the" với địa danh địa lý (sông, biển, quốc gia số nhiều) và sắc thái đi "hospital / the hospital".',
    objectives: [
      'Apply "the" to rivers, oceans, mountain RANGES, island GROUPS, and plural/union countries ("the US, the Philippines, the Alps, the Mekong").',
      'Keep zero article cleanly before single mountains, lakes, continents, streets, and single countries ("Fansipan, Hoan Kiem Lake, Asia, Vietnam").',
      'Separate purpose use ("in hospital" = patient) from physical building visits ("went to THE hospital" = visiting someone!).',
    ],
    detailedExplanation:
      'English geographical rules follow clean patterns. Individual peaks ("Mount Everest"), lakes ("Hoan Kiem Lake"), continents ("Southeast Asia"), cities ("Hue"), and plain country names ("Japan, France, Vietnam") take ZERO "the". Switch to plural groups ("the Philippines, the Maldives"), union nouns ("the United Kingdom, the US"), rivers ("the Red River"), seas/oceans ("the Pacific"), and mountain chains ("the Himalayas"), and "the" becomes mandatory! Separately, places like "school, hospital, prison, university, church, bed" drop "the" when used for their PRIMARY PURPOSE ("She’s in hospital recovering"), yet restore "the" for ordinary visits ("Minh drove to the hospital to visit his aunt").',
    structures: [
      { label: 'Always THE (Geography)', formula: 'Rivers / Oceans / Island Chains / Mountain Ranges / Plural or Union Countries', example: 'the Red River, the Pacific, the Andes, the Netherlands' },
      { label: 'Zero Article (Geography)', formula: 'Single Countries / Cities / Continents / Lakes / Single Peaks / Streets', example: 'Lake Baikal, Mount Fansipan, Europe, Hai Ba Trung Street' },
      { label: 'Primary Purpose vs. Visit', formula: 'go to school / in hospital (student/patient) vs. visit THE school / THE hospital', example: 'Kids go to school; parents visit the school.' },
    ],
    usageRules: [
      'Add "the" before directions when named as regions ("in the north / the south-west"), yet drop it in pure direction adverbs ("fly north").',
      'Always keep "the" inside "in the countryside", "by the sea", "play THE guitar/piano" (instruments!), and "on the internet".',
    ],
    exceptions: [
      'Exceptions keeping "the" on singular names: "The Hague" and country nicknames like "the UK" / "the UAE".',
    ],
    examples: [
      { english: 'The Mekong flows smoothly southward past lush fruit orchards.', vietnamese: 'Sông Mê Kông chảy êm đềm về phía nam qua những vườn cây ăn quả sum suê.' },
      { english: 'We took sunrise photos along peaceful Hoan Kiem Lake in autumn.', vietnamese: 'Chúng mình chụp ảnh bình minh dọc Hồ Hoàn Kiếm yên bình vào mùa thu.' },
      { english: 'Young patients stay in hospital calmly until fever disappears.', vietnamese: 'Các bệnh nhân nhỏ tuổi ở lại bệnh viện dưỡng bệnh cho tới khi hết sốt.' },
      { english: 'Mom walked straight to the hospital bringing warm ginger soup.', vietnamese: 'Mẹ đi thẳng tới bệnh viện để mang súp gừng nóng vào thăm.' },
      { english: 'Does your cousin prefer visiting the Philippines or rural Japan?', vietnamese: 'Anh họ bạn thích đi thăm quần đảo Philippines hay vùng quê Nhật Bản hơn?' },
    ],
    commonMistakes: [
      { wrong: 'My parents toured the Mount Fuji and the Tokyo last year.', right: 'My parents toured Mount Fuji and Tokyo last year.', why: 'Individual mountain peaks and cities take zero article, not "the".' },
      { wrong: 'We crossed Red River at dusk before mist settled.', right: 'We crossed the Red River at dusk before mist settled.', why: 'Named rivers always require definite article "the" ("the Red River").' },
    ],
    comparisons: [
      { structure: 'Mount Fansipan vs. the Himalayas', difference: 'Single peak = zero article; plural range = "the".', example: 'Mount Everest vs. the Alps / Lake Titicaca vs. the Pacific Ocean.' },
    ],
    speakingTip: 'Check "the hospital / in hospital" quickly in health stories: sick = "in hospital"; visitor = "went to the hospital"!',
    writingTip: 'Verify countries in Task 1/2 charts: write "in Vietnam, Thailand, and China" cleanly alongside "in the United States and the UK".',
    reviewSummary: 'THE = rivers, oceans, ranges, island groups, plural/union states, building visits; ZERO = single country/peak/lake/city, primary purpose.',
    quiz: [
      gEx({ id: 'qb1-20-1', topicId: 'gram-b1-20-articles-geography-institutions', type: 'multiple_choice', instruction: 'Choose proper geographical article.', prompt: 'Migratory storks stop cleanly beside sandy islets across ___ each winter.', options: ['Red River', 'the Red River', 'a Red River', 'Mount Red River'], correctAnswer: 'the Red River', explanation: 'Named rivers strictly take definite article "the".', explanationVi: 'Tên dòng sông luôn bắt buộc có mạo từ "the": "the Red River".', difficulty: 2 }),
      gEx({ id: 'qb1-20-2', topicId: 'gram-b1-20-articles-geography-institutions', type: 'fill_blank', instruction: 'Distinguish purpose vs. visiting.', prompt: 'My neighbor broke his wrist cycling, so he’s currently ___ hospital resting.', correctAnswer: 'in', explanation: 'Being admitted as an actual patient uses "in hospital" (without "the").', explanationVi: 'Đang nằm viện điều trị với tư cách bệnh nhân dùng "in hospital" (hoặc Mỹ dùng "in the hospital").', difficulty: 2 }),
      gEx({ id: 'qb1-20-3', topicId: 'gram-b1-20-articles-geography-institutions', type: 'error_correction', instruction: 'Remove unnecessary geographic articles.', prompt: 'Rewrite accurately: "Hikers admired misty valleys near the Lake Geneva before heading into the Switzerland."', correctAnswer: 'Hikers admired misty valleys near Lake Geneva before heading into Switzerland.', explanation: 'Individual lakes ("Lake Geneva") and single plain country names ("Switzerland") take zero article.', explanationVi: 'Hồ nước đơn lẻ ("Lake Geneva") và tên quốc gia đơn ("Switzerland") không dùng "the".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-21-phrasal-verb-separability',
    cefrLevel: 'B1',
    title: 'Phrasal Verb Word Order (Separable "pick it up" vs. Inseparable "look after it")',
    summary: 'Never misplace pronoun objects like *"turn off it"* or *"look him after"* by mastering the golden pronoun rule.',
    summaryVi: 'Trật tự tân ngữ trong cụm động từ: loại tách được ("turn IT off") và loại không thể tách ("look after IT").',
    objectives: [
      'Spot the Golden Pronoun Law: with separable verbs, PRONOUNS ("it, them, him") MUST go INSIDE ("pick it up", NEVER *"pick up it"*).',
      'Place noun objects flexibly EITHER middle or end ("put your coat on" OR "put on your coat").',
      'Keep inseparable and 3-word phrasal verbs glued permanently ("look after grandma", "run out of time").',
    ],
    detailedExplanation:
      'English splits transitive phrasal verbs into two clear groups. First, SEPARABLE verbs (turn on, put off, fill out, look up, give back, throw away) allow NOUNS in either spot ("look the word up" / "look up the word"), EXCEPT when you shorten that noun into a tiny PRONOUN ("it, them, me, her") — then the pronoun MUST sit IN THE MIDDLE ("look IT up", NEVER *"look up it"*!). Second, INSEPARABLE and three-word verbs ("look after, look for, get over, run out of, look forward to") stay tightly locked forever: objects ALWAYS follow at the end ("look after them").',
    structures: [
      { label: 'Separable + Noun', formula: 'Verb + Particle + Noun | Verb + Noun + Particle', example: 'Turn off the kettle. / Turn the kettle off.' },
      { label: 'Separable + Pronoun (MANDATORY Middle!)', formula: 'Verb + IT/THEM/HIM/HER + Particle (NEVER at end!)', example: 'Turn it off! Pick them up! Fill it out!' },
      { label: 'Inseparable / 3-Word Lock', formula: 'Verb + Particle(s) + Noun/Pronoun (NEVER split!)', example: 'Look after her. / We ran out of rice.' },
    ],
    usageRules: [
      'Long heavy noun phrases prefer sitting at the END so listeners don’t forget the particle ("Throw away those soaked cardboard boxes from Monday").',
      'Three-part phrasal verbs ("catch up with, look up to, get along with, run out of") are 100% inseparable—every object sits after the second particle.',
    ],
    exceptions: [
      'A tiny set changes from physical separable to idiomatic inseparable ("get over a wall" vs. "get over the flu", always glued!).',
    ],
    examples: [
      { english: 'Here is the bright dictionary—look the unfamiliar phrase up quickly!', vietnamese: 'Từ điển đây rồi—tra nhanh cụm từ lạ này lên nhé!' },
      { english: 'Oh, don’t drop that plastic wrapper; pick it up right now!', vietnamese: 'Ôi, đừng làm rơi vỏ nhựa thế; nhặt nó lên ngay nhé!' },
      { english: 'Could you please look after our courtyard orchids while we travel?', vietnamese: 'Nhờ bạn chăm giúp mấy chậu lan ngoài sân lúc tụi mình đi vắng được không?' },
      { english: 'Unfortunately, our hostel has run out of spare dry towels.', vietnamese: 'Tiếc quá, nhà nghỉ mình vừa hết sạch khăn tắm khô dự phòng rồi.' },
      { english: 'Write those useful idioms down before closing the notebook.', vietnamese: 'Ghi chép ngay mấy thành ngữ hay đó lại trước khi gập vở nhé.' },
    ],
    commonMistakes: [
      { wrong: 'Before sleeping, remember to turn off it cleanly.', right: 'Before sleeping, remember to turn it off cleanly.', why: 'Pronoun objects ("it/them") MUST split separable phrasal verbs ("turn it off").' },
      { wrong: 'Grandma kindly looked my little cousin after yesterday.', right: 'Grandma kindly looked after my little cousin yesterday.', why: '"Look after" (care for) is strictly inseparable and keeps its object at the end.' },
    ],
    comparisons: [
      { structure: 'put it off vs. get over it', difference: '"put off" (postpone) separates around "it" -> "put it off"; "get over" (recover) locks -> "get over it".', example: 'Don’t put it off! vs. You’ll soon get over it!' },
    ],
    speakingTip: 'Train reflexes on the top five daily pronouns: "Put it on, take it off, turn it down, pick them up, throw it away"!',
    writingTip: 'Look out for redundant double prepositions (*"return back"*, *"repeat again"*, *"discuss about"*)—keep clean phrasal verbs distinct from zero-prep verbs.',
    reviewSummary: 'Separable + IT/THEM -> ALWAYS middle ("wake him up"); Inseparable / 3-word -> ALWAYS end ("look after him").',
    quiz: [
      gEx({ id: 'qb1-21-1', topicId: 'gram-b1-21-phrasal-verb-separability', type: 'multiple_choice', instruction: 'Apply the separable pronoun rule.', prompt: 'These garden gloves dropped onto muddy gravel—kindly ___ and rinse them under water.', options: ['pick up them', 'pick them up', 'take them in', 'pick them'], correctAnswer: 'pick them up', explanation: 'Pronoun "them" MUST split separable "pick up": "pick them up".', explanationVi: 'Đại từ ("them") bắt buộc đứng xen giữa cụm động từ tách được: "pick them up".', difficulty: 1 }),
      gEx({ id: 'qb1-21-2', topicId: 'gram-b1-21-phrasal-verb-separability', type: 'fill_blank', instruction: 'Arrange inseparable 3-word verb order.', prompt: 'Grandparents stayed cool on trains because polite guides looked ___ them kindly.', correctAnswer: 'after', explanation: '"Look after" (take care of) is inseparable, keeping "them" after "after".', explanationVi: 'Cụm "look after" không thể tách rời; tân ngữ "them" luôn đứng sau giới từ "after".', difficulty: 1 }),
      gEx({ id: 'qb1-21-3', topicId: 'gram-b1-21-phrasal-verb-separability', type: 'error_correction', instruction: 'Fix pronoun placement.', prompt: 'Rewrite accurately: "The soup is boiling too briskly—please turn down it a bit!"', correctAnswer: 'The soup is boiling too briskly—please turn it down a bit!', explanation: 'Place pronoun "it" between verb and particle: "turn it down".', explanationVi: 'Chuyển đại từ "it" vào giữa động từ và tiểu từ: "turn it down".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-22-still-yet-no-longer-anymore',
    cefrLevel: 'B1',
    title: 'Continuity vs. Change (still / any more / no longer / yet / already)',
    summary: 'Contrast states continuing unchanged against ended past habits without falling into double negatives.',
    summaryVi: 'Phân biệt rạch ròi: still (vẫn còn), no longer (không còn nữa — động từ khẳng định), not ... any more (cuối câu phủ định), yet và already.',
    objectives: [
      'Separate ongoing "still" (before ordinary verbs, after "be") from finished-state "no longer".',
      'Replace double negatives (*"doesn’t no longer work"*) cleanly with EITHER "no longer works" OR "doesn’t work any more".',
      'Also contrast British two-word "any more" vs. US one-word "anymore" in time-ended clauses.',
    ],
    detailedExplanation:
      '"Still" emphasizes persistence longer than anticipated—notice how it sits BEFORE negative auxiliaries ("It STILL hasn’t stopped raining!"). When something stops happening, English gives two clean frames: put "no longer" (slightly neater/formal) mid-sentence with a POSITIVE verb ("The ferry no longer docks here"), OR put "any more / anymore" at the VERY END of a NEGATIVE verb ("The ferry doesn’t dock here anymore"). Never mix both negatives together!',
    structures: [
      { label: 'Ongoing Persistence', formula: 'S + am/is + STILL ... | S + STILL + verb / hasn’t', example: 'Minh still works here. / He still hasn’t called.' },
      { label: 'Ended Habit (Positive Verb!)', formula: 'S + NO LONGER + Positive Verb', example: 'That alley is no longer open to delivery vans.' },
      { label: 'Ended Habit (Negative + End)', formula: 'S + don’t/doesn’t/isn’t + ... + ANY MORE / ANYMORE', example: 'That alley isn’t open to vans anymore.' },
    ],
    usageRules: [
      'Position "no longer" AFTER "am/is/are/modals" ("She is no longer nervous") and BEFORE ordinary verbs ("She no longer commutes").',
      '"Not ... yet" implies it HASN’T happened SO FAR (we still expect it soon!), whereas "not ... anymore" means it HAPPENED BEFORE and permanently stopped.',
    ],
    exceptions: [
      'Compare "any more" (two words, determiner for quantity: "Do we need any more sugar?") vs. "anymore" (adverb of stopped time!).',
    ],
    examples: [
      { english: 'The antique wooden clock still chimes softly every single hour.', vietnamese: 'Chiếc đồng hồ gỗ cổ vẫn điểm chuông êm ái đều đặn mỗi giờ.' },
      { english: 'Coastal fishing boats no longer anchor beside that concrete quay.', vietnamese: 'Thuyền đánh cá vùng biển không còn neo cạnh cầu tàu bê tông đó nữa.' },
      { english: 'Hold on—Grandpa doesn’t drink sweet black coffee anymore after dinner.', vietnamese: 'À, ông ngoại không còn uống cà phê đen ngọt sau bữa tối nữa đâu.' },
      { english: 'It’s ten past nine, and our guest speaker still hasn’t stepped onstage!', vietnamese: 'Chín giờ mười phút rồi mà diễn giả khách mời vẫn chưa lên sân khấu!' },
      { english: 'Have the bilingual map signs reached the highland entrance yet?', vietnamese: 'Biển chỉ dẫn bản đồ song ngữ đã lắp tới cổng vùng cao chưa nhỉ?' },
    ],
    commonMistakes: [
      { wrong: 'Old paper metro tickets don’t no longer open gates.', right: 'Old paper metro tickets no longer open gates.', why: '"No longer" takes a positive verb; remove "don’t" (or use "don’t ... anymore").' },
      { wrong: 'Our ferry isn’t running at midnight yet -> meant stopped: Our ferry doesn’t run yet anymore.', right: 'Our ferry doesn’t run at midnight anymore.', why: 'An ended previous schedule uses "doesn’t ... anymore", not "yet".' },
    ],
    comparisons: [
      { structure: 'not ... yet vs. not ... anymore', difference: '"Not ready yet" = coming soon! "Not open anymore" = closed permanently after before.', example: 'Trains haven’t left yet vs. Night trains don’t run anymore.' },
    ],
    speakingTip: 'Pair "used to... but not anymore" naturally in fluent answers ("I used to stay up late cramming, though I don’t do that anymore!").',
    writingTip: 'Prefer crisp "no longer" inside academic IELTS reports ("Rural lanes are no longer isolated during monsoons").',
    reviewSummary: 'STILL (persisting; before hasn’t); NO LONGER (+ positive verb); NOT ... ANYMORE (end); YET (pending).',
    quiz: [
      gEx({ id: 'qb1-22-1', topicId: 'gram-b1-22-still-yet-no-longer-anymore', type: 'multiple_choice', instruction: 'Select valid negative continuity order.', prompt: 'It’s already half past four, and the afternoon boat ___ arrived from the outer bay.', options: ['yet hasn’t', 'hasn’t still', 'still hasn’t', 'no longer has'], correctAnswer: 'still hasn’t', explanation: '"Still" precedes negative auxiliaries ("still hasn’t arrived") to emphasize waiting.', explanationVi: 'Để nhấn mạnh sự việc vẫn chưa diễn ra, đặt "still" trước trợ động từ phủ định ("still hasn’t").', difficulty: 2 }),
      gEx({ id: 'qb1-22-2', topicId: 'gram-b1-22-still-yet-no-longer-anymore', type: 'fill_blank', instruction: 'Replace ended habit cleanly with positive verb.', prompt: 'Our riverside café ___ longer uses disposable plastic straws.', correctAnswer: 'no', explanation: 'Mid-clause positive verb ("uses") pairs cleanly with "no longer".', explanationVi: 'Động từ chia khẳng định ("uses") đi cùng cụm giữa câu "no longer".', difficulty: 1 }),
      gEx({ id: 'qb1-22-3', topicId: 'gram-b1-22-still-yet-no-longer-anymore', type: 'error_correction', instruction: 'Fix double negative.', prompt: 'Rewrite accurately: "That narrow footbridge doesn’t no longer carry heavy trucks."', correctAnswer: 'That narrow footbridge no longer carries heavy trucks.', acceptableAnswers: ['That narrow footbridge doesn’t carry heavy trucks anymore.', 'That narrow footbridge doesn’t carry heavy trucks any more.'], explanation: 'Remove "doesn’t" before "no longer" and restore singular "carries".', explanationVi: 'Bỏ "doesn’t" khi dùng "no longer" và chia động từ khẳng định "carries".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-23-by-until-during-while',
    cefrLevel: 'B1',
    title: 'Deadlines & Time Spans (by vs. until | during vs. for vs. while)',
    summary: 'Eliminate top IELTS time-marker confusions separating deadlines from continuous states and nouns from clauses.',
    summaryVi: 'Chuẩn hóa cặp giới từ thời gian hay nhầm nhất: by (hạn chót) vs. until (kéo dài tới lúc), và during (cụm N) vs. for (đo khoảng) vs. while (mệnh đề S+V).',
    objectives: [
      'Use "BY + time" for single finished actions at or before a deadline ("Submit by Friday").',
      'Use "UNTIL + time/clause" for uninterrupted continuous states lasting up to a boundary ("Stay open until ten").',
      'Distinguish DURING + noun ("during winter"), FOR + number unit ("for three weeks"), and WHILE + Subject + Verb ("while we slept").',
    ],
    detailedExplanation:
      'Think single dot vs. solid bar. "BY" is a finish-line deadline: the task completes ONCE at or BEFORE that limit ("Finish packing BY seven!"). "UNTIL" is an unbroken line stretching continuously UP TO that point ("Sleep comfortably UNTIL seven!"). Meanwhile, "DURING" answers WHEN inside a named event/noun ("during the concert"), "FOR" counts HOW LONG ("for two hours"), and "WHILE" is a conjunction requiring a Subject + Verb or -ing participle ("while crossing roads", NEVER *"during crossing"*!).',
    structures: [
      { label: 'Deadline vs. Ongoing Bar', formula: 'BY + Point (completed) | UNTIL + Point/Clause (ongoing)', example: 'I’ll finish BY noon. / Wait quietly UNTIL noon.' },
      { label: 'Event vs. Count vs. Clause', formula: 'DURING + Noun | FOR + Length | WHILE + Clause / V-ing', example: 'Quiet during films; talked for hours; smiled while listening.' },
      { label: 'Present Tense in Future Until', formula: 'Stay dry until + storm PASSES (NO "will"!)', example: 'Wait here until rains stop.' },
    ],
    usageRules: [
      'NEVER write *"during + number of days/hours"* (*"stayed during three days"* -> "stayed FOR three days")!',
      'Notice "until" NEVER follows "not... by": say "It WON’T open UNTIL nine" (continuous closed state until nine!), NOT *"won’t open by nine"*.',
    ],
    exceptions: [
      'For formal limits with numbers, "up to" handles quantities ("holds up to eight cups") while "until" handles times/dates.',
    ],
    examples: [
      { english: 'Please return borrowed audio headsets by five o’clock Friday.', vietnamese: 'Vui lòng hoàn trả tai nghe mượn chậm nhất vào lúc năm giờ chiều thứ Sáu.' },
      { english: 'This neighborhood tea stall stays warmly lit until nine nightly.', vietnamese: 'Quán trà khu phố này sáng đèn ấm áp cho tới tận chín giờ mỗi tối.' },
      { english: 'Not a single mosquito buzzed indoors during the cool dry season.', vietnamese: 'Không một con muỗi nào vo ve trong nhà suốt mùa khô mát.' },
      { english: 'Minh practiced tongue twisters cheerfully for fifteen crisp minutes.', vietnamese: 'Minh tập đọc câu xoắn lưỡi suốt mười lăm phút sảng khoái.' },
      { english: 'Listen to clear podcasts calmly while folding dry laundry.', vietnamese: 'Nghe podcast rõ giọng thật thư thái trong lúc gấp quần áo khô nhé.' },
    ],
    commonMistakes: [
      { wrong: 'My grandmother lived in coastal Hoi An during forty years.', right: 'My grandmother lived in coastal Hoi An for forty years.', why: 'Measured duration length ("forty years") always requires "for", never "during".' },
      { wrong: 'I’ll definitely send every slide until Tuesday noon.', right: 'I’ll definitely send every slide by Tuesday noon.', why: 'Single completed deadline delivery uses "by Tuesday noon", not continuous "until".' },
    ],
    comparisons: [
      { structure: 'by 6:00 vs. until 6:00', difference: '"Be home BY six" = arrive at or before 6:00; "Stay home UNTIL six" = remain inside all afternoon right up to 6:00.', example: 'Finish by five vs. Work until five.' },
    ],
    speakingTip: 'Keep "by Friday" vs. "until Friday" sharp in work chats so deadlines and office schedules never collide!',
    writingTip: 'Never write *"during we were walking"* — switch "during" immediately to "while" whenever a verb/clause follows.',
    reviewSummary: 'BY = deadline completed before point; UNTIL = unbroken continuation up to point; FOR = duration length; DURING = named noun; WHILE = clause/V-ing.',
    quiz: [
      gEx({ id: 'qb1-23-1', topicId: 'gram-b1-23-by-until-during-while', type: 'multiple_choice', instruction: 'Separate deadline from unbroken duration.', prompt: 'Candidates must submit signed scholarship applications ___ noon Thursday at the latest.', options: ['until', 'by', 'during', 'since'], correctAnswer: 'by', explanation: 'Submission deadline ("at the latest") uses "by".', explanationVi: 'Mốc hạn chót hoàn tất nộp hồ sơ dùng "by".', difficulty: 1 }),
      gEx({ id: 'qb1-23-2', topicId: 'gram-b1-23-by-until-during-while', type: 'fill_blank', instruction: 'Select while or during.', prompt: 'Remember never to check text messages ___ riding motorbikes.', correctAnswer: 'while', explanation: 'Reduced participle "-ing" action ("riding") uses conjunction "while" (never "during").', explanationVi: 'Trước dạng V-ing ("riding") dùng liên từ "while", không dùng "during".', difficulty: 2 }),
      gEx({ id: 'qb1-23-3', topicId: 'gram-b1-23-by-until-during-while', type: 'error_correction', instruction: 'Correct the time-span preposition.', prompt: 'Rewrite accurately: "Those wooden gates stayed open during twelve whole hours daily."', correctAnswer: 'Those wooden gates stayed open for twelve whole hours daily.', explanation: 'Quantified time length ("twelve hours") strictly takes "for".', explanationVi: 'Khoảng thời lượng đo đếm được ("twelve hours") dùng giới từ "for", không dùng "during".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-24-as-vs-like-usage',
    cefrLevel: 'B1',
    title: 'As vs. Like vs. Such As — Real Function vs. Resemblance',
    summary: 'Differentiate job roles ("worked as a nurse"), resemblances ("looks like snow"), examples ("such as"), and full clauses.',
    summaryVi: 'Phân biệt chính xác "as" (vai trò thật, mệnh đề), "like" (giống như danh từ) và "such as" (liệt kê ví dụ).',
    objectives: [
      'Select "as + profession/function" ("Use this cup as a vase") vs. "like + comparison" ("runs like the wind").',
      'Lead full Subject + Verb comparisons cleanly with formal "as" ("just as she promised") rather than "like".',
      'Give real examples smoothly using "such as / like" without leaving clumsy trailing "etc.".',
    ],
    detailedExplanation:
      'Think TRUE IDENTITY vs. SIMILARITY. If the noun IS genuinely that thing or role, use AS: "She worked AS an interpreter" (she literally WAS an interpreter!), "Use this thick cloth AS a potholder". If the item is NOT literally that thing—only similar to it—use LIKE: "He speaks LIKE an actor" (he isn’t an actor, he just sounds dramatic!), "These smooth pebbles look LIKE pearls". When introducing a verb clause ("...the chart shows"), standard written English requires AS ("Just as the chart shows...").',
    structures: [
      { label: 'Actual Role / Purpose', formula: 'AS + Job / Real Role (literally IS X)', example: 'Minh volunteered as a safety guide all summer.' },
      { label: 'Resemblance (+ Noun)', formula: 'Verb + LIKE + Noun / Pronoun (SIMILAR to X)', example: 'That mist looks like white silk over water.' },
      { label: 'Clause Conjunction', formula: 'AS + Subject + Verb (just as / as expected)', example: 'Do cleanly as Grandma taught us!' },
    ],
    usageRules: [
      'Notice the massive job-role trap: "She worked LIKE a teacher" means she acted like one at home, whereas "She worked AS a teacher" states her actual profession!',
      'Avoid piling *"such as A, B, etc."* — "such as" already implies examples, making "etc." redundant.',
    ],
    exceptions: [
      'Everyday spoken American English frequently replaces "as" before clauses ("sounds like rain is coming"), yet stick to "as / as if" in formal writing!',
    ],
    examples: [
      { english: 'Before launching her bakery, Lan trained as a pastry apprentice.', vietnamese: 'Trước khi mở tiệm bánh, Lan từng thực tập với vai trò phụ bếp bánh ngọt.' },
      { english: 'The curved mountain road winds downward like a silver ribbon.', vietnamese: 'Con đường núi uốn lượn xuống thung lũng trông như một dải ruy băng bạc.' },
      { english: 'Citrus fruits such as pomelos and limes thrive in alluvial soil.', vietnamese: 'Các loại quả có múi như bưởi và chanh phát triển rất tốt trên đất phù sa.' },
      { english: 'Just as weather stations predicted, ocean breezes cooled by six.', vietnamese: 'Đúng như các trạm khí tượng dự báo, gió biển dịu mát hẳn vào lúc sáu giờ.' },
      { english: 'Keep spare clean envelopes handy to use as flashcard sleeves.', vietnamese: 'Giữ sẵn mấy chiếc phong bì sạch để dùng làm bao đựng thẻ từ vựng.' },
    ],
    commonMistakes: [
      { wrong: 'My elder brother worked like an airport technician for five years.', right: 'My elder brother worked as an airport technician for five years.', why: 'Actual paid profession uses "as" ("worked as"), not comparison "like".' },
      { wrong: 'Leave the folding bench cleanly as it’s right cornered -> Wait: Write clean examples like Hanoi, Hue, etc.', right: 'Historical cities such as Hanoi and Hue preserve brick gates.', why: 'Prefer "such as" or "like" without ending with redundant "etc.".' },
    ],
    comparisons: [
      { structure: 'as a student vs. like a child', difference: 'Genuine life role -> as; figurative behavior metaphor -> like.', example: 'Speaking as a doctor (really am one) vs. Singing like a bird (metaphor).' },
    ],
    speakingTip: 'Check prepositional examples smoothly: "Seasonal fruits, like mangoes and rambutan, make lunches bright."',
    writingTip: 'Reserve "such as" (rather than "like") for listing concrete academic examples inside IELTS Task 2 paragraphs.',
    reviewSummary: 'AS = real identity/function/clause; LIKE = figurative similarity + noun; SUCH AS = formal examples (no "etc.").',
    quiz: [
      gEx({ id: 'qb1-24-1', topicId: 'gram-b1-24-as-vs-like-usage', type: 'multiple_choice', instruction: 'Separate real role from metaphor.', prompt: 'Throughout her twenties, Aunt Thu worked ___ a marine botanist studying seagrass beds.', options: ['like', 'as', 'such as', 'for like'], correctAnswer: 'as', explanation: 'Naming someone’s true job or professional capacity strictly uses "as".', explanationVi: 'Nêu nghề nghiệp chức danh thật sự từng đảm nhiệm phải dùng "as" ("worked as").', difficulty: 1 }),
      gEx({ id: 'qb1-24-2', topicId: 'gram-b1-24-as-vs-like-usage', type: 'fill_blank', instruction: 'Pick formal clause conjunction.', prompt: 'Notice the water meter climbed swiftly this month, just ___ the engineer warned.', correctAnswer: 'as', explanation: 'Before Subject + Verb clause ("the engineer warned"), formal English uses "as".', explanationVi: 'Trước một mệnh đề đầy đủ ("the engineer warned") văn chuẩn dùng liên từ "as".', difficulty: 2 }),
      gEx({ id: 'qb1-24-3', topicId: 'gram-b1-24-as-vs-like-usage', type: 'error_correction', instruction: 'Replace colloquial clause comparison.', prompt: 'Rewrite cleanly in formal register: "Outdoor vegetables such as spinach, cabbage, etc. need dawn moisture."', correctAnswer: 'Outdoor vegetables such as spinach and cabbage need dawn moisture.', explanation: 'Drop redundant "etc." when using illustrative "such as".', explanationVi: 'Khi đã dùng "such as" nêu ví dụ tiêu biểu thì không thêm "etc." dư thừa ở cuối.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-25-passive-continuous-future',
    cefrLevel: 'B1',
    title: 'Passive Voice Expansion (Continuous "is being done" & Future "will be done")',
    summary: 'Describe ongoing repairs right now, completed changes up to now, and upcoming plans smoothly in passive voice.',
    summaryVi: 'Mở rộng câu bị động sang Hiện tại/Quá khứ tiếp diễn (is being V3), Hiện tại hoàn thành (has been V3) và Tương lai (will be V3).',
    objectives: [
      'Insert "BEING" cleanly inside continuous passives ("The bridge IS BEING repainted today" — never *"is painting"*!).',
      'Form Present Perfect Passive ("has/have been repaired") and Future/Modal Passive ("will/must be checked").',
      'Spot missing "be/been/being" errors reliably during self-proofreading.',
    ],
    detailedExplanation:
      'Every passive tense follows ONE universal master blueprint: [Conjugated "BE" in target tense] + [Past Participle V3]. To keep continuous progressive flavor ("happening RIGHT NOW"), conjugate BE into continuous ("is BEING + V3 / was BEING + V3"). To express completed present impact ("ALREADY done"), conjugate BE into Perfect ("has/have BEEN + V3"). After any modal ("will, can, must, should"), use bare BE + V3 ("must BE tested"). Never leave out BE!',
    structures: [
      { label: 'Continuous Passive', formula: 'am/is/are / was/were + BEING + V3', example: 'Look—our narrow alley is being paved right now!' },
      { label: 'Present Perfect Passive', formula: 'has / have + BEEN + V3', example: 'Three old ferries have been upgraded safely.' },
      { label: 'Modal & Future Passive', formula: 'will / can / should / must + BE + V3', example: 'All lifejackets must be buckled tightly.' },
    ],
    usageRules: [
      'Never stack "being" and "been" together (*"is being been repaired"* -> choose either ongoing "is being" OR completed "has been"!).',
      'Keep adverbs neatly between the first auxiliary and "being/been/V3" ("The roof is CURRENTLY being tiled", "Logs have ALREADY been saved").',
    ],
    exceptions: [
      'English avoids clumsy Future Continuous Passive (*"will be being tested"*) — simplify cleanly to "will be tested"!',
    ],
    examples: [
      { english: 'The antique wooden footbridge is being varnished carefully this week.', vietnamese: 'Cây cầu gỗ cổ đang được quét sơn bóng cẩn thận trong tuần này.' },
      { english: 'Good news—all cracked window shutters have finally been replaced!', vietnamese: 'Tin vui—tất cả mấy cánh chớp cửa sổ bị nứt cuối cùng cũng đã được thay mới!' },
      { english: 'Updated autumn exam rooms will be posted outside tomorrow noon.', vietnamese: 'Danh sách phòng thi mùa thu mới sẽ được dán bên ngoài vào trưa mai.' },
      { english: 'While our classroom was being painted, students read outside.', vietnamese: 'Trong lúc lớp học đang được sơn lại, học sinh ra sân ngồi đọc sách.' },
      { english: 'Clear safety warnings should always be written in plain words.', vietnamese: 'Các cảnh báo an toàn rõ ràng luôn cần được viết bằng ngôn từ dễ hiểu.' },
    ],
    commonMistakes: [
      { wrong: 'Our neighborhood road is repairing right now, so traffic detours.', right: 'Our neighborhood road is being repaired right now, so traffic detours.', why: 'Roads cannot repair themselves; continuous passive requires "is being repaired".' },
      { wrong: 'All broken chairs have fixed before opening ceremony.', right: 'All broken chairs have been fixed before opening ceremony.', why: 'Present Perfect Passive needs "been" between "have" and V3 ("have been fixed").' },
    ],
    comparisons: [
      { structure: 'is being checked vs. has been checked', difference: '"is being checked" = mechanic holding wrench NOW; "has been checked" = clipboard already stamped DONE!', example: 'The room is being cleaned (wait!) vs. has been cleaned (ready!).' },
    ],
    speakingTip: 'Explain ongoing city upgrades smoothly using Present Continuous Passive ("More bike lanes are being added downtown!").',
    writingTip: 'Use Present Perfect Passive ("Public parks have been expanded significantly since 2020") to describe IELTS before/after map changes!',
    reviewSummary: 'Continuous -> is/was BEING + V3; Completed news -> has/have BEEN + V3; Modal/Future -> modal + BE + V3.',
    quiz: [
      gEx({ id: 'qb1-25-1', topicId: 'gram-b1-25-passive-continuous-future', type: 'multiple_choice', instruction: 'Pick the ongoing passive structure.', prompt: 'Watch out for fresh lime paint—the hallway bench ___ right now.', options: ['is painting', 'is being painted', 'has been painted', 'was painted'], correctAnswer: 'is being painted', explanation: 'Happening right now ("right now" + fresh wet paint warning) requires Present Continuous Passive "is being painted".', explanationVi: 'Sự việc đang diễn ra ngay lúc nói ở bị động ("right now") dùng "is being painted".', difficulty: 2 }),
      gEx({ id: 'qb1-25-2', topicId: 'gram-b1-25-passive-continuous-future', type: 'fill_blank', instruction: 'Supply missing passive auxiliary.', prompt: 'Three coastal weather buoys have ___ (install) safely past the reef.', correctAnswer: 'been installed', explanation: 'Present Perfect Passive requires both "been" and past participle "installed".', explanationVi: 'Bị động Hiện tại hoàn thành gồm đủ "have + been + V3 (installed)".', difficulty: 2 }),
      gEx({ id: 'qb1-25-3', topicId: 'gram-b1-25-passive-continuous-future', type: 'error_correction', instruction: 'Restore passive modal aux.', prompt: 'Rewrite accurately: "Loose electrical plugs must always replace by certified staff."', correctAnswer: 'Loose electrical plugs must always be replaced by certified staff.', explanation: 'Modal passive requires "be + past participle V3": "must always be replaced".', explanationVi: 'Bị động với động từ khuyết thiếu phải có "be + V3": "must always be replaced".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b1-26-subject-verb-agreement-traps',
    cefrLevel: 'B1',
    title: 'Subject-Verb Agreement Traps ("A number of" vs. "The number of", Prepositions & As Well As)',
    summary: 'Spot the true head noun behind tricky prepositional chains, percentages, and "as well as" phrases.',
    summaryVi: 'Bẫy hòa hợp chủ-vị kinh điển: "A number of" vs. "The number of", cụm giới từ kèm theo ("The price of apples IS") và "as well as / together with".',
    objectives: [
      'Track agreement back to the TRUE head noun BEFORE "of / in / with" phrases ("The quality of those boots IS high").',
      'Separate "A number of students ARE" (= many!) cleanly from "The number of students IS" (= a count figure!).',
      'Keep verbs agreeing strictly with the FIRST subject before "as well as / alongside / together with".',
    ],
    detailedExplanation:
      'English verbs match the SUBJECT NOUN HEAD—NOT whichever noun happens to sit right next to the verb! In "The color of those lanterns IS warm", the lanterns aren’t "warm", the COLOR (singular!) is warm. Two high-frequency IELTS essay twins deserve bold highlighting: "A number of + plural noun" acts like "several" taking a PLURAL verb ("A number of ferries ARE docked"), whereas "THE number of + plural noun" names one statistic taking a SINGULAR verb ("The number of ferries HAS doubled")!',
    structures: [
      { label: 'Prepositional Filter', formula: '[HEAD NOUN] + (of/with/in + extra nouns) + Verb matching HEAD', example: 'A box of sweet green apples sits on the shelf.' },
      { label: 'Number Pair', formula: 'A number of + Plural N + PLURAL V | THE number of + Plural N + SINGULAR V', example: 'A number of riders agree. / The number of riders IS rising.' },
      { label: 'Parenthetical Add-Ons', formula: 'S1, as well as / together with / along with S2, + Verb matching S1', example: 'The captain, as well as two guides, inspects ropes.' },
    ],
    usageRules: [
      'Words starting "Each / Every / One of + plural noun" STILL take SINGULAR verbs ("One of the lanterns IS dim", NEVER *"are dim"*!).',
      'Distances, sums of money, and time blocks viewed as one total stay singular ("Twenty kilometers IS a brisk cycle").',
    ],
    exceptions: [
      'Fractions and percentages ("Half of...", "60% of...") peek INSIDE the "of"-phrase: "Half of the rice IS gone" vs. "Half of the chairs ARE wooden"!',
    ],
    examples: [
      { english: 'The fragrance of wild hillside pomelos fills the courtyard calmly.', vietnamese: 'Hương thơm của những trái bưởi đồi lan khắp sân thật dịu nhẹ.' },
      { english: 'A number of coastal students cycle together past the dike daily.', vietnamese: 'Khá nhiều bạn học sinh vùng biển đạp xe cùng nhau qua con đê mỗi ngày.' },
      { english: 'The number of silent electric ferries has climbed steeply since 2023.', vietnamese: 'Số lượng phà điện êm ái đã tăng mạnh kể từ năm 2023.' },
      { english: 'Minh, along with four apprentice cooks, prepares broth before dawn.', vietnamese: 'Minh cùng bốn phụ bếp học việc chuẩn bị nước dùng trước bình minh.' },
      { english: 'Two hours of calm uninterrupted reading flies past surprisingly fast.', vietnamese: 'Hai tiếng đồng hồ đọc sách yên tĩnh không gián đoạn trôi qua nhanh bất ngờ.' },
    ],
    commonMistakes: [
      { wrong: 'The price of fresh ginger and turmeric have risen slightly.', right: 'The price of fresh ginger and turmeric has risen slightly.', why: 'True subject head is singular "The price" (before "of"), requiring "has risen".' },
      { wrong: 'One of our oldest wooden fishing boats need fresh varnish.', right: 'One of our oldest wooden fishing boats needs fresh varnish.', why: '"One of + plural noun" strictly takes singular verb "-s" ("needs").' },
    ],
    comparisons: [
      { structure: 'A number of vs. The number of', difference: '"A number of" = several (plural verb); "The number of" = total figure (singular verb).', example: 'A number of books are overdue vs. The number of books is fifty.' },
    ],
    speakingTip: 'Check "There IS / There ARE" quickly against the FIRST noun right after it ("There’s a pen and two clips" OR "There are two clips").',
    writingTip: '"The number of + [plural noun] + increased / stood at / fell..." is one of the highest-yield Task 1 sentence frames!',
    reviewSummary: 'Verb obeys HEAD noun before "of"; A number of -> ARE vs. THE number of -> IS; S1 + as well as S2 -> obeys S1.',
    quiz: [
      gEx({ id: 'qb1-26-1', topicId: 'gram-b1-26-subject-verb-agreement-traps', type: 'multiple_choice', instruction: 'Track agreement to the real head.', prompt: 'The total number of registered weekend language volunteers ___ climbed past four hundred.', options: ['have', 'has', 'are', 'were'], correctAnswer: 'has', explanation: 'Statistic opener "The total number of..." is grammatically singular ("has climbed").', explanationVi: '"The total number of..." chỉ một con số thống kê đơn lẻ nên chia số ít "has climbed".', difficulty: 2 }),
      gEx({ id: 'qb1-26-2', topicId: 'gram-b1-26-subject-verb-agreement-traps', type: 'fill_blank', instruction: 'Follow first-subject rule after as well as.', prompt: 'The senior pastry chef, as well as two trainee bakers, ___ (arrive) at four sharp.', correctAnswer: 'arrives', explanation: 'Parenthetical "as well as" does not compound the subject; match singular "The senior pastry chef" -> "arrives".', explanationVi: 'Cụm "as well as..." là thành phần phụ; chia động từ theo chủ ngữ đầu "The senior pastry chef" là "arrives".', difficulty: 2 }),
      gEx({ id: 'qb1-26-3', topicId: 'gram-b1-26-subject-verb-agreement-traps', type: 'error_correction', instruction: 'Match verb to true head noun.', prompt: 'Rewrite accurately: "One of those sturdy green folding umbrellas belong to Aunt Hoa."', correctAnswer: 'One of those sturdy green folding umbrellas belongs to Aunt Hoa.', explanation: 'Subject head "One" takes singular verb "-s": "belongs".', explanationVi: 'Chủ ngữ chính là "One" ("một trong những...") nên động từ chia số ít "belongs".', difficulty: 2 }),
    ],
  }),
];
