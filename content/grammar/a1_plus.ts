import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const A1_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-a1-09-demonstratives',
    cefrLevel: 'A1',
    title: 'Demonstratives (this / that / these / those) — Distance & Number',
    summary: 'Point accurately to near vs. far and singular vs. plural objects, people, and phone callers.',
    summaryVi: 'Phân biệt đại từ chỉ định theo khoảng cách (gần/xa) và số lượng (ít/nhiều): this, that, these, those.',
    objectives: [
      'Match "this/these" with nearby items and "that/those" with distant items.',
      'Select singular verbs ("is/was") for "this/that" and plural verbs ("are/were") for "these/those".',
      'Use "this" and "that" naturally when introducing people or speaking on the phone.',
    ],
    detailedExplanation:
      'English divides pointing words along two clear axes: distance (near vs. far) and number (one vs. more than one). "This" (near) and "that" (far) always govern singular verbs and singular/uncountable nouns. "These" (near) and "those" (far) always govern plural verbs and plural nouns. Time works like distance too: "this morning" feels close now, whereas "that summer" points back to the past.',
    structures: [
      { label: 'Near Singular', formula: 'this + singular/uncountable noun + is', example: 'This notebook is mine. This juice tastes fresh.' },
      { label: 'Far Singular', formula: 'that + singular/uncountable noun + is', example: 'Look at that tall bridge across the bay!' },
      { label: 'Near / Far Plural', formula: 'these / those + plural noun + are', example: 'These mangoes are sweet; those green ones are sour.' },
    ],
    usageRules: [
      'Use "this is" on phone calls to identify yourself ("Hello, this is Linh speaking") and "Is that...?" to ask who is on the line.',
      'After a question like "Are these yours?", answer with "it/they" ("Yes, they are") rather than repeating "these".',
    ],
    exceptions: [
      'Even physically close time can use "that" when already finished earlier today ("I missed that early bus").',
    ],
    examples: [
      { english: 'This backpack belongs beside the front bench.', vietnamese: 'Chiếc ba lô này thuộc về chỗ bên ghế đầu.' },
      { english: 'These green apples cost forty thousand dong per kilo.', vietnamese: 'Mấy quả táo xanh này giá bốn mươi nghìn đồng một cân.' },
      { english: 'Who lives in that white house near the hill?', vietnamese: 'Ai sống trong ngôi nhà trắng đằng kia gần ngọn đồi thế?' },
      { english: 'Those lanterns across the river glow warmly tonight.', vietnamese: 'Những chiếc đèn lồng bên kia sông tối nay sáng ấm áp thật.' },
      { english: 'Hi Aunt Hoa, this is Nam calling from Can Tho.', vietnamese: 'Chào cô Hoa, cháu là Nam đang gọi từ Cần Thơ ạ.' },
    ],
    commonMistakes: [
      { wrong: 'This shoes are very comfortable.', right: 'These shoes are very comfortable.', why: 'Plural noun "shoes" takes plural "these", not singular "this".' },
      { wrong: 'That mountains looks high.', right: 'Those mountains look high.', why: 'Plural distant nouns require "those" and plural verb "look".' },
    ],
    comparisons: [
      { structure: 'this/these vs. that/those', difference: '"This/these" sits close in space or present time; "that/those" sits farther away or past.', example: 'This week is busy vs. That winter was cold.' },
    ],
    speakingTip: 'Link words smoothly when speaking: "these_apples" and "those_hours" glide directly from /z/ into the opening vowel.',
    writingTip: 'When referring back to an entire idea in the previous sentence, write "This shows..." or "That explains...".',
    reviewSummary: 'Near = this (1) / these (2+); Far = that (1) / those (2+). Match nouns and verbs cleanly.',
    quiz: [
      gEx({ id: 'qa1-09-1', topicId: 'gram-a1-09-demonstratives', type: 'multiple_choice', instruction: 'Choose the right demonstrative.', prompt: 'Can you carry ___ heavy boxes near the stairs over there?', options: ['this', 'these', 'that', 'those'], correctAnswer: 'those', explanation: 'Plural "boxes" plus distant cue "over there" needs "those".', explanationVi: 'Danh từ số nhiều ở xa ("over there") dùng "those".', difficulty: 1 }),
      gEx({ id: 'qa1-09-2', topicId: 'gram-a1-09-demonstratives', type: 'fill_blank', instruction: 'Complete the phone greeting.', prompt: 'Hello, ___ is Minh speaking. May I speak with Ms. Lan?', correctAnswer: 'this', acceptableAnswers: ['This'], explanation: 'Speakers introduce themselves on the phone using "this is...".', explanationVi: 'Khi tự giới thiệu tên mình qua điện thoại, tiếng Anh dùng "this is...".', difficulty: 1 }),
      gEx({ id: 'qa1-09-3', topicId: 'gram-a1-09-demonstratives', type: 'error_correction', instruction: 'Fix the demonstrative agreement.', prompt: 'Rewrite accurately: "This flowers smell wonderfully fresh."', correctAnswer: 'These flowers smell wonderfully fresh.', explanation: 'Plural noun "flowers" requires plural "These".', explanationVi: 'Danh từ số nhiều "flowers" phải dùng "These".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-10-object-possessive-pronouns',
    cefrLevel: 'A1',
    title: 'Subject, Object & Possessive Pronouns (I / me / my / mine)',
    summary: 'Distinguish who performs an action, who receives it, and how to show ownership with or without a noun.',
    summaryVi: 'Phân biệt rạch ròi đại từ chủ ngữ (I), tân ngữ (me), tính từ sở hữu (my) và đại từ sở hữu (mine).',
    objectives: [
      'Place object pronouns (me, him, her, us, them) after verbs and prepositions.',
      'Separate possessive determiners before nouns (my/her/their) from standalone possessive pronouns (mine/hers/theirs).',
      'Ask and answer "Whose...?" questions naturally.',
    ],
    detailedExplanation:
      'Every pronoun changes shape based on its sentence job. Subject forms (I, he, she, we, they) sit BEFORE main verbs. Object forms (me, him, her, us, them) sit AFTER verbs and prepositions ("help me", "wait for her"). Possessive adjectives (my, your, his, her, our, their) MUST stand before a noun ("my bag"), whereas possessive pronouns (mine, yours, his, hers, ours, theirs) replace noun + possessive completely ("This bag is mine").',
    structures: [
      { label: 'Subject / Object', formula: 'Subject + Verb + Object / Preposition + Object', example: 'She helps me; I wait for them.' },
      { label: 'Possessive Adj + Noun', formula: 'my / your / his / her / its / our / their + Noun', example: 'Their house sits near our school.' },
      { label: 'Standalone Possessive', formula: 'mine / yours / his / hers / ours / theirs (NO noun)', example: 'That blue umbrella isn’t mine—it’s hers.' },
    ],
    usageRules: [
      'Never add an apostrophe to possessive pronouns: write "hers", "ours", "yours", "theirs", and "its" (no apostrophe!).',
      'After prepositions like "for", "with", "between", "to", ALWAYS use object pronouns ("between you and me", never *"between you and I"*).',
    ],
    exceptions: [
      '"His" serves both jobs cleanly ("his coat" and "This coat is his"); "its" is rarely used standalone.',
    ],
    examples: [
      { english: 'My brother teaches me guitar chords every Sunday.', vietnamese: 'Anh trai dạy mình hợp âm ghi-ta mỗi Chủ nhật.' },
      { english: 'Is this black water bottle yours or mine?', vietnamese: 'Bình nước đen này là của bạn hay của mình thế?' },
      { english: 'Please send the updated timetable to her before noon.', vietnamese: 'Vui lòng gửi thời khóa biểu mới cho cô ấy trước trưa.' },
      { english: 'The library closed its reading terrace early during rain.', vietnamese: 'Thư viện đã đóng sân đọc ngoài trời sớm khi trời mưa.' },
      { english: 'Whose helmet sits by the door? It looks like theirs.', vietnamese: 'Mũ bảo hiểm của ai để cạnh cửa vậy? Trông giống của họ.' },
    ],
    commonMistakes: [
      { wrong: 'This notebook is my.', right: 'This notebook is mine.', why: 'Without a following noun, use standalone pronoun "mine", not "my".' },
      { wrong: 'Can you help I carry these folders?', right: 'Can you help me carry these folders?', why: 'After verb "help", switch subject "I" to object "me".' },
    ],
    comparisons: [
      { structure: 'my/her/their vs. mine/hers/theirs', difference: 'First column needs a noun after it ("my key"); second column stands alone ("It’s mine").', example: 'That is her desk. vs. That desk is hers.' },
    ],
    speakingTip: 'Practice "It’s mine / It’s hers / Give it to them" smoothly without pausing between verb and object pronoun.',
    writingTip: 'Double-check "its" (belonging to it) vs. "it’s" (it is): if replacing with "it is" fails, delete the apostrophe!',
    reviewSummary: 'Subject -> before verb; Object -> after verb/prep; Possessive Adj + Noun vs. Possessive Pronoun alone.',
    quiz: [
      gEx({ id: 'qa1-10-1', topicId: 'gram-a1-10-object-possessive-pronouns', type: 'multiple_choice', instruction: 'Pick the correct pronoun.', prompt: 'My cousin lent her raincoat to ___, so I stayed dry.', options: ['I', 'me', 'my', 'mine'], correctAnswer: 'me', explanation: 'After preposition "to", use object pronoun "me".', explanationVi: 'Sau giới từ "to" bắt buộc dùng đại từ tân ngữ "me".', difficulty: 1 }),
      gEx({ id: 'qa1-10-2', topicId: 'gram-a1-10-object-possessive-pronouns', type: 'fill_blank', instruction: 'Write the standalone possessive pronoun for "she".', prompt: 'Is this yellow scarf Mai’s? Yes, it is ___.', correctAnswer: 'hers', acceptableAnswers: ['Hers'], explanation: 'Standalone feminine possessive pronoun is "hers" (never *"her’s"*).', explanationVi: 'Đại từ sở hữu đứng một mình chỉ cô ấy là "hers" (không có dấu nháy).', difficulty: 1 }),
      gEx({ id: 'qa1-10-3', topicId: 'gram-a1-10-object-possessive-pronouns', type: 'error_correction', instruction: 'Fix the pronoun form.', prompt: 'Rewrite accurately: "Between you and I, this quiz feels easy."', correctAnswer: 'Between you and me, this quiz feels easy.', explanation: 'Preposition "Between" governs object pronoun "me".', explanationVi: 'Giới từ "Between" đòi hỏi đại từ tân ngữ "me".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-11-plural-nouns',
    cefrLevel: 'A1',
    title: 'Regular & Irregular Plural Nouns (-s / -es / -ies / Irregulars)',
    summary: 'Form and spell English plurals cleanly across regular endings and core irregular shapes.',
    summaryVi: 'Quy tắc biến đổi danh từ số nhiều hợp quy tắc (-s, -es, -ies, -ves) và các từ bất quy tắc thông dụng.',
    objectives: [
      'Apply -s, -es (after s/sh/ch/x), and -ies (consonant + y) spelling rules reliably.',
      'Master key irregular plurals like children, feet, teeth, people, men, women, and mice.',
      'Identify zero-change nouns like fish and sheep.',
    ],
    detailedExplanation:
      'Most English nouns add "-s" for two or more. Nouns ending in hissing sounds (-s, -ss, -sh, -ch, -x) add "-es" (buses, boxes, watches). Nouns ending in a consonant + "-y" change "-y" to "-ies" (cities, babies), whereas vowel + "-y" simply adds "-s" (days, keys). Finally, high-frequency everyday nouns use historic internal vowel or suffix changes without adding "-s" (person -> people, child -> children).',
    structures: [
      { label: 'Standard & Hissing', formula: 'book -> books | bus / dish / box -> buses / dishes / boxes', example: 'Three buses pass these benches hourly.' },
      { label: '-y / -f Transformations', formula: 'city -> cities | leaf / knife -> leaves / knives', example: 'Autumn leaves fell near two park benches.' },
      { label: 'Core Irregulars', formula: 'man/woman -> men/women | child -> children | tooth/foot -> teeth/feet', example: 'Ten children brushed their teeth before bed.' },
    ],
    usageRules: [
      'Never add "-s" to irregular plurals: say "children" (never *"childrens"*), "people" (never *"peoples"* for ordinary people), and "women" (never *"womans"*).',
      'Watch vowel+y nouns: "key -> keys", "boy -> boys", "toy -> toys" keep the "y" intact.',
    ],
    exceptions: [
      '"Fish" and "sheep" keep the identical spelling for singular and plural ("one sheep, five sheep").',
    ],
    examples: [
      { english: 'The kitchen shelves hold six porcelain bowls and sharp knives.', vietnamese: 'Các kệ bếp đặt sáu chiếc bát sứ và những con dao sắc.' },
      { english: 'Crowded coastal cities need quiet shady parks for children.', vietnamese: 'Các thành phố biển đông đúc cần công viên râm mát cho trẻ em.' },
      { english: 'Walk five kilometers and both feet deserve soft socks!', vietnamese: 'Đi bộ năm cây số thì cả hai bàn chân đều xứng đáng có đôi tất êm.' },
      { english: 'Thirty people joined Saturday’s morning harbor cleanup.', vietnamese: 'Ba mươi người đã tham gia buổi dọn bến cảng sáng thứ Bảy.' },
      { english: 'Three wooden boxes sit safely beside the back door.', vietnamese: 'Ba chiếc hộp gỗ đặt gọn cạnh cửa sau.' },
    ],
    commonMistakes: [
      { wrong: 'Many peoples love morning pho.', right: 'Many people love morning pho.', why: '"People" is already plural; never add "-s" here.' },
      { wrong: 'Two cute babys smiled at us.', right: 'Two cute babies smiled at us.', why: 'Consonant "b" + "y" changes to "-ies": "babies".' },
    ],
    comparisons: [
      { structure: 'Consonant + y vs. Vowel + y', difference: '"city -> cities" changes "y" to "ies", while "day -> days" keeps "y".', example: 'two countries vs. four holidays' },
    ],
    speakingTip: 'Pronounce "woman" (/ˈwʊmən/) carefully distinct from plural "women" (/ˈwɪmɪn/ — first vowel shifts to /ɪ/!).',
    writingTip: 'Proofread final "-s" on plural nouns after numbers ("three friendS", "five city -> cities").',
    reviewSummary: 'Apply -es after s/sh/ch/x, -ies after consonant+y, -ves on leaf/knife, and zero "-s" on people/children/feet.',
    quiz: [
      gEx({ id: 'qa1-11-1', topicId: 'gram-a1-11-plural-nouns', type: 'multiple_choice', instruction: 'Choose the right plural form.', prompt: 'My niece lost two baby ___ this summer.', options: ['tooth', 'tooths', 'teeth', 'teeths'], correctAnswer: 'teeth', explanation: 'Irregular plural of "tooth" is "teeth" (with no "-s").', explanationVi: 'Số nhiều bất quy tắc của "tooth" là "teeth".', difficulty: 1 }),
      gEx({ id: 'qa1-11-2', topicId: 'gram-a1-11-plural-nouns', type: 'fill_blank', instruction: 'Write the plural of "dictionary".', prompt: 'Our desk has three bilingual ___.', correctAnswer: 'dictionaries', explanation: 'Consonant "r" + "y" changes "-y" to "-ies": "dictionaries".', explanationVi: 'Kết thúc bằng phụ âm + "y" đổi thành "-ies": "dictionaries".', difficulty: 1 }),
      gEx({ id: 'qa1-11-3', topicId: 'gram-a1-11-plural-nouns', type: 'error_correction', instruction: 'Correct the plural noun.', prompt: 'Rewrite accurately: "Many childrens played soccer near the pond."', correctAnswer: 'Many children played soccer near the pond.', explanation: '"Children" is already plural and never adds "-s".', explanationVi: '"Children" đã ở dạng số nhiều nên không thêm "-s".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-12-some-any-basics',
    cefrLevel: 'A1',
    title: 'Some vs. Any — Statements, Questions & Polite Offers',
    summary: 'Select "some" or "any" accurately across affirmative sentences, negatives, questions, and polite hospitality offers.',
    summaryVi: 'Cách dùng chuẩn xác "some" và "any" trong câu khẳng định, phủ định, nghi vấn và lời mời lịch sự.',
    objectives: [
      'Use "some" in affirmative plural/uncountable sentences and "any" in negatives and general questions.',
      'Use "some" inside polite offers and requests when expecting "Yes" ("Would you like some tea?").',
      'Recognize zero singular countable use with bare "some/any" ("a banana", not *"some banana"*).',
    ],
    detailedExplanation:
      'English uses "some" and "any" before plural countable nouns ("some apples") and uncountable nouns ("some water"). Affirmative statements choose "some". Negative sentences ("don’t have") and open questions ("Do you have...?") generally choose "any". However, polite hospitality offers and requests switch back to "some" because they invite a warm yes ("Could I borrow some paper?").',
    structures: [
      { label: 'Affirmative (+)', formula: 'S + verb + some + plural / uncountable noun', example: 'There is some fresh mint on the plate.' },
      { label: 'Negative (-) & Open (?)', formula: 'not ... any / Do you have any ...?', example: 'We don’t have any sugar left. Have you got any pens?' },
      { label: 'Polite Offer / Request (?)', formula: 'Would you like / Can I have + some ...?', example: 'Would you like some warm ginger tea?' },
    ],
    usageRules: [
      'Always keep countable nouns plural after "some / any" ("some books", never *"some book"* when meaning unspecified quantity).',
      'Remember negative words like "never" or "without" already create negative force requiring "any" ("without any trouble").',
    ],
    exceptions: [
      'In affirmative clauses, "any" can mean "it doesn’t matter which one" ("Choose any seat you like").',
    ],
    examples: [
      { english: 'We bought some crisp vegetables and noodles for dinner.', vietnamese: 'Chúng tôi mua ít rau tươi và mì cho bữa tối.' },
      { english: 'Sorry, there aren’t any free seats by the window.', vietnamese: 'Xin lỗi, chẳng còn ghế trống nào cạnh cửa sổ nữa cả.' },
      { english: 'Do you need any stamps before walking to the post office?', vietnamese: 'Bạn có cần tem thư nào trước khi đi bộ ra bưu điện không?' },
      { english: 'Would you like some iced lemon water after your run?', vietnamese: 'Bạn uống chút nước chanh đá sau khi chạy bộ không?' },
      { english: 'May I have some blank paper for practice notes?', vietnamese: 'Cho mình xin ít giấy trắng để ghi chú luyện tập được không?' },
    ],
    commonMistakes: [
      { wrong: 'I don’t have some coins in my pocket.', right: 'I don’t have any coins in my pocket.', why: 'Negative verbs ("don’t have") pair with "any", not "some".' },
      { wrong: 'Would you like any coffee?', right: 'Would you like some coffee?', why: 'Polite hospitable offers use "some", not "any".' },
    ],
    comparisons: [
      { structure: 'Do you have any...? vs. Would you like some...?', difference: 'General information checks use "any"; polite offers/requests use "some".', example: 'Do you have any tea? vs. Would you like some tea?' },
    ],
    speakingTip: 'Link "some_ice", "any_ideas", and "some_eggs" smoothly cleanly without stopping between words.',
    writingTip: 'Use "some" for moderate quantity in emails rather than repetitive "a lot of" everywhere.',
    reviewSummary: 'Some -> affirmative & polite offers/requests; Any -> negatives & standard questions.',
    quiz: [
      gEx({ id: 'qa1-12-1', topicId: 'gram-a1-12-some-any-basics', type: 'multiple_choice', instruction: 'Pick the natural polite offer.', prompt: 'You look warm—would you like ___ fresh coconut water?', options: ['any', 'some', 'a', 'many'], correctAnswer: 'some', explanation: 'Offers beginning "Would you like...?" use "some".', explanationVi: 'Lời mời lịch sự ("Would you like...?") luôn dùng "some".', difficulty: 1 }),
      gEx({ id: 'qa1-12-2', topicId: 'gram-a1-12-some-any-basics', type: 'fill_blank', instruction: 'Complete the negative sentence.', prompt: 'I checked my backpack, and there aren’t ___ paperclips inside.', correctAnswer: 'any', explanation: 'Negative "aren’t" requires "any".', explanationVi: 'Câu phủ định ("aren’t") dùng "any".', difficulty: 1 }),
      gEx({ id: 'qa1-12-3', topicId: 'gram-a1-12-some-any-basics', type: 'error_correction', instruction: 'Fix the quantifier.', prompt: 'Rewrite accurately: "She didn’t bring some umbrella today."', correctAnswer: 'She didn’t bring an umbrella today.', acceptableAnswers: ['She didn’t bring any umbrellas today.'], explanation: 'Singular countable "umbrella" takes "an" in negative statements (or "any umbrellas").', explanationVi: 'Danh từ đếm được số ít dùng "an umbrella" (hoặc "any umbrellas") trong câu phủ định.', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-13-possessive-s-and-of',
    cefrLevel: 'A1',
    title: 'Possessive Forms (’s / s’ / of) — People vs. Things',
    summary: 'Show ownership naturally using apostrophe-s for people and animals, vs. "of" for objects and places.',
    summaryVi: 'Cách diễn đạt sở hữu bằng ’s / s’ cho người, con vật và cấu trúc "of" cho đồ vật, địa điểm.',
    objectives: [
      'Attach ’s cleanly to singular nouns ("Minh’s desk", "the child’s toy") and irregular plurals ("children’s books").',
      'Place only a trailing apostrophe (’) after regular -s plurals ("my parents’ car").',
      'Choose "the ... of ..." smoothly for inanimate objects ("the roof of the building").',
    ],
    detailedExplanation:
      'In English, people’s belongings put the owner FIRST with apostrophe-s: "Lan’s backpack" (never *"the backpack of Lan"*). When two or more owners end in "-s", place the apostrophe AFTER "-s": "the students’ lockers". For non-living things like furniture, buildings, or parts of an object, use "of" ("the cover of the book", "the door of the van").',
    structures: [
      { label: 'Singular Owner', formula: 'Person / Animal + ’s + Thing', example: 'Nam’s laptop rests on the desk. The cat’s bowl sits here.' },
      { label: 'Regular Plural Owner', formula: 'Plural Noun ending in -s + ’ + Thing', example: 'The teachers’ lounge sits upstairs.' },
      { label: 'Inanimate Objects', formula: 'Part / Feature + of + the + Object', example: 'The color of the wall looks peaceful.' },
    ],
    usageRules: [
      'Irregular plurals without "-s" ("children, women, people") add full ’s: "children’s corner".',
      'Shared ownership puts ’s only on the second name ("Hoa and Minh’s café").',
    ],
    exceptions: [
      'Time expressions also enjoy ’s naturally: "today’s news", "tomorrow’s schedule", "a ten minutes’ walk".',
    ],
    examples: [
      { english: 'Have you seen Lan’s green notebook anywhere nearby?', vietnamese: 'Bạn có thấy quyển vở xanh của Lan ở gần đây không?' },
      { english: 'My grandparents’ garden grows sweet red guavas.', vietnamese: 'Khu vườn của ông bà ngoại mình trồng nhiều ổi đỏ ngọt lắm.' },
      { english: 'Please wash the lid of the rice cooker after dinner.', vietnamese: 'Nhờ bạn rửa nắp nồi cơm điện sau bữa tối nhé.' },
      { english: 'The children’s reading corner opens at nine sharp.', vietnamese: 'Góc đọc sách thiếu nhi mở cửa lúc chín giờ đúng.' },
      { english: 'Today’s weather feels brisker than yesterday’s sunshine.', vietnamese: 'Thời tiết hôm nay mát mẻ hơn nắng hôm qua nhiều.' },
    ],
    commonMistakes: [
      { wrong: 'I visited the house of my friend yesterday.', right: 'I visited my friend’s house yesterday.', why: 'People owners almost always use ’s before the noun.' },
      { wrong: 'These are the students’s lockers.', right: 'These are the students’ lockers.', why: 'Regular plural nouns ending in "-s" add ONLY an apostrophe (students’).' },
    ],
    comparisons: [
      { structure: 'it’s vs. ’s', difference: '"Lan’s jacket" = possession; "Lan’s tired" = contraction of "is".', example: 'Minh’s phone (owned) vs. Minh’s coming (is coming).' },
    ],
    speakingTip: 'Keep final /s/ or /z/ clear on names ("Minh’s bag", "Linh’s desk") so listeners catch ownership immediately.',
    writingTip: 'Never double up with *"students’s"* — check whether one student (student’s) or several students (students’) own the noun.',
    reviewSummary: 'People/animals -> Owner’s thing (singular ’s, regular plural s’); Objects -> the part of the thing.',
    quiz: [
      gEx({ id: 'qa1-13-1', topicId: 'gram-a1-13-possessive-s-and-of', type: 'multiple_choice', instruction: 'Select the accurate plural possessive.', prompt: 'Wait quietly outside the ___ office on floor two.', options: ['teacher’s', 'teachers', 'teachers’', 'teachers’s'], correctAnswer: 'teachers’', explanation: 'Shared office of multiple teachers ends with s + apostrophe: "teachers’".', explanationVi: 'Văn phòng chung của nhiều giáo viên dùng sở hữu số nhiều "teachers’".', difficulty: 1 }),
      gEx({ id: 'qa1-13-2', topicId: 'gram-a1-13-possessive-s-and-of', type: 'fill_blank', instruction: 'Complete with the possessive form of "Nam".', prompt: 'Where did you put ___ umbrella?', correctAnswer: 'Nam’s', acceptableAnswers: ['Nam\'s'], explanation: 'Singular proper name adds ’s: "Nam’s".', explanationVi: 'Tên riêng số ít thêm ’s để chỉ sở hữu: "Nam’s".', difficulty: 1 }),
      gEx({ id: 'qa1-13-3', topicId: 'gram-a1-13-possessive-s-and-of', type: 'error_correction', instruction: 'Correct the possessive phrasing.', prompt: 'Rewrite accurately: "Look at the leg’s table before moving it."', correctAnswer: 'Look at the leg of the table before moving it.', explanation: 'Inanimate objects normally express parts with "of": "the leg of the table".', explanationVi: 'Bộ phận của đồ vật vô tri ("chân bàn") dùng "the leg of the table".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-14-frequency-adverbs',
    cefrLevel: 'A1',
    title: 'Adverbs of Frequency & Sentence Position (always -> never)',
    summary: 'Place always, usually, often, sometimes, rarely, and never in the exact natural English slot.',
    summaryVi: 'Vị trí chuẩn của trạng từ chỉ tần suất (always, usually, often, sometimes, rarely, never) trong câu.',
    objectives: [
      'Rank frequency adverbs accurately from 100% (always) to 0% (never).',
      'Place frequency adverbs BEFORE ordinary verbs ("I always walk") and AFTER "to be" ("She is always calm").',
      'Avoid stacking negative "not" with "never".',
    ],
    detailedExplanation:
      'English frequency adverbs follow two simple anchor rules. With "am / is / are", the adverb sits RIGHT AFTER "be" ("The morning train is always punctual"). With all ordinary action verbs ("walk, study, cook"), the adverb sits RIGHT BEFORE the main verb ("We usually cook at six"). If there is a helping verb ("don’t, can, will"), place the adverb between helper and main verb ("I don’t often eat sweets").',
    structures: [
      { label: 'With Verb To Be', formula: 'Subject + am/is/are + Frequency Adverb', example: 'Buses are rarely late at dawn.' },
      { label: 'With Ordinary Verbs', formula: 'Subject + Frequency Adverb + Main Verb', example: 'Lan often reviews twenty flashcards.' },
      { label: 'Frequency Expressions', formula: 'Clause + every day / twice a week / on Sundays', example: 'We play badminton twice a week.' },
    ],
    usageRules: [
      'Multi-word time phrases ("every morning", "once a month", "three times a week") sit at the END of the clause, not before the verb.',
      '"Never" carries full negative force, so keep positive verbs: say "She never drinks soda", NEVER *"She doesn’t never"*!',
    ],
    exceptions: [
      '"Sometimes" and "usually" can also open a sentence comfortably for gentle focus ("Sometimes, we cycle along the dike").',
    ],
    examples: [
      { english: 'My father always brews hot lotus tea before sunrise.', vietnamese: 'Bố mình luôn pha trà sen nóng trước lúc bình minh.' },
      { english: 'That quiet neighborhood library is usually peaceful.', vietnamese: 'Thư viện khu phố yên ắng đó thường rất thanh bình.' },
      { english: 'I sometimes listen to slow British radio during breakfast.', vietnamese: 'Thỉnh thoảng mình nghe đài Anh giọng chậm trong lúc ăn sáng.' },
      { english: 'Good cyclists never turn without checking shoulder mirrors.', vietnamese: 'Người đạp xe giỏi không bao giờ rẽ mà quên nhìn gương.' },
      { english: 'Do you often take the ferry across the river?', vietnamese: 'Bạn có thường xuyên đi phà qua sông không?' },
    ],
    commonMistakes: [
      { wrong: 'I drink always warm water in the morning.', right: 'I always drink warm water in the morning.', why: 'Place "always" BEFORE main verb "drink", never after.' },
      { wrong: 'She always is cheerful on Monday.', right: 'She is always cheerful on Monday.', why: 'After verb "to be" ("is"), place "always" AFTER "is".' },
    ],
    comparisons: [
      { structure: 'Before Action Verb vs. After Be', difference: 'Action verbs come SECOND ("always help"); verb To Be comes FIRST ("is always").', example: 'He always arrives early. vs. He is always early.' },
    ],
    speakingTip: 'Pause slightly on "Sometimes..." at the start of an answer in conversation while organizing your next sentence.',
    writingTip: 'Keep negative + adverb clean: "doesn’t always" (sometimes not) means something completely different from "always doesn’t" (never!).',
    reviewSummary: 'Action verbs -> Adverb BEFORE verb; To Be -> Adverb AFTER am/is/are; Phrases ("twice a week") -> END of sentence.',
    quiz: [
      gEx({ id: 'qa1-14-1', topicId: 'gram-a1-14-frequency-adverbs', type: 'multiple_choice', instruction: 'Pick the correct word order.', prompt: 'How well does Tram sleep? She ___ asleep before eleven.', options: ['always is', 'is always', 'always be', 'be always'], correctAnswer: 'is always', explanation: 'Adverbs of frequency follow AFTER verb "to be" ("is always").', explanationVi: 'Trạng từ tần suất luôn đứng SAU động từ to be ("is always").', difficulty: 1 }),
      gEx({ id: 'qa1-14-2', topicId: 'gram-a1-14-frequency-adverbs', type: 'fill_blank', instruction: 'Put the 0% adverb cleanly.', prompt: 'Minh stays vegetarian, so he ___ eats beef or pork.', correctAnswer: 'never', explanation: '0% negative frequency with positive verb "eats" takes "never".', explanationVi: 'Tần suất 0% đi với động từ khẳng định ("eats") là "never".', difficulty: 1 }),
      gEx({ id: 'qa1-14-3', topicId: 'gram-a1-14-frequency-adverbs', type: 'error_correction', instruction: 'Fix adverb placement.', prompt: 'Rewrite accurately: "My sister studies usually English after dinner."', correctAnswer: 'My sister usually studies English after dinner.', explanation: 'Place "usually" BEFORE the main action verb "studies".', explanationVi: 'Đặt trạng từ "usually" đứng TRƯỚC động từ thường "studies".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-15-time-prepositions-extended',
    cefrLevel: 'A1',
    title: 'Time Connectors (in / on / at / from...to / until)',
    summary: 'Express exact clock hours, calendar dates, spans of time, and deadlines cleanly without omitting prepositions.',
    summaryVi: 'Dùng chuẩn giới từ chỉ thời gian (in, on, at, from...to, until) cho giờ giấc, thứ ngày, tháng mùa và khoảng thời gian.',
    objectives: [
      'Apply AT (clock/noon/night), ON (days/dates), and IN (months/seasons/years/morning).',
      'Combine day + part of day with ON ("on Monday morning", not *"in"*).',
      'Express spans cleanly with "from [start] to [end]" and "until".',
    ],
    detailedExplanation:
      'Think of English time prepositions like zooming a camera lens in. Wide periods take IN (in 2026, in July, in spring, in the afternoon). Specific calendar rectangles take ON (on Tuesday, on October 12th, on Tet morning). Pinpoint clock marks take AT (at 7:30, at noon, at midnight, at night). Omit prepositions altogether before "this, next, last, every" ("See you next Friday", never *"on next Friday"*!).',
    structures: [
      { label: 'Wide -> Specific -> Exact', formula: 'in month/year | on day/date | at clock/night', example: 'In June, on Monday morning, at 8:00 a.m.' },
      { label: 'Span / Duration Window', formula: 'from [start] to [end] | open until [closing time]', example: 'The café runs from 6:30 to 21:00.' },
      { label: 'Zero Preposition Cue', formula: 'this / last / next / every + time word (NO prep!)', example: 'I met him last Sunday (not *on last Sunday).' },
    ],
    usageRules: [
      'Contrast "in the morning / in the evening" with "AT night" — night takes "at" unless talking about one specific named night ("on Friday night").',
      'Drop "on/in/at" before "today, yesterday, tomorrow, next week, every day".',
    ],
    exceptions: [
      'British English uses "at the weekend" / "at Christmas"; American English prefers "on the weekend". Both are valid and widely understood.',
    ],
    examples: [
      { english: 'The morning train pulls out smoothly at six forty-five.', vietnamese: 'Chuyến tàu sáng khởi hành êm ái lúc sáu giờ bốn lăm.' },
      { english: 'Our community English club gathers on Saturday afternoons.', vietnamese: 'Câu lạc bộ tiếng Anh cộng đồng họp mặt vào các chiều thứ Bảy.' },
      { english: 'Highland plum orchards blossom brightly in early spring.', vietnamese: 'Vườn mận cao nguyên nở hoa rực rỡ vào đầu mùa xuân.' },
      { english: 'This corner pharmacy stays open from eight to ten nightly.', vietnamese: 'Nhà thuốc góc phố mở cửa từ tám giờ đến mười giờ hằng đêm.' },
      { english: 'Let’s review five listening scripts together next Thursday.', vietnamese: 'Chúng ta hãy ôn năm bài nghe cùng nhau vào thứ Năm tới nhé.' },
    ],
    commonMistakes: [
      { wrong: 'My flight lands on May in evening.', right: 'My flight lands in the evening in May.', why: 'Months take "in" ("in May"), and evening takes "in the evening".' },
      { wrong: 'We will visit Hue on next month.', right: 'We will visit Hue next month.', why: 'Do not place "in/on/at" before "next / last / this / every".' },
    ],
    comparisons: [
      { structure: 'in the morning vs. on Sunday morning', difference: 'General morning uses "in"; adding ANY specific day switches cleanly to "on".', example: 'I run in the morning. vs. I run on Sunday mornings.' },
    ],
    speakingTip: 'Stress the time value ("on **Fri**day", "at **se**ven"), keeping "in/on/at" short and light.',
    writingTip: 'Check event invitations for both pieces: "The workshop meets IN Room 204 ON Friday AT 2:00 p.m.".',
    reviewSummary: 'IN = wide (month/season/year/morning); ON = day/date/day+part; AT = clock/night/noon; ZERO = next/last/this/every.',
    quiz: [
      gEx({ id: 'qa1-15-1', topicId: 'gram-a1-15-time-prepositions-extended', type: 'multiple_choice', instruction: 'Select the right time preposition.', prompt: 'Remember to bring thick coats—our night bus leaves ___ Friday evening.', options: ['in', 'at', 'on', 'by'], correctAnswer: 'on', explanation: 'Attaching a specific weekday ("Friday evening") triggers "on".', explanationVi: 'Khi có tên thứ cụ thể đi kèm buổi ("Friday evening"), dùng "on".', difficulty: 1 }),
      gEx({ id: 'qa1-15-2', topicId: 'gram-a1-15-time-prepositions-extended', type: 'fill_blank', instruction: 'Complete with in, on, or at.', prompt: 'Owl calls echo calmly across silent bamboo groves ___ night.', correctAnswer: 'at', explanation: 'General night without a named day pairs with "at night".', explanationVi: 'Ban đêm nói chung dùng cụm cố định "at night".', difficulty: 1 }),
      gEx({ id: 'qa1-15-3', topicId: 'gram-a1-15-time-prepositions-extended', type: 'error_correction', instruction: 'Remove the unnecessary preposition.', prompt: 'Rewrite accurately: "My older cousin starts classes on next Monday."', correctAnswer: 'My older cousin starts classes next Monday.', explanation: 'Omit prepositions before "next / last / this / every".', explanationVi: 'Không đặt giới từ in/on/at trước "next / last / this / every".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-16-movement-prepositions',
    cefrLevel: 'A1',
    title: 'Prepositions of Movement (to / into / out of / across / through / along)',
    summary: 'Describe directions accurately when walking, cycling, entering buildings, or crossing streets and bridges.',
    summaryVi: 'Giới từ chỉ sự di chuyển và phương hướng: to, into, out of, across, through, along, past.',
    objectives: [
      'Separate destination verbs ("go to / walk to") from interior entry ("step into / get out of").',
      'Distinguish flat 2D crossing ("across the bridge/street") from enclosed 3D passage ("through the tunnel/park").',
      'Follow directions cleanly along streets ("walk along / go past / turn onto").',
    ],
    detailedExplanation:
      'English matches direction prepositions closely to physical geometry. "To" aims toward a destination ("cycle to school") while dropping completely before "home" ("go home"). "Into" moves from outside to inside ("step into the shop"), and "out of" exits. "Along" follows a line (riverbank, path), "across" crosses from one edge to the opposite edge on a flat plane, and "through" passes inside trees, tunnels, doors, or crowds.',
    structures: [
      { label: 'Destination & Entry', formula: 'go to + Place | walk into / come out of + Room', example: 'Walk into the lobby and wait by the stairs.' },
      { label: 'Line vs. Plane vs. Tunnel', formula: 'walk along + path | walk across + road | drive through + tunnel', example: 'Cross the bridge across the river, then stroll along the dike.' },
      { label: 'Home Exception', formula: 'go / come / walk / drive + home (NO "to"!)', example: 'Let’s walk home before rain begins.' },
    ],
    usageRules: [
      'Say "arrive AT" a small place (station/school) and "arrive IN" a city/country, NEVER *"arrive to"*!',
      'Say "go past" or "walk past" to mean passing by something without stopping ("walk past the bakery").',
    ],
    exceptions: [
      'Transport onboarding differentiates vehicles cleanly: get INTO/OUT OF a car/taxi vs. get ON/OFF a bus, train, boat, or bicycle.',
    ],
    examples: [
      { english: 'Walk straight along this tree-lined street for two minutes.', vietnamese: 'Đi thẳng dọc theo con đường rợp bóng cây này khoảng hai phút.' },
      { english: 'Wait for the green pedestrian signal before stepping across the road.', vietnamese: 'Chờ đèn xanh dành cho người đi bộ trước khi băng qua đường.' },
      { english: 'The morning train glides quietly through three mountain tunnels.', vietnamese: 'Đoàn tàu buổi sáng lướt êm qua bên trong ba đường hầm xuyên núi.' },
      { english: 'Step out of the elevator on floor four and turn left.', vietnamese: 'Bước ra khỏi thang máy ở tầng bốn rồi rẽ trái nhé.' },
      { english: 'After evening practice, tired players happily cycled home.', vietnamese: 'Sau buổi tập tối, các cầu thủ mệt nhoài vui vẻ đạp xe về nhà.' },
    ],
    commonMistakes: [
      { wrong: 'I arrived to the station at seven.', right: 'I arrived at the station at seven.', why: 'Always use "arrive at" (place) or "arrive in" (city), never *"arrive to"*.' },
      { wrong: 'She walked straightly to home.', right: 'She walked straight home.', why: 'Drop "to" directly before adverb "home" with movement verbs.' },
    ],
    comparisons: [
      { structure: 'across vs. through', difference: '"across" crosses flat 2D surfaces (bridge/lake); "through" enters 3D spaces (forest/tunnel/window).', example: 'Swim across the pool vs. Walk through the pines.' },
    ],
    speakingTip: 'Pair landmarks with clear action verbs when guiding tourists ("Go past the pharmacy, walk across the bridge, and step into Gate Two").',
    writingTip: 'Contrast "into" (entering motion: walked into the hall) vs. "in" (static position: sat in the hall).',
    reviewSummary: 'to -> destination (zero before home); into/out of -> enter/exit; across -> flat crossing; through -> enclosed inside.',
    quiz: [
      gEx({ id: 'qa1-16-1', topicId: 'gram-a1-16-movement-prepositions', type: 'multiple_choice', instruction: 'Select the right movement preposition.', prompt: 'Morning sunlight pours brightly ___ our wide kitchen windows.', options: ['across', 'through', 'to', 'along'], correctAnswer: 'through', explanation: 'Light passing inside an opening/glass pane uses "through".', explanationVi: 'Ánh sáng xuyên qua ô cửa sổ dùng giới từ "through".', difficulty: 1 }),
      gEx({ id: 'qa1-16-2', topicId: 'gram-a1-16-movement-prepositions', type: 'fill_blank', instruction: 'Complete with into, on, or at.', prompt: 'Quick—hop ___ the taxi before traffic lights turn green!', correctAnswer: 'into', acceptableAnswers: ['in'], explanation: 'Small enclosed passenger vehicles like cars and taxis use "get/hop into".', explanationVi: 'Bước vào xe hơi hoặc taxi dùng "into" (hoặc "in").', difficulty: 1 }),
      gEx({ id: 'qa1-16-3', topicId: 'gram-a1-16-movement-prepositions', type: 'error_correction', instruction: 'Fix the destination error.', prompt: 'Rewrite accurately: "They tiredly went to home after midnight."', correctAnswer: 'They tiredly went home after midnight.', explanation: 'Omit "to" before "home" after verbs of motion like "go".', explanationVi: 'Bỏ giới từ "to" trước "home" sau động từ di chuyển ("went home").', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-17-imperatives-lets',
    cefrLevel: 'A1',
    title: 'Imperatives & Suggestions (Open... / Don’t... / Let’s...)',
    summary: 'Give clear directions, recipe steps, safety rules, and friendly group suggestions using base verbs.',
    summaryVi: 'Cách dùng câu mệnh lệnh trực tiếp (Open / Don’t...) và câu rủ rê cùng làm (Let’s / Let’s not...).',
    objectives: [
      'Start instructions cleanly with bare base verbs V1 ("Turn right", "Check the lock").',
      'Form clear negative warnings with "Don’t + V1" ("Don’t touch hot glass").',
      'Suggest shared plans gently with "Let’s + V1" and "Let’s not + V1".',
    ],
    detailedExplanation:
      'English imperatives drop the subject ("you") and begin straight with the base verb V1 ("Rinse the rice twice"). Negatives place "Don’t" before the base verb ("Don’t forget keys"). Adding "please" softens instructions warmly for guests ("Please wait here a moment"). When inviting the whole group including yourself, start with "Let’s + V1" ("Let’s walk together") or "Let’s not + V1".',
    structures: [
      { label: 'Positive Instruction', formula: '(Please +) Bare Infinitive V1 + Rest', example: 'Turn off desk lamps before leaving.' },
      { label: 'Negative Warning', formula: 'Don’t / Never + Bare Infinitive V1', example: 'Don’t lean over the ferry railing.' },
      { label: 'Group Suggestion', formula: 'Let’s (not) + Bare Infinitive V1', example: 'Let’s take the shaded path! Let’s not hurry.' },
    ],
    usageRules: [
      'Never add "-s", "-ed", "-ing", or "to" after imperative openings or "Let’s" ("Let’s go", never *"Let’s going"* or *"Let’s to go"*).',
      'Use "Be + adjective" cleanly for states ("Be patient!", "Don’t be late!").',
    ],
    exceptions: [
      'In very warm spoken invitations, adding "Do" emphasizes welcome ("Do sit down! Do try a slice!").',
    ],
    examples: [
      { english: 'Slice fresh ginger thinly before boiling the morning water.', vietnamese: 'Thái lát mỏng gừng tươi trước khi đun sôi nước buổi sáng.' },
      { english: 'Please check your microphone volume before recording.', vietnamese: 'Vui lòng kiểm tra âm lượng micro trước khi ghi âm.' },
      { english: 'Don’t leave empty plastic cups inside park bushes.', vietnamese: 'Đừng vứt cốc nhựa rỗng vào các bụi cây công viên.' },
      { english: 'Be quiet inside the hospital waiting corridor.', vietnamese: 'Hãy giữ yên lặng trong hành lang chờ bệnh viện.' },
      { english: 'Let’s grab warm soy milk at the corner cart after class!', vietnamese: 'Chúng mình ghé xe góc phố uống sữa đậu nành nóng sau giờ học nhé!' },
    ],
    commonMistakes: [
      { wrong: 'Let’s to take the evening bus.', right: 'Let’s take the evening bus.', why: '"Let’s" takes bare V1 with zero "to".' },
      { wrong: 'No run on wet lobby tiles!', right: 'Don’t run on wet lobby tiles!', why: 'Negative commands use "Don’t + V1", never *"No + V1"*.' },
    ],
    comparisons: [
      { structure: 'Don’t V1 vs. No + V-ing (Signs)', difference: 'Spoken warnings use "Don’t park here"; printed signs often condense to "No parking".', example: 'Don’t smoke indoors. vs. Notice: No smoking.' },
    ],
    speakingTip: 'Add polite framing around requests to strangers ("Could you..." or "...please") so imperatives never sound bossy.',
    writingTip: 'Use crisp imperative bullets in tutorials and recipes ("1. Wash herbs. 2. Drain well. 3. Toss lightly.").',
    reviewSummary: 'Imperatives start with V1 ("Be careful! Don’t rush!"); Group invites use "Let’s + V1" or "Let’s not + V1".',
    quiz: [
      gEx({ id: 'qa1-17-1', topicId: 'gram-a1-17-imperatives-lets', type: 'multiple_choice', instruction: 'Pick the natural negative command.', prompt: 'The stove ring is still scorching hot—___ it with bare hands!', options: ['no touch', 'not touch', 'don’t touch', 'don’t touching'], correctAnswer: 'don’t touch', explanation: 'Negative commands start with "Don’t + bare base verb V1".', explanationVi: 'Câu mệnh lệnh phủ định luôn dùng "Don’t + V1 nguyên mẫu".', difficulty: 1 }),
      gEx({ id: 'qa1-17-2', topicId: 'gram-a1-17-imperatives-lets', type: 'fill_blank', instruction: 'Complete with the bare verb.', prompt: '___ safe out there on slippery downhill turns!', correctAnswer: 'Be', acceptableAnswers: ['be'], explanation: 'Adjective "safe" needs imperative "Be" ("Be safe!").', explanationVi: 'Trước tính từ "safe" trong câu mệnh lệnh cần dùng "Be".', difficulty: 1 }),
      gEx({ id: 'qa1-17-3', topicId: 'gram-a1-17-imperatives-lets', type: 'error_correction', instruction: 'Fix the group suggestion.', prompt: 'Rewrite accurately: "Let’s resting five minutes beneath those banyans."', correctAnswer: 'Let’s rest five minutes beneath those banyans.', explanation: '"Let’s" strictly governs bare infinitive V1 ("rest").', explanationVi: 'Sau "Let’s" bắt buộc dùng động từ nguyên mẫu không "to", không chia "-ing".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-18-like-vs-would-like',
    cefrLevel: 'A1',
    title: 'Like / Love + V-ing vs. Would Like + to V1 (General vs. Polite Desire)',
    summary: 'Separate steady hobbies you enjoy anytime ("I like cycling") from polite present requests ("I’d like to order").',
    summaryVi: 'Phân biệt sở thích nói chung ("like + V-ing") và mong muốn lịch sự ngay lúc này ("would like + to V1").',
    objectives: [
      'Combine "like / love / enjoy / hate" with gerund "-ing" for general tastes.',
      'Order food and express current goals politely with "would like + noun / to V1".',
      'Choose natural short answers to "Would you like...?" ("Yes, please" / "No, thank you").',
    ],
    detailedExplanation:
      '"I like cooking" talks about a permanent hobby you enjoy in general. Saying "I’d like to cook tonight" (I would like) states a specific wish right now or serves as a polite alternative to blunt "I want". Always place "to" before a verb after "would like" ("Would you like to join us?"), whereas general preference verbs like "enjoy" strictly demand "-ing" ("enjoy swimming").',
    structures: [
      { label: 'General Hobby / Taste', formula: 'Subject + like / love / enjoy / hate + V-ing / Plural Noun', example: 'Minh loves cycling along the river.' },
      { label: 'Specific Polite Wish', formula: 'Subject + ’d like / would like + to V1 / Noun', example: 'We’d like two bowls of pho and some jasmine tea.' },
      { label: 'Polite Invitation (?)', formula: 'Would you like + to V1 / Noun?', example: 'Would you like to sit near the fan?' },
    ],
    usageRules: [
      'Verb "enjoy" ONLY accepts noun or V-ing ("enjoy reading", NEVER *"enjoy to read"*).',
      'Respond to "Would you like some water?" with "Yes, please" or "No, thank you" (not *"Yes, I would like"* awkwardly alone).',
    ],
    exceptions: [
      '"Like + to V1" also exists for thoughtful habits ("I like to check bags before bed"), though "like + V-ing" dominates real enjoyment.',
    ],
    examples: [
      { english: 'My grandfather loves gardening early when morning dew stays cool.', vietnamese: 'Ông nội mình thích làm vườn sớm khi sương mai còn dịu mát.' },
      { english: 'Excuse me, I’d like a window seat if any are free.', vietnamese: 'Xin lỗi, cho tôi chọn một ghế cạnh cửa sổ nếu còn chỗ nhé.' },
      { english: 'Would you like to practice five dialogue questions together?', vietnamese: 'Bạn có muốn cùng luyện năm câu hỏi hội thoại không?' },
      { english: 'Do your younger cousins enjoy swimming in saltwater pools?', vietnamese: 'Mấy đứa em họ của bạn có thích bơi ở hồ nước mặn không?' },
      { english: 'We’d like to book four bicycles for Sunday morning.', vietnamese: 'Chúng tôi muốn thuê bốn chiếc xe đạp cho sáng Chủ nhật.' },
    ],
    commonMistakes: [
      { wrong: 'I’d like booking a quiet hotel room.', right: 'I’d like to book a quiet hotel room.', why: 'After "would like", always use "to + V1", never "-ing".' },
      { wrong: 'She really enjoys to sketch old streets.', right: 'She really enjoys sketching old streets.', why: '"Enjoy" strictly takes "-ing" gerund, never "to V1".' },
    ],
    comparisons: [
      { structure: 'Do you like...? vs. Would you like...?', difference: '"Do you like tea?" asks about permanent taste; "Would you like tea?" offers a cup right now!', example: 'Do you like fruit? (Always?) vs. Would you like an orange? (Now?)' },
    ],
    speakingTip: 'In cafés and shops, swap abrupt "I want..." smoothly to "I’d like..." or "Can I get..." for instant warmth.',
    writingTip: 'Use "I would like to apply for..." or "I would appreciate..." to open formal emails politely.',
    reviewSummary: 'General taste = enjoy/love + V-ing; Polite right-now wish = would like + to V1 / Noun.',
    quiz: [
      gEx({ id: 'qa1-18-1', topicId: 'gram-a1-18-like-vs-would-like', type: 'multiple_choice', instruction: 'Pick the natural polite café phrase.', prompt: 'Good afternoon! I ___ order a glass of warm ginger honey tea, please.', options: ['like', 'am liking to', 'would like to', 'enjoy to'], correctAnswer: 'would like to', explanation: 'Polite present requests/orders use "would like to + V1".', explanationVi: 'Yêu cầu gọi món lịch sự ngay lúc nói dùng "would like to + V1".', difficulty: 1 }),
      gEx({ id: 'qa1-18-2', topicId: 'gram-a1-18-like-vs-would-like', type: 'fill_blank', instruction: 'Use the right verb pattern after enjoy.', prompt: 'Does your sister enjoy ___ (listen) to acoustic vinyl records?', correctAnswer: 'listening', explanation: '"Enjoy" always requires a "-ing" gerund ("listening").', explanationVi: 'Động từ "enjoy" luôn cộng danh động từ V-ing ("listening").', difficulty: 1 }),
      gEx({ id: 'qa1-18-3', topicId: 'gram-a1-18-like-vs-would-like', type: 'error_correction', instruction: 'Fix the question confusion.', prompt: 'Rewrite as a polite offer right now: "Do you like to drink cold water after your walk?"', correctAnswer: 'Would you like to drink cold water after your walk?', explanation: 'Offering refreshment at the moment uses "Would you like...", not habitual "Do you like...".', explanationVi: 'Mời nước uống ngay lúc này phải dùng "Would you like...".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-19-basic-conjunctions',
    cefrLevel: 'A1',
    title: 'Core Sentence Linkers (and / but / or / so / because)',
    summary: 'Connect ideas logically into smooth sentences showing addition, contrast, choices, results, and reasons.',
    summaryVi: 'Cách nối câu cơ bản diễn đạt bổ sung (and), đối lập (but), lựa chọn (or), kết quả (so) và lý do (because).',
    objectives: [
      'Choose "and, but, or" accurately inside lists and balanced clauses.',
      'Separate causes ("because + reason") cleanly from results ("so + outcome").',
      'Eliminate double conjunction errors like *"because ... so ..."* cleanly.',
    ],
    detailedExplanation:
      'Strong A1 writing joins short choppy thoughts into logical sentences. "And" adds related info, "but" turns sharply to a contrast, and "or" offers alternatives (or lists negatives: "I don’t drink tea or coffee"). Crucially, match cause-and-effect arrows carefully: "because" introduces WHY something happened, whereas "so" introduces the RESULT. Pick only ONE per sentence!',
    structures: [
      { label: 'Addition / Contrast / Choice', formula: 'Clause 1, and / but / or Clause 2', example: 'The room is small, but it feels bright and cozy.' },
      { label: 'Reason Focus', formula: 'Result + because + Cause', example: 'We took the bus because rain started pouring.' },
      { label: 'Outcome Focus', formula: 'Cause, so + Result', example: 'Rain started pouring, so we took the bus.' },
    ],
    usageRules: [
      'After negative verbs ("not / never"), join excluded choices using "OR" instead of "and" ("She doesn’t eat garlic or chili").',
      'Never use "because" and "so" together for the same pair of clauses.',
    ],
    exceptions: [
      'Starting a casual reply directly with "Because..." ("Why late? — Because buses stalled.") works in speech, yet keep full clauses in writing.',
    ],
    examples: [
      { english: 'Minh packed dry towels, water bottles, and a spare flashlight.', vietnamese: 'Minh gói khăn khô, chai nước và một chiếc đèn pin dự phòng.' },
      { english: 'The hike looked short on the map, but steep steps slowed us down.', vietnamese: 'Đoạn leo nhìn ngắn trên bản đồ, nhưng bậc đá dốc làm tụi mình chậm lại.' },
      { english: 'Would you prefer herbal tea or fresh passionfruit juice?', vietnamese: 'Bạn thích trà thảo mộc hay nước chanh dây tươi hơn?' },
      { english: 'All benches were damp from dawn mist, so we stood calmly.', vietnamese: 'Ghế đá đều ẩm sương sớm nên bọn mình đứng trò chuyện.' },
      { english: 'Our class reviewed slowly because two topics felt unfamiliar.', vietnamese: 'Lớp mình ôn chậm lại vì có hai chủ điểm còn mới lạ.' },
    ],
    commonMistakes: [
      { wrong: 'Because it was chilly, so Grandma wore a wool scarf.', right: 'Because it was chilly, Grandma wore a wool scarf.', why: 'Choose either "Because" OR "so"—never pair both inside one sentence.' },
      { wrong: 'I don’t have brothers and sisters.', right: 'I don’t have brothers or sisters.', why: 'Inside a negative verb phrase, connect items with "or" ("doesn’t have A or B").' },
    ],
    comparisons: [
      { structure: 'so vs. because', difference: '"So" points forward to RESULT; "because" looks backward to REASON.', example: 'I felt sleepy, so I napped. vs. I napped because I felt sleepy.' },
    ],
    speakingTip: 'Pause naturally right after ", so..." or "because..." to keep complex explanations airy and easy to follow.',
    writingTip: 'Avoid starting five sentences in a row with "And" or "So" — mix "because" in mid-sentence for smooth rhythm.',
    reviewSummary: 'and (+) / but (contrast) / or (choice & negative list); NEVER combine because + so together.',
    quiz: [
      gEx({ id: 'qa1-19-1', topicId: 'gram-a1-19-basic-conjunctions', type: 'multiple_choice', instruction: 'Pick the natural negative list linker.', prompt: 'My grandfather avoids strong flavors—he never adds salt ___ pepper after cooking.', options: ['and', 'so', 'or', 'but'], correctAnswer: 'or', explanation: 'In negative phrases ("never adds"), use "or" to exclude both.', explanationVi: 'Trong câu mang nghĩa phủ định ("never"), liệt kê hai thứ không dùng phải nối bằng "or".', difficulty: 1 }),
      gEx({ id: 'qa1-19-2', topicId: 'gram-a1-19-basic-conjunctions', type: 'fill_blank', instruction: 'Connect cause and result cleanly.', prompt: 'Every bicycle rack was already full, ___ we locked our bikes by the fountain.', correctAnswer: 'so', explanation: 'Clause two states the logical outcome/result, taking ", so".', explanationVi: 'Vế sau nêu kết quả hệ lụy của vế trước nên dùng "so".', difficulty: 1 }),
      gEx({ id: 'qa1-19-3', topicId: 'gram-a1-19-basic-conjunctions', type: 'error_correction', instruction: 'Eliminate double linking.', prompt: 'Rewrite accurately: "Because buses were crowded, so we walked to class."', correctAnswer: 'Because buses were crowded, we walked to class.', acceptableAnswers: ['Buses were crowded, so we walked to class.'], explanation: 'Omit "so" when keeping "Because" at the front.', explanationVi: 'Đã dùng "Because" đầu câu thì bỏ chữ "so" ở vế sau.', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-20-how-questions',
    cefrLevel: 'A1',
    title: 'How-Questions (How much / How many / How often / How long / How far)',
    summary: 'Ask natural precision questions about price, count, frequency, time duration, and travel distance.',
    summaryVi: 'Cách đặt câu hỏi với "How": giá tiền/lượng (much/many), tần suất (often), độ dài thời gian (long) và khoảng cách (far).',
    objectives: [
      'Separate "How many + plural countable" from "How much + uncountable/price".',
      'Select "How often" for routine frequency vs. "How long" for elapsed time.',
      'Ask distance cleanly using "How far is it from A to B?".',
    ],
    detailedExplanation:
      'Adding a single adjective or adverb after "How" unlocks specific practical questions. "How many" always asks for a countable number with a plural noun ("How many notebooks..."). "How much" asks about mass nouns or money cost ("How much water / How much does this cost?"). "How often" asks frequency ("every Tuesday / twice a month"), "How long" asks duration ("twenty minutes"), and "How far" asks distance ("three kilometers").',
    structures: [
      { label: 'Quantity & Cost', formula: 'How many + Plural N | How much (+ Uncountable N) + is/costs', example: 'How many stairs? / How much is this mango?' },
      { label: 'Frequency & Duration', formula: 'How often + Aux + S + V? | How long does it take?', example: 'How often do ferries run? / How long is the film?' },
      { label: 'Distance Formula', formula: 'How far is it (from X to Y)?', example: 'How far is the station from your dorm?' },
    ],
    usageRules: [
      'Use "How long does it take to...?" rather than *"How many hours to..."* when asking travel duration.',
      'Answer "How much are these cups?" with plural "They are..." (match singular/plural price answers!).',
    ],
    exceptions: [
      '"How old are you?" and "How tall is that tower?" place plain base adjectives cleanly after "How".',
    ],
    examples: [
      { english: 'How many minutes does walking across the bridge take?', vietnamese: 'Đi bộ qua cầu mất bao nhiêu phút vậy?' },
      { english: 'How much fresh milk do we need for morning pancakes?', vietnamese: 'Chúng ta cần bao nhiêu sữa tươi cho món bánh kếp sáng?' },
      { english: 'How often do you record yourself reading English aloud?', vietnamese: 'Bạn có thường xuyên tự thu âm giọng đọc tiếng Anh của mình không?' },
      { english: 'How long have your grandparents kept this orchard?', vietnamese: 'Ông bà bạn giữ khu vườn cây ăn quả này bao lâu rồi?' },
      { english: 'How far is the night market from our guesthouse?', vietnamese: 'Chợ đêm cách nhà nghỉ của chúng mình bao xa?' },
    ],
    commonMistakes: [
      { wrong: 'How much cousins do you have?', right: 'How many cousins do you have?', why: 'Countable plural "cousins" requires "How many", never "How much".' },
      { wrong: 'How long do you go swimming each week?', right: 'How often do you go swimming each week?', why: 'Asking weekly routine frequency uses "How often", while "How long" asks duration.' },
    ],
    comparisons: [
      { structure: 'How often vs. How long', difference: '"How often?" gets "Twice a week"; "How long?" gets "For forty minutes".', example: 'How often do you practice? vs. How long do you practice?' },
    ],
    speakingTip: 'Match answers smoothly to the question cue: if someone asks "How long does it take?", reply "It takes about fifteen minutes."',
    writingTip: 'Use "How much is..." for single items ("the scarf") and "How much are..." for pairs/plurals ("these sandals").',
    reviewSummary: 'How many -> countable; How much -> mass/cost; How often -> frequency; How long -> duration; How far -> distance.',
    quiz: [
      gEx({ id: 'qa1-20-1', topicId: 'gram-a1-20-how-questions', type: 'multiple_choice', instruction: 'Pick the natural travel-duration question.', prompt: 'Excuse me, ___ does the harbor ferry take to reach Cat Ba?', options: ['how far', 'how many', 'how often', 'how long'], correctAnswer: 'how long', explanation: 'Asking how much time travel takes uses "How long".', explanationVi: 'Hỏi mất bao lâu thời gian di chuyển dùng "How long".', difficulty: 1 }),
      gEx({ id: 'qa1-20-2', topicId: 'gram-a1-20-how-questions', type: 'fill_blank', instruction: 'Complete with many or much.', prompt: 'How ___ honey should we stir into warm lemon tea?', correctAnswer: 'much', explanation: 'Liquid mass noun "honey" is uncountable, taking "How much".', explanationVi: 'Mật ong ("honey") không đếm được nên dùng "How much".', difficulty: 1 }),
      gEx({ id: 'qa1-20-3', topicId: 'gram-a1-20-how-questions', type: 'error_correction', instruction: 'Fix the question pair.', prompt: 'Rewrite accurately: "How far times per week does the mailboat arrive?"', correctAnswer: 'How often does the mailboat arrive?', acceptableAnswers: ['How many times per week does the mailboat arrive?'], explanation: 'Routine weekly count uses "How often" or "How many times", never "How far times".', explanationVi: 'Hỏi tần suất mấy lần một tuần dùng "How often" hoặc "How many times".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-21-have-vs-have-got',
    cefrLevel: 'A1',
    title: 'Have vs. Have Got — Possession, Family, Appearance & Illnesses',
    summary: 'Use both international "have" and British conversational "have got" accurately in statements, negatives, and questions.',
    summaryVi: 'Cách dùng "have" và "have got" (rất phổ biến trong giao tiếp Anh-Anh) khi nói về đồ đạc, gia đình, ngoại hình và bệnh vặt.',
    objectives: [
      'Form questions and negatives accurately with both "Do you have...?" and "Have you got...?".',
      'Describe hair, eyes, headaches, and cold symptoms cleanly with "have/has got".',
      'Spot when ONLY "have" works (activities like "have breakfast / have a shower", NOT *"have got breakfast"*!).',
    ],
    detailedExplanation:
      'For ownership, family members, features, and physical aches, English lets you choose EITHER "have" (US favorite, negated with "don’t have / Do you have?") OR "have got" (UK favorite, negated with "haven’t got / Have you got?"). Watch the third-person form carefully: "She HAS a pen / She’S GOT a pen". However, daily action expressions like "have lunch, have a break, have fun" NEVER allow "got"!',
    structures: [
      { label: 'Standard Have', formula: 'S + have/has | S + don’t/doesn’t have | Do/Does S have?', example: 'Do you have spare ink? / She doesn’t have time.' },
      { label: 'UK Have Got', formula: 'S + ’ve/’s got | S + haven’t/hasn’t got | Have/Has S got?', example: 'Have you got a sister? / I haven’t got cash.' },
      { label: 'Action Expressions (No "Got"!)', formula: 'have breakfast / lunch / a shower / a rest / fun', example: 'Let’s have lunch at noon! (NEVER *have got lunch!)' },
    ],
    usageRules: [
      'Never mix helpers together: say "I DON’T HAVE a car" OR "I HAVEN’T GOT a car", never *"I haven’t a car"* in plain modern speech or *"Do you have got?"*.',
      'In past tense, ALWAYS drop "got" and switch back to simple "had / didn’t have / Did you have?".',
    ],
    exceptions: [
      'Contraction "He’s got a cough" expands to "He HAS got", not "He IS got" — listen carefully for "got" after ’s!',
    ],
    examples: [
      { english: 'Has your studio got plenty of afternoon sunlight?', vietnamese: 'Phòng làm việc của bạn có nhiều ánh sáng nắng chiều không?' },
      { english: 'Minh doesn’t have any classes on Wednesday mornings.', vietnamese: 'Minh không có tiết học nào vào các sáng thứ Tư.' },
      { english: 'I’ve got a slight sore throat, so I’m sipping ginger tea.', vietnamese: 'Mình hơi rát họng một chút nên đang nhấp trà gừng ấm.' },
      { english: 'Our neighbor has calm dark eyes and thick silver hair.', vietnamese: 'Bác hàng xóm nhà mình có đôi mắt trầm ấm và mái tóc bạc dày.' },
      { english: 'Did Grandma have a quiet bicycle when she lived in Hue?', vietnamese: 'Hồi xưa sống ở Huế bà có chiếc xe đạp nhỏ không?' },
    ],
    commonMistakes: [
      { wrong: 'Do you have got any small change?', right: 'Have you got any small change?', why: 'Never combine "do/does" with "have got"; either ask "Do you have...?" or "Have you got...?".' },
      { wrong: 'We always have got breakfast at seven.', right: 'We always have breakfast at seven.', why: 'Meal/routine idioms use plain "have", never "have got".' },
    ],
    comparisons: [
      { structure: 'I haven’t got vs. I don’t have', difference: 'Identical possession meaning; "haven’t got" sounds British conversational, "don’t have" works everywhere including past tense.', example: 'Have you got time? = Do you have time?' },
    ],
    speakingTip: 'Notice how natural contractions flow: "I’ve got a headache" / "She’s got three cousins".',
    writingTip: 'In formal essays or past-tense stories, stick cleanly to "have / has / had".',
    reviewSummary: 'Do/Does + have vs. Have/Has + got; NO "got" for meals/breaks ("have breakfast") or past ("had").',
    quiz: [
      gEx({ id: 'qa1-21-1', topicId: 'gram-a1-21-have-vs-have-got', type: 'multiple_choice', instruction: 'Choose the accurate negative form.', prompt: 'My younger sister feels tired today because she ___ a slight fever.', options: ['isn’t having', 'hasn’t', 'has got', 'does got'], correctAnswer: 'has got', explanation: 'Expressing an illness symptom ("has got a fever") fits cleanly.', explanationVi: 'Diễn tả triệu chứng ốm ("bị sốt nhẹ") dùng "has got".', difficulty: 1 }),
      gEx({ id: 'qa1-21-2', topicId: 'gram-a1-21-have-vs-have-got', type: 'fill_blank', instruction: 'Form a past-tense question accurately.', prompt: '___ you have many notebooks when you started learning guitar?', correctAnswer: 'Did', acceptableAnswers: ['did'], explanation: 'Past possession questions strictly use "Did ... have" without "got".', explanationVi: 'Câu hỏi sở hữu ở quá khứ dùng "Did ... have" (không dùng "got").', difficulty: 1 }),
      gEx({ id: 'qa1-21-3', topicId: 'gram-a1-21-have-vs-have-got', type: 'error_correction', instruction: 'Fix the daily-activity phrase.', prompt: 'Rewrite accurately: "I’ve got a warm shower right after jogging."', correctAnswer: 'I have a warm shower right after jogging.', explanation: 'Daily actions ("have a shower / have breakfast") take plain "have", never "have got".', explanationVi: 'Cụm sinh hoạt ("tắm, ăn sáng") chỉ dùng "have", không thêm "got".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-22-adjectives-position',
    cefrLevel: 'A1',
    title: 'Adjectives Before Nouns & After Linking Verbs (+ very / really / quite)',
    summary: 'Place descriptive adjectives in the right English order and drop plural endings on adjectives.',
    summaryVi: 'Vị trí chuẩn của tính từ đứng trước danh từ hoặc sau động từ nối (be/look/feel) và quy tắc tính từ không chia số nhiều.',
    objectives: [
      'Place adjectives BEFORE nouns ("a quiet road") rather than after ("a road quiet").',
      'Never add "-s" to adjectives modifying plural nouns ("new shoes", never *"news shoes"*).',
      'Grade adjectives smoothly using "very, really, quite, a bit".',
    ],
    detailedExplanation:
      'Vietnamese places describing words AFTER nouns ("áo đẹp", "cà phê nóng"). English reverses that order completely: place the adjective BEFORE the noun ("a warm scarf", "fresh hot coffee")! Furthermore, English adjectives NEVER change ending for plural nouns: say "two tall trees", NEVER *"two talls trees"*. Adjectives can also follow linking verbs ("be, look, feel, smell, sound, taste") at the end of a clause ("That soup smells delicious").',
    structures: [
      { label: 'Before a Noun', formula: '(a/an) + Degree Adverb + Adjective + Noun', example: 'He carries a really light umbrella.' },
      { label: 'After Linking Verb', formula: 'Subject + be / look / feel / sound / taste + Adjective', example: 'Morning streets feel fresh and quiet.' },
      { label: 'Plural Stability', formula: 'Adjective stays IDENTICAL before plural nouns!', example: 'These cold drinks taste crisp.' },
    ],
    usageRules: [
      'Match "a/an" to the OPENING SOUND of the adjective right after it ("an old boat" vs. "a young driver" vs. "an hour-long bus").',
      'Use "a bit" mostly with slightly negative adjectives ("a bit cold", "a bit tired"), not joyful ones.',
    ],
    exceptions: [
      'Indefinite "-thing/-body/-where" words reverse order back to Vietnamese pattern: "something warm", "anything new", "nobody special"!',
    ],
    examples: [
      { english: 'Thank you for baking those soft warm sesame buns.', vietnamese: 'Cảm ơn bạn đã nướng mấy chiếc bánh vừng mềm ấm đó.' },
      { english: 'The narrow cobblestone street looks peaceful at twilight.', vietnamese: 'Con phố đá cuội hẹp trông thật thanh bình lúc chạng vạng.' },
      { english: 'Remember—let’s pack two thick blankets for the sleeper train.', vietnamese: 'Nhớ nhé—hãy mang theo hai chiếc chăn dày cho tàu giường nằm.' },
      { english: 'Would you like something cool to sip after cycling?', vietnamese: 'Bạn có muốn uống chút gì mát mát sau khi đạp xe không?' },
      { english: 'His clear explanation made a difficult rule feel surprisingly easy.', vietnamese: 'Lời giải thích rõ ràng của anh ấy khiến quy tắc khó bỗng dễ hẳn.' },
    ],
    commonMistakes: [
      { wrong: 'She wore a jacket yellow today.', right: 'She wore a yellow jacket today.', why: 'Always place descriptive adjectives BEFORE the noun ("yellow jacket").' },
      { wrong: 'My parents bought some nices bowls.', right: 'My parents bought some nice bowls.', why: 'Adjectives never take plural "-s" in English.' },
    ],
    comparisons: [
      { structure: 'a red apple vs. something sweet', difference: 'Normal nouns keep adjectives BEFORE ("a sweet apple"); -thing/-one words put adjectives AFTER ("something sweet").', example: 'an interesting book vs. anything interesting' },
    ],
    speakingTip: 'Practice common noun chunks aloud together ("fresh air", "quiet street", "hot ginger tea") as single smooth phrases.',
    writingTip: 'Replace tired "very good / very bad" with vivid adjectives: "helpful, warm, clear, chilly, frustrating".',
    reviewSummary: 'Adjective sits BEFORE nouns and stays uninflected ("two tall pines"); exceptions follow -thing/-one ("something nice").',
    quiz: [
      gEx({ id: 'qa1-22-1', topicId: 'gram-a1-22-adjectives-position', type: 'multiple_choice', instruction: 'Pick the accurate word order.', prompt: 'Can we order ___ after sitting down in the shaded patio?', options: ['something warm', 'warm something', 'a something warm', 'anything warms'], correctAnswer: 'something warm', explanation: 'Adjectives strictly follow AFTER indefinite pronouns ending in "-thing" ("something warm").', explanationVi: 'Tính từ luôn đứng SAU đại từ bất định "-thing / -body" ("something warm").', difficulty: 1 }),
      gEx({ id: 'qa1-22-2', topicId: 'gram-a1-22-adjectives-position', type: 'fill_blank', instruction: 'Fix the linking verb phrase.', prompt: 'This roasted oolong tea ___ amazing!', correctAnswer: 'smells', acceptableAnswers: ['tastes', 'is', 'looks'], explanation: 'Sensory linking verbs ("smells/tastes/looks") take bare adjective "amazing".', explanationVi: 'Động từ giác quan nối ("smells/tastes") kết hợp trực tiếp với tính từ.', difficulty: 1 }),
      gEx({ id: 'qa1-22-3', topicId: 'gram-a1-22-adjectives-position', type: 'error_correction', instruction: 'Correct the adjective form and order.', prompt: 'Rewrite accurately: "They carry two bags heavys up the stairs."', correctAnswer: 'They carry two heavy bags up the stairs.', explanation: 'Place "heavy" BEFORE "bags" and keep zero plural "-s" on the adjective.', explanationVi: 'Đặt tính từ "heavy" trước danh từ và không bao giờ thêm "-s" vào tính từ.', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-23-short-yes-no-answers',
    cefrLevel: 'A1',
    title: 'Short Yes/No Answers & Question Word Order (Aux + S + V)',
    summary: 'Answer questions politely using matching helping verbs ("Yes, I do / No, she can’t") instead of abrupt single words.',
    summaryVi: 'Cách hỏi Yes/No chuẩn trật tự và đáp ngắn lịch sự bằng trợ động từ (Yes, I do / No, she isn’t).',
    objectives: [
      'Form Yes/No questions accurately with Do/Does/Did, Am/Is/Are, and Can.',
      'Echo the EXACT opening auxiliary in polite short answers ("Did she pass? — Yes, she did!").',
      'Avoid saying bare "Yes" alone or echoing full verbs unnecessarily (*"Yes, I like"*).',
    ],
    detailedExplanation:
      'Answering simply "Yes" or "No" can sound slightly abrupt in English; repeating the main verb (*"Do you play chess? — Yes, I play"*) sounds unnatural too. Instead, mirror the FIRST word of the question back as a short pronoun + auxiliary! Notice you never contract positive short answers ("Yes, she IS", never *"Yes, she’s"*), whereas negative short answers contract naturally ("No, she isn’t").',
    structures: [
      { label: 'Question Mirror Rule', formula: 'Do/Does/Did + S + V1? -> Yes, pronoun + do/does/did.', example: 'Does Minh live here? Yes, he does.' },
      { label: 'To Be / Can Mirror', formula: 'Is/Are/Can + S...? -> Yes, S + is/are/can (NO contraction!).', example: 'Are you ready? Yes, I am. (NOT *Yes, I’m.)' },
      { label: 'Negative Contracted Echo', formula: 'No, pronoun + don’t / isn’t / didn’t / can’t.', example: 'Did rain stop? No, it didn’t.' },
    ],
    usageRules: [
      'Convert "you" -> "I/we" and "your brother" -> "he" inside short replies.',
      'Keep full uncontracted form for positive answers: "Yes, they are", "Yes, I am", "Yes, he is".',
    ],
    exceptions: [
      'Questions beginning "Are you..." from multiple people shift to "Yes, we are" when answering for the group.',
    ],
    examples: [
      { english: 'Do your cousins walk to school daily? Yes, they do.', vietnamese: 'Các em họ bạn đi bộ đi học hằng ngày à? Đúng vậy.' },
      { english: 'Is the reading room air conditioner working? Yes, it is.', vietnamese: 'Điều hòa phòng đọc có hoạt động không? Có chứ.' },
      { english: 'Did Lan catch the 6:15 boat smoothly? No, she didn’t.', vietnamese: 'Lan có kịp chuyến tàu 6 giờ 15 êm xuôi không? Không, lỡ rồi.' },
      { english: 'Can you carry both acoustic guitars cleanly? Yes, I can!', vietnamese: 'Bạn xách gọn cả hai cây đàn ghi-ta thùng được không? Được chứ!' },
      { english: 'Were the hillside roads dry yesterday? No, they weren’t.', vietnamese: 'Đường đồi hôm qua có khô ráo không? Không hề đâu.' },
    ],
    commonMistakes: [
      { wrong: 'Are you hungry right now? Yes, I’m.', right: 'Are you hungry right now? Yes, I am.', why: 'Never end a positive short reply with a contraction ("I’m / he’s"); keep "am / is / are".' },
      { wrong: 'Does she cook pho? Yes, she cooks.', right: 'Does she cook pho? Yes, she does.', why: 'Short answers echo the auxiliary ("does"), not the main verb ("cooks").' },
    ],
    comparisons: [
      { structure: 'Yes, she IS vs. No, she ISN’T', difference: 'Positive short replies stay full and open ("Yes, she is"); negative ones contract smoothly ("No, she isn’t").', example: 'Is tea ready? Yes, it is. / No, it isn’t.' },
    ],
    speakingTip: 'Add one tiny follow-up phrase right after a short answer ("No, I don’t, actually I prefer tea") to keep chats friendly.',
    writingTip: 'Always double-check whether questions start with "Are..." ("Are you happy?") vs. "Do..." ("Do you work?").',
    reviewSummary: 'Match reply helper to the question’s FIRST word; NO contractions at the end of positive short answers ("Yes, it is").',
    quiz: [
      gEx({ id: 'qa1-23-1', topicId: 'gram-a1-23-short-yes-no-answers', type: 'multiple_choice', instruction: 'Pick the natural polite short reply.', prompt: 'Did Grandpa enjoy listening to morning folk songs? — Yes, ___.', options: ['he enjoys', 'he did', 'he does', 'he’d'], correctAnswer: 'he did', explanation: 'Past Simple question starting with "Did..." mirrors "he did".', explanationVi: 'Câu hỏi bắt đầu bằng "Did" thì đáp ngắn lặp lại đúng trợ từ "he did".', difficulty: 1 }),
      gEx({ id: 'qa1-23-2', topicId: 'gram-a1-23-short-yes-no-answers', type: 'fill_blank', instruction: 'Write the uncontracted positive short reply.', prompt: 'Are the clean ceramic bowls ready on the tray? Yes, they ___.', correctAnswer: 'are', explanation: 'Positive short answers keep full uncontracted "are".', explanationVi: 'Câu trả lời ngắn khẳng định không viết tắt: "Yes, they are".', difficulty: 1 }),
      gEx({ id: 'qa1-23-3', topicId: 'gram-a1-23-short-yes-no-answers', type: 'error_correction', instruction: 'Fix the clipped positive answer.', prompt: 'Rewrite accurately: "Is your bicycle locked? Yes, it’s."', correctAnswer: 'Is your bicycle locked? Yes, it is.', explanation: 'Never contract "it is" at the end of a positive short reply.', explanationVi: 'Không viết tắt thành "it’s" ở cuối câu trả lời ngắn khẳng định; viết đủ "it is".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-24-going-to-basics',
    cefrLevel: 'A1',
    title: 'Be Going To — Personal Plans & Visible Clues',
    summary: 'Talk naturally about weekend plans already decided in your head and weather or outcomes you can see coming.',
    summaryVi: 'Cấu trúc "be going to + V1" diễn tả dự định đã lên kế hoạch sẵn và dự đoán có bằng chứng nhìn thấy trước mắt.',
    objectives: [
      'Conjugate "am / is / are going to + base verb V1" smoothly across positive, negative, and questions.',
      'Explain weekend plans you decided before the conversation started.',
      'Make immediate forecasts from visible clues ("Look at those clouds — it’s going to rain!").',
    ],
    detailedExplanation:
      'To share plans already resting in your mind ("I’m going to bake banana cake this Sunday") or predict something with clear evidence right before your eyes ("Careful—that bowl is going to tip!"), use "am / is / are + going to + base verb V1". Do not drop the linking verb "be" (*"I going to visit"* is missing "am"!). When the main verb itself is "go", English comfortably shortens "going to go" to simple "I’m going to Hanoi tomorrow".',
    structures: [
      { label: 'Positive (+)', formula: 'Subject + am/is/are + going to + V1', example: 'We’re going to paint our balcony white.' },
      { label: 'Negative (-)', formula: 'Subject + am not / isn’t / aren’t + going to + V1', example: 'He isn’t going to buy another plastic mug.' },
      { label: 'Question (?)', formula: 'Am / Is / Are + Subject + going to + V1?', example: 'Are you going to join the morning walk?' },
    ],
    usageRules: [
      'Always verify ALL THREE parts: [Be verb] + [going to] + [V1]. Dropping "am/is/are" is the #1 beginner mistake.',
      'With verb "go/come", say "We’re going to Da Nang next Friday" cleanly instead of *"going to go to Da Nang"*.',
    ],
    exceptions: [
      'In informal spoken speech, "going to" blends to "gonna" (/ˈɡʌnə/), though write full "going to" in school/work emails.',
    ],
    examples: [
      { english: 'My brother is going to learn bicycle repair this weekend.', vietnamese: 'Em trai mình dự định học sửa xe đạp vào cuối tuần này.' },
      { english: 'Look at how grey the western sky looks—it’s going to pour!', vietnamese: 'Nhìn bầu trời phía tây xám xịt kìa—trời sắp mưa to rồi đấy!' },
      { english: 'We aren’t going to order greasy snacks tonight.', vietnamese: 'Tối nay chúng mình không định gọi đồ ăn vặt nhiều dầu mỡ đâu.' },
      { english: 'What are you going to cook for Grandma’s birthday lunch?', vietnamese: 'Bạn dự định nấu món gì cho bữa trưa sinh nhật bà thế?' },
      { english: 'Hold onto that paper cup, or the gust is going to blow it away!', vietnamese: 'Giữ chặt cốc giấy không cơn gió sắp thổi bay nó mất đấy!' },
    ],
    commonMistakes: [
      { wrong: 'Lan going to study nursing next autumn.', right: 'Lan is going to study nursing next autumn.', why: 'Always include linking verb "is" before "going to".' },
      { wrong: 'They are going to visiting Sapa.', right: 'They are going to visit Sapa.', why: 'After "going to", keep base verb V1 ("visit"), never "-ing".' },
    ],
    comparisons: [
      { structure: 'Plan ("going to") vs. Now ("Present Continuous")', difference: '"I’m going to study" tells your decision/intention; "I’m studying now" describes right this second.', example: 'I’m going to sleep soon vs. I’m walking now.' },
    ],
    speakingTip: 'Match stress gently onto the main action ("I’m going to **vi**sit Hue"), keeping "going to" light and smooth.',
    writingTip: 'Never write "gonna" in school assignments or work messages — stick cleanly to "going to".',
    reviewSummary: '[am/is/are] + going to + [V1]; use for decided future intentions and visible present clues.',
    quiz: [
      gEx({ id: 'qa1-24-1', topicId: 'gram-a1-24-going-to-basics', type: 'multiple_choice', instruction: 'Pick the complete future plan.', prompt: 'My classmates ___ plant thirty native cedar trees behind the school this Saturday.', options: ['going to', 'are going', 'are going to', 'is going to'], correctAnswer: 'are going to', explanation: 'Plural subject "classmates" requires "are going to" before base verb "plant".', explanationVi: 'Chủ ngữ số nhiều "classmates" dùng đủ bộ "are going to" trước động từ nguyên mẫu.', difficulty: 1 }),
      gEx({ id: 'qa1-24-2', topicId: 'gram-a1-24-going-to-basics', type: 'fill_blank', instruction: 'Use the base verb correctly.', prompt: 'Careful! That tall pile of books is going to ___ (fall) off the stool!', correctAnswer: 'fall', explanation: 'After "is going to", use base infinitive V1 "fall".', explanationVi: 'Sau "is going to" dùng động từ nguyên mẫu V1 "fall".', difficulty: 1 }),
      gEx({ id: 'qa1-24-3', topicId: 'gram-a1-24-going-to-basics', type: 'error_correction', instruction: 'Restore the missing verb.', prompt: 'Rewrite accurately: "She going to wash her muddy boots right after lunch."', correctAnswer: 'She is going to wash her muddy boots right after lunch.', explanation: 'Insert "is" between singular subject "She" and "going to".', explanationVi: 'Phải thêm trợ động từ to be "is" trước "going to".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-25-basic-quantifiers',
    cefrLevel: 'A1',
    title: 'Everyday Quantifiers (a lot of / many / much / a few / a little)',
    summary: 'Express big and small quantities accurately across countable objects and uncountable liquids or materials.',
    summaryVi: 'Từ chỉ lượng thông dụng hằng ngày (a lot of, lots of, many, much, a few, a little) với danh từ đếm được và không đếm được.',
    objectives: [
      'Choose "a lot of / lots of" comfortably across ALL affirmative nouns.',
      'Reserve "much" and "many" mainly for questions and negatives at A1.',
      'Pair "a few" strictly with plural nouns and "a little" with uncountable nouns.',
    ],
    detailedExplanation:
      'At beginner and elementary levels, "a lot of" (or slightly warmer "lots of") is your safest friend for large quantities in affirmative sentences—it works smoothly with BOTH countable ("a lot of books") and uncountable ("a lot of tea"). In negatives and questions, switch cleanly to "many" for plural countables ("not many buses") and "much" for uncountables ("not much milk"). For small positive amounts, use "a few" (+ plural "-s") and "a little" (+ mass noun).',
    structures: [
      { label: 'Big Positive (+)', formula: 'a lot of / lots of + Plural Noun OR Uncountable Noun', example: 'We saw a lot of birds and drank lots of water.' },
      { label: 'Negatives (-) & Questions (?)', formula: 'not many / how many + Plural | not much / how much + Uncountable', example: 'Do you drink much coffee? Not many trains stop here.' },
      { label: 'Small Positive Amount', formula: 'a few + Plural Noun | a little + Uncountable Noun', example: 'Just a few minutes and a little warm milk.' },
    ],
    usageRules: [
      'Avoid using bare "much" in plain affirmative statements (*"We have much time"* sounds unnatural -> say "We have a lot of time" or "plenty of time").',
      'Remember "a lot of" ALWAYS keeps a following noun, whereas adverb "a lot" sits alone at the end ("Thank you a lot!" / "I read a lot").',
    ],
    exceptions: [
      '"So much / too much" works naturally even in affirmative clauses ("too much sugar").',
    ],
    examples: [
      { english: 'The morning harbor market displays a lot of colorful lanterns.', vietnamese: 'Chợ sáng bên bến cảng bày bán rất nhiều đèn lồng sặc sỡ.' },
      { english: 'We don’t have much ginger left inside the kitchen basket.', vietnamese: 'Trong rổ bếp không còn nhiều gừng lắm đâu.' },
      { english: 'Only a few empty seats remain near the sunny window.', vietnamese: 'Chỉ còn lại vài ghế trống gần ô cửa sổ nắng thôi.' },
      { english: 'Stir a little honey into warm chamomile tea before sleeping.', vietnamese: 'Khuấy một chút mật ong vào trà hoa cúc ấm trước khi đi ngủ nhé.' },
      { english: 'Does your coastal town welcome many autumn visitors?', vietnamese: 'Thị trấn biển của bạn có đón nhiều du khách mùa thu không?' },
    ],
    commonMistakes: [
      { wrong: 'Please add a few sugar to the sauce.', right: 'Please add a little sugar to the sauce.', why: '"Sugar" is uncountable, so it pairs with "a little", never "a few".' },
      { wrong: 'He drinks very much tea each afternoon.', right: 'He drinks a lot of tea each afternoon.', why: 'Affirmative statements prefer "a lot of" (not bare "much") before nouns.' },
    ],
    comparisons: [
      { structure: 'a lot vs. a lot of', difference: '"a lot" modifies a verb at the end ("walks a lot"); "a lot of" introduces a noun ("a lot of walks").', example: 'She practices a lot. vs. She reads a lot of books.' },
    ],
    speakingTip: 'Link "a lot_of" smoothly like "a lotta" in natural fluent speed while keeping "-s" clear on plural nouns right after it.',
    writingTip: 'Never write *"a lots of"* — pick EITHER "a lot of" OR "lots of".',
    reviewSummary: 'a lot of (all positive nouns); many/much (questions & negatives); a few (plural) vs. a little (mass).',
    quiz: [
      gEx({ id: 'qa1-25-1', topicId: 'gram-a1-25-basic-quantifiers', type: 'multiple_choice', instruction: 'Pick the natural affirmative quantifier.', prompt: 'Good habits require patience and ___ steady daily reading.', options: ['a few', 'a lot of', 'many', 'a lots of'], correctAnswer: 'a lot of', explanation: 'Uncountable positive noun "reading" pairs naturally with "a lot of".', explanationVi: 'Danh từ không đếm được ở câu khẳng định dùng "a lot of" (không có "a lots of").', difficulty: 1 }),
      gEx({ id: 'qa1-25-2', topicId: 'gram-a1-25-basic-quantifiers', type: 'fill_blank', instruction: 'Select few or little.', prompt: 'We still have a ___ crisp green mangoes on the counter.', correctAnswer: 'few', explanation: 'Plural countable noun "mangoes" takes "a few".', explanationVi: 'Danh từ số nhiều đếm được ("mangoes") đi với "a few".', difficulty: 1 }),
      gEx({ id: 'qa1-25-3', topicId: 'gram-a1-25-basic-quantifiers', type: 'error_correction', instruction: 'Correct the small quantifier.', prompt: 'Rewrite accurately: "Can you pour me a few warm milk please?"', correctAnswer: 'Can you pour me a little warm milk please?', explanation: 'Mass liquid noun "milk" pairs strictly with "a little".', explanationVi: 'Chất lỏng không đếm được ("milk") phải dùng "a little".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-a1-26-there-was-were',
    cefrLevel: 'A1',
    title: 'There Was / There Were — Describing Past Scenes & Existence',
    summary: 'Describe what existed in past rooms, streets, or trips without sliding into *"It had..."* or *"Yesterday had..."*.',
    summaryVi: 'Cấu trúc "There was / There were" kể lại sự tồn tại của sự vật trong quá khứ (tuyệt đối không dịch thành *"had"*).',
    objectives: [
      'Pair "There was" cleanly with singular/uncountable past nouns and "There were" with plural nouns.',
      'Form past existence negatives ("wasn’t any / weren’t any") and questions ("Were there...?").',
      'Replace *"Yesterday had many people"* mistakes naturally with "There were...".',
    ],
    detailedExplanation:
      'Just as present scenes use "There is / There are" rather than *"It has"*, past scenes use "There was" (for singular/mass items: "There was thick fog") and "There were" (for two or more items: "There were six wooden boats"). Never translate Vietnamese "Hôm qua có..." as *"Yesterday had..."* — put "There was / There were" at the front and slide time words like "yesterday" to the end!',
    structures: [
      { label: 'Singular / Mass Past', formula: 'There was (n’t) + a/an / uncountable noun', example: 'There was a friendly cat outside yesterday.' },
      { label: 'Plural Past', formula: 'There were (n’t) + plural noun', example: 'There were dozens of paper lanterns overhead.' },
      { label: 'Past Questions (?)', formula: 'Was / Were + there + Noun...?', example: 'Were there any spare seats on the ferry?' },
    ],
    usageRules: [
      'When listing multiple objects beginning with a singular one, match the FIRST item ("There was a teapot and two cups on the tray").',
      'Negatives with mass or plural nouns smoothly pair with "any" ("There wasn’t any noise", "There weren’t any cars").',
    ],
    exceptions: [
      'Keep "there" as a dummy opener even with a real place adverb at the end ("There was a bakery right there on the corner!").',
    ],
    examples: [
      { english: 'There was a small ceramic shop beside that pier in 1998.', vietnamese: 'Hồi năm 1998 có một tiệm gốm nhỏ bên cạnh bến tàu đó.' },
      { english: 'There were no tall glass towers along our beach fifty years ago.', vietnamese: 'Năm mươi năm trước dọc bãi biển mình không có tòa tháp kính cao nào.' },
      { english: 'Was there enough warm soup for all returning hikers?', vietnamese: 'Lúc đó có đủ súp nóng cho tất cả người leo núi trở về không?' },
      { english: 'Weren’t there three yellow sparrows hopping near the garden fence?', vietnamese: 'Chẳng phải vừa nãy có ba chú sẻ vàng nhảy nhót cạnh hàng rào sao?' },
      { english: 'There wasn’t any traffic along mountain lanes before six a.m.', vietnamese: 'Trước sáu giờ sáng chẳng có chút xe cộ nào trên đường đèo.' },
    ],
    commonMistakes: [
      { wrong: 'Last summer had many butterflies in the garden.', right: 'There were many butterflies in the garden last summer.', why: 'Existence in a place/time uses "There were", never standalone *"had"*.' },
      { wrong: 'There was ten cyclists crossing the dike.', right: 'There were ten cyclists crossing the dike.', why: 'Plural "ten cyclists" requires "There were".' },
    ],
    comparisons: [
      { structure: 'There were vs. They were', difference: '"There were" introduces new existence ("There were frogs"); "They were" refers back to already known subjects ("They were loud!").', example: 'There were two buses. They were both clean.' },
    ],
    speakingTip: 'Link "There_was a..." and "There_were..." lightly so listener attention lands clearly on the nouns you describe.',
    writingTip: 'Use "There was / There were" to open cozy scene-setting paragraphs in travel journals and stories.',
    reviewSummary: 'Past existence: Singular/uncountable -> There was; Plural -> There were (never *"Yesterday had..."*).',
    quiz: [
      gEx({ id: 'qa1-26-1', topicId: 'gram-a1-26-there-was-were', type: 'multiple_choice', instruction: 'Select the accurate past existence phrase.', prompt: '___ thick silver fog floating gently across the pine valley at dawn.', options: ['It had', 'There were', 'There was', 'They were'], correctAnswer: 'There was', explanation: 'Uncountable weather noun "fog" takes singular "There was".', explanationVi: 'Danh từ không đếm được ("fog") chỉ sự tồn tại quá khứ dùng "There was".', difficulty: 1 }),
      gEx({ id: 'qa1-26-2', topicId: 'gram-a1-26-there-was-were', type: 'fill_blank', instruction: 'Complete the past question.', prompt: '___ there many tourists at the flower festival last weekend?', correctAnswer: 'Were', acceptableAnswers: ['were'], explanation: 'Plural subject "many tourists" takes "Were there...?".', explanationVi: 'Chủ ngữ số nhiều ("many tourists") đặt câu hỏi dùng "Were there".', difficulty: 1 }),
      gEx({ id: 'qa1-26-3', topicId: 'gram-a1-26-there-was-were', type: 'error_correction', instruction: 'Fix the existence translation.', prompt: 'Rewrite accurately: "Yesterday evening had four wooden boats near Pier One."', correctAnswer: 'There were four wooden boats near Pier One yesterday evening.', explanation: 'Express existence with "There were" rather than *"had"*.', explanationVi: 'Diễn đạt "hôm qua có..." dùng "There were...", tuyệt đối không viết *"Yesterday had..."*.', difficulty: 1 }),
    ],
  }),
];
