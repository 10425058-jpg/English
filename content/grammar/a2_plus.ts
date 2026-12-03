import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const A2_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-a2-09-adverbs-of-manner',
    cefrLevel: 'A2',
    title: 'Adverbs of Manner (-ly vs. Flat Irregulars fast / hard / well / late)',
    summary: 'Describe HOW actions happen accurately, keeping spelling shifts and irregular flat adverbs strictly straight.',
    summaryVi: 'Trạng từ chỉ cách thức (đuôi -ly) và nhóm ngoại lệ giữ nguyên hình thái hoặc đổi nghĩa: well, fast, hard, late.',
    objectives: [
      'Form "-ly / -ily / -bly" manner adverbs from adjectives ("careful -> carefully", "easy -> easily").',
      'Distinguish flat adverbs ("work hard, run fast, arrive late") from altered "-ly" siblings ("hardly = barely", "lately = recently").',
      'Place manner adverbs naturally after verbs/objects ("spoke English clearly", never *"spoke clearly English"*).',
    ],
    detailedExplanation:
      'Adjectives describe NOUNS ("careful driver"), whereas adverbs of manner describe HOW verbs happen ("drives carefully"). Most add "-ly" cleanly (consonant+"y" -> "-ily", "-le" -> "-ly", "-ic" -> "-ically"). Watch the crucial irregulars: "good" shifts to "well" ("sings well"), while "fast, hard, early, late" keep the EXACT SAME SHAPE! Beware: adding "-ly" to "hard" ("hardly" = almost never) and "late" ("lately" = recently) flips the meaning completely.',
    structures: [
      { label: 'Regular Adverbs', formula: 'Verb (+ Object) + Adj-ly', example: 'She explained the route patiently and clearly.' },
      { label: 'Flat Irregulars (No -ly!)', formula: 'run fast / work hard / arrive early or late / do well', example: 'Our bakers work hard and finish early.' },
      { label: 'Double-Meaning Pair Trap', formula: 'hard != hardly | late != lately', example: 'He works hard (tries!) vs. He hardly works (lazy!).' },
    ],
    usageRules: [
      'Never insert an adverb between a transitive verb and its direct object (*"She reads well books"* -> "She reads books well").',
      'Sensory linking verbs ("taste, smell, sound, look, feel") still take ADJECTIVES ("looks calm", "tastes delicious"), not adverbs.',
    ],
    exceptions: [
      'Words ending in "-ly" like "friendly, lovely, lonely, silly" are ADJECTIVES, NOT adverbs — use "in a friendly way" to modify an action.',
    ],
    examples: [
      { english: 'The veteran carpenter sanded every wooden corner smoothly.', vietnamese: 'Người thợ mộc lành nghề chà nhám từng góc gỗ thật mịn màng.' },
      { english: 'Walk gently across wet bamboo steps after morning rain.', vietnamese: 'Bước thật khẽ qua các bậc tre ướt sau cơn mưa sáng nhé.' },
      { english: 'She pronounces final consonant clusters surprisingly well.', vietnamese: 'Bạn ấy phát âm các cụm phụ âm cuối tốt đến bất ngờ.' },
      { english: 'Train schedules ran fast and smoothly throughout winter.', vietnamese: 'Các chuyến tàu chạy nhanh và êm suốt mùa đông.' },
      { english: 'Waiters greeted tired travelers in a warm, friendly way.', vietnamese: 'Nhân viên phục vụ chào đón du khách mệt mỏi một cách niềm nở.' },
    ],
    commonMistakes: [
      { wrong: 'My brother speaks Japanese very good.', right: 'My brother speaks Japanese very well.', why: 'Action verb "speaks" requires adverb "well", not adjective "good".' },
      { wrong: 'We studied hardly before our spring test.', right: 'We studied hard before our spring test.', why: 'Working diligently uses flat adverb "hard" ("hardly" means almost not at all!).' },
    ],
    comparisons: [
      { structure: 'Verb + Object + Adverb', difference: 'Keep verb and direct object touching; move manner adverbs right after the object.', example: 'She typed the email quickly. (NOT *typed quickly the email)' },
    ],
    speakingTip: 'Use "quietly, patiently, calmly, carefully" in Part 2 stories to make characters come alive vividly.',
    writingTip: 'Guard "-l" doubling cleanly: careful -> carefuLLY (2 L’s), real -> reaLLY (2 L’s), basic -> basicALLY!',
    reviewSummary: 'Verb -> Adv (-ly / well / fast / hard); NEVER split Verb+Object with manner adverbs; Watch friendly/lovely (adj only).',
    quiz: [
      gEx({ id: 'qa2-09-1', topicId: 'gram-a2-09-adverbs-of-manner', type: 'multiple_choice', instruction: 'Select the accurate adverb.', prompt: 'Young rowers trained ___ every dawn to build shoulder stamina.', options: ['hardly', 'hard', 'hardness', 'harder than'], correctAnswer: 'hard', explanation: 'Putting in intense effort takes flat adverb "hard" ("hardly" means barely!).', explanationVi: 'Tập luyện chăm chỉ hết mình dùng trạng từ "hard" (còn "hardly" lại nghĩa là hầu như không).', difficulty: 1 }),
      gEx({ id: 'qa2-09-2', topicId: 'gram-a2-09-adverbs-of-manner', type: 'fill_blank', instruction: 'Convert adjective "basic" to its adverb.', prompt: 'The checklist works ___ like a gentle safety net.', correctAnswer: 'basically', explanation: 'Adjectives ending in "-ic" take "-ally": "basically".', explanationVi: 'Tính từ đuôi "-ic" chuyển sang trạng từ thêm "-ally": "basically".', difficulty: 2 }),
      gEx({ id: 'qa2-09-3', topicId: 'gram-a2-09-adverbs-of-manner', type: 'error_correction', instruction: 'Fix placement and form.', prompt: 'Rewrite accurately: "She plays remarkably well piano for a beginner."', correctAnswer: 'She plays piano remarkably well for a beginner.', explanation: 'Keep "plays piano" together and place "remarkably well" after the object.', explanationVi: 'Giữ động từ và tân ngữ cạnh nhau ("plays piano"), đưa cụm trạng từ ra sau.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-10-state-vs-action-verbs',
    cefrLevel: 'A2',
    title: 'State Verbs vs. Action Verbs (know / want / seem / have / think)',
    summary: 'Stop putting non-action verbs into "-ing" tenses, while mastering key dual-meaning verbs like "think" and "have".',
    summaryVi: 'Phân biệt động từ trạng thái (không chia tiếp diễn: know, love, belong) và động từ có hai nghĩa tĩnh/động (think, have, taste).',
    objectives: [
      'Keep emotion, knowledge, possession, and belief verbs in Simple tenses ("I know", never *"I’m knowing"*).',
      'Spot dual verbs switching meaning: "have" (own vs. eating), "think" (opinion vs. pondering), "see" (vision vs. meeting).',
      'Pair sensory states ("smells good / feels soft") cleanly without "-ing".',
    ],
    detailedExplanation:
      'English splits verbs into ACTIONS (run, read, cook — easily ongoing -> "-ing" allowed) and STATES (mental conditions, feelings, ownership, senses: know, remember, understand, need, want, own, belong, believe, prefer). States generally reject continuous "-ing" ("I understand now!", NEVER *"I’m understanding now"*). Yet several famous verbs act BOTH ways cleanly: "have a car" (state -> NO -ing) vs. "having lunch" (activity -> -ing OK!).',
    structures: [
      { label: 'Pure State Verbs (Simple)', formula: 'know / understand / prefer / need / own / belong / believe', example: 'I prefer herbal tea. That notebook belongs to Minh.' },
      { label: 'Dual Think / Have', formula: 'State ("I think = believe") vs. Action ("I’m thinking about = pondering")', example: 'What do you think? vs. Hold on—she’s thinking calmly.' },
      { label: 'Sensory Link', formula: 'smell / taste / look / sound + Adjective (Simple state)', example: 'This coconut broth tastes rich!' },
    ],
    usageRules: [
      'Even for RIGHT THIS SECOND feelings ("Right now I need water!"), use Present Simple: "I need / I want / I remember", NOT "-ing".',
      'Use "I’m seeing a doctor at three" cleanly for an arranged appointment ("see = meet"), whereas eyesight remains "I see birds".',
    ],
    exceptions: [
      'Casual spoken slogans ("I’m loving this song!") bend grammar playfully for vivid excitement, though stick to Simple in exams.',
    ],
    examples: [
      { english: 'Say—do you remember where we parked both bicycles?', vietnamese: 'Này—bạn có nhớ lúc nãy mình dựng hai chiếc xe đạp ở đâu không?' },
      { english: 'That woven scarf belongs to the music tutor upstairs.', vietnamese: 'Chiếc khăn dệt kia thuộc về cô giáo dạy nhạc trên lầu.' },
      { english: 'Quiet! Dad is tasting the broth to check salt balance.', vietnamese: 'Suỵt! Bố đang nếm thử nồi nước dùng để kiểm tra độ mặn nhạt.' },
      { english: 'The freshly cut mango smells wonderfully sweet on the tray.', vietnamese: 'Xoài mới cắt trên khay tỏa mùi thơm ngọt ngào thật.' },
      { english: 'I think electric scooters make city lanes much quieter.', vietnamese: 'Mình nghĩ xe máy điện giúp đường phố yên tĩnh hơn hẳn.' },
    ],
    commonMistakes: [
      { wrong: 'I’m not knowing her phone extension yet.', right: 'I don’t know her phone extension yet.', why: '"Know" is a mental state verb and takes Simple present, not "-ing".' },
      { wrong: 'We are having three bicycles at home.', right: 'We have three bicycles at home.', why: 'Possession ("have = own") refuses continuous "-ing".' },
    ],
    comparisons: [
      { structure: 'I think vs. I’m thinking', difference: '"I think that..." asks/gives opinion; "I’m thinking about..." describes active brainstorming.', example: 'I think you’re right. vs. I’m thinking about moving.' },
    ],
    speakingTip: 'When listeners interrupt while you plan next weekends, say naturally: "I’m thinking about taking the train to Hue!"',
    writingTip: 'Use crisp state verbs ("contain, consist of, depend on, resemble") in IELTS Task 1 data reports in Present/Past Simple.',
    reviewSummary: 'Mental/ownership/feeling states -> Simple tense ("I want/understand"); Activities ("having tea / thinking about") -> Continuous OK.',
    quiz: [
      gEx({ id: 'qa2-10-1', topicId: 'gram-a2-10-state-vs-action-verbs', type: 'multiple_choice', instruction: 'Pick the valid verb tense right now.', prompt: 'Wait a second—I ___ the word now; you mean "cushion", don’t you?', options: ['am remembering', 'remember', 'am knowing', 'belonging'], correctAnswer: 'remember', explanation: 'Mental recall state "remember" never uses "-ing" even when occurring right now.', explanationVi: 'Động từ trạng thái nhận thức ("remember") không chia tiếp diễn dù ngay lúc nói.', difficulty: 1 }),
      gEx({ id: 'qa2-10-2', topicId: 'gram-a2-10-state-vs-action-verbs', type: 'fill_blank', instruction: 'Express active mental pondering right now.', prompt: 'Please stay quiet a moment—she is ___ (think) deeply about how to word her reply.', correctAnswer: 'thinking', explanation: 'Actively weighing options ("think about...") takes dynamic "-ing": "thinking".', explanationVi: 'Khi mang nghĩa "đang suy nghĩ cân nhắc về vấn đề gì" có thể dùng "thinking".', difficulty: 2 }),
      gEx({ id: 'qa2-10-3', topicId: 'gram-a2-10-state-vs-action-verbs', type: 'error_correction', instruction: 'Fix the ownership state verb.', prompt: 'Rewrite accurately: "Look, that green wooden boat is belonging to our uncle."', correctAnswer: 'Look, that green wooden boat belongs to our uncle.', explanation: 'Possession verb "belong" is purely stative and takes Present Simple "belongs".', explanationVi: 'Động từ sở hữu "belong" là động từ tĩnh, chỉ dùng Hiện tại đơn "belongs".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-11-reflexive-pronouns',
    cefrLevel: 'A2',
    title: 'Reflexive Pronouns & "By Myself" (myself / herself / themselves)',
    summary: 'Show when someone acts on themselves, emphasize independence ("did it myself"), and avoid needless reflexives.',
    summaryVi: 'Đại từ phản thân (myself, yourself, themselves) và cụm "by + đại từ phản thân" mang nghĩa tự làm một mình.',
    objectives: [
      'Match all 8 singular/plural "-self / -selves" forms cleanly (check "ourselves" vs. "themselves" spelling!).',
      'Distinguish "by myself" (= alone/unassisted) from reciprocal "each other".',
      'Avoid adding unnecessary reflexives after "feel, relax, concentrate, hurry".',
    ],
    detailedExplanation:
      'Use a reflexive pronoun whenever the doer and the receiver are the EXACT same person ("Careful—don’t burn yourself on that kettle!"). Singular ends in "-self" (myself, yourself, himself, herself, itself); plural shifts "-f" to "-ves" (ourselves, yourselves, themselves — NEVER *"theirselves"* or *"hisself"*!). Placing "by" before it means "alone without help" ("Grandpa fixed the fence by himself").',
    structures: [
      { label: 'Same Subject & Object', formula: 'Subject + Verb (+ Prep) + -self / -selves', example: 'Be proud of yourselves! / She taught herself Python.' },
      { label: 'Alone / Independent', formula: 'by + myself / yourself / herself / themselves', example: 'Minh walked up the quiet trail by himself.' },
      { label: 'Emphatic ("No Help Needed")', formula: 'Subject + did it + -self / -selves', example: 'We built this bamboo bookshelf ourselves!' },
    ],
    usageRules: [
      'Always write "himself" (not *"hisself"*) and "themselves" (not *"theirselves"*).',
      'Watch singular vs. plural "you": speaking to ONE listener uses "yourself"; addressing a whole group uses "yourselves"!',
    ],
    exceptions: [
      'Daily grooming & mood verbs drop reflexives unless surprising: say "He shaved / dressed / washed / felt well / relaxed" WITHOUT "-self"!',
    ],
    examples: [
      { english: 'The kids neatly washed fruit and poured tea for themselves.', vietnamese: 'Lũ trẻ tự rửa trái cây gọn gàng rồi tự rót trà uống.' },
      { english: 'Did your cousin repair the broken fan motor by himself?', vietnamese: 'Anh họ bạn tự một mình sửa động cơ quạt hỏng đấy à?' },
      { english: 'Enjoy yourselves during the afternoon ceramics workshop!', vietnamese: 'Chúc cả nhóm vui chơi hết mình trong buổi học làm gốm chiều nay nhé!' },
      { english: 'Hey—you shouldn’t blame yourself for sudden monsoon gusts.', vietnamese: 'Này—bạn không nên tự trách bản thân vì cơn gió mùa bất chợt đâu.' },
      { english: 'My grandmother painted those landscape panels herself.', vietnamese: 'Bà ngoại mình đã tự tay vẽ những bức tranh phong cảnh đó đấy.' },
    ],
    commonMistakes: [
      { wrong: 'Our interns cleaned the whole room by theirselves.', right: 'Our interns cleaned the whole room by themselves.', why: 'Plural masculine/collective object takes "themselves", never *"theirselves"*.' },
      { wrong: 'We helped each other, so we congratulated ourselves -> two-way greeting: They smiled at themselves.', right: 'They smiled at each other across the table.', why: 'Mutual interaction between A and B requires "each other", not self-looping "themselves".' },
    ],
    comparisons: [
      { structure: 'enjoy yourself vs. help yourself', difference: '"Enjoy yourself!" = have fun; "Help yourself to tea!" = feel free to take tea politely.', example: 'Please help yourself to fresh melon slices!' },
    ],
    speakingTip: '"Help yourself!" and "Make yourself at home!" are gold-standard hospitality idioms to greet guests warmly.',
    writingTip: 'Never put "-self" where simple "me" works: "Send it to Linh or me", NOT *"Send it to Linh or myself"*!',
    reviewSummary: 'Singular -self / Plural -selves ("himself, themselves"); "by myself" = alone; drop reflexives after relax/feel/wash.',
    quiz: [
      gEx({ id: 'qa2-11-1', topicId: 'gram-a2-11-reflexive-pronouns', type: 'multiple_choice', instruction: 'Choose the proper plural reflexive.', prompt: 'Young apprentices calmly organized every tool shelf completely by ___.', options: ['theirselves', 'them', 'themselves', 'itself'], correctAnswer: 'themselves', explanation: '3rd-person plural reflexive is strictly "themselves".', explanationVi: 'Đại từ phản thân ngôi thứ ba số nhiều luôn là "themselves".', difficulty: 1 }),
      gEx({ id: 'qa2-11-2', topicId: 'gram-a2-11-reflexive-pronouns', type: 'fill_blank', instruction: 'Complete the warm host welcome.', prompt: 'Fresh ginger slices and honey sit on the counter—please help ___!', correctAnswer: 'yourself', acceptableAnswers: ['yourselves'], explanation: 'Idiomatic host phrase welcoming guests to take refreshments is "help yourself".', explanationVi: 'Câu mời tự nhiên tự nhiên dùng đồ ("cứ tự nhiên nhé") là "help yourself".', difficulty: 1 }),
      gEx({ id: 'qa2-11-3', topicId: 'gram-a2-11-reflexive-pronouns', type: 'error_correction', instruction: 'Remove the unneeded reflexive.', prompt: 'Rewrite accurately: "Just take a calm sip of water and relax yourself before speaking."', correctAnswer: 'Just take a calm sip of water and relax before speaking.', explanation: 'Verb "relax" does not take a reflexive pronoun in natural English.', explanationVi: 'Động từ "relax" (thư giãn) không gắn kèm đại từ phản thân "yourself".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-12-indefinite-pronouns',
    cefrLevel: 'A2',
    title: 'Indefinite Pronouns (someone / anyone / nobody / everything) & Verbs',
    summary: 'Speak accurately about unspecified people, things, and places while keeping singular verbs and crisp polarity straight.',
    summaryVi: 'Đại từ bất định (someone, anybody, nothing, everywhere) — quy tắc chia động từ số ít và đặt tính từ phía sau.',
    objectives: [
      'Always conjugate indefinite pronouns ("everyone, somebody, nothing") with SINGULAR verbs ("is / knows / has").',
      'Select "some-" for statements/offers, "any-" for negatives/questions, and "no-" with positive verbs.',
      'Place modifying adjectives AFTER indefinite pronouns ("something cool", "nowhere quiet").',
    ],
    detailedExplanation:
      'Words starting with "some-, any-, no-, every-" and ending in "-one / -body / -thing / -where" replace specific names. Crucially, EVERY single one takes a SINGULAR verb ("Everyone IS seated", "Nobody KNOWS yet", "Everything LOOKS clean") even though "everyone" translates to "tất cả mọi người"! Avoid double negatives: pair "nothing / nobody / nowhere" strictly with positive verbs ("Nobody came", NOT *"Nobody didn’t come"*).',
    structures: [
      { label: 'Singular Agreement', formula: 'Everyone / Nobody / Anything / Everything + Singular Verb (-s / is / was / has)', example: 'Everybody enjoys quiet morning air.' },
      { label: 'Polarity Switch', formula: 'Affirmative: someone | Negative verb + anyone | Positive verb + no one', example: 'I didn’t see anyone = I saw no one.' },
      { label: 'Post-Modifier Order', formula: 'Indefinite Pronoun + Adjective (+ to V1)', example: 'Let’s find somewhere quiet to sit.' },
    ],
    usageRules: [
      'Refer back using plural "they/their/them" cleanly to stay gender-neutral ("Someone forgot THEIR umbrella") even after a singular verb ("Everyone HAS their own goal")!',
      'In affirmative sentences, "anything / anyone" means "whichever you pick" ("Anyone can try!").',
    ],
    exceptions: [
      '"Someone" and "somebody" share identical meaning ("somebody" feels slightly more conversational; "someone" slightly neater in print).',
    ],
    examples: [
      { english: 'Everyone inside the seminar room wears an audio headset.', vietnamese: 'Mọi người trong phòng hội thảo đều đeo tai nghe âm thanh.' },
      { english: 'Did anybody check whether the rear bike gate stays locked?', vietnamese: 'Có ai kiểm tra xem cổng xe đạp phía sau còn khóa chưa?' },
      { english: 'Nothing beats steaming rice vermicelli on chilly foggy days.', vietnamese: 'Chẳng gì sánh bằng bát bún nóng hổi vào những ngày sương se lạnh.' },
      { english: 'We looked everywhere nearby, yet found nowhere shady to rest.', vietnamese: 'Chúng mình tìm khắp quanh đây mà không thấy chỗ nào có bóng râm nghỉ cả.' },
      { english: 'Is there anything warm we can share before hiking back?', vietnamese: 'Có chút gì ấm bụng để chia nhau ăn trước khi leo về không nhỉ?' },
    ],
    commonMistakes: [
      { wrong: 'Everybody in our reading club have two library cards.', right: 'Everybody in our reading club has two library cards.', why: 'Always pair "everybody / everyone" with singular verb "has", never "have".' },
      { wrong: 'I didn’t tell nobody about that birthday surprise.', right: 'I didn’t tell anybody about that birthday surprise.', why: 'Avoid double negatives: "didn’t" requires "anybody" (or use "I told nobody").' },
    ],
    comparisons: [
      { structure: 'everybody HAS vs. their', difference: 'Keep the verb SINGULAR ("has/is/knows"), yet use neutral pronoun "they/their" afterwards.', example: 'Someone left their blue jacket! Nobody brought their map.' },
    ],
    speakingTip: 'Notice question tags flip after "nobody/nothing": "Nobody called earlier, did they?" (positive plural tag!).',
    writingTip: 'Never write "nowhere" or "nothing" with "not" ("isn’t nowhere") in formal paragraphs — stick to clean "not ... anywhere" or positive verb + "nowhere".',
    reviewSummary: 'Every-/Some-/Any-/No- take SINGULAR verbs ("Everyone IS"); avoid double negatives; adjectives sit AFTER.',
    quiz: [
      gEx({ id: 'qa2-12-1', topicId: 'gram-a2-12-indefinite-pronouns', type: 'multiple_choice', instruction: 'Choose the right singular verb.', prompt: 'During rainy mountain hikes, everything inside dry packs ___ crisp and clean.', options: ['stay', 'stays', 'are staying', 'were staying'], correctAnswer: 'stays', explanation: '"Everything" is grammatically singular, requiring "-s" verb "stays".', explanationVi: 'Đại từ bất định "everything" luôn chia động từ số ít "stays".', difficulty: 1 }),
      gEx({ id: 'qa2-12-2', topicId: 'gram-a2-12-indefinite-pronouns', type: 'fill_blank', instruction: 'Eliminate double negation.', prompt: 'Sorry, we didn’t meet ___ from our tour group inside the bazaar.', correctAnswer: 'anyone', acceptableAnswers: ['anybody'], explanation: 'After negative "didn’t", select "anyone / anybody" instead of "no one".', explanationVi: 'Sau trợ phủ định "didn’t" phải dùng "anyone / anybody" (tránh phủ định kép).', difficulty: 1 }),
      gEx({ id: 'qa2-12-3', topicId: 'gram-a2-12-indefinite-pronouns', type: 'error_correction', instruction: 'Correct modifier word order.', prompt: 'Rewrite accurately: "Can you recommend quiet somewhere for tea?"', correctAnswer: 'Can you recommend somewhere quiet for tea?', explanation: 'Place adjectives AFTER indefinite location nouns ("somewhere quiet").', explanationVi: 'Tính từ phải đứng SAU đại từ bất định ("somewhere quiet").', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-13-question-tags',
    cefrLevel: 'A2',
    title: 'Question Tags (isn’t it / didn’t they / aren’t I / shall we)',
    summary: 'Invite quick friendly agreement or verify facts using matching mini-questions tacked onto the end.',
    summaryVi: 'Câu hỏi đuôi tự nhiên (isn’t it?, didn’t they?, shall we?) để kiểm tra thông tin hoặc gợi chuyện thân mật.',
    objectives: [
      'Flip statement polarity cleanly (+ statement -> - tag; - statement -> + tag) echoing the matching auxiliary.',
      'Use "do / does / did" in tags when positive statements contain no auxiliary ("She lives near here, doesn’t she?").',
      'Apply common irregular triggers ("I’m late, aren’t I?", "Let’s go, shall we?", "Nothing broke, did it?").',
    ],
    detailedExplanation:
      'English uses short mini-questions ("question tags") to confirm guesses or keep dialogue warm. Match THREE pieces accurately: (1) Flip Positive <-> Negative; (2) Mirror the EXACT auxiliary verb ("be, have, can, will"), or insert "do/does/did" for Present/Past Simple action verbs; (3) Replace the noun subject with a pronoun ("the train -> it", "everyone -> they"). Watch hidden negatives like "never, hardly, seldom, nobody" — they count as negative, so flip the tag POSITIVE!',
    structures: [
      { label: 'Positive -> Negative Tag', formula: 'He is ready, ISN’T he? | She plays chess, DOESN’T she?', example: 'They visited Hue last May, didn’t they?' },
      { label: 'Negative -> Positive Tag', formula: 'It isn’t cold, IS it? | Never skips, DOES she?', example: 'You haven’t packed yet, have you?' },
      { label: 'Essential Specials', formula: 'I’m -> aren’t I? | Let’s -> shall we? | Imperative -> will you?', example: 'Let’s practice aloud, shall we?' },
    ],
    usageRules: [
      'Pronounce tags with RISING intonation when genuinely unsure ("You locked the gate, didn’t you? ↑") and FALLING intonation when merely making friendly small talk ("Lovely breeze today, isn’t it? ↓").',
      'Subjects "this/that" shift to "it" in tags ("That looks steep, doesn’t it?"), while "nobody / everybody" shifts to plural "they"!',
    ],
    exceptions: [
      'Never use *"amn’t I?"* — positive "I’m..." flips cleanly to "aren’t I?". Negatives stay regular ("I’m not late, am I?").',
    ],
    examples: [
      { english: 'Coastal breezes feel wonderfully cool tonight, don’t they?', vietnamese: 'Gió biển tối nay thổi mát rượi thật đấy, phải không bạn?' },
      { english: 'Minh hasn’t checked his speaking feedback yet, has he?', vietnamese: 'Minh vẫn chưa xem nhận xét bài nói phải không?' },
      { english: 'I’m standing in the right queue for Platform Three, aren’t I?', vietnamese: 'Mình đang xếp đúng hàng cho Sân ga số 3 phải không bạn?' },
      { english: 'Nobody mentioned changing departure gates early, did they?', vietnamese: 'Chẳng có ai nhắc chuyện đổi cổng khởi hành sớm cả đúng không?' },
      { english: 'Let’s double-check flashlight batteries before dusk, shall we?', vietnamese: 'Mình kiểm tra lại pin đèn pin trước khi tối trời nhé?' },
    ],
    commonMistakes: [
      { wrong: 'You arrived on Monday morning, didn’t it?', right: 'You arrived on Monday morning, didn’t you?', why: 'Match the pronoun in the tag directly to the subject "You".' },
      { wrong: 'She rarely drinks sweet milk tea, doesn’t she?', right: 'She rarely drinks sweet milk tea, does she?', why: 'Semi-negative "rarely" makes the sentence negative, requiring a positive tag "does she?".' },
    ],
    comparisons: [
      { structure: 'It’s... vs. There’s...', difference: 'Keep "there" as a dummy pronoun inside the tag ("There’s a café nearby, isn’t there?").', example: 'It’s open, isn’t it? vs. There’s a bus, isn’t there?' },
    ],
    speakingTip: 'Match intonation to intent: drop your pitch at the tag end when agreeing about nice weather, and lift your pitch when asking real checks!',
    writingTip: 'Avoid question tags inside formal academic IELTS Task 2 paragraphs — reserve them for dialogues, letters, and informal scripts.',
    reviewSummary: 'Flip +/- polarity, mirror Aux (or do/does/did), swap noun -> pronoun; I’m -> aren’t I, Let’s -> shall we.',
    quiz: [
      gEx({ id: 'qa2-13-1', topicId: 'gram-a2-13-question-tags', type: 'multiple_choice', instruction: 'Pick the natural special question tag.', prompt: 'I’m speaking clearly enough for the back row today, ___?', options: ['amn’t I', 'isn’t I', 'aren’t I', 'do I'], correctAnswer: 'aren’t I', explanation: 'Positive "I’m..." irregularly flips to "aren’t I?" in standard English.', explanationVi: 'Cụm khẳng định "I’m..." có câu hỏi đuôi bất quy tắc chuẩn là "aren’t I?".', difficulty: 2 }),
      gEx({ id: 'qa2-13-2', topicId: 'gram-a2-13-question-tags', type: 'fill_blank', instruction: 'Write the matching tag after Let’s.', prompt: 'Let’s review five idioms while waiting for tea, ___ we?', correctAnswer: 'shall', acceptableAnswers: ['Shall'], explanation: 'Suggestions starting with "Let’s..." always pair with "shall we?".', explanationVi: 'Câu rủ rê mở đầu bằng "Let’s..." luôn đi với đuôi "shall we?".', difficulty: 1 }),
      gEx({ id: 'qa2-13-3', topicId: 'gram-a2-13-question-tags', type: 'error_correction', instruction: 'Fix polarity with a hidden negative.', prompt: 'Rewrite accurately: "My neighbor never waters her orchids at noon, doesn’t she?"', correctAnswer: 'My neighbor never waters her orchids at noon, does she?', explanation: 'Negative word "never" requires a POSITIVE question tag ("does she?").', explanationVi: 'Chữ "never" mang nghĩa phủ định nên câu hỏi đuôi phải là khẳng định "does she?".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-14-present-perfect-adverbs',
    cefrLevel: 'A2',
    title: 'Present Perfect Markers (just / already / yet / ever / never)',
    summary: 'Position core time adverbs inside Present Perfect sentences to share breaking news, early wins, and unfinished tasks.',
    summaryVi: 'Vị trí và sắc thái của just, already, yet, ever, never trong thì Hiện tại hoàn thành.',
    objectives: [
      'Place "just, already, ever, never" smoothly BETWEEN have/has and past participle V3.',
      'Keep "yet" cleanly at the END of negative statements and open questions.',
      'Spot "already" in surprised questions ("Have you finished already?!").',
    ],
    detailedExplanation:
      'Present Perfect connects past actions straight into NOW, and five signature adverbs give sharp timing signals. "Just" means moments ago ("The kettle has just boiled"). "Already" highlights sooner-than-expected completion ("I’ve already sent it"). "Ever" (in questions) asks about your whole life up to now, answered with "never" before V3. Meanwhile, "yet" travels to the VERY END of negatives and questions ("Has our parcel arrived yet?").',
    structures: [
      { label: 'Mid-Slot Adverb', formula: 'S + have/has + JUST / ALREADY / NEVER / EVER? + V3', example: 'Have you ever crossed a bamboo rope bridge?' },
      { label: 'End-Slot Unfinished', formula: 'S + haven’t/hasn’t + V3 ... YET | Have S + V3 ... YET?', example: 'We haven’t printed the maps yet.' },
      { label: 'Been vs. Gone Check', formula: 'have been to (returned) vs. have gone to (away right now)', example: 'Mai has been to Sapa; Dad has gone to market.' },
    ],
    usageRules: [
      'Never pair "never" with "not": write "I have never tasted durian", NOT *"I haven’t never"*!',
      'Keep "already" out of standard negative answers — switch to "not ... yet" ("No, I haven’t packed yet").',
    ],
    exceptions: [
      '"Already" occasionally sits at the end of a surprised exclamation ("Hold on—have you finished ALREADY?!").',
    ],
    examples: [
      { english: 'Great timing—Uncle Hung has just stepped inside from the rain!', vietnamese: 'Đúng lúc lắm—chú Hùng vừa mới bước vào nhà tránh mưa xong!' },
      { english: 'Have you ever listened to coastal folk songs on old vinyl?', vietnamese: 'Bạn đã bao giờ nghe dân ca miền biển trên đĩa than cũ chưa?' },
      { english: 'Hold on—we’ve already boiled fresh water for five cups.', vietnamese: 'Khoan đã, tụi mình đã đun sẵn nước sôi đủ cho năm cốc rồi đấy.' },
      { english: 'Have the updated train timetables posted upstairs yet?', vietnamese: 'Lịch tàu mới trên tầng đã dán lên chưa nhỉ?' },
      { english: 'She has never ridden a mountain bicycle without a helmet.', vietnamese: 'Bạn ấy chưa bao giờ đi xe đạp địa hình mà thiếu mũ bảo hiểm.' },
    ],
    commonMistakes: [
      { wrong: 'Did you ever climb Fansipan mountain yet?', right: 'Have you ever climbed Fansipan mountain?', why: 'Open life experiences with "ever" use Present Perfect (not Past Simple), and drop redundant "yet".' },
      { wrong: 'I already didn’t eat lunch today.', right: 'I haven’t eaten lunch yet today.', why: 'Negative unfinished status switches "already" cleanly to "... yet".' },
    ],
    comparisons: [
      { structure: 'yet vs. already', difference: '"yet" asks openly or states it hasn’t happened; "already" celebrates or expresses surprise that it HAS happened.', example: 'Have they left yet? vs. Yes, they’ve already left!' },
    ],
    speakingTip: 'Contract "have" cleanly before mid-position adverbs ("I’ve just finished", "She’s already left") for smooth everyday pace.',
    writingTip: 'Use "yet" carefully in business emails ("We haven’t received invoice approval yet") to stay courteous and clear.',
    reviewSummary: 'Between have & V3 -> just/already/ever/never; Clause END -> yet (questions/negatives).',
    quiz: [
      gEx({ id: 'qa2-14-1', topicId: 'gram-a2-14-present-perfect-adverbs', type: 'multiple_choice', instruction: 'Pick the natural Present Perfect marker.', prompt: 'Hold on—don’t step on the porch floor! We have ___ finished varnishing those wood planks.', options: ['yet', 'just', 'ever', 'ago'], correctAnswer: 'just', explanation: 'Something completed moments ago takes "just" right between "have" and "finished".', explanationVi: 'Sự việc vừa mới hoàn tất tức thì vài giây/phút trước dùng "just" giữa "have" và V3.', difficulty: 1 }),
      gEx({ id: 'qa2-14-2', topicId: 'gram-a2-14-present-perfect-adverbs', type: 'fill_blank', instruction: 'Finish the negative status cleanly.', prompt: 'Has the ferry captain blown the departure whistle ___?', correctAnswer: 'yet', explanation: 'Questions asking whether an expected action happened up to now end with "yet".', explanationVi: 'Câu hỏi kiểm tra việc mong chờ đã xảy ra tới lúc này chưa đặt "yet" ở cuối câu.', difficulty: 1 }),
      gEx({ id: 'qa2-14-3', topicId: 'gram-a2-14-present-perfect-adverbs', type: 'error_correction', instruction: 'Fix adverb placement and tense.', prompt: 'Rewrite accurately: "She didn’t send the email yet."', correctAnswer: 'She hasn’t sent the email yet.', acceptableAnswers: ['She hasn’t sent the email yet'], explanation: 'Standard "yet" up-to-present status pairs naturally with Present Perfect negative "hasn’t sent".', explanationVi: 'Trạng từ "yet" tính tới hiện tại đi chuẩn nhất với Hiện tại hoàn thành phủ định "hasn’t sent".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-15-used-to-habits',
    cefrLevel: 'A2',
    title: 'Used to + V1 — Past Habits & Discontinued Situations',
    summary: 'Compare how life used to look years ago versus today without confusing it with *"am used to + V-ing"* or present habits.',
    summaryVi: 'Cấu trúc "used to + V1" kể thói quen hoặc trạng thái cũ trong quá khứ nay không còn nữa.',
    objectives: [
      'Form positive, negative ("didn’t use to"), and questions ("Did you use to...?") dropping the final "-d" cleanly after "did".',
      'Describe both old past habits ("used to ride a bike") AND past states ("used to be quiet").',
      'Avoid using *"use to"* for current present habits (*"I use to walk every morning"* -> simple "I usually walk").',
    ],
    detailedExplanation:
      '"Used to + base verb V1" expresses strong contrast between PAST and NOW: something happened regularly years ago OR a place looked a certain way, and it has now stopped. Notice pronunciation (/juːst tə/) never sounds the final /d/. When forming questions ("Did you use to...") and negatives ("We didn’t use to..."), auxiliary "did/didn’t" absorbs the past tense, dropping the "-d" from "used" -> "use to"!',
    structures: [
      { label: 'Positive Past Habit/State', formula: 'Subject + used to + Base Verb V1', example: 'Grandpa used to mend bamboo fish traps here.' },
      { label: 'Negative (-)', formula: 'Subject + didn’t use to + Base Verb V1', example: 'This alley didn’t use to have neon signs.' },
      { label: 'Question (?)', formula: 'Did + Subject + use to + Base Verb V1?', example: 'Did your village use to celebrate boat races?' },
    ],
    usageRules: [
      'NEVER write *"I use to drink coffee every day now"* for PRESENT habits — English has ZERO present tense of "used to" (always use "I usually drink coffee")!',
      'Keep bare V1 directly after "used to" ("used to live", not *"used to lived"* or *"used to living"*!).',
    ],
    exceptions: [
      '"Be/get used to + V-ing / noun" ("be accustomed to") is a completely different structure taught at B1 — watch whether "be/get" sits before "used"!',
    ],
    examples: [
      { english: 'Years ago, wooden ferries used to cross every twenty minutes.', vietnamese: 'Nhiều năm trước, phà gỗ từng chạy ngang sông mỗi hai mươi phút.' },
      { english: 'My father didn’t use to wear glasses before turning fifty.', vietnamese: 'Bố mình hồi xưa chẳng đeo kính đâu trước khi sang tuổi năm mươi.' },
      { english: 'Did there use to be a stone tea pavilion near this hill?', vietnamese: 'Ngày xưa gần ngọn đồi này từng có một chòi trà đá phải không?' },
      { english: 'Minh used to fear speaking aloud until daily audio practice helped.', vietnamese: 'Minh từng rất ngại nói to cho tới khi luyện nghe nói hằng ngày.' },
      { english: 'We used to live beside misty rice terraces in Ha Giang.', vietnamese: 'Gia đình mình từng sống cạnh những thửa ruộng bậc thang mù sương ở Hà Giang.' },
    ],
    commonMistakes: [
      { wrong: 'I didn’t used to eat bitter melon as a child.', right: 'I didn’t use to eat bitter melon as a child.', why: 'After negative auxiliary "didn’t", drop the "-d": "use to".' },
      { wrong: 'Nowadays I use to wake up at six sharp.', right: 'Nowadays I usually wake up at six sharp.', why: 'Present routines cannot take *"use to"* — choose "usually + Present Simple".' },
    ],
    comparisons: [
      { structure: 'used to V1 vs. usually V1', difference: '"used to" = discontinued PAST; "usually" = ONGOING present habit.', example: 'I used to smoke. (Quit!) vs. I usually drink green tea. (Still now!)' },
    ],
    speakingTip: 'In IELTS Part 2, compare old childhood scenes ("Our street used to feel sleepy, whereas now...") with crisp contrast.',
    writingTip: 'Notice both spellings "didn’t used to" (rare informal) and "didn’t use to" appear in speech, yet standard academic guides insist strictly on "didn’t use to".',
    reviewSummary: 'Past-only habit/state: S + used to + V1; Drop "-d" after did/didn’t ("Did you use to...?"); Present habits take "usually".',
    quiz: [
      gEx({ id: 'qa2-15-1', topicId: 'gram-a2-15-used-to-habits', type: 'multiple_choice', instruction: 'Select the accurate negative past habit.', prompt: 'Ten years ago, neighborhood groceries ___ pack food inside thin plastic nets.', options: ['didn’t used to', 'didn’t use to', 'aren’t used to', 'weren’t use to'], correctAnswer: 'didn’t use to', explanation: 'Negative Past Simple auxiliary "didn’t" pairs with bare "use to".', explanationVi: 'Phủ định với "didn’t" bỏ chữ "d" thành "didn’t use to".', difficulty: 1 }),
      gEx({ id: 'qa2-15-2', topicId: 'gram-a2-15-used-to-habits', type: 'fill_blank', instruction: 'Write the discontinued past verb cleanly.', prompt: 'That wide soccer field ___ to be an empty swamp thirty summers back.', correctAnswer: 'used', explanation: 'Positive past state uses "used to" ("used to be").', explanationVi: 'Trạng thái từng có trong quá khứ ở câu khẳng định viết đầy đủ chữ "d": "used to".', difficulty: 1 }),
      gEx({ id: 'qa2-15-3', topicId: 'gram-a2-15-used-to-habits', type: 'error_correction', instruction: 'Replace mistaken present "use to".', prompt: 'Rewrite accurately: "Every morning today I use to stretch for ten minutes."', correctAnswer: 'Every morning today I usually stretch for ten minutes.', explanation: 'Present habits must use "usually" + Present Simple rather than *"use to"*.', explanationVi: 'Thói quen hiện tại dùng trạng từ "usually", tuyệt đối không viết *"use to"*.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-16-so-neither-agreement',
    cefrLevel: 'A2',
    title: 'Short Agreement Responses (So do I / Neither can I / Me neither)',
    summary: 'Agree smoothly with positive or negative statements using inverted auxiliary echoes without awkward double negatives.',
    summaryVi: 'Cấu trúc đồng tình ngắn gọn: So + trợ động từ + S (câu khẳng định) và Neither + trợ động từ + S (câu phủ định).',
    objectives: [
      'Agree positively using "So + Aux/Be + Subject" ("I love figs." -> "So do I!").',
      'Agree negatively using "Neither / Nor + POSITIVE Aux/Be + Subject" ("I can’t swim." -> "Neither can I!").',
      'Use natural casual equivalents ("Me too" / "Me neither") appropriately.',
    ],
    detailedExplanation:
      'Whenever someone shares a fact ("I watched the moon last night") and the same applies to you, echo with "So + helping verb + I" ("So did I!"). Keep the tense identical: "I’m hungry" -> "So am I"; "She’ll join" -> "So will I". When agreeing with a NEGATIVE statement ("Minh doesn’t drink soda"), replace "So" with "Neither" (or "Nor") and flip the auxiliary BACK TO POSITIVE ("Neither does Lan!", NEVER *"Neither doesn’t Lan"*!).',
    structures: [
      { label: 'Positive Echo', formula: 'So + Matching Aux (am/do/did/have/can/will) + Subject', example: 'A: I enjoy quiet parks. B: So do I!' },
      { label: 'Negative Echo', formula: 'Neither / Nor + POSITIVE Aux + Subject', example: 'A: We didn’t wait long. B: Neither did they!' },
      { label: 'End-Slot Option', formula: 'S + positive aux, too | S + negative aux, either', example: 'I like tea too. / I don’t like ice either.' },
    ],
    usageRules: [
      'NEVER write *"Me neither"* in positive agreement or *"So don’t I"* in negative agreement.',
      'After "I haven’t visited Hue", match Present Perfect auxiliary "have": "Neither have I" (NOT *"Neither did I"*!).',
    ],
    exceptions: [
      'In informal spoken conversation, "Me too!" and "Me neither!" comfortably replace full "So + Aux + I" echoes.',
    ],
    examples: [
      { english: 'A: I’ve already memorized thirty idioms! B: Really? So have I!', vietnamese: 'A: Mình thuộc lòng ba mươi thành ngữ rồi! B: Thật á? Mình cũng vậy!' },
      { english: 'A: My brother isn’t keen on spicy chili. B: Neither is mine.', vietnamese: 'A: Em trai mình không thích ớt cay đâu. B: Em mình cũng không.' },
      { english: 'She runs three kilometers before work, and so does her mentor.', vietnamese: 'Bạn ấy chạy ba cây số trước giờ làm, và người hướng dẫn cũng thế.' },
      { english: 'They couldn’t hear the quiet announcer, and neither could we.', vietnamese: 'Họ không nghe rõ phát thanh viên nói nhỏ, và tụi mình cũng chẳng nghe thấy.' },
      { english: 'A: Hold on—we can’t open this jar! B: Don’t worry, I can’t either.', vietnamese: 'A: Khoan—tụi mình không mở nổi hũ này! B: Đừng lo, mình cũng chẳng mở nổi.' },
    ],
    commonMistakes: [
      { wrong: 'I can’t skate well, and neither can’t my sister.', right: 'I can’t skate well, and neither can my sister.', why: '"Neither" already carries the negative, so keep auxiliary "can" positive.' },
      { wrong: 'He didn’t enjoy crowded tours, and so didn’t I.', right: 'He didn’t enjoy crowded tours, and neither did I.', why: 'Negative agreement requires "neither + did" (or "I didn’t either").' },
    ],
    comparisons: [
      { structure: 'Neither did I vs. I didn’t either', difference: 'Identical meaning! "Neither" fronts and inverts positive "did"; "either" waits at the end after negative "didn’t".', example: 'Neither can she = She can’t either.' },
    ],
    speakingTip: 'Keep the final subject pronoun stressed softly ("So do **I**!", "Neither was **she**!") rather than stressing "so" awkwardly.',
    writingTip: 'Use "...and so do/does..." inside balanced IELTS comparisons to link groups smoothly without repeating long verb phrases.',
    reviewSummary: 'Affirmative match -> So + Aux + S; Negative match -> Neither + POSITIVE Aux + S (or S + negative + either).',
    quiz: [
      gEx({ id: 'qa2-16-1', topicId: 'gram-a2-16-so-neither-agreement', type: 'multiple_choice', instruction: 'Pick the accurate negative match.', prompt: 'My roommate hasn’t packed hiking boots yet, and ___ have I.', options: ['so', 'either', 'neither', 'didn’t'], correctAnswer: 'neither', explanation: 'Agreeing with negative "hasn’t packed" using inverted positive "have I" takes "neither".', explanationVi: 'Đồng tình với vế phủ định ("hasn’t") kết hợp đảo ngữ khẳng định dùng "neither".', difficulty: 1 }),
      gEx({ id: 'qa2-16-2', topicId: 'gram-a2-16-so-neither-agreement', type: 'fill_blank', instruction: 'Mirror the auxiliary cleanly.', prompt: 'Mai studied coastal architecture last autumn, and so ___ her best friend.', correctAnswer: 'did', explanation: 'Main past verb "studied" takes Past Simple auxiliary "did" in "so did...".', explanationVi: 'Động từ thường chia quá khứ đơn ("studied") dùng trợ động từ tương ứng "did".', difficulty: 2 }),
      gEx({ id: 'qa2-16-3', topicId: 'gram-a2-16-so-neither-agreement', type: 'error_correction', instruction: 'Fix the double negative echo.', prompt: 'Rewrite accurately: "They wouldn’t risk crossing flooded planks, and neither wouldn’t we."', correctAnswer: 'They wouldn’t risk crossing flooded planks, and neither would we.', explanation: 'Keep modal "would" affirmative after negative "neither".', explanationVi: 'Sau từ phủ định "neither" phải dùng trợ động từ khẳng định "would".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-17-adjective-verb-prepositions',
    cefrLevel: 'A2',
    title: 'Dependent Prepositions (good at / interested in / afraid of / depend on)',
    summary: 'Pair high-frequency adjectives and verbs with their natural glued English prepositions instead of literal translations.',
    summaryVi: 'Giới từ cố định đi kèm tính từ và động từ quen thuộc: good at, interested in, afraid of, proud of, depend on, wait for.',
    objectives: [
      'Master top adjective pairs: good/bad AT, interested IN, afraid/proud OF, worried/excited ABOUT.',
      'Master top verb pairs: depend ON, listen TO, wait FOR, belong TO, look FOR/AT.',
      'Convert any verb following a preposition automatically into V-ing ("good at baking", never *"good at bake"*).',
    ],
    detailedExplanation:
      'Certain English adjectives and verbs stay permanently glued to one specific preposition. Translating directly from Vietnamese often introduces false swaps like *"interested ON"* or *"depend IN"*. Memorize each pair as a solid two-word unit AND remember the Iron Preposition Rule: whenever a VERB immediately follows ANY preposition ("at, in, of, on, about, for"), convert that verb cleanly to "-ing" ("She’s great at fixing hinges"!).',
    structures: [
      { label: 'Core Adjective Pairs', formula: 'good/bad AT | interested IN | afraid/proud/tired OF | worried ABOUT', example: 'He’s genuinely good at repairing radios.' },
      { label: 'Core Verb Pairs', formula: 'depend ON | listen TO | belong TO | apologize FOR | apply FOR', example: 'Plans depend on clear dawn skies.' },
      { label: 'Preposition + V-ing Rule', formula: 'Adjective/Verb + Preposition + Gerund (-ing)', example: 'Thank you for waiting calmly!' },
    ],
    usageRules: [
      'Contrast "good AT" (skill ability: "good at chess") vs. "good FOR" (health benefit: "Fresh ginger is good FOR sore throats"!).',
      'Remember "different FROM" (standard US/UK) or "similar TO" (never *"different with"* or *"similar with"*!).',
    ],
    exceptions: [
      '"Good WITH" applies smoothly to hands, tools, and people/animals ("Our uncle is wonderful with children / good with bamboo").',
    ],
    examples: [
      { english: 'My grandmother is amazingly skilled at weaving palm hats.', vietnamese: 'Bà ngoại mình rất khéo tay trong việc đan nón lá.' },
      { english: 'Daily hydration and deep sleep are truly good for skin focus.', vietnamese: 'Uống đủ nước hằng ngày và ngủ sâu thực sự tốt cho sức khỏe.' },
      { english: 'Are your study partners excited about trying weekend hikes?', vietnamese: 'Nhóm bạn học của bạn có hào hứng với chuyến leo núi cuối tuần không?' },
      { english: 'Crop quality depends heavily on steady spring moisture.', vietnamese: 'Chất lượng mùa màng phụ thuộc rất lớn vào độ ẩm đều đặn mùa xuân.' },
      { english: 'Never feel afraid of asking clarifying questions in class!', vietnamese: 'Đừng bao giờ ngại hỏi lại để làm rõ ý ngay trên lớp nhé!' },
    ],
    commonMistakes: [
      { wrong: 'My cousin is very interested about astronomy.', right: 'My cousin is very interested in astronomy.', why: '"Interested" strictly takes preposition "in", never "about".' },
      { wrong: 'These results are similar with last month’s survey.', right: 'These results are similar to last month’s survey.', why: 'Pair "similar" with "to" (just as "different" pairs with "from").' },
    ],
    comparisons: [
      { structure: 'good AT vs. good FOR', difference: '"good AT" = skilled at an activity; "good FOR" = healthy or beneficial to you.', example: 'She’s good at baking. vs. Warm honey is good for throats.' },
    ],
    speakingTip: 'Link verb + preposition as one smooth rhythm ("depend_on", "afraid_of", "interested_in") when answering hobbies questions.',
    writingTip: 'Notice how switching "interested in" -> "keen on" / "fond of" adds rich lexical range in descriptions.',
    reviewSummary: 'interested IN, good AT (skill) / FOR (health), proud/afraid OF, similar TO, depend ON + V-ing/Noun.',
    quiz: [
      gEx({ id: 'qa2-17-1', topicId: 'gram-a2-17-adjective-verb-prepositions', type: 'multiple_choice', instruction: 'Pick the natural paired preposition.', prompt: 'Morning mountain hikes are truly good ___ building steady ankle strength.', options: ['at', 'in', 'for', 'to'], correctAnswer: 'for', explanation: 'Health/physical benefit uses "good for" ("good at" = personal skill!).', explanationVi: 'Mang lại lợi ích tốt cho sức khỏe dùng "good for" (khác "good at" = giỏi kỹ năng).', difficulty: 1 }),
      gEx({ id: 'qa2-17-2', topicId: 'gram-a2-17-adjective-verb-prepositions', type: 'fill_blank', instruction: 'Convert the verb after the preposition.', prompt: 'She wasn’t keen on ___ (walk) three miles through wet clay.', correctAnswer: 'walking', explanation: 'Preposition "on" strictly governs gerund "-ing" ("walking").', explanationVi: 'Sau giới từ ("on") luôn chia động từ ở dạng V-ing ("walking").', difficulty: 2 }),
      gEx({ id: 'qa2-17-3', topicId: 'gram-a2-17-adjective-verb-prepositions', type: 'error_correction', instruction: 'Fix the paired preposition.', prompt: 'Rewrite accurately: "Everything in coastal farming depends from calm weather."', correctAnswer: 'Everything in coastal farming depends on calm weather.', explanation: '"Depend" always pairs with "on" (or "upon"), never "from".', explanationVi: 'Động từ "depend" luôn đi với giới từ "on", không dùng "from".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-18-too-enough-syntax',
    cefrLevel: 'A2',
    title: 'Too + Adjective vs. Adjective + Enough vs. Enough + Noun',
    summary: 'Balance adequacy and excess accurately by placing "enough" after adjectives yet before nouns.',
    summaryVi: 'Vị trí chuẩn của "too" (quá mức dẫn tới không thể) và "enough" (đứng SAU tính từ nhưng TRƯỚC danh từ).',
    objectives: [
      'Place "too" BEFORE adjectives/adverbs ("too narrow to pass") showing excess.',
      'Place "enough" AFTER adjectives/adverbs ("wide enough") and BEFORE nouns ("enough blankets").',
      'Include "for + person" naturally and drop extra trailing pronouns (*"too heavy to carry it"* -> "too heavy to carry").',
    ],
    detailedExplanation:
      '"Too" and "enough" carry opposite meanings AND strictly watch word position. "Too" sits BEFORE adjectives/adverbs and signals a negative obstacle ("The tea is too hot to sip" = I can’t sip it yet!). "Enough" signals positive sufficiency ("warm enough to drink"), sitting AFTER adjectives/adverbs ("tall enough", "fast enough") — YET moving BEFORE nouns ("enough mugs", "enough sugar")!',
    structures: [
      { label: 'Excessive Negative', formula: 'too + Adj/Adv (+ for someone) + to V1', example: 'These steps are too slippery for elders to climb.' },
      { label: 'Sufficient Adjective', formula: 'Adj / Adv + ENOUGH (+ for someone) + to V1', example: 'Is your lamp bright enough to read by?' },
      { label: 'Sufficient Noun', formula: 'ENOUGH + Plural / Uncountable Noun (+ to V1)', example: 'Did we pack enough dry socks for the week?' },
    ],
    usageRules: [
      'Never write *"too much + adjective"* (*"too much hot"* -> "much too hot" or simply "too hot"!).',
      'Watch object omission: say "That wooden crate is too heavy to lift", NEVER *"to lift IT"* at the end!',
    ],
    exceptions: [
      'Notice "too good to be true" or "not quiet enough to sleep" keeps identical core slot order cleanly.',
    ],
    examples: [
      { english: 'This compact bicycle frame is light enough to carry upstairs easily.', vietnamese: 'Khung xe đạp gọn này đủ nhẹ để xách lên cầu thang dễ dàng.' },
      { english: 'The morning breeze felt too brisk to sit outside without sweaters.', vietnamese: 'Gió sáng thổi se lạnh quá nên không ngồi ngoài mà thiếu áo len được.' },
      { english: 'Did every volunteer receive enough clean gloves and water?', vietnamese: 'Mỗi tình nguyện viên đã nhận đủ găng tay sạch và nước uống chưa?' },
      { english: 'Notice the sentence isn’t clear enough for new readers to follow.', vietnamese: 'Chú ý câu đó chưa đủ rõ ràng để người mới đọc có thể theo kịp.' },
      { english: 'We had just enough afternoon daylight left to reach the shelter.', vietnamese: 'Chúng mình vừa vặn còn đủ ánh nắng chiều để đi tới lán nghỉ.' },
    ],
    commonMistakes: [
      { wrong: 'Our hallway isn’t enough wide for two bikes.', right: 'Our hallway isn’t wide enough for two bikes.', why: 'Place "enough" AFTER adjectives ("wide enough"), never before.' },
      { wrong: 'That math problem is too tricky to solve it alone.', right: 'That math problem is too tricky to solve alone.', why: 'Delete the extra object "it" at the end when the subject ("That math problem") already names it.' },
    ],
    comparisons: [
      { structure: 'too cold vs. very cold', difference: '"very cold" merely describes degree; "too cold" implies a real problem preventing what you want!', example: 'Coffee is very hot (tasty!) vs. too hot (burns mouth!).' },
    ],
    speakingTip: 'Contrast polite complaints gently using "not + positive adj + enough" ("not quiet enough" sounds softer than "too loud"!).',
    writingTip: 'Use "too + adj + to + V1" cleanly in problem paragraphs ("housing costs remain too steep for young graduates to buy").',
    reviewSummary: 'too + Adj (excess); Adj + ENOUGH (sufficient quality); ENOUGH + Noun (quantity); omit trailing "it" after infinitive.',
    quiz: [
      gEx({ id: 'qa2-18-1', topicId: 'gram-a2-18-too-enough-syntax', type: 'multiple_choice', instruction: 'Pick the valid placement.', prompt: 'Wait until dawn sunlight grows ___ to spot small trail rocks clearly.', options: ['enough strong', 'strong enough', 'too strong', 'strong too'], correctAnswer: 'strong enough', explanation: 'Place "enough" AFTER adjective "strong" ("strong enough").', explanationVi: '"Enough" luôn đứng SAU tính từ: "strong enough".', difficulty: 1 }),
      gEx({ id: 'qa2-18-2', topicId: 'gram-a2-18-too-enough-syntax', type: 'fill_blank', instruction: 'Choose too or enough.', prompt: 'We don’t have ___ chairs for sixteen visiting mentors.', correctAnswer: 'enough', explanation: 'Adequate noun quantity BEFORE plural noun "chairs" uses "enough".', explanationVi: 'Trước danh từ chỉ số lượng vừa đủ ("ghế ngồi") dùng "enough".', difficulty: 1 }),
      gEx({ id: 'qa2-18-3', topicId: 'gram-a2-18-too-enough-syntax', type: 'error_correction', instruction: 'Remove extra object pronoun.', prompt: 'Rewrite accurately: "This brass padlock is too rusty to open it calmly."', correctAnswer: 'This brass padlock is too rusty to open calmly.', explanation: 'Omit redundant "it" after "to open" since "padlock" is already the subject.', explanationVi: 'Không lặp lại tân ngữ "it" ở cuối cụm "too ... to V1" khi chủ ngữ đã nhắc tới vật đó.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-19-defining-relatives-basics',
    cefrLevel: 'A2',
    title: 'Defining Relative Clauses Basics (who / which / that / where)',
    summary: 'Identify WHICH person, thing, or place you mean smoothly inside one sentence without repeating "it / there".',
    summaryVi: 'Mệnh đề quan hệ xác định cơ bản (who, which, that, where) giúp nối câu mượt và bỏ đại từ lặp thừa.',
    objectives: [
      'Select "who/that" for people, "which/that" for things, and "where" for locations.',
      'Delete redundant "he/she/it/them/there" inside the relative clause ("the bag which I bought", never *"bought IT"*).',
      'Know when omitting an object relative pronoun sounds most natural ("the film (that) we saw").',
    ],
    detailedExplanation:
      'Instead of two short sentences ("I read a guide. It explains stress."), glue them together using "who" (people), "which" (things), "that" (people OR things), or "where" (places where action happens). Golden A2 Rule: NEVER leave a duplicate pronoun or adverb inside the relative clause (*"the song that I listened to IT"* -> cut "IT"!; *"the village where Grandma lived THERE"* -> cut "THERE"!).',
    structures: [
      { label: 'Person Subject / Object', formula: 'Noun (Person) + who / that + Verb (or S + V)', example: 'Thank the carpenter who repaired our shelf.' },
      { label: 'Thing Subject / Object', formula: 'Noun (Thing) + which / that + Verb (or S + V)', example: 'Is this the kettle (that) boils in ninety seconds?' },
      { label: 'Place Adverbial', formula: 'Noun (Place) + where + Subject + Verb (NO "there"!)', example: 'Here is the quiet café where we met.' },
    ],
    usageRules: [
      'Can you drop "who / which / that"? ONLY when a NEW subject sits right after it ("The notes [that] **I** wrote") — NEVER drop when a verb sits directly after it ("The friend **who** *helped* me")!',
      'Keep defining clauses tight with ZERO commas around them.',
    ],
    exceptions: [
      'Compare "the café WHERE we worked" (worked THERE) vs. "the café WHICH sits on Pine Street" (subject IT sits)!',
    ],
    examples: [
      { english: 'Show me the notebook that holds your phrasal verb examples.', vietnamese: 'Cho mình xem quyển vở chứa mấy ví dụ cụm động từ của bạn nào.' },
      { english: 'The student who won first prize practiced ten minutes every evening.', vietnamese: 'Bạn học sinh giành giải nhất luyện đều mười phút mỗi tối.' },
      { english: 'Do you remember the small bakery where they bake sesame buns?', vietnamese: 'Bạn có nhớ tiệm bánh nhỏ nơi họ nướng bánh vừng không?' },
      { english: 'Hold on—the bus we usually catch turns right before Market Bridge.', vietnamese: 'Khoan—chiếc xe buýt tụi mình hay bắt rẽ phải ngay trước cầu Chợ đấy.' },
      { english: 'Pass me the wooden spoon which lies beside the salt jar.', vietnamese: 'Đưa giúp mình chiếc thìa gỗ nằm cạnh hũ muối nhé.' },
    ],
    commonMistakes: [
      { wrong: 'This is the mountain hostel where my cousins stayed there.', right: 'This is the mountain hostel where my cousins stayed.', why: '"Where" already carries the location meaning; delete duplicate "there".' },
      { wrong: 'I lost the umbrella which Grandma gave it to me.', right: 'I lost the umbrella which Grandma gave to me.', why: 'Delete duplicate object pronoun "it" since "which" stands for the umbrella.' },
    ],
    comparisons: [
      { structure: 'which vs. where (for places)', difference: 'Place as direct subject/object ("the room WHICH has windows"); Place as setting ("the room WHERE we study").', example: 'The town which I visited vs. The town where I live.' },
    ],
    speakingTip: 'Dropping object "that" ("the coffee we ordered", "the friend I met") instantly makes your English speech flow naturally.',
    writingTip: 'Never begin defining clauses with *"what"* instead of "that/which" (*"everything what you said"* -> "everything that you said"!).',
    reviewSummary: 'who (people), which (things), that (both), where (place setting); ALWAYS strip out extra "it / there".',
    quiz: [
      gEx({ id: 'qa2-19-1', topicId: 'gram-a2-19-defining-relatives-basics', type: 'multiple_choice', instruction: 'Pick the natural relative word.', prompt: 'We stayed at a cozy bamboo eco-lodge ___ guests woke cleanly to birdsong.', options: ['which', 'where', 'who', 'what'], correctAnswer: 'where', explanation: '"Guests woke" already has subject + verb; the lodge serves as setting ("in which / where").', explanationVi: 'Chỉ nơi chốn làm bối cảnh ("nơi mà khách nghỉ...") dùng trạng từ quan hệ "where".', difficulty: 2 }),
      gEx({ id: 'qa2-19-2', topicId: 'gram-a2-19-defining-relatives-basics', type: 'fill_blank', instruction: 'Connect with a person relative pronoun.', prompt: 'Notice the polite bus driver ___ waited thirty seconds for elders.', correctAnswer: 'who', acceptableAnswers: ['that'], explanation: 'Subject pronoun for a person ("driver") takes "who" (or "that").', explanationVi: 'Đại từ quan hệ thay cho danh từ chỉ người làm chủ ngữ dùng "who" hoặc "that".', difficulty: 1 }),
      gEx({ id: 'qa2-19-3', topicId: 'gram-a2-19-defining-relatives-basics', type: 'error_correction', instruction: 'Remove duplicate object pronoun.', prompt: 'Rewrite accurately: "Read the article that our mentor shared it yesterday."', correctAnswer: 'Read the article that our mentor shared yesterday.', explanation: 'Relative pronoun "that" already functions as the object; remove "it".', explanationVi: 'Đại từ "that" đã làm tân ngữ thay cho "the article" rồi nên phải xóa chữ "it" thừa.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-20-basic-passive-present-past',
    cefrLevel: 'A2',
    title: 'Passive Voice Intro — Present & Past Simple (is made / was built)',
    summary: 'Focus smoothly on actions, products, and historical dates when who performed the action matters less than the result.',
    summaryVi: 'Câu bị động cơ bản ở thì Hiện tại đơn và Quá khứ đơn (am/is/are + V3; was/were + V3) để miêu tả quy trình và di tích.',
    objectives: [
      'Form Present Simple Passive ("is grown / are woven") and Past Simple Passive ("was built / were painted").',
      'Spot whether subjects DO the verb (Active) or RECEIVE the verb (Passive) before choosing "is built" vs. "built".',
      'Add "by + agent" ONLY when the doer adds genuinely new useful information.',
    ],
    detailedExplanation:
      'Active sentences spotlight the DOER ("Potters shaped these bowls in Bat Trang"). Passive sentences promote the RECEIVER to the front because the object, craft, or monument is the real star ("These bowls were shaped in Bat Trang"). Keep the recipe steady: [am/is/are] (for habits/facts) OR [was/were] (for past events) + [Past Participle V3]. Match singular/plural "be" strictly to the NEW front subject!',
    structures: [
      { label: 'Present Passive (Facts/Process)', formula: 'Subject + am/is/are + Past Participle V3', example: 'Fine lotus tea is dried carefully indoors.' },
      { label: 'Past Passive (History/News)', formula: 'Subject + was/were + Past Participle V3 (+ by ...)', example: 'That wooden bridge was built in 1898.' },
      { label: 'Negative & Questions', formula: 'isn’t / wasn’t + V3 | Was + S + V3?', example: 'Were these lanterns made by hand?' },
    ],
    usageRules: [
      'Omit clumsy *"by people / by someone / by them"* — say "Bikes are stolen rarely", NOT *"by someone"*. Keep "by" for real named creators ("painted by Bui Xuan Phai").',
      'Only transitive verbs (verbs taking an object) can become passive: "happen, arrive, die, sleep, stay" are NEVER passive (*"was happened"* is always wrong!).',
    ],
    exceptions: [
      'Materials contrast cleanly: "made OF" (unchanged wood/bamboo) vs. "made FROM" (transformed sand -> glass) vs. "made BY hand / machine".',
    ],
    examples: [
      { english: 'Highland coffee beans are dried cleanly under bright mountain sun.', vietnamese: 'Hạt cà phê cao nguyên được phơi khô sạch sẽ dưới nắng núi chan hòa.' },
      { english: 'Those sturdy harbor seawalls were repaired before typhoon season.', vietnamese: 'Mấy bức tường kè cảng vững chắc đó đã được sửa trước mùa bão.' },
      { english: 'Was this terracotta teacup shaped on a traditional foot wheel?', vietnamese: 'Tách trà gốm nung này có phải được vuốt trên bàn xoay thủ công không?' },
      { english: 'Fresh sesame rice crackers aren’t baked in microwave ovens.', vietnamese: 'Bánh đa vừng giòn không được nướng trong lò vi sóng đâu.' },
      { english: 'This concise travel guide was written by two coastal historians.', vietnamese: 'Cẩm nang du lịch súc tích này do hai nhà sử học vùng biển biên soạn.' },
    ],
    commonMistakes: [
      { wrong: 'The bridge built across our canal in 2012.', right: 'The bridge was built across our canal in 2012.', why: 'Bridges cannot build themselves; add passive auxiliary "was".' },
      { wrong: 'The strange accident was happened last Tuesday.', right: 'The strange accident happened last Tuesday.', why: 'Intransitive verb "happen" can never take passive "was + V3".' },
    ],
    comparisons: [
      { structure: 'made in vs. made by vs. made of', difference: '"made IN" = country/city; "made BY" = worker/company; "made OF" = material.', example: 'Made in Vietnam by potters of red clay.' },
    ],
    speakingTip: 'Use "was made by / was designed in" effortlessly when describing favorite gifts, buildings, or family heirlooms.',
    writingTip: 'Watch irregular V3 spellings in passive reports: "write -> written", "build -> built", "grow -> grown", "choose -> chosen".',
    reviewSummary: 'is/are + V3 (facts/steps), was/were + V3 (past); omit "by someone"; NEVER passivize happen/arrive/occur.',
    quiz: [
      gEx({ id: 'qa2-20-1', topicId: 'gram-a2-20-basic-passive-present-past', type: 'multiple_choice', instruction: 'Pick active or passive correctly.', prompt: 'Three hundred stone steps leading up the mountain pagoda ___ carefully in 1924.', options: ['built', 'were built', 'was built', 'were building'], correctAnswer: 'were built', explanation: 'Plural subject "Three hundred stone steps" received the past action -> "were built".', explanationVi: 'Chủ ngữ số nhiều chịu tác động quá khứ ("được xây dựng") dùng "were built".', difficulty: 2 }),
      gEx({ id: 'qa2-20-2', topicId: 'gram-a2-20-basic-passive-present-past', type: 'fill_blank', instruction: 'Write the irregular V3 participle.', prompt: 'Natural silk lanterns in Hoi An are still ___ (weave) on wooden looms.', correctAnswer: 'woven', explanation: 'Irregular past participle of "weave" is "woven".', explanationVi: 'Quá khứ phân từ V3 của động từ "weave" (dệt) là "woven".', difficulty: 2 }),
      gEx({ id: 'qa2-20-3', topicId: 'gram-a2-20-basic-passive-present-past', type: 'error_correction', instruction: 'Fix intransitive passive slip.', prompt: 'Rewrite accurately: "The cheerful parade was occurred outside Town Hall."', correctAnswer: 'The cheerful parade occurred outside Town Hall.', explanation: 'Intransitive verbs like "occur / happen" cannot take passive "was + V3".', explanationVi: 'Nội động từ "occur / happen" không có thể bị động—bỏ "was", giữ quá khứ đơn "occurred".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-21-ed-vs-ing-adjectives',
    cefrLevel: 'A2',
    title: 'Participle Adjectives (-ED Feelings vs. -ING Causes)',
    summary: 'Avoid embarrassing self-descriptions like *"I’m boring!"* by separating internal feelings (-ed) from external triggers (-ing).',
    summaryVi: 'Tính từ đuôi -ED (cảm giác bên trong của người) và -ING (tác nhân, tính chất gây ra cảm giác đó).',
    objectives: [
      'Choose "-ed" adjectives exclusively for what living beings feel inside ("tired, amazed, confused, relaxed").',
      'Choose "-ing" adjectives for books, events, weather, or people creating that effect ("confusing instructions, amazing trip").',
      'Spot context cleanly with pairs like "embarrassed/embarrassing" and "worried/worrying".',
    ],
    detailedExplanation:
      'Many emotion verbs spawn twin adjectives: "-ed" vs. "-ing". Always ask: WHO is experiencing the feeling, and WHAT caused it? The FEELING inside a person or animal ends in "-ED" ("Hold on—I am confused! My dog looked frightened"). The CAUSE producing that feeling ends in "-ING" ("That map is confusing! Thunder sounds frightening"). Never say *"I am boring"* unless you want to warn people you put listeners to sleep!',
    structures: [
      { label: 'Person/Animal Feeling (-ed)', formula: 'Person + feel / be / look + Adj-ED (+ prep)', example: 'Learners felt genuinely thrilled by their score!' },
      { label: 'Source / Cause (-ing)', formula: 'Thing / Event / Person + be / look + Adj-ING', example: 'The coastal boat ride felt relaxing and thrilling.' },
      { label: 'Matched Prepositions', formula: 'interested IN | worried ABOUT | bored WITH | amazed BY/AT', example: 'Are you bored with silent drills?' },
    ],
    usageRules: [
      'Can non-living objects ever feel emotions? Since a film or math puzzle cannot feel tired, objects almost ALWAYS end in "-ING" ("tiring, surprising, disappointing").',
      'A person CAN take "-ing" when describing their personality effect on others ("an inspiring coach", "an encouraging tutor").',
    ],
    exceptions: [
      'Watch a few non-matching pairs like "scared vs. scary" (no *"scaring"*) and "stressed vs. stressful" (no *"stressing"* as common adj).',
    ],
    examples: [
      { english: 'Cycling uphill under midday glare felt thoroughly exhausting.', vietnamese: 'Đạp xe lên dốc dưới nắng gắt giữa trưa thật sự vắt kiệt sức lực.' },
      { english: 'The exhausted cyclists gulped cool ginger water gratefully.', vietnamese: 'Các tay đua rã rời vui mừng tu ngay cốc nước gừng mát.' },
      { english: 'Clean clear diagrams turn confusing grammar rules surprisingly gentle.', vietnamese: 'Sơ đồ rõ ràng biến các quy tắc rối rắm thành dễ hiểu bất ngờ.' },
      { english: 'Young kids looked amazed when lanterns floated upward.', vietnamese: 'Lũ trẻ tròn mắt kinh ngạc khi thấy đèn hoa đăng bay lên.' },
      { english: 'Our welcoming host was surprisingly relaxed despite unexpected rain.', vietnamese: 'Chủ nhà mến khách vẫn vô cùng thư thái dù trời bất ngờ đổ mưa.' },
    ],
    commonMistakes: [
      { wrong: 'I always feel very exciting before summer camps.', right: 'I always feel very excited before summer camps.', why: 'Your internal emotional feeling uses "-ed": "excited".' },
      { wrong: 'That museum exhibition was totally amazed!', right: 'That museum exhibition was totally amazing!', why: 'An exhibition cannot feel awe—it causes awe, taking "-ing": "amazing".' },
    ],
    comparisons: [
      { structure: 'frightened vs. frightening | worried vs. worrying', difference: '"frightened" = scared victim; "frightening" = scary monster/noise.', example: 'Worry (feel worried) about worrying news!' },
    ],
    speakingTip: 'Match adjectives with feeling verbs ("feel relaxed / find it relaxing") to show comfortable B1+ control early.',
    writingTip: 'Learn exact prepositions paired with "-ed": surprised AT/BY, disappointed WITH/IN, pleased WITH, frightened OF.',
    reviewSummary: '-ED = how living beings feel inside ("I’m tired"); -ING = what causes the feeling ("The hike was tiring").',
    quiz: [
      gEx({ id: 'qa2-21-1', topicId: 'gram-a2-21-ed-vs-ing-adjectives', type: 'multiple_choice', instruction: 'Pick the natural feeling adjective.', prompt: 'After mixing up Platform Two and Gate Two, the tourists looked quite ___.', options: ['confusing', 'confused', 'confuse', 'confusion'], correctAnswer: 'confused', explanation: 'People experiencing puzzlement take passive "-ed": "confused".', explanationVi: 'Cảm giác bối rối của con người dùng tính từ đuôi "-ed": "confused".', difficulty: 1 }),
      gEx({ id: 'qa2-21-2', topicId: 'gram-a2-21-ed-vs-ing-adjectives', type: 'fill_blank', instruction: 'Complete with -ed or -ing.', prompt: 'Walking beside emerald rice terraces after rain feels wonderfully ___ (relax).', correctAnswer: 'relaxing', explanation: 'The scenery/walk causes calm, requiring active "-ing": "relaxing".', explanationVi: 'Chuyến đi dạo mang lại cảm giác thư giãn dùng đuôi "-ing": "relaxing".', difficulty: 1 }),
      gEx({ id: 'qa2-21-3', topicId: 'gram-a2-21-ed-vs-ing-adjectives', type: 'error_correction', instruction: 'Fix the self-description trap.', prompt: 'Rewrite accurately: "Hold on—these afternoon vocabulary lists feel so tiring! I’m really boring."', correctAnswer: 'These afternoon vocabulary lists feel so tiring! I’m really bored.', explanation: 'Express feeling bored with "-ed" ("bored"), never *"I’m boring"*.', explanationVi: 'Cảm giác chán ngán của bản thân phải dùng "bored" (không nói *"I’m boring"*!).', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-22-purpose-to-vs-for',
    cefrLevel: 'A2',
    title: 'Expressing Purpose (to + V1 vs. for + Noun / V-ing)',
    summary: 'Explain WHY you take an action using "to + V1", avoiding the top error *"I study English for getting a job"*.',
    summaryVi: 'Cách diễn đạt mục đích hành động: dùng "to V1 / in order to V1" cho hành động của người và "for + danh từ / V-ing" cho công dụng đồ vật.',
    objectives: [
      'Use "to + V1" ("went outside to buy bread") rather than *"for buy"* or *"for buying"* to state a person’s goal.',
      'Use "for + NOUN" cleanly ("went for tea", "study for an exam").',
      'Use "for + V-ing" ONLY when describing an object’s built-in tool function ("scissors are for cutting paper").',
    ],
    detailedExplanation:
      'Vietnamese "để làm gì" often tricks learners into writing *"for + V-ing"* after human actions (*"I came here for learning English"* -> unnatural!). Whenever a PERSON acts with a GOAL, always use an infinitive: "(in order) to + V1" ("I came here TO LEARN English"). You only use "for" in two spots cleanly: BEFORE A NOUN ("stopped for coffee", "went out for dinner") OR describing WHAT A TOOL DOES ("This little brush is for cleaning keyboards").',
    structures: [
      { label: 'Person Action Goal', formula: 'Verb ... + (in order) to + V1', example: 'He woke at five to catch the early market boat.' },
      { label: 'Goal Is a Noun', formula: 'Verb ... + FOR + Noun', example: 'Let’s step outside for some fresh sea air.' },
      { label: 'Tool / Object Function', formula: 'Object + be used FOR + V-ing / Noun', example: 'Cork mats are great for protecting oak desks.' },
    ],
    usageRules: [
      'NEVER write *"for + bare V1"* like *"I bought a pen for write notes"* — write "to write notes"!',
      'Negative human purpose skips *"to not"* in formal style and switches to "in order NOT to" or "so as NOT to" ("Lower voices so as not to wake toddlers").',
    ],
    exceptions: [
      '"Thank you FOR waiting" / "Sorry FOR arriving late" explains a past reason ("because"), NOT future purpose!',
    ],
    examples: [
      { english: 'Set a gentle morning alarm to practice shadowing for ten minutes.', vietnamese: 'Đặt chuông báo thức nhẹ buổi sáng để luyện nói đuổi mười phút.' },
      { english: 'Minh popped down the alley for warm soy milk and steamed buns.', vietnamese: 'Minh tạt xuống ngõ mua sữa đậu nành ấm và bánh bao.' },
      { english: 'Clean microfiber cloths are meant for wiping camera lenses cleanly.', vietnamese: 'Khăn sợi nhỏ sạch dùng để lau ống kính máy ảnh cho trong.' },
      { english: 'We took the quiet back stairs in order not to disturb exams.', vietnamese: 'Chúng mình đi cầu thang sau yên ắng để không làm phiền giờ thi.' },
      { english: 'She saved half her allowance to buy a sturdy bamboo flute.', vietnamese: 'Cô ấy tiết kiệm nửa tiền tiêu vặt để mua một cây sáo trúc bền.' },
    ],
    commonMistakes: [
      { wrong: 'I opened all windows for getting fresh mountain breeze.', right: 'I opened all windows to get fresh mountain breeze.', why: 'Human action purpose takes infinitive "to + V1", not "for + V-ing".' },
      { wrong: 'She brought warm boots for climb rocky hills.', right: 'She brought warm boots to climb rocky hills.', why: 'Never follow preposition "for" directly with bare infinitive V1.' },
    ],
    comparisons: [
      { structure: 'to V1 (Action) vs. for Noun', difference: 'Before a verb phrase use "to"; before a plain noun use "for".', example: 'Go to buy lunch vs. Go for lunch.' },
    ],
    speakingTip: 'Answer "Why are you learning English?" cleanly right away: "To boost my career options and travel comfortably!"',
    writingTip: 'Upgrade simple "to" occasionally with formal "in order to" or "so as not to" in IELTS Task 2 essays.',
    reviewSummary: 'Person goal + Verb -> (in order) to + V1; Purpose + Noun -> for + Noun; Tool function -> for + V-ing.',
    quiz: [
      gEx({ id: 'qa2-22-1', topicId: 'gram-a2-22-purpose-to-vs-for', type: 'multiple_choice', instruction: 'Select the right goal structure.', prompt: 'She keeps a pocket notebook inside her bag ___ record crisp natural idioms daily.', options: ['for', 'for to', 'to', 'for recording'], correctAnswer: 'to', explanation: 'Stating a person’s reason/purpose with a verb requires infinitive "to" ("to record").', explanationVi: 'Chỉ mục đích hành động của con người với động từ luôn dùng "to V1" ("to record").', difficulty: 1 }),
      gEx({ id: 'qa2-22-2', topicId: 'gram-a2-22-purpose-to-vs-for', type: 'fill_blank', instruction: 'Use the right function preposition.', prompt: 'Remember, this wooden sieve is only ___ draining tea leaves, not boiling oil.', correctAnswer: 'for', explanation: 'Describing a tool or object’s design function uses "for + V-ing".', explanationVi: 'Miêu tả công dụng chức năng của đồ vật ("dùng để lọc...") dùng "for + V-ing".', difficulty: 2 }),
      gEx({ id: 'qa2-22-3', topicId: 'gram-a2-22-purpose-to-vs-for', type: 'error_correction', instruction: 'Correct the purpose clause.', prompt: 'Rewrite accurately: "Let’s stop at that riverside stall for drink cool sugar cane juice."', correctAnswer: 'Let’s stop at that riverside stall to drink cool sugar cane juice.', acceptableAnswers: ['Let’s stop at that riverside stall for cool sugar cane juice.'], explanation: 'Before verb "drink", replace *"for"* with infinitive "to drink" (or drop "drink" to use "for + noun").', explanationVi: 'Trước động từ ("drink") phải dùng mục đích "to drink", không dùng "for drink".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-23-polite-requests-mind',
    cefrLevel: 'A2',
    title: 'Polite Requests & Permission (Could / May / Would you mind + V-ing)',
    summary: 'Sound effortlessly courteous when asking favors, borrowing items, or checking if an action bothers others.',
    summaryVi: 'Cách nhờ vả và xin phép lịch sự tự nhiên: Can/Could/May I..., Would you mind + V-ing / if I + V2.',
    objectives: [
      'Rank politeness levels smoothly: Can -> Could -> Would you mind...?',
      'Match "Would you mind + V-ING?" (asking listener) vs. "Would you mind if I + V2?" (asking permission).',
      'Answer "Do you mind...?" cleanly with "Not at all / No, go ahead!" (= YES, it’s OK!).',
    ],
    detailedExplanation:
      'Saying simply "Open the window" feels abrupt to strangers. Soften requests upward: "Could you pass the salt?" fits friends; "Could I possibly..." or "Would you mind opening the window?" shines with strangers, bosses, and hotel staff. Mind TWO traps with "mind": (1) Asking someone to do something uses "V-ING" ("Would you mind turning down the music?"); (2) "Do you mind?" literally means "Does this annoy you?", so saying "No, not at all!" actually says YES—feel free!',
    structures: [
      { label: 'Ask Favor (Listener)', formula: 'Could you + V1...? | Would you mind + V-ing...?', example: 'Would you mind repeating that platform number?' },
      { label: 'Ask Permission (Speaker)', formula: 'May I / Could I + V1...? | Would you mind if I + V2?', example: 'Would you mind if I opened that window?' },
      { label: 'Friendly Approval Reply', formula: 'Sure! / No problem! / Not at all! (after "mind")', example: 'Do you mind if I sit here? — Not at all, go right ahead!' },
    ],
    usageRules: [
      'NEVER answer "Could I borrow your pen?" with *"Yes, you could"* — say "Yes, of course!" or "Sure, here you go!".',
      'Never use *"May you..."* for asking favors (*"May you open the door?"* is wrong! "May" only pairs with "I / we" for permission: "May I open...?").',
    ],
    exceptions: [
      '"Would you mind NOT slamming the screen door?" tacks "not" cleanly right before V-ing!',
    ],
    examples: [
      { english: 'Excuse me, could you tell me where the coastal bus stops?', vietnamese: 'Xin lỗi, bạn có thể cho mình biết xe buýt ven biển dừng ở đâu không?' },
      { english: 'Would you mind holding the lift door for five seconds?', vietnamese: 'Bạn phiền giữ giúp cửa thang máy năm giây được không?' },
      { english: 'May I borrow a black pen cleanly to sign the guestbook?', vietnamese: 'Tôi có thể mượn chiếc bút đen ký sổ lưu niệm được không ạ?' },
      { english: 'Do you mind if I turn the bright balcony light off?', vietnamese: 'Bạn có phiền nếu mình tắt bóng đèn ban công chói không?' },
      { english: 'Not at all—please feel free to rest in the shaded chair!', vietnamese: 'Chẳng phiền chút nào đâu—cứ tự nhiên ngồi nghỉ ở chiếc ghế râm mát nhé!' },
    ],
    commonMistakes: [
      { wrong: 'Would you mind to turn down your speaker a little?', right: 'Would you mind turning down your speaker a little?', why: 'Verb "mind" strictly takes gerund "-ing" ("turning"), never "to V1".' },
      { wrong: 'May you please pass me the pepper jar?', right: 'Could you please pass me the pepper jar?', why: '"May" asks permission ("May I..."), while "Could/Would you..." asks someone else to act.' },
    ],
    comparisons: [
      { structure: 'Do you mind if I V1? vs. Would you mind if I V2?', difference: 'Both ask polite permission; "Would" feels slightly warmer by shifting the verb to Past Simple ("if I sat").', example: 'Do you mind if I sit? vs. Would you mind if I sat?' },
    ],
    speakingTip: 'Match reply carefully: if someone asks "Would you mind moving your bag?" and you want to help, smile and say "No, not at all — here you go!" (avoid saying "Yes!" blindly!).',
    writingTip: 'In formal customer or academic emails, write "I would be grateful if you could..." or "Would it be possible to...".',
    reviewSummary: 'Favors -> Could you V1 / Would you mind V-ing; Permission -> May I V1 / Would you mind if I V2; Reply to mind -> Not at all!',
    quiz: [
      gEx({ id: 'qa2-23-1', topicId: 'gram-a2-23-polite-requests-mind', type: 'multiple_choice', instruction: 'Pick the natural polite favor phrasing.', prompt: 'Excuse me, would you mind ___ me a crisp glass of water?', options: ['bring', 'to bring', 'bringing', 'brought'], correctAnswer: 'bringing', explanation: '"Would you mind..." strictly takes gerund "-ing": "bringing".', explanationVi: 'Cụm nhờ lịch sự "Would you mind..." luôn đi với động từ đuôi "-ing".', difficulty: 1 }),
      gEx({ id: 'qa2-23-2', topicId: 'gram-a2-23-polite-requests-mind', type: 'fill_blank', instruction: 'Select the accurate permission opener.', prompt: '___ I take a quick seat beside the window if nobody sits here?', correctAnswer: 'May', acceptableAnswers: ['Can', 'Could'], explanation: 'Seeking formal permission for "I" takes "May I..." or "Could I...".', explanationVi: 'Xin phép ai đó một cách lịch sự dùng "May I" hoặc "Could I".', difficulty: 1 }),
      gEx({ id: 'qa2-23-3', topicId: 'gram-a2-23-polite-requests-mind', type: 'error_correction', instruction: 'Fix the mistaken "May you" request.', prompt: 'Rewrite accurately: "May you speak a bit slower, please?"', correctAnswer: 'Could you speak a bit slower, please?', acceptableAnswers: ['Would you speak a bit slower, please?'], explanation: 'Never pair "May" with "you" to request favors; use "Could you" or "Would you".', explanationVi: 'Không dùng "May you..." để nhờ người khác; dùng "Could you" hoặc "Would you".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-24-sensory-verbs-look-like',
    cefrLevel: 'A2',
    title: 'Sensory Verbs (look / sound / smell / taste / feel) + Adj vs. Like + Noun',
    summary: 'Describe appearances, flavors, textures, and sounds naturally without inserting false *"like"* before adjectives.',
    summaryVi: 'Cách dùng động từ giác quan (look, sound, taste, smell, feel): cộng trực tiếp TÍNH TỪ, chỉ thêm "like" trước DANH TỪ.',
    objectives: [
      'Connect sensory verbs straight to ADJECTIVES without "like" ("You look cheerful", "That tastes sour").',
      'Add "like" ONLY before nouns or noun phrases ("looks like marble", "sounds like a bell").',
      'Also apply "like" before short weather/situation nouns ("It looks like rain").',
    ],
    detailedExplanation:
      'Five sensory linking verbs—LOOK, SOUND, SMELL, TASTE, FEEL—connect the subject to a description. The syntax rule is crystal clear: if the next word is an ADJECTIVE ("fresh, tired, delicious, soft, strange"), use ZERO preposition ("That jasmine tea smells wonderful!"). Only insert "like" when comparing the subject directly to a NOUN ("These rice cakes taste like coconut", "You sound like my aunt!").',
    structures: [
      { label: 'Verb + Adjective', formula: 'look / sound / taste / smell / feel + Adjective', example: 'Morning mountain air smells crisp and feels cool.' },
      { label: 'Verb + LIKE + Noun', formula: 'look / sound / taste / smell / feel + LIKE + Noun', example: 'That smooth cloud looks like a sleeping whale!' },
      { label: 'Impersonal Clause', formula: 'It looks / sounds like / as if + Clause', example: 'Hold on—it sounds like everyone arrived early!' },
    ],
    usageRules: [
      'Do NOT say *"tastes deliciously"* or *"smells sweetly"* — sensory verbs are linking verbs requiring ADJECTIVES ("delicious, sweet"), not "-ly" adverbs!',
      'Exception: "well" works after "feel / look" ONLY when referring to physical health ("Grandpa looks very well after his fever").',
    ],
    exceptions: [
      'Notice "seem / appear" behave similarly with adjectives ("seems fair"), yet replace "like" in formal writing with "as though / to be".',
    ],
    examples: [
      { english: 'After sleeping nine hours straight, Lan looks completely refreshed.', vietnamese: 'Sau khi ngủ liền chín tiếng, Lan trông tỉnh táo sảng khoái hẳn.' },
      { english: 'Hold on—why does this crispy roasted bean snack taste like chocolate?', vietnamese: 'Ơ, sao món hạt rang giòn này lại có vị giống sô-cô-la thế nhỉ?' },
      { english: 'The bamboo flute sounds surprisingly gentle across evening water.', vietnamese: 'Tiếng sáo trúc vang lên êm ái lạ thường trên mặt nước chiều.' },
      { english: 'Soft brushed cotton feels wonderfully warm on chilly dawns.', vietnamese: 'Vải cotton chải mềm sờ rất ấm áp vào những sáng se lạnh.' },
      { english: 'Dark heavy clouds rolling east definitely look like summer rain.', vietnamese: 'Đám mây đen nặng trĩu kéo từ phía đông trông đúng kiểu sắp mưa rào.' },
    ],
    commonMistakes: [
      { wrong: 'Your grandma’s lotus soup smells like delicious!', right: 'Your grandma’s lotus soup smells delicious!', why: 'Before adjective "delicious", drop "like".' },
      { wrong: 'This plan sounds wonderfully to everyone here.', right: 'This plan sounds wonderful to everyone here.', why: 'Linking verb "sound" selects adjective "wonderful", never adverb "wonderfully".' },
    ],
    comparisons: [
      { structure: 'taste sweet vs. taste like honey', difference: 'Adjective "sweet" describes quality directly; "like honey" compares to a noun.', example: 'Looks shiny vs. Looks like polished jade.' },
    ],
    speakingTip: 'React enthusiastically in chats using "That sounds great / That looks cozy / Sounds like a fun plan!" — instant natural fluency.',
    writingTip: 'Use sensory verbs selectively to paint vivid travel and food memories in letters and narratives.',
    reviewSummary: 'Sensory verb + ADJ (NO "like", NO "-ly"); Sensory verb + LIKE + NOUN.',
    quiz: [
      gEx({ id: 'qa2-24-1', topicId: 'gram-a2-24-sensory-verbs-look-like', type: 'multiple_choice', instruction: 'Choose adjective vs. like + noun.', prompt: 'Freshly brewed mint tea ___ so cooling on humid summer afternoons.', options: ['tastes like', 'tastes', 'is tasting like', 'looks like'], correctAnswer: 'tastes', explanation: 'Before bare adjective "so cooling", use linking verb "tastes" without "like".', explanationVi: 'Trước tính từ ("so cooling") chỉ dùng "tastes", không chèn chữ "like".', difficulty: 1 }),
      gEx({ id: 'qa2-24-2', topicId: 'gram-a2-24-sensory-verbs-look-like', type: 'fill_blank', instruction: 'Insert the comparison preposition before a noun.', prompt: 'Those layered limestone pillars almost look ___ ancient castle towers!', correctAnswer: 'like', explanation: 'Comparing to a noun phrase ("ancient castle towers") requires "like".', explanationVi: 'So sánh giống với một danh từ ("những tòa tháp cổ") phải thêm "like".', difficulty: 1 }),
      gEx({ id: 'qa2-24-3', topicId: 'gram-a2-24-sensory-verbs-look-like', type: 'error_correction', instruction: 'Fix the adverb error.', prompt: 'Rewrite accurately: "The calm evening sky looks cleanly and deeply peaceful."', correctAnswer: 'The calm evening sky looks clean and deeply peaceful.', explanation: 'Sensory linking verb "looks" requires bare adjective "clean" (better: "clear"), not adverb "cleanly".', explanationVi: 'Sau động từ nối "looks" phải dùng tính từ "clean / clear", không dùng trạng từ đuôi "-ly".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-25-both-either-neither',
    cefrLevel: 'A2',
    title: 'Dual Quantifiers (both / either / neither) — Pairs of Two',
    summary: 'Compare and choose cleanly between two specific options using the right verb agreement.',
    summaryVi: 'Bộ ba từ định lượng cho CẶP 2 ĐỐI TƯỢNG: both (cả hai), either (một trong hai), neither (không cái nào trong hai).',
    objectives: [
      'Use "both / either / neither" strictly for TWO items (vs. "all / any / none" for 3+).',
      'Apply singular nouns + singular verbs after bare "either + N" / "neither + N", vs. plural nouns after "either of / neither of / both".',
      'Combine pairs fluently using "both A and B", "either A or B", and "neither A nor B".',
    ],
    detailedExplanation:
      'Whenever exactly TWO choices sit in front of you, switch from "all/none" to "both, either, neither". "Both" always equals two and takes PLURAL nouns & verbs ("Both windows are open"). "Either" means one OR the other, and "Neither" means NOT ONE and NOT the other; when standing directly before a noun, keep that noun SINGULAR ("Neither bus stops here", NEVER *"Neither buses"*!). Adding "of the + plural" flips the noun plural ("Neither of the buses stops/stop here").',
    structures: [
      { label: 'Bare Quantifier + Noun', formula: 'BOTH + plural N (+ are) | EITHER / NEITHER + SINGULAR N (+ is)', example: 'Both cafés look busy. / Neither seat is free.' },
      { label: 'With "of + determiner"', formula: 'both / either / neither + OF + the/these/my + PLURAL Noun', example: 'Neither of those umbrellas belongs to me.' },
      { label: 'Paired Correlatives', formula: 'both A and B | either A or B | neither A nor B', example: 'Either Minh or Lan knows the locker code.' },
    ],
    usageRules: [
      'NEVER write *"both of doesn’t work"* -> to negate BOTH, use "NEITHER" ("Neither of them works")!',
      'When joining subjects with "neither A nor B", match the verb to the SECOND item B ("Neither Lan nor her friends ARE ready").',
    ],
    exceptions: [
      'In casual speech, "Neither of my keys work" pluralizes comfortably, yet stick to singular verb "Neither of my keys works" in grammar tests!',
    ],
    examples: [
      { english: 'Hold heavy pots steadily with both hands when draining water.', vietnamese: 'Giữ chắc nồi nặng bằng cả hai tay khi chắt nước nhé.' },
      { english: 'You can pick either bicycle—both tires were pumped fresh today.', vietnamese: 'Bạn chọn chiếc xe nào trong hai chiếc đều được—cả hai đều mới bơm căng sáng nay.' },
      { english: 'Neither trail reaches the summit before dark, so choose carefully.', vietnamese: 'Cả hai lối mòn đều không lên kịp đỉnh trước tối đâu, nên chọn khéo nhé.' },
      { english: 'Notice both Hoi An and Hue cherish glowing lantern traditions.', vietnamese: 'Chú ý cả Hội An lẫn Huế đều gìn giữ truyền thống đèn lồng rực rỡ.' },
      { english: 'Neither the ferry captain nor the harbor guard expected calm waves.', vietnamese: 'Cả thuyền trưởng phà lẫn bảo vệ cảng đều không ngờ sóng lại êm thế.' },
    ],
    commonMistakes: [
      { wrong: 'Both of these two pens don’t write smoothly.', right: 'Neither of these two pens writes smoothly.', why: 'Negating two choices uses "Neither of...", never *"Both ... not"*.' },
      { wrong: 'Neither paths looked dry after afternoon drizzle.', right: 'Neither path looked dry after afternoon drizzle.', why: 'Without "of", "neither" sits right before a SINGULAR countable noun ("path").' },
    ],
    comparisons: [
      { structure: 'both/either/neither (2) vs. all/any/none (3+)', difference: 'Strictly count items first: 2 options -> dual set; 3+ options -> group set.', example: 'Neither of my two parents vs. None of my five cousins.' },
    ],
    speakingTip: 'In quick café decisions ("Tea or coffee?"), answer crisply: "Either is fine!" or "Both sound lovely, let’s pick tea first."',
    writingTip: 'Contrast two urban policies gracefully using "Neither proposal solves..." or "Both approaches offer...".',
    reviewSummary: 'Strictly for 2: both + plural; bare either/neither + singular noun; use "neither" instead of *"both not"*.',
    quiz: [
      gEx({ id: 'qa2-25-1', topicId: 'gram-a2-25-both-either-neither', type: 'multiple_choice', instruction: 'Pick the natural negative dual phrase.', prompt: 'I tried both orange keycards twice, yet ___ of them unlocked the back gate.', options: ['both', 'none', 'neither', 'either'], correctAnswer: 'neither', explanation: 'Negating both of two items takes "neither" ("none" is for 3+).', explanationVi: 'Phủ định hoàn toàn cả 2 lựa chọn dùng "neither" ("none" dành cho từ 3 trở lên).', difficulty: 2 }),
      gEx({ id: 'qa2-25-2', topicId: 'gram-a2-25-both-either-neither', type: 'fill_blank', instruction: 'Complete the paired negative conjunction.', prompt: 'Neither the bus schedule ___ the harbor poster listed Sunday departures.', correctAnswer: 'nor', explanation: '"Neither" strictly pairs with "nor" (never "or").', explanationVi: 'Cặp liên từ song hành chuẩn luôn là "neither ... nor ...".', difficulty: 1 }),
      gEx({ id: 'qa2-25-3', topicId: 'gram-a2-25-both-either-neither', type: 'error_correction', instruction: 'Fix noun number after bare either.', prompt: 'Rewrite accurately: "Can we sit on either benches near the river wall?"', correctAnswer: 'Can we sit on either bench near the river wall?', acceptableAnswers: ['Can we sit on either of the benches near the river wall?'], explanation: 'Bare "either" without "of" modifies a singular countable noun ("either bench").', explanationVi: 'Sau "either" đứng trực tiếp (không có "of") phải dùng danh từ số ít "bench".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a2-26-indirect-questions-intro',
    cefrLevel: 'A2',
    title: 'Polite Indirect Questions (Could you tell me where... / Do you know if...)',
    summary: 'Ask strangers polite questions smoothly by dropping "do/does/did" inversion inside the second half.',
    summaryVi: 'Câu hỏi gián tiếp lịch sự (Could you tell me..., Do you know...): trả vế sau về trật tự xuôi Chủ ngữ + Động từ.',
    objectives: [
      'Remove helping verbs "do/does/did" and keep natural Subject + Verb word order inside indirect clauses.',
      'Flip "Where IS the station?" smoothly to "Could you tell me where the station IS?".',
      'Connect Yes/No questions cleanly using "if" or "whether" ("Do you know if it opens at nine?").',
    ],
    detailedExplanation:
      'Asking strangers directly "Where is the exit?" sounds quick; adding polite openers like "Excuse me, could you tell me..." or "Do you know..." feels much warmer. Look closely at the grammar switch: the polite opener ALREADY contains the question inversion ("Could you..."), so the second part MUST flip back into ordinary Subject + Verb statement order! "Where does the tram go?" -> "Do you know where the tram GOES?" (drop "does", restore "-s"!).',
    structures: [
      { label: 'Wh- Indirect Question', formula: 'Could you tell me / Do you know + Wh- + Subject + Verb?', example: 'Do you know what time the library closes?' },
      { label: 'Indirect "To Be" Question', formula: 'Opener + Wh- + Subject + am/is/are/was?', example: 'Could you tell me where the ticket desk is?' },
      { label: 'Yes/No Indirect Question', formula: 'Opener + IF / WHETHER + Subject + Verb?', example: 'Do you know if ferries run today?' },
    ],
    usageRules: [
      'Always conjugate the verb cleanly after removing "does/did": "When DID he leave?" -> "Do you know when he LEFT?".',
      'Watch end punctuation cleanly: if the OPENER is a question ("Do you know...?"), end with "?"; if it’s a statement ("I wonder..."), end with a period "."!',
    ],
    exceptions: [
      'Notice subject-Wh questions ("Who built this?") already follow S+V order, so they remain unchanged ("Do you know who built this?").',
    ],
    examples: [
      { english: 'Excuse me, could you tell me where Platform Four is?', vietnamese: 'Xin lỗi, anh/chị có thể chỉ giúp tôi Sân ga số 4 ở đâu không ạ?' },
      { english: 'Do you happen to know when the morning ferry arrives?', vietnamese: 'Bạn có tình cờ biết mấy giờ chuyến phà sáng cập bến không?' },
      { english: 'Could you let me know whether breakfast starts at six?', vietnamese: 'Bạn báo giúp mình xem bữa sáng có bắt đầu lúc sáu giờ không nhé?' },
      { english: 'I wonder why so many swallows are flying low before noon.', vietnamese: 'Mình tự hỏi sao nhiều chim én bay thấp thế trước trưa.' },
      { english: 'Nobody knows how much those restored ceramic jars cost.', vietnamese: 'Không ai biết mấy chiếc bình gốm phục chế đó giá bao nhiêu.' },
    ],
    commonMistakes: [
      { wrong: 'Could you tell me how much does this jacket cost?', right: 'Could you tell me how much this jacket costs?', why: 'Drop auxiliary "does" inside indirect questions and restore "-s" on "costs".' },
      { wrong: 'Do you know where is the quiet reading room?', right: 'Do you know where the quiet reading room is?', why: 'Place verb "is" AFTER subject "the quiet reading room".' },
    ],
    comparisons: [
      { structure: 'Direct vs. Indirect', difference: 'Direct uses Aux + S ("Where IS it?"); Indirect puts S + Verb ("...where it IS?").', example: 'What time did it end? -> Know what time it ended?' },
    ],
    speakingTip: 'Start tourist or customer questions smoothly with "Excuse me, could you tell me..." to invite warm cooperation right away.',
    writingTip: 'Replace choppy bullet questions in formal emails with neat indirect prose ("Please let us know whether the room is available").',
    reviewSummary: 'Indirect opener + Wh-/if + Subject + Verb (NO do/does/did, NO verb before subject!).',
    quiz: [
      gEx({ id: 'qa2-26-1', topicId: 'gram-a2-26-indirect-questions-intro', type: 'multiple_choice', instruction: 'Select valid indirect word order.', prompt: 'Excuse me, do you know when ___?', options: ['does the pharmacy open', 'opens the pharmacy', 'the pharmacy opens', 'is open the pharmacy'], correctAnswer: 'the pharmacy opens', explanation: 'Embedded indirect clauses drop "does" and restore S + V ("the pharmacy opens").', explanationVi: 'Mệnh đề hỏi gián tiếp bỏ "does" và giữ trật tự xuôi Chủ ngữ + Động từ ("the pharmacy opens").', difficulty: 2 }),
      gEx({ id: 'qa2-26-2', topicId: 'gram-a2-26-indirect-questions-intro', type: 'fill_blank', instruction: 'Connect a Yes/No indirect question.', prompt: 'Could you tell me ___ this bus stops near Pine Market?', correctAnswer: 'if', acceptableAnswers: ['whether'], explanation: 'Indirect Yes/No questions require conjunction "if" or "whether".', explanationVi: 'Lồng ghép câu hỏi Yes/No gián tiếp luôn dùng liên từ "if" hoặc "whether".', difficulty: 1 }),
      gEx({ id: 'qa2-26-3', topicId: 'gram-a2-26-indirect-questions-intro', type: 'error_correction', instruction: 'Restore natural word order.', prompt: 'Rewrite accurately: "Can you check why was the departure gate shifted?"', correctAnswer: 'Can you check why the departure gate was shifted?', explanation: 'Place auxiliary "was" AFTER the subject ("the departure gate") inside an indirect question.', explanationVi: 'Đưa động từ "was" về sau chủ ngữ "the departure gate" trong câu hỏi gián tiếp.', difficulty: 2 }),
    ],
  }),
];
