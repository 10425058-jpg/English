import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const C1_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-c1-09-so-such-inversion',
    cefrLevel: 'C1',
    title: 'Degree Inversion (So + Adj + Be/Aux + S... That / Such + Be + S... That)',
    summary: 'Front dramatic intensity words cleanly using formal C1 inversion for persuasive essays and speeches.',
    summaryVi: 'Đảo ngữ nhấn mạnh mức độ: "So + tính từ/trạng từ + trợ/to be + S + that..." và "Such + to be + cụm danh từ + that...".',
    objectives: [
      'Invert "So + Adj/Adv + Be/Aux + Subject (+ V)" before a "that..." result clause.',
      'Invert "Such + was/were + Noun" cleanly without inventing nonexistent *"So was great..."*.',
      'Spot when "So + Adj + a + Noun" splits articles ("So steep a slope was it that...").',
    ],
    detailedExplanation:
      'Normal order says "The fog grew SO dense THAT boats paused." To heighten literary emphasis and tighten academic cause-and-effect, pull "So dense" or "Such" straight to the front and invert the verb/auxiliary ahead of the subject! Watch TWO patterns: (1) "SO + adj/adv + aux/be + Subject" ("So convincing was her evidence that auditors nodded"); (2) "SUCH + be + Subject Noun" meaning "so great / of such intensity" ("Such was the storm’s force that docks shook").',
    structures: [
      { label: 'Inverted "So + Adj"', formula: 'SO + Adjective + am/is/are/was/were + Subject + THAT + Clause', example: 'So crisp was the dawn air that distant peaks shone clearly.' },
      { label: 'Inverted "So + Adv + Aux"', formula: 'SO + Adverb + do/does/did/have + S + Verb + THAT...', example: 'So swiftly did crowds clear that bells stayed quiet.' },
      { label: 'Inverted "Such + Be"', formula: 'SUCH + be + Noun Phrase + THAT + Clause', example: 'Such was public enthusiasm that extra ferries sailed.' },
    ],
    usageRules: [
      'Keep "Such" BEFORE "be" without adding a second "so" ("Such was the wind...", NEVER *"Such great was..."*).',
      'With singular countable nouns inside "So"-fronting, place "a/an" BETWEEN the adjective and noun ("So steep a climb was it that knees burned").',
    ],
    exceptions: [
      'Present simple without auxiliaries inserts inverted "do/does" ("So calmly does she teach that shy students bloom").',
    ],
    examples: [
      { english: 'So clear were her vocal examples that every trainee copied pitch smoothly.', vietnamese: 'Các ví dụ luyện giọng của cô rõ ràng đến mức học viên nào cũng bắt chước êm ái.' },
      { english: 'Such was the ferry crew’s calm poise that anxious flyers relaxed instantly.', vietnamese: 'Phong thái điềm tĩnh của thủy thủ đoàn lớn đến nỗi khách bay lo âu bỗng nhẹ nhõm ngay.' },
      { english: 'So rapidly did river swells climb overnight that dock guards closed gates early.', vietnamese: 'Mực nước sông dâng nhanh trong đêm đến nỗi bảo vệ bến phải đóng cổng sớm.' },
      { english: 'So gentle a breeze swept across the rice plain that kites stayed balanced.', vietnamese: 'Ngọn gió lướt qua cánh đồng lúa êm dịu đến mức những cánh diều đứng im giữa trời.' },
      { english: 'Such has been voter backing that solar bus funding doubled calmly.', vietnamese: 'Sự ủng hộ của cử tri lớn đến thế khiến ngân sách xe buýt điện tăng gấp đôi.' },
    ],
    commonMistakes: [
      { wrong: 'So peaceful the coastal harbor looked that painters stayed until dusk.', right: 'So peaceful did the coastal harbor look that painters stayed until dusk.', why: 'Fronting "So + Adj" requires verb/auxiliary inversion ("did the harbor look" or "was the harbor").' },
      { wrong: 'Such intense was heat at midday that even sparrows hid.', right: 'Such was the intense heat at midday that even sparrows hid.', why: 'Follow fronted "Such" directly with "was + noun phrase" (or switch to "So intense was...").' },
    ],
    comparisons: [
      { structure: 'So + Adj vs. Such + Noun', difference: '"So + Adj" tracks intensity ("So sharp was pain"); "Such + be + Noun" spotlights magnitude ("Such was their relief").', example: 'So quick was relief vs. Such was their relief.' },
    ],
    speakingTip: 'Save one crisp "So impressive was..." for memorable Part 2 climax evaluations so speech stays crisp rather than over-dramatic.',
    writingTip: 'Opening a conclusion effect clause with "So severe has urban heat become that..." elevates Band 8+ syntactic variety immediately.',
    reviewSummary: 'So + Adj/Adv + Aux/Be + S + that...; Such + Be + Noun + that...; NEVER skip subject-verb inversion.',
    quiz: [
      gEx({ id: 'qc1-09-1', topicId: 'gram-c1-09-so-such-inversion', type: 'multiple_choice', instruction: 'Pick valid inverted degree grammar.', prompt: '___ was the precision of the bamboo bridge joinery that not one iron nail was needed.', options: ['So', 'Such', 'As', 'Very'], correctAnswer: 'Such', explanation: 'Fronting directly before "was + Noun Phrase" ("the precision") requires "Such".', explanationVi: 'Đảo ngữ đứng ngay trước "was + cụm danh từ" dùng "Such" (không dùng "So").', difficulty: 2 }),
      gEx({ id: 'qc1-09-2', topicId: 'gram-c1-09-so-such-inversion', type: 'fill_blank', instruction: 'Supply the inverted auxiliary verb cleanly.', prompt: 'So persuasively ___ the coastal mayor present safety charts that doubters nodded.', correctAnswer: 'did', explanation: 'Fronted adverb "So persuasively" modifying past lexical verb "present" requires inverted "did".', explanationVi: 'Trạng từ "So persuasively" đảo lên đầu với động từ thường quá khứ cần trợ động từ "did".', difficulty: 2 }),
      gEx({ id: 'qc1-09-3', topicId: 'gram-c1-09-so-such-inversion', type: 'error_correction', instruction: 'Invert the subject and verb cleanly.', prompt: 'Rewrite accurately: "So delicate those handmade ceramics are that couriers pack double foam."', correctAnswer: 'So delicate are those handmade ceramics that couriers pack double foam.', explanation: 'Invert linking verb "are" ahead of subject "those handmade ceramics".', explanationVi: 'Phải đảo động từ to be "are" lên trước chủ ngữ "those handmade ceramics".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-10-delayed-only-not-until-inversion',
    cefrLevel: 'C1',
    title: 'Delayed Main-Clause Inversion (Only After / Only When / Not Until / Only By)',
    summary: 'Avoid the #1 C1 inversion error by placing inversion in the MAIN clause rather than inside the opening time clause.',
    summaryVi: 'Đảo ngữ trễ ở MỆNH ĐỀ CHÍNH sau: Only after, Only when, Only by, Not until (tuyệt đối KHÔNG đảo ngay ở mệnh đề phụ đầu câu!).',
    objectives: [
      'Spot the Delayed Trigger Rule: leave the subordinate phrase/clause in NORMAL word order, then invert Aux + Subject in the MAIN second clause.',
      'Handle four key triggers reliably: "Not until...", "Only when...", "Only after...", and "Only by + V-ing...".',
      'Distinguish "Only then / Only later" (immediate main clause inversion!) vs. "Only after S+V" (waits until second clause!).',
    ],
    detailedExplanation:
      'Most learners learn "Never HAVE I..." quickly, yet fall straight into the #1 C1 exam trap on "Not until / Only after / Only when": inverting TOO EARLY! Remember that "Only after rain stopped..." is an adverbial time opener containing a whole clause inside it—you CANNOT invert INSIDE it (*"Only after did rain stop"* is broken!). Leave Clause 1 completely normal, place NO extra comma, and execute Question Inversion [Aux + Subject + V] at the opening of Clause 2 ("Only after rain stopped DID birds sing")!',
    structures: [
      { label: 'Two-Clause Triggers', formula: 'Only after / Only when / Not until + [Normal S + V] + AUX + S + Main Verb', example: 'Not until midnight did winds drop cleanly.' },
      { label: 'Noun / Gerund Triggers', formula: 'Only after + Noun / Only by + V-ing + AUX + S + Main Verb', example: 'Only by reading aloud can speakers hear rhythm.' },
      { label: 'Single Adverb Shortcut', formula: 'Only then / Only recently / Not since 2010 + AUX + S + Main Verb', example: 'Only recently have solar ferries entered service.' },
    ],
    usageRules: [
      'Wait for the MAIN verb: verify you didn’t use BOTH past tense in the auxiliary AND main verb (*"did boats sailed"* -> "did boats SAIL"!).',
      'Skip commas between Clause 1 and the inverted Main Clause in tight formal prose ("Only when lights warmed up DID crowds cheer").',
    ],
    exceptions: [
      'When "Only" modifies the SUBJECT itself ("Only three students noticed"), NO inversion ever occurs!',
    ],
    examples: [
      { english: 'Not until every safety pin clicked shut did climbers step onto granite.', vietnamese: 'Phải tới khi mọi chốt khóa kêu tách lại thì người leo núi mới bước lên đá hoa cương.' },
      { english: 'Only after testing five filter grades did brewers achieve sweet clarity.', vietnamese: 'Chỉ sau khi thử năm mức lọc khác nhau, thợ pha chế mới đạt được độ thanh trong.' },
      { english: 'Only by spacing weekly reviews consistently can learners curb forgetting.', vietnamese: 'Chỉ bằng cách rải đều lịch ôn hằng tuần người học mới kìm được tốc độ quên.' },
      { english: 'Only when the misty sun climbed overhead did terrace valleys glow bright.', vietnamese: 'Chỉ đến khi mặt trời qua sương lên cao thì thung lũng ruộng bậc thang mới bừng sáng.' },
      { english: 'Not since the 1990s has our coastal town built three wooden libraries.', vietnamese: 'Chưa khi nào kể từ thập niên 1990 thị trấn biển lại dựng ba thư viện gỗ như thế.' },
    ],
    commonMistakes: [
      { wrong: 'Only when arrived our tutor did the debate class settle calmly.', right: 'Only when our tutor arrived did the debate class settle calmly.', why: 'Keep the opening time clause ("when our tutor arrived") uninverted, and save inversion for the main clause.' },
      { wrong: 'Not until Friday afternoon the missing parcel turned up.', right: 'Not until Friday afternoon did the missing parcel turn up.', why: 'Invert auxiliary "did" before "the missing parcel" in the main clause.' },
    ],
    comparisons: [
      { structure: 'Only then DID I realize vs. Only after I saw DID I realize', difference: '"Only then" has one clause so it inverts right away; "Only after I saw" keeps "I saw" normal and inverts "did I realize".', example: 'Only later did she notice vs. Only after checking logs did she notice.' },
    ],
    speakingTip: 'Drop "Not until..." cleanly when sharing pivotal "aha!" learning breakthroughs in interviews.',
    writingTip: '"Only by combining [A] with [B] can policy..." forms a commanding, razor-sharp concluding recommendation in IELTS Task 2.',
    reviewSummary: 'Leave "Only when/after / Not until" sub-clause normal -> INVERT [Aux + S + V] strictly at the start of the MAIN clause!',
    quiz: [
      gEx({ id: 'qc1-10-1', topicId: 'gram-c1-10-delayed-only-not-until-inversion', type: 'multiple_choice', instruction: 'Place inversion in the exact valid clause.', prompt: 'Only after technicians inspected every overhead line ___ across the steel span.', options: ['did trams resume', 'trams did resume', 'resumed trams', 'trams resumed'], correctAnswer: 'did trams resume', explanation: 'Delayed inversion triggers at the start of the main clause ("did trams resume").', explanationVi: 'Đảo ngữ trễ thực hiện ngay đầu mệnh đề chính: "did trams resume".', difficulty: 2 }),
      gEx({ id: 'qc1-10-2', topicId: 'gram-c1-10-delayed-only-not-until-inversion', type: 'fill_blank', instruction: 'Invert the modal cleanly.', prompt: 'Only by planting resilient coastal mangroves ___ (can) villages slow tide erosion.', correctAnswer: 'can', explanation: 'Opening prepositional phrase "Only by + V-ing" triggers modal inversion "can villages slow...".', explanationVi: 'Cụm "Only by + V-ing" đầu câu làm đảo động từ khuyết thiếu "can" lên trước chủ ngữ "villages".', difficulty: 2 }),
      gEx({ id: 'qc1-10-3', topicId: 'gram-c1-10-delayed-only-not-until-inversion', type: 'error_correction', instruction: 'Undo premature sub-clause inversion.', prompt: 'Rewrite accurately: "Not until did fog clear did the small mailboat sail out."', correctAnswer: 'Not until fog cleared did the small mailboat sail out.', explanation: 'Keep "Not until fog cleared" normal S+V past; save inversion solely for "did the small mailboat sail".', explanationVi: 'Giữ mệnh đề phụ "Not until fog cleared" ở trật tự bình thường, chỉ đảo ngữ ở vế chính "did the small mailboat sail".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-11-locative-directional-inversion',
    cefrLevel: 'C1',
    title: 'Locative & Movement Inversion (On the hill stood... / Here comes... / Up went...)',
    summary: 'Create cinematic scene-setting flow by swapping place phrases + whole intransitive verbs ahead of noun subjects.',
    summaryVi: 'Đảo ngữ toàn phần vị trí & phương hướng: đặt cụm nơi chốn lên đầu và đảo cả động từ chính trước danh từ chủ ngữ ("On the desk lay...", "Up went the sails").',
    objectives: [
      'Invert Place/Direction Phrase + FULL Verb + NOUN Subject ("Outside the gate stood two stone lions") — ZERO "do/did" added!',
      'Guard the Pronoun Block Law: NEVER invert if the subject is a PRONOUN ("Here comes THE BUS!" vs. "Here IT comes!", NOT *"Here comes it"*).',
      'Link sentences seamlessly across scenic descriptions and narrative climaxes.',
    ],
    detailedExplanation:
      'Unlike negative inversion ("Never DID I see"), placing a LOCATION or DIRECTION adverbial first ("Beside the oak bench...", "Down the valley...", "There...", "Here...") triggers FULL SUBJECT-VERB SWAP without inserting "do/did"! Look how visual it feels: you pan the camera across the setting FIRST ("At the top of the ridge..."), then reveal what sits there ("...stood an antique watchtower!"). Critical limitation: this full swap ONLY works with a real NOUN subject ("Up jumped THE CAT") — swap in a pronoun and normal order returns immediately ("Up IT jumped"!).',
    structures: [
      { label: 'Static Locative Swap', formula: 'Place Prepositional Phrase + stand/sit/lie/hang/be + NOUN Subject', example: 'Along the stone bridge hung warm silk lanterns.' },
      { label: 'Dynamic Direction Swap', formula: 'Down / Up / Out / Away / Off + Motion Verb + NOUN Subject', example: 'Away flew three white herons into dawn light!' },
      { label: 'Pronoun Subject Shield', formula: 'Adverb + PRONOUN + Verb (NO INVERSION!)', example: 'Here comes the boat! vs. Here it comes!' },
    ],
    usageRules: [
      'Verify verb agreement carefully looking FORWARD to the trailing noun ("In the drawer LAY two brass keys", NOT *"lies two keys"*!).',
      'Reserve full locative inversion strictly for linking/posture/motion verbs (be, stand, lie, sit, hang, live, come, go, run, fly) — NEVER passive or direct object transitive verbs (*"On the porch painted Minh the gate"* is invalid!).',
    ],
    exceptions: [
      '"So" / "Neither" echo agreements follow auxiliary rules rather than full locative inversion.',
    ],
    examples: [
      { english: 'High above the misty cedar pass stood a small timber bell shrine.', vietnamese: 'Tít phía trên đèo thông mù sương sừng sững một ngôi miếu chuông gỗ nhỏ.' },
      { english: 'Beside every tea counter rested small porcelain cups for morning guests.', vietnamese: 'Bên cạnh mỗi quầy trà đều đặt sẵn những chén sứ nhỏ cho khách sáng.' },
      { english: 'Out from bamboo reeds glided a wooden sampan carrying yellow lilies.', vietnamese: 'Từ trong rặng tre lướt ra một chiếc thuyền mộc chở đầy hoa loa kèn vàng.' },
      { english: 'Look—here comes the harbor shuttle right on cue! Ah, there it goes!', vietnamese: 'Nhìn kìa—xe trung chuyển cảng tới đúng giờ rồi! Ồ, nó vừa chạy qua mất!' },
      { english: 'Among your messy folders lies the exact blueprint our team missed.', vietnamese: 'Giữa đống hồ sơ lộn xộn của bạn nằm chính bản thiết kế cả nhóm tìm mãi.' },
    ],
    commonMistakes: [
      { wrong: 'Down the steps dashed he cleanly carrying dry luggage.', right: 'Down the steps he dashed cleanly carrying dry luggage.', why: 'Pronoun subjects ("he, it, they") NEVER follow inverted verbs after directional phrases.' },
      { wrong: 'Inside the oak cabinet stands two antique silver teapots.', right: 'Inside the oak cabinet stand two antique silver teapots.', why: 'Plural post-verbal subject "two antique silver teapots" governs plural verb "stand".' },
    ],
    comparisons: [
      { structure: 'Never DID he stand vs. On the hill STOOD a tree', difference: 'Negative triggers split auxiliary + S ("did he"); Place/direction triggers invert full verb + noun ("stood a tree") with zero "did"!', example: 'Rarely did fog lift vs. Above town hung dense fog.' },
    ],
    speakingTip: 'Use lively everyday "Here comes [Bus 14 / the rain]!" vs. "There it goes!" fluently with crisp rising intonation.',
    writingTip: 'Locative inversion shines cleanly in descriptive passages and IELTS Task 1 map descriptions ("Across the northern bank ran a tree-lined walkway").',
    reviewSummary: 'Place/Direction + full intransitive Verb + NOUN ("Beside lakes sat cabins"); Match verb number to trailing noun; Pronouns keep S+V ("Here it comes").',
    quiz: [
      gEx({ id: 'qc1-11-1', topicId: 'gram-c1-11-locative-directional-inversion', type: 'multiple_choice', instruction: 'Observe the pronoun-shield rule.', prompt: 'The gate attendant waved twice, and smoothly ___ along the gleaming rails.', options: ['away glided it', 'away did it glide', 'away it glided', 'glided away it'], correctAnswer: 'away it glided', explanation: 'Pronoun subject "it" never inverts after directional "away": use "away it glided".', explanationVi: 'Chủ ngữ là đại từ nhân xưng ("it") không bao giờ đảo sau động từ: giữ trật tự "away it glided".', difficulty: 2 }),
      gEx({ id: 'qc1-11-2', topicId: 'gram-c1-11-locative-directional-inversion', type: 'fill_blank', instruction: 'Match verb agreement with trailing subject.', prompt: 'Hanging brightly beneath curved pagoda eaves ___ (be) twenty painted paper lanterns.', correctAnswer: 'were', acceptableAnswers: ['are'], explanation: 'Plural subject "twenty painted paper lanterns" demands plural "were/are".', explanationVi: 'Chủ ngữ thật đứng sau động từ là số nhiều ("twenty lanterns") nên chia "were" hoặc "are".', difficulty: 2 }),
      gEx({ id: 'qc1-11-3', topicId: 'gram-c1-11-locative-directional-inversion', type: 'error_correction', instruction: 'Remove unnecessary "did" inside locative swap.', prompt: 'Rewrite accurately: "At the edge of the pond did sit a silent white crane."', correctAnswer: 'At the edge of the pond sat a silent white crane.', explanation: 'Locative inversion swaps the full lexical verb ("sat") directly ahead of the noun without "did".', explanationVi: 'Đảo ngữ cụm nơi chốn đảo thẳng động từ chính "sat" lên trước danh từ, không mượn trợ động từ "did".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-12-inverted-conditionals-mixed',
    cefrLevel: 'C1',
    title: 'Inverted Conditionals (Should / Were / Had) & Formal Contingencies',
    summary: 'Drop "if" effortlessly in formal Type 1, Type 2, and Type 3/Mixed conditionals without tripping on negative "not".',
    summaryVi: 'Đảo ngữ câu điều kiện nâng cao (bỏ "If"): Should (loại 1), Were... to V1 (loại 2), Had + S + (not) + V3 (loại 3 & trộn).',
    objectives: [
      'Transform Type 1 ("If you need... -> Should you need..."), Type 2 ("If I were -> Were I...; If costs rose -> Were costs to rise..."), and Type 3 ("Had we known...").',
      'Separate negative "not" cleanly AFTER the subject ("Had they NOT noticed..."), NEVER contracted *"Hadn’t they"*!',
      'Apply "Were it not for..." and "Had it not been for..." gracefully in Band 8 persuasive essays.',
    ],
    detailedExplanation:
      'Dropping "if" and inverting the first helper brings crisp elegance to formal emails, contracts, and IELTS essays. Type 1 fronts "SHOULD" ("Should any delay occur, please ring dispatch"). Type 2 ONLY allows inverting "WERE" — if your main verb is an action ("If solar prices dropped"), insert "WERE + Subject + TO + V1" ("Were solar prices to drop..."). Type 3 fronts "HAD" ("Had rescuers arrived earlier..."). CRITICAL GUARD: never attach "n’t" to inverted openers — ALWAYS place full "not" AFTER the subject ("Were it not for...", "Had she not checked...")!',
    structures: [
      { label: 'Formal Contingency (Type 1)', formula: 'SHOULD + S (+ not) + V1, Main Clause (will/imperative)', example: 'Should questions arise, contact student reception.' },
      { label: 'Hypothetical Action (Type 2)', formula: 'WERE + S (+ not) + TO + V1 / Adjective, S + would V1', example: 'Were ferries to operate hourly, commutes would ease.' },
      { label: 'Counterfactual Past (Type 3 / Mixed)', formula: 'HAD + S (+ not) + V3, S + would (have V3 / V1 now)', example: 'Had it not been for steady teamwork, crops would have failed.' },
    ],
    usageRules: [
      'Remember "Had I not..." NEVER shrinks to *"Hadn’t I..."*, and "Were she not..." NEVER shrinks to *"Weren’t she..."*!',
      '"If it weren’t for X" compresses cleanly to "Were it not for X"; "If it hadn’t been for X" compresses to "Had it not been for X".',
    ],
    exceptions: [
      'Even first conditional "Should you happen to see..." gently expresses rare polite "by any chance" humility!',
    ],
    examples: [
      { english: 'Should afternoon gusts intensify above thirty knots, boat sails dock immediately.', vietnamese: 'Nếu gió chiều mạnh vượt ba mươi hải lý, thuyền buồm sẽ cập bến ngay.' },
      { english: 'Were transit authorities to open dedicated night rail, highway freight would ease.', vietnamese: 'Giá như cơ quan giao thông mở tuyến đường sắt đêm chuyên biệt, tải trọng đường bộ sẽ giảm.' },
      { english: 'Had mechanics not spotted hairline axle cracks Friday, weekend tours might have stalled.', vietnamese: 'Nếu thợ máy không phát hiện vết nứt trục hôm thứ Sáu, tour cuối tuần có lẽ đã kẹt cứng.' },
      { english: 'Were it not for neighborly bamboo floodgates, basement archives would stay damp.', vietnamese: 'Nếu không có hệ thống cửa ngăn lũ bằng tre của bà con, kho lưu trữ tầng hầm đã ẩm ướt rồi.' },
      { english: 'Had she accepted that coastal scholarship back then, she would lead a marine lab today.', vietnamese: 'Giá như ngày ấy cô nhận học bổng vùng biển, hôm nay cô đã điều hành một phòng thí nghiệm biển rồi.' },
    ],
    commonMistakes: [
      { wrong: 'Hadn’t they carried offline river maps, walkers would have wandered miles.', right: 'Had they not carried offline river maps, walkers would have wandered miles.', why: 'Negative inverted conditionals split "Had + Subject + not", never *"Hadn’t + Subject"*.' },
      { wrong: 'Were the city lowers tunnel fees tomorrow, drivers would cross freely.', right: 'Were the city to lower tunnel fees tomorrow, drivers would cross freely.', why: 'Inverted Type 2 action verbs require "Were + Subject + to + base V1".' },
    ],
    comparisons: [
      { structure: 'Were it not for vs. Had it not been for', difference: '"Were it not for..." = ongoing present support/factor NOW; "Had it not been for..." = past rescue/factor yesterday!', example: 'Were it not for solar roofs today vs. Had it not been for her call yesterday.' },
    ],
    speakingTip: '"Should anyone ask..." sounds polished and confident during formal work calls and academic Q&A panels.',
    writingTip: 'Inserting ONE "Had governments invested earlier,..." or "Were subsidies shifted toward rail..." gives Task 2 Band 8 grammatical depth effortlessly!',
    reviewSummary: 'Type 1 -> Should S V1; Type 2 -> Were S (to) V1; Type 3 -> Had S (not) V3; NEVER contract "n’t" before subject!',
    quiz: [
      gEx({ id: 'qc1-12-1', topicId: 'gram-c1-12-inverted-conditionals-mixed', type: 'multiple_choice', instruction: 'Pick valid inverted Type 2 verb frame.', prompt: '___ clean rail passes to cost half as much, commuter highway congestion would ease noticeably.', options: ['If', 'Were', 'Had', 'Should'], correctAnswer: 'Were', explanation: 'Formal Type 2 inversion before "Subject + to V1" ("to cost") requires "Were".', explanationVi: 'Đảo ngữ Điều kiện loại 2 với mẫu "to + V1" ("to cost") mở đầu bằng "Were".', difficulty: 2 }),
      gEx({ id: 'qc1-12-2', topicId: 'gram-c1-12-inverted-conditionals-mixed', type: 'fill_blank', instruction: 'Fix negative separation in Type 3 inversion.', prompt: 'Had our team ___ verified every audio file before departure, live playback would have failed.', correctAnswer: 'not', explanation: 'In inverted negative conditionals, place "not" directly AFTER the subject ("Had our team not").', explanationVi: 'Trong đảo ngữ phủ định, đặt chữ "not" ngay sau chủ ngữ ("Had our team not").', difficulty: 2 }),
      gEx({ id: 'qc1-12-3', topicId: 'gram-c1-12-inverted-conditionals-mixed', type: 'error_correction', instruction: 'Eliminate contracted negative in inversion.', prompt: 'Rewrite accurately: "Weren’t it for tireless harbor volunteers, oyster beds would remain buried in plastic."', correctAnswer: 'Were it not for tireless harbor volunteers, oyster beds would remain buried in plastic.', explanation: 'Expand inverted negative to "Were it not for", never *"Weren’t it for"*.', explanationVi: 'Không viết tắt *"Weren’t it for"*; phải tách chuẩn thành "Were it not for".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-13-concessive-inversion-as-though',
    cefrLevel: 'C1',
    title: 'Inverted Concessives (Tired As He Was / Much As I Respect / Try As She Might)',
    summary: 'Express striking resilience and balanced diplomacy effortlessly by fronting adjectives, verbs, or nouns before "as / though".',
    summaryVi: 'Cấu trúc nhượng bộ đảo ngữ cao cấp: Tính từ/Trạng từ + as/though + S + V ("Tired as he was..."), "Much as...", và "Try as she might...".',
    objectives: [
      'Form "Adj / Adv + as / though + Subject + Verb" cleanly meaning "Even though he was exhausted..."!',
      'Apply idiomatic verbal concession "Verb + as + S + may/might/could" ("Try as we might, sparks failed").',
      'Use "Noun (no article!) + as + S + is/was" ("Child though she was, she stayed calm").',
    ],
    detailedExplanation:
      'While everyday English opens concessions with "Although he was exhausted, he finished calmly", C1 mastery pulls the core ADJECTIVE, ADVERB, VERB, or NOUN straight to the front right ahead of "as" or "though": "Exhausted AS he was, he walked every mile!" Two golden nuances shine on C1 exams: (1) Putting a singular NOUN first DROPS "a/an" ("Beginner though she was, her pitch rang pure", NEVER *"A beginner though..."*); (2) "Much as I admire..." smoothly softens disagreement before a pivot!',
    structures: [
      { label: 'Fronted Adj / Adv', formula: 'Adjective / Adverb + AS / THOUGH + Subject + Verb, Main Clause', example: 'Steep as the stone path was, elders paced evenly.' },
      { label: 'Zero-Article Noun', formula: 'Bare Singular Noun (NO a/an!) + AS / THOUGH + S + be', example: 'Student though he was, his question stumped pros.' },
      { label: 'Emphatic Verb Attempt', formula: 'Base Verb V1 + AS + S + may / might / would / could | MUCH AS + S + V', example: 'Try as they might, locks refused to budge.' },
    ],
    usageRules: [
      'Both "as" and "though" work smoothly after adjectives ("Cold as/though it felt..."), EXCEPT after fronted bare nouns or "Much", where "though" or "as" prefers tight matching ("Much as I appreciate..." uses AS, not *much though*).',
      'NEVER retain "a/an" when fronting a countable noun ("Genius though she was", NOT *"A genius though she was"*!).',
    ],
    exceptions: [
      'Idiomatic "Fail though it may" works similarly to "Try as she might", signaling noble persistence.',
    ],
    examples: [
      { english: 'Exhausted as the cyclists felt by mile forty, nobody stopped pedaling.', vietnamese: 'Dù các tay đua đã rã rời ở dặm thứ bốn mươi, chẳng một ai dừng đạp.' },
      { english: 'Much as I appreciate quick digital notes, paper flashcards aid recall deeper.', vietnamese: 'Dẫu mình rất trân trọng ghi chép số nhanh gọn, thẻ giấy vẫn giúp nhớ sâu hơn.' },
      { english: 'Try as volunteers might, dense floating hyacinths clogged wooden sluices overnight.', vietnamese: 'Dù tình nguyện viên cố sức thế nào, bèo tây dày đặc vẫn bít kín cống gỗ qua đêm.' },
      { english: 'Beginner though Minh was in September, his clear diction won praise by May.', vietnamese: 'Dẫu hồi tháng Chín Minh mới chỉ là người mới, đến tháng Năm phát âm chuẩn của cậu đã được khen ngợi.' },
      { english: 'Briskly as we walked past dawn lanterns, morning breezes outpaced us.', vietnamese: 'Dẫu tụi mình bước thật nhanh qua hàng đèn sớm, gió mai vẫn lướt nhanh hơn.' },
    ],
    commonMistakes: [
      { wrong: 'Although tired as she looked, Grandma baked five chestnut trays.', right: 'Tired as she looked, Grandma baked five chestnut trays.', why: 'Never combine "Although" with fronted "as"; drop "Although" cleanly.' },
      { wrong: 'A teenager though she was, Linh managed the entire market ledger cleanly.', right: 'Teenager though she was, Linh managed the entire market ledger cleanly.', why: 'Inverted noun concessions drop articles ("a/an"): "Teenager though she was".' },
    ],
    comparisons: [
      { structure: 'Although it was steep vs. Steep as it was', difference: 'Identical meaning, while "Steep as it was" foregrounds the vivid obstacle FIRST with lyrical rhythm.', example: 'Although she tried hard vs. Hard as she tried.' },
    ],
    speakingTip: 'Start diplomatic disagreements smoothly with "Much as I agree with [point A], I’d also suggest..." — polite C1 conversation gold!',
    writingTip: 'One crisp "Important though technology remains,..." inside a Task 2 topic transition builds mature, authoritative academic voice.',
    reviewSummary: 'Adj/Adv/Bare Noun (NO a/an!) + as/though + S + V; Much as I respect...; Try as S might...',
    quiz: [
      gEx({ id: 'qc1-13-1', topicId: 'gram-c1-13-concessive-inversion-as-though', type: 'multiple_choice', instruction: 'Observe zero-article noun fronting.', prompt: '___ though Mai was in open-water rowing, her rhythmic strokes steadied the whole crew.', options: ['A novice', 'Novice', 'Being a novice', 'Although novice'], correctAnswer: 'Novice', explanation: 'Inverted concessive nouns preceding "as/though" strictly omit articles ("a/an").', explanationVi: 'Danh từ đưa ra đầu mệnh đề nhượng bộ với "though / as" luôn bỏ mạo từ "a/an".', difficulty: 3 }),
      gEx({ id: 'qc1-13-2', topicId: 'gram-c1-13-concessive-inversion-as-though', type: 'fill_blank', instruction: 'Complete diplomatic concession frame.', prompt: '___ as I admire bold modern towers, shaded wooden courtyards cool neighborhoods better.', correctAnswer: 'Much', explanation: 'Idiomatic diplomatic concession uses "Much as + Subject + Verb".', explanationVi: 'Cụm nhượng bộ lịch sự mở đầu diễn đạt sự tôn trọng trước khi phản biện là "Much as...".', difficulty: 2 }),
      gEx({ id: 'qc1-13-3', topicId: 'gram-c1-13-concessive-inversion-as-though', type: 'error_correction', instruction: 'Remove redundant although in fronted concession.', prompt: 'Rewrite accurately: "Although challenging as mountain acoustics sounded, audio tracks stayed crisp."', correctAnswer: 'Challenging as mountain acoustics sounded, audio tracks stayed crisp.', explanation: 'Drop "Although" when fronting adjective + "as".', explanationVi: 'Đã đảo tính từ ra trước "as" thì bỏ chữ "Although" thừa ở đầu câu.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-14-whoever-whatever-no-matter',
    cefrLevel: 'C1',
    title: 'Universal Relatives (Whoever / Whatever / However vs. No Matter Wh-)',
    summary: 'Avoid broken prepositional clauses like *"Give it to no matter who"* by spotting when "No matter..." fails grammatically.',
    summaryVi: 'Phân biệt đại từ phiếm chỉ "Whoever / Whatever / However" (dùng được làm chủ/tân ngữ và nhượng bộ) với cụm "No matter + từ hỏi" (CHỈ dùng cho mệnh đề nhượng bộ).',
    objectives: [
      'Distinguish Noun-Slot clauses ("Invite whoever finishes early" / "Eat whatever arrives") from Adverbial Concession ("However fast we cycle...").',
      'Block *"no matter who/what"* from functioning inside direct objects, subjects, or right after prepositions!',
      'Position adjectives/adverbs immediately hugging "However / No matter how" ("However difficult it looks...").',
    ],
    detailedExplanation:
      'Words ending in "-ever" (WHOEVER, WHATEVER, WHICHEVER, WHEREVER, HOWEVER) pull double duty effortlessly! Duty 1 (Noun Substitute = "anyone who / anything that"): they fill Subjects, Direct Objects, and Prepositional Objects ("Hand dry coats to WHOEVER arrives wet"). Duty 2 (Concession = "No matter..."): they mean "it doesn’t matter who/how" ("Whatever happens, breathe steadily"). Crucially, "No matter who/what/how" handles ONLY Duty 2 — NEVER Duty 1 (*"Give passes to no matter who knocks"* crashes grammatically)!',
    structures: [
      { label: 'Noun Slot (NO "No Matter"!)', formula: 'S/Verb/Prep + WHOEVER / WHATEVER / WHICHEVER + Clause', example: 'Ask whoever holds the clipboard. / Choose whichever fits.' },
      { label: 'Adverbial Concession (Interchangeable)', formula: 'Whatever / No matter what S V | However / No matter how ADJ/ADV S V', example: 'Whatever it costs / No matter what it costs, build safety first.' },
      { label: 'Word Order Lock', formula: 'HOWEVER + Adjective / Adverb + Subject + Verb', example: 'However cold water feels, swim calmly.' },
    ],
    usageRules: [
      'Remember "However + ADJ" takes NO semicolon and NO comma right after "However" ("However complex the chart is, stay steady", NOT *"However, complex..."*!).',
      'Use "whichever" when picking freely from a limited visible set ("Pick whichever mug looks cleanest").',
    ],
    exceptions: [
      'Notice "whoever vs. whomever": in formal academic style after prepositions, "whomever" serves if it functions AS THE OBJECT inside its own internal clause ("Talk to whoever arrives first" -> arrives IS subject so keep WHOEVER!; "Give tea to whomever you greet" -> greet HIM -> whomever optional!).',
    ],
    examples: [
      { english: 'Award our top attendance mug cleanly to whoever joins every morning check.', vietnamese: 'Trao chiếc cốc chuyên cần đẹp nhất cho bất kỳ ai tham gia đủ buổi sáng nhé.' },
      { english: 'However tired we feel by Friday, fifteen review cards keep memory sharp.', vietnamese: 'Dẫu thứ Sáu có mệt đến đâu, mười lăm thẻ ôn tập vẫn giữ trí nhớ sắc bén.' },
      { english: 'Order whichever seasonal vegetable dish smells freshest at the market.', vietnamese: 'Gọi món rau theo mùa nào thơm tươi nhất ngoài chợ nhé.' },
      { english: 'No matter how gently winds blow in March, carry a light packable shell.', vietnamese: 'Cho dù gió tháng Ba thổi nhẹ đến đâu, vẫn nhớ mang theo áo khoác mỏng gấp gọn.' },
      { english: 'Whatever difficulties delayed cargo boats earlier now appear safely behind us.', vietnamese: 'Mọi khó khăn làm chậm tàu chở hàng trước kia nay dường như đều đã lùi xa.' },
    ],
    commonMistakes: [
      { wrong: 'Lend those dry spare slippers to no matter who enters barefoot.', right: 'Lend those dry spare slippers to whoever enters barefoot.', why: 'Preposition "to" needs a noun clause headed by "whoever", never adverbial "no matter who".' },
      { wrong: 'However you practice carefully, skipping sleep blurs recall accuracy.', right: 'However carefully you practice, skipping sleep blurs recall accuracy.', why: 'Place modified adverb "carefully" directly adjacent to "However".' },
    ],
    comparisons: [
      { structure: 'However, ... vs. However + Adj...', difference: '"However, rain stopped" = contrast transition (period/semicolon + comma); "However cold water is,..." = degree concession ("no matter how cold").', example: 'Prices rose; however, sales grew. vs. However steep prices are, quality wins.' },
    ],
    speakingTip: 'Drop "No matter how tricky X gets, ..." naturally in Part 3 discussions to sound idiomatic and resolute.',
    writingTip: 'Avoid using *"However, fast..."* with a misplaced comma after "However" when you mean "No matter how fast..."!',
    reviewSummary: 'Whoever/Whatever fill Subjects/Objects/Prep Objects + Concessions; No matter wh- handles Concessions ONLY; pull ADJ/ADV right next to However/No matter how!',
    quiz: [
      gEx({ id: 'qc1-14-1', topicId: 'gram-c1-14-whoever-whatever-no-matter', type: 'multiple_choice', instruction: 'Spot valid noun clause pronoun.', prompt: 'Leave stamped boarding slips inside the green tray beside ___ checks luggage tags today.', options: ['no matter who', 'whoever', 'however', 'whomever else'], correctAnswer: 'whoever', explanation: 'Preposition "beside" needs noun clause subject pronoun "whoever" (never "no matter who").', explanationVi: 'Sau giới từ "beside" cần mệnh đề danh từ làm tân ngữ với "whoever" (làm chủ ngữ cho "checks"), không dùng "no matter who".', difficulty: 2 }),
      gEx({ id: 'qc1-14-2', topicId: 'gram-c1-14-whoever-whatever-no-matter', type: 'fill_blank', instruction: 'Choose restricted option relative.', prompt: 'Between those two bamboo trays, grab ___ sits closer to the door.', correctAnswer: 'whichever', explanation: 'Selecting from a small known set ("Between those two...") prefers "whichever".', explanationVi: 'Chọn giữa một tập hợp hữu hạn có sẵn ("giữa hai chiếc khay...") dùng "whichever".', difficulty: 2 }),
      gEx({ id: 'qc1-14-3', topicId: 'gram-c1-14-whoever-whatever-no-matter', type: 'error_correction', instruction: 'Fix degree order with no matter how.', prompt: 'Rewrite accurately: "No matter how mountain valleys look silent, rare birds watch calmly."', correctAnswer: 'No matter how silent mountain valleys look, rare birds watch calmly.', explanation: 'Pull predicate adjective "silent" immediately after "No matter how": "No matter how silent...".', explanationVi: 'Kéo tính từ "silent" đứng ngay sát "No matter how": "No matter how silent...".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-15-participle-passive-dangling',
    cefrLevel: 'C1',
    title: 'Non-Finite Participles (Being V3 / Having Been V3 / Not Knowing) & Dangling Repair',
    summary: 'Condense passives and prior causes effortlessly into smooth participial openers without creating comic dangling modifiers.',
    summaryVi: 'Mệnh đề phân từ nâng cao (Being V3, Having been V3, Not V-ing) và cách xử lý triệt để lỗi phân từ treo (Dangling Modifier).',
    objectives: [
      'Distinguish simultaneous active (-ing), ongoing passive (Being V3), prior active (Having V3), and prior passive (Having been V3).',
      'Spot and repair dangling participle subjects immediately ("Having finished tea, the lights went off" -> align human "we" right after the comma!).',
      'Negate any participle naturally using leading "Not..." ("Not having noticed signs...").',
    ],
    detailedExplanation:
      'Advanced academic and literary prose condenses bulky "Because it had been repaired twice..." clauses cleanly down to three sharp words: "Having been repaired...". Match BOTH axis choices carefully: Active vs. Passive AND Same-time vs. Earlier-time! Then apply the Subject Lock Check: read the opening participle straight into the FIRST noun immediately after the comma ("Reading the instructions carefully, THE TABLE..." -> Tables don’t read!! Fix main subject to "WE...").',
    structures: [
      { label: 'Active Same-Time / Earlier', formula: '(Not) V-ing / (Not) Having + V3, S + V', example: 'Having checked every tire, Minh rode safely.' },
      { label: 'Passive State / Prior Passive', formula: 'V3 / Being + V3 / Having been + V3, S + V', example: 'Having been warned earlier, crews docked early.' },
      { label: 'Subject Alignment Rule', formula: 'Opening Participle’s DOER/RECEIVER MUST = Main Subject S right after comma!', example: 'Built of teak, the bridge lasts centuries.' },
    ],
    usageRules: [
      'For passive modifiers opening a sentence, plain V3 ("Located by dunes, the inn...") sounds crisper than heavy "Being located...", reserving "Being V3" mainly for ongoing dynamic cause ("Being questioned closely, witnesses paused").',
      'Always front "Not" BEFORE "Having" or "-ing" ("Not realizing...", "Not having been told...").',
    ],
    exceptions: [
      'Fixed idiomatic sentence-comment phrases ("Strictly speaking", "Considering the cost", "Judging from appearances") act independently and don’t require strict subject matching!',
    ],
    examples: [
      { english: 'Having been restored cleanly last spring, the wooden clock chimes sharply.', vietnamese: 'Sau khi được phục chế kỹ lưỡng mùa xuân rồi, chiếc đồng hồ gỗ reo rất thanh.' },
      { english: 'Not knowing the local ferry hours, travelers arrived thirty minutes early.', vietnamese: 'Vì chưa nắm giờ phà địa phương, du khách đến sớm hẳn ba mươi phút.' },
      { english: 'Being watched closely by apprentices, the master potter moved effortlessly.', vietnamese: 'Được các học trò chăm chú dõi theo, bác thợ gốm thao tác nhẹ như không.' },
      { english: 'Surrounded by tall casuarina pines, coastal cottages stay shaded even at noon.', vietnamese: 'Được rừng phi lao cao bao bọc, những căn nhà nhỏ ven biển râm mát ngay cả giữa trưa.' },
      { english: 'Strictly speaking, electric scooters count separately from pedal bicycles.', vietnamese: 'Nói một cách chặt chẽ thì xe máy điện được xếp tách biệt với xe đạp thường.' },
    ],
    commonMistakes: [
      { wrong: 'Walking past dawn flower carts, a fresh jasmine scent drifted smoothly.', right: 'Walking past dawn flower carts, we caught a fresh jasmine scent smoothly.', why: 'Scents cannot walk; align the walking subject ("we") right after the comma.' },
      { wrong: 'Having finish watering bonsai pines, Grandpa poured hot tea.', right: 'Having finished watering bonsai pines, Grandpa poured hot tea.', why: 'Prior active participle requires "Having + past participle V3" ("Having finished").' },
    ],
    comparisons: [
      { structure: 'Built in 1920 vs. Having built in 1920', difference: 'Passive "Built" modifies a received object ("the bridge"); Active "Having built" modifies the human builder ("architects").', example: 'Written clearly, the guide helps vs. Having written clearly, the author rested.' },
    ],
    speakingTip: 'Keep casual spoken participles brief ("Seeing it was late, we grabbed noodles nearby!") rather than stacking heavy "Having been..." aloud.',
    writingTip: 'Use "Having analyzed + [noun],..." cleanly once in Task 2 essays and academic abstracts to link background findings straight to claims.',
    reviewSummary: 'Active: V-ing / Having V3; Passive: V3 / Being V3 / Having been V3; Subject after comma MUST match modifier logic!',
    quiz: [
      gEx({ id: 'qc1-15-1', topicId: 'gram-c1-15-participle-passive-dangling', type: 'multiple_choice', instruction: 'Align participle voice and timing.', prompt: '___ carefully inside dry cedar chests for decades, Grandma’s silk ao dai kept bright color.', options: ['Storing', 'Having stored', 'Having been stored', 'To be storing'], correctAnswer: 'Having been stored', explanation: 'Subject "Grandma’s silk ao dai" passively underwent storage earlier -> prior passive "Having been stored".', explanationVi: 'Chủ ngữ "áo dài lụa" chịu tác động bị động ("được cất giữ nhiều thập kỷ trước đó") nên dùng "Having been stored".', difficulty: 3 }),
      gEx({ id: 'qc1-15-2', topicId: 'gram-c1-15-participle-passive-dangling', type: 'fill_blank', instruction: 'Form negative active participle cleanly.', prompt: '___ (Not / realize) morning gates opened earlier on Sundays, tourists waited outside needlessly.', correctAnswer: 'Not realizing', acceptableAnswers: ['Not having realized'], explanation: 'Active negative simultaneous reason takes leading "Not realizing".', explanationVi: 'Phân từ phủ định chủ động đặt "Not" ra trước: "Not realizing".', difficulty: 2 }),
      gEx({ id: 'qc1-15-3', topicId: 'gram-c1-15-participle-passive-dangling', type: 'error_correction', instruction: 'Eliminate dangling participle mismatch.', prompt: 'Rewrite accurately: "Climbing higher toward pine ridges, misty bays stretched dramatically below."', correctAnswer: 'Climbing higher toward pine ridges, hikers saw misty bays stretch dramatically below.', acceptableAnswers: ['Climbing higher toward pine ridges, we watched misty bays stretch dramatically below.'], explanation: 'Misty bays cannot climb ridges; place human climbers right after the comma.', explanationVi: 'Sửa lỗi phân từ treo: vịnh biển không thể "leo núi", đưa chủ ngữ người ("hikers / we") ra ngay sau dấu phẩy.', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-16-absolute-constructions',
    cefrLevel: 'C1',
    title: 'Absolute Clauses (Weather Permitting / All Things Considered / With Eyes Bright)',
    summary: 'Add vivid independent background details carrying their OWN distinct subject smoothly without conjunction clutter.',
    summaryVi: 'Cấu trúc tuyệt đối (Absolute Construction): Noun + Participle / Adjective với chủ ngữ riêng ("Weather permitting...", "With lights dimmed...").',
    objectives: [
      'Form concise independent noun + participle modifiers ("The ferry having left, we hired bikes") when subjects DIFFER from the main clause!',
      'Deploy idiomatic set absolutes effortlessly ("Weather permitting", "All things considered", "Other factors remaining equal").',
      'Upgrade descriptive visuals using "with + Noun + Participle / Adj / Prep Phrase" ("stood calmly, bamboo hat in hand").',
    ],
    detailedExplanation:
      'What happens when you WANT a neat participle modifier opening ("...having risen"), EXCEPT its subject DIFFERS from the main sentence’s subject ("The fog" != "we")? If you drop "The fog", you create an ugly dangling error! Solution: keep the separate noun RIGHT IN FRONT OF the participle to build an ABSOLUTE CLAUSE ("Morning fog having lifted, hikers climbed upward" or "With lanterns glowing warmly, alleys invited walkers"). Notice how "with" works cleanly too—just skip linking verbs ("with" NEVER adds *"was/were"* inside)!',
    structures: [
      { label: 'Independent Subject + Participle', formula: 'Noun Subject + V-ing / V3 / Adj, + Different-Subject Main Clause', example: 'Her bags already packed, Lan brewed morning tea.' },
      { label: 'Idiomatic Formal Absolutes', formula: 'Weather permitting / Time allowing / All things considered, + Main Clause', example: 'Weather permitting, outdoor music begins at six.' },
      { label: 'Descriptive "With"-Absolute', formula: '(With) + Noun + V-ing / V3 / Prepositional Phrase', example: 'He guided boats calmly, oar resting in wood grooves.' },
    ],
    usageRules: [
      'Never insert finite "is / are / was / were" inside an absolute phrase (*"With prices were rising..."* -> "With prices rising..."!).',
      'Note comma boundary cleanly: separate absolute openers and closers from the main clause with a crisp comma.',
    ],
    exceptions: [
      'Notice preposition "given / barring / pending" acts smoothly like mini-absolutes ("Barring sudden gales, ferries run cleanly").',
    ],
    examples: [
      { english: 'Weather permitting, our astronomy club will set telescopes along the pier.', vietnamese: 'Nếu thời tiết thuận lợi, câu lạc bộ thiên văn sẽ đặt kính thiên văn dọc bến tàu.' },
      { english: 'All tickets having sold out before noon, latecomers booked Sunday trips.', vietnamese: 'Vì toàn bộ vé đã bán sạch trước trưa nên người đến muộn đặt sang chuyến Chủ nhật.' },
      { english: 'Grandfather sat happily on porch steps, steaming clay teapot beside him.', vietnamese: 'Ông ngoại ngồi thư thái trên bậc hiên nhà, bên cạnh là ấm đất nghi ngút khói.' },
      { english: 'With fuel costs steadily declining, rural shuttle routes expanded calmly.', vietnamese: 'Với việc giá nhiên liệu giảm đều, các tuyến xe trung chuyển nông thôn mở rộng êm ái.' },
      { english: 'All things considered, wooden shutters beat thin plastic blinds in heat.', vietnamese: 'Xét mọi khía cạnh, cửa chớp gỗ vẫn vượt trội mành nhựa mỏng dưới trời nắng.' },
    ],
    commonMistakes: [
      { wrong: 'With rain was pouring outside, cyclists rested cleanly inside cafés.', right: 'With rain pouring outside, cyclists rested cleanly inside cafés.', why: 'Inside a "with"-absolute phrase, drop finite "was" and leave participle "pouring".' },
      { wrong: 'The engine having failed -> dangling check: Having fixed the clock, Grandma smiled vs. Weather permit, we sail!', right: 'Weather permitting, we sail smoothly toward Dawn Island.', why: 'Active fixed absolute uses present participle "-ing": "Weather permitting".' },
    ],
    comparisons: [
      { structure: 'Because rain fell vs. Rain falling / With rain falling', difference: 'Adverbial clause ("Because...") needs conjugated verb; absolute drops finite verb, compressing scene gracefully.', example: 'Since wind dropped vs. The wind having dropped.' },
    ],
    speakingTip: '"All things considered, ..." and "Weather permitting, ..." sound wonderfully crisp and natural in Part 1/3 plans and summaries.',
    writingTip: 'Use "All factors considered," or "With urban populations expanding rapidly," once inside IELTS Task 2 introductions or body topic shifts.',
    reviewSummary: 'Absolute keeps OWN distinct noun + participle/adj (NO finite is/was!); Idioms: Weather permitting / All things considered.',
    quiz: [
      gEx({ id: 'qc1-16-1', topicId: 'gram-c1-16-absolute-constructions', type: 'multiple_choice', instruction: 'Eliminate finite verb inside with-absolute.', prompt: 'With coastal winds ___ steadily past dawn, morning ferries slipped calmly through calm channel water.', options: ['were easing', 'eased', 'easing', 'had eased'], correctAnswer: 'easing', explanation: '"With + Noun + Participle" omits finite "were": active wind "easing" fits cleanly.', explanationVi: 'Cấu trúc tuyệt đối "With + Danh từ + Phân từ" không kèm động từ chia thì ("were"), dùng phân từ chủ động "easing".', difficulty: 2 }),
      gEx({ id: 'qc1-16-2', topicId: 'gram-c1-16-absolute-constructions', type: 'fill_blank', instruction: 'Complete standard idiomatic opener.', prompt: 'Weather ___ (permit), sunset violin recitals remain outdoors beside the lotus fountain.', correctAnswer: 'permitting', explanation: 'Set absolute idiom requires present participle "permitting": "Weather permitting".', explanationVi: 'Thành ngữ cấu trúc tuyệt đối cố định mang nghĩa "nếu thời tiết cho phép" là "Weather permitting".', difficulty: 2 }),
      gEx({ id: 'qc1-16-3', topicId: 'gram-c1-16-absolute-constructions', type: 'error_correction', instruction: 'Remove dangling or finite verb inside absolute.', prompt: 'Rewrite accurately: "The final speaker was finished, delegates moved calmly into sunny courtyards."', correctAnswer: 'The final speaker having finished, delegates moved calmly into sunny courtyards.', acceptableAnswers: ['With the final speaker finished, delegates moved calmly into sunny courtyards.', 'When the final speaker finished, delegates moved calmly into sunny courtyards.'], explanation: 'Two independent finite clauses joined by a comma splice convert cleanly via absolute "having finished" or "With...".', explanationVi: 'Hai mệnh đề độc lập nối bằng dấu phẩy bị lỗi; sửa thành cụm tuyệt đối "The final speaker having finished," hoặc "With...".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-17-ellipsis-comparative-reductions',
    cefrLevel: 'C1',
    title: 'Formal Ellipsis & Reduced Comparisons (More Quickly Than Expected / If Necessary)',
    summary: 'Trim wordy repetition cleanly in comparisons, reduced adverbials ("When heated..."), and coordinated clauses without distorting meaning.',
    summaryVi: 'Phép tỉnh lược học thuật: rút gọn so sánh ("better than expected"), rút gọn mệnh đề trạng ngữ ("If needed / While waiting"), và tỉnh lược trong câu ghép.',
    objectives: [
      'Reduce "If it is necessary / When it is heated / While you are waiting" smoothly to "If necessary / When heated / While waiting".',
      'Streamline comparisons cleanly ("fewer leaks than previously recorded") keeping tense/voice accurate.',
      'Spot when careless deletion causes ambiguity ("He likes tea more than his sister" — than she does, OR than he likes his sister!).',
    ],
    detailedExplanation:
      'Concise C1 writing trims predictable words whenever readers restore them cleanly. Two gold patterns lead everywhere: (1) Reduced Adverbials—drop "Subject + be" straight after "when, while, once, although, if, unless" ("Once cooled, tea tastes clean" = Once it is cooled), PROVIDED the main clause subject matches! (2) Elliptical Comparisons—trim repeated verbs after "than / as" ("costs rose faster than projected") while keeping an auxiliary ("...more clearly than she DOES") whenever omitting it creates ambiguity!',
    structures: [
      { label: 'Reduced Adverbial', formula: 'When / While / Once / Though / If / Unless + V3 / V-ing / Adj (+ Clause)', example: 'Although narrow, the stone pass stays safe.' },
      { label: 'Crisp Fixed Reductions', formula: 'If necessary / If possible / When in doubt / As noted above', example: 'Verify battery charges weekly, and top up if needed.' },
      { label: 'Unambiguous Comparison Aux', formula: 'Compare X with Y cleanly adding "does / did / can" if object vs subject blurs', example: 'He visits Hue more often than Lan DOES (not *than Lan*!).' },
    ],
    usageRules: [
      'Never reduce an adverbial clause if its hidden subject differs from the main subject (*"Although exhausting, hikers smiled"* -> NO, hikers weren’t exhausting! Say "Although exhausted, hikers smiled").',
      'Watch preposition preservation when reducing verbs ("We’re happy with the plan, and you should BE too" — keep "be" when the prior verb was lexical or differed from "be"!).',
    ],
    exceptions: [
      'Notice fixed impersonal reductions ("If possible, book Tuesday") omit "it is" comfortably regardless of main subject ("book").',
    ],
    examples: [
      { english: 'When stored inside sealed ceramic jars, green tea retains crisp aroma.', vietnamese: 'Khi được bảo quản trong hũ gốm kín, trà xanh giữ hương thơm tươi rất lâu.' },
      { english: 'The hillside repair crew completed stone resurfacing faster than anticipated.', vietnamese: 'Đội sửa đường đồi hoàn tất rải lại mặt đá nhanh hơn hẳn dự kiến.' },
      { english: 'Although somewhat cramped for six rowers, the wooden boat stayed steady.', vietnamese: 'Tuy hơi chật cho sáu tay chèo, chiếc thuyền gỗ vẫn giữ thăng bằng rất êm.' },
      { english: 'Minh reviews idioms far more systematically than most beginners do.', vietnamese: 'Minh ôn tập thành ngữ bài bản hơn hẳn đa số người mới học.' },
      { english: 'If uncertain about regional departure times, consult ticket boards first.', vietnamese: 'Nếu phân vân về giờ khởi hành từng vùng, hãy tra bảng thông báo vé trước.' },
    ],
    commonMistakes: [
      { wrong: 'My tutor mentors international learners longer than my brother.', right: 'My tutor mentors international learners longer than she mentors my brother.', why: 'Ambiguous bare noun comparison needs either "does" (subject contrast) or verb repetition (object contrast).' },
      { wrong: 'While boiling gently in broth, cooks skim foam calmly.', right: 'While it boils gently in broth, cooks skim foam calmly.', why: '"Cooks" aren’t boiling in broth—restore explicit subject "it boils" when subjects differ.' },
    ],
    comparisons: [
      { structure: 'Once heated vs. Once heating', difference: '"Once heated" (passive: metal is heated by people); "While heating" (active: stove/person heats it).', example: 'When boiled (water!) vs. When boiling water (chef!).' },
    ],
    speakingTip: 'Drop "If possible" and "When needed" naturally into practical answers ("I prefer early buses if possible!").',
    writingTip: 'Use "than initially projected", "as previously noted", and "though undeniably costly," seamlessly in Task 1 & 2 essays.',
    reviewSummary: 'When/Once/Although + V3/Adj matches main subject cleanly; keep Aux ("than she DOES") to prevent double-meaning comparisons.',
    quiz: [
      gEx({ id: 'qc1-17-1', topicId: 'gram-c1-17-ellipsis-comparative-reductions', type: 'multiple_choice', instruction: 'Match reduced passive participle cleanly.', prompt: 'Unless carefully ___ beneath shaded eaves, untreated cedar planks warp in monsoon humidity.', options: ['seasoning', 'to season', 'seasoned', 'having seasoning'], correctAnswer: 'seasoned', explanation: 'Subject "untreated cedar planks" passively receives treatment -> reduced passive "Unless ... seasoned".', explanationVi: 'Chủ ngữ "vải/gỗ tuyết tùng" chịu tác động bị động ("nếu không được phơi xử lý kỹ") dùng rút gọn V3 "seasoned".', difficulty: 2 }),
      gEx({ id: 'qc1-17-2', topicId: 'gram-c1-17-ellipsis-comparative-reductions', type: 'fill_blank', instruction: 'Resolve ambiguous elliptical comparison.', prompt: 'Lan trusts acoustic dictionaries far more readily than her roommate ___ (do).', correctAnswer: 'does', explanation: 'Inserting "does" clarifies that the roommate is the competing truster (subject), not the trusted object.', explanationVi: 'Thêm trợ động từ "does" ở cuối làm rõ nghĩa so sánh hai chủ thể ("hơn bạn cùng phòng tin").', difficulty: 2 }),
      gEx({ id: 'qc1-17-3', topicId: 'gram-c1-17-ellipsis-comparative-reductions', type: 'error_correction', instruction: 'Fix passive/active subject mismatch.', prompt: 'Rewrite accurately: "Although brightly varnished, rain soaked through old deck boards."', correctAnswer: 'Although the deck boards were brightly varnished, rain soaked through them.', acceptableAnswers: ['Although brightly varnished, old deck boards let rain soak through.'], explanation: 'Align main subject "deck boards" cleanly with reduced modifier "brightly varnished", or expand clause.', explanationVi: '"Rain" không phải thứ được quét sơn bóng; sửa chủ ngữ sau dấu phẩy thành "deck boards" hoặc viết đầy đủ mệnh đề.', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-18-nominalization-causal-verbs',
    cefrLevel: 'C1',
    title: 'Academic Nominalization & Precision Causal Verbs (Trigger / Curb / Stem From)',
    summary: 'Condense wordy spoken clauses into authoritative noun phrases linked by vivid analytical verbs.',
    summaryVi: 'Danh từ hóa học thuật (Nominalization) kết hợp động từ nhân quả sắc bén (trigger, exacerbate, curb, stem from) thay thế cho "cause / stop / make".',
    objectives: [
      'Convert wordy verb/adjective chains ("Because cars increased rapidly, fumes worsened") into tight nominal sentences ("Rapid vehicle growth exacerbated fumes").',
      'Separate causal direction sharply: X TRIGGERS / SPURS Y (forward cause->effect) vs. Y STEMS FROM / RESULTS FROM X (backward effect->cause)!',
      'Avoid "nominal bloat" by keeping sentences lively with crisp verbs instead of stacking 5 clunky "-tion" nouns around weak "occur/exist".',
    ],
    detailedExplanation:
      'Notice why Band 8 IELTS essays read crisply in half the words: instead of repeating long "When people migrate rapidly, cities crowd up and water turns scarce", strong writers package actions into clean NOUN PHRASES ("Rapid urban migration strains municipal water supplies"). Pairing one vivid noun phrase subject + ONE precision analytical verb ("trigger, catalyze, curb, mitigate, undermine, stem from") creates authoritative precision without stiff filler!',
    structures: [
      { label: 'Nominalized Cause -> Effect', formula: '[Adj + Action Noun] + triggers / spurs / exacerbates / curbs + [Object Noun]', example: 'Unplanned logging accelerates hillside erosion.' },
      { label: 'Backward Attribution', formula: '[Effect Noun] + stems from / arises from / is rooted in + [Root Cause]', example: 'Grid outages often stem from aging transformers.' },
      { label: 'Avoiding Weak Bloat', formula: 'Prefer concise "They implemented rules" OVER wordy "An implementation of rules occurred"', example: 'Keep one vivid verb active!' },
    ],
    usageRules: [
      'Check direction carefully: NEVER reverse "stem from" — mistakes STEM FROM gaps (Effect stems from Cause), whereas causes LEAD TO mistakes!',
      'Form nominal suffixes accurately: grow -> growth, expand -> expansion, scarce -> scarcity, reliable -> reliability, adopt -> adoption.',
    ],
    exceptions: [
      'Notice spoken summaries still thrive on crisp humans+verbs ("When buses arrive on time, commuters leave cars home") — match register cleanly to audience!',
    ],
    examples: [
      { english: 'The gradual expansion of shaded cycling corridors curbed midday traffic.', vietnamese: 'Sự mở rộng dần các hành lang xe đạp rợp bóng mát giúp kiềm chế kẹt xe giữa trưa.' },
      { english: 'Frequent harbor delays largely stem from outdated loading cranes.', vietnamese: 'Tình trạng chậm trễ thường xuyên tại cảng phần lớn bắt nguồn từ cần cẩu cũ kỹ.' },
      { english: 'Sustained coastal reforestation mitigates storm surge damage effectively.', vietnamese: 'Việc trồng rừng ngập mặn ven biển bền bỉ giúp giảm nhẹ thiệt hại triều cường hiệu quả.' },
      { english: 'Shortage of clear bilingual signage triggers needless platform confusion.', vietnamese: 'Sự thiếu hụt biển chỉ dẫn song ngữ rõ ràng gây ra nhầm lẫn không đáng có tại sân ga.' },
      { english: 'Strict inspection audits restored public trust in rural ferry safety.', vietnamese: 'Các đợt kiểm định nghiêm minh đã khôi phục niềm tin của người dân vào an toàn phà nông thôn.' },
    ],
    commonMistakes: [
      { wrong: 'Careless littering often stems from river blockages.', right: 'River blockages often stem from careless littering.', why: '"Stem from" points FROM Effect back TO Cause (littering causes blockages, not vice versa!).' },
      { wrong: 'A rapid making decision about fuel cuts made improvements.', right: 'Swift decision-making on fuel efficiency drove measurable savings.', why: 'Form idiomatic nominal compound "decision-making" and choose crisp active verb "drove".' },
    ],
    comparisons: [
      { structure: 'lead to / trigger vs. stem from / hinge on', difference: '"A triggers B" (A -> B); "B stems from A" (B <- A). Reversing them flips cause and effect backwards!', example: 'Stress triggers mistakes vs. Mistakes stem from haste.' },
    ],
    speakingTip: 'Keep spoken style natural and human first—weave ONE nominal phrase cleanly ("Lack of green space..." or "Rising rent...") rather than sounding like a legal contract.',
    writingTip: 'Transform weak verbs ("is bad for / causes problems for") immediately into crisp academic pairs ("erodes, undermines, exacerbates, impedes").',
    reviewSummary: 'Nominal Noun + Active Analytical Verb ("curb, spur, undermine"); X triggers Y vs. Y stems from X; avoid nominal bloat.',
    quiz: [
      gEx({ id: 'qc1-18-1', topicId: 'gram-c1-18-nominalization-causal-verbs', type: 'multiple_choice', instruction: 'Match causal arrow direction cleanly.', prompt: 'Repeated coastal ferry cancellations ___ steep silt buildup near harbor entrances.', options: ['triggered', 'exacerbated', 'stem from', 'curbed'], correctAnswer: 'stem from', explanation: 'Effect ("cancellations") points back to underlying Cause ("silt buildup") via "stem from".', explanationVi: 'Hệ quả ("hủy chuyến phà") bắt nguồn từ nguyên nhân ("bùn bồi lấp") dùng đúng chiều "stem from".', difficulty: 2 }),
      gEx({ id: 'qc1-18-2', topicId: 'gram-c1-18-nominalization-causal-verbs', type: 'fill_blank', instruction: 'Nominalize the verb "adopt" accurately.', prompt: 'Rapid ___ (adopt) of rooftop solar arrays eased summer afternoon grid peaks.', correctAnswer: 'adoption', explanation: 'Abstract action noun derived from "adopt" is "adoption".', explanationVi: 'Danh từ hóa động từ "adopt" thành "adoption" (sự áp dụng rộng rãi).', difficulty: 1 }),
      gEx({ id: 'qc1-18-3', topicId: 'gram-c1-18-nominalization-causal-verbs', type: 'error_correction', instruction: 'Reverse broken causal arrow.', prompt: 'Rewrite accurately (smoke is the cause): "Morning woodsmoke stems from severe eye irritation."', correctAnswer: 'Severe eye irritation stems from morning woodsmoke.', acceptableAnswers: ['Morning woodsmoke triggers severe eye irritation.', 'Morning woodsmoke leads to severe eye irritation.'], explanation: 'Place Effect ("Severe eye irritation") before "stems from", or keep cause first with "triggers / leads to".', explanationVi: '"Stems from" đứng sau kết quả ("Severe eye irritation stems from..."), hoặc giữ khói làm chủ ngữ với "triggers".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-19-dare-need-semi-modals',
    cefrLevel: 'C1',
    title: 'Semi-Modals (Needn’t Have vs. Didn’t Need To | Dare / Daren’t / Lexical Syntax)',
    summary: 'Distinguish wasted past effort from avoided effort and handle dual modal/lexical syntax of "need" and "dare" smoothly.',
    summaryVi: 'Động từ bán khuyết thiếu C1: phân biệt "needn’t have V3" (làm thừa rồi) vs. "didn’t need to V1" (biết trước nên khỏi làm) và cách dùng kép của "dare / need".',
    objectives: [
      'Separate unnecessary past execution ("You needn’t have brought extra coats!") from saved effort ("Admission was free, so we didn’t need to pay").',
      'Spot modal behavior of "need/dare" in negatives/questions ("Need we wait?", "She dare not speak") — NO "-s" and NO "to"!',
      'Keep full lexical grammar tidy whenever using "do/don’t/doesn’t/did" ("She doesn’t dare to jump").',
    ],
    detailedExplanation:
      'Both "need" and "dare" sit on the bridge between pure modals (can, must — zero "-s", zero "to", direct inversion) and ordinary lexical verbs (needs to, didn’t dare to). Notice modal uses shine strictly in negatives and questions ("You needn’t worry", "How dare you!"). In the past, splitting modal vs. lexical creates a famous C1 meaning divide: "I didn’t need to book" = I knew beforehand and saved time; "I needn’t have booked" = I ALREADY bought/did it unnecessarily!',
    structures: [
      { label: 'Wasted Hindsight Action', formula: 'S + NEEDN’T HAVE + V3 (Actually DID it!)', example: 'You needn’t have cooked so much—five already ate!' },
      { label: 'Skipped Unneeded Action', formula: 'S + DIDN’T NEED TO + V1 (Usually NOT done)', example: 'Ferries accepted phone QR, so we didn’t need to print.' },
      { label: 'Modal vs. Lexical Dare/Need', formula: 'Modal: Need he go? / Daren’t tell | Lexical: Does he need TO go? / Doesn’t dare (to) tell', example: 'Nobody dared (to) complain. / How dare they!' },
    ],
    usageRules: [
      'NEVER mix both halves: *"didn’t need V1"* (missing "to"!) or *"needn’t to worry"* (extra "to"!) breaks modal vs. lexical balance!',
      'Positive modal *"He need come"* is banned — affirmative statements ALWAYS use lexical "He NEEDS TO come".',
    ],
    exceptions: [
      '"Need" + passive gerund works concisely too without "be": "Your bike brakes need checking" (= need to be checked!).',
    ],
    examples: [
      { english: 'Oh, you needn’t have washed those spare spoons—we have fresh trays!', vietnamese: 'Ôi bạn chẳng cần rửa mấy chiếc thìa dự phòng đó đâu—tụi mình còn khay mới mà!' },
      { english: 'Because museum doors stood wide open free on Sundays, nobody needed to pay.', vietnamese: 'Vì cửa bảo tàng mở miễn phí vào Chủ nhật nên chẳng ai cần trả tiền vé cả.' },
      { english: 'Need we check every luggage tag twice before ferry departure?', vietnamese: 'Tụi mình có cần kiểm tra lại từng thẻ hành lý hai lần trước khi phà chạy không?' },
      { english: 'So steep looked the granite ridge that timid trekkers daren’t glance down.', vietnamese: 'Vách đá hoa cương trông dốc đứng đến nỗi người đi yếu tim chẳng dám nhìn xuống.' },
      { english: 'These faded oak balcony shutters definitely need oiling before summer heat.', vietnamese: 'Mấy cánh chớp ban công gỗ sồi bạc màu này chắc chắn cần được tra dầu trước nắng hè.' },
    ],
    commonMistakes: [
      { wrong: 'You needn’t to carry three bottles—fresh fountains sit nearby.', right: 'You needn’t carry three bottles—fresh fountains sit nearby.', why: 'Modal "needn’t" takes bare infinitive V1 without "to" (or lexical "don’t need to carry").' },
      { wrong: 'Our guide didn’t need bring cash because hostels waived fees -> meant: waived at desk yet he withdrew cash early: He needn’t have cash.', right: 'We needn’t have withdrawn extra cash—both hostels took bank transfers.', why: 'Action already performed unnecessarily in hindsight uses "needn’t have + V3".' },
    ],
    comparisons: [
      { structure: 'didn’t need to buy vs. needn’t have bought', difference: '"didn’t need to buy" = saw full fridge first, saved money; "needn’t have bought" = bought milk, came home and saw two full cartons!', example: 'Saved trouble (didn’t need to) vs. Double work in hindsight (needn’t have V3).' },
    ],
    speakingTip: '"You really shouldn’t have!" and "Oh, you needn’t have bothered!" are warm British thank-you gems when someone brings thoughtful gifts.',
    writingTip: 'Use concise "needs + V-ing" ("Rural bridge approaches urgently need widening") cleanly in formal planning critiques.',
    reviewSummary: 'needn’t have V3 = done unnecessarily; didn’t need to V1 = skipped beforehand; Modal negatives/questions drop "to" ("Need we...?").',
    quiz: [
      gEx({ id: 'qc1-19-1', topicId: 'gram-c1-19-dare-need-semi-modals', type: 'multiple_choice', instruction: 'Separate wasted action from avoided action.', prompt: 'Hold on—Minh brought a soaked plastic coat indoors after walking home only to find two dry ones waiting inside: he ___ lugged that heavy bag upstairs!', options: ['didn’t need to', 'needn’t have', 'didn’t need', 'needn’t to have'], correctAnswer: 'needn’t have', explanation: 'He ALREADY unnecessarily carried it -> hindsight regret uses "needn’t have + V3".', explanationVi: 'Hành động đã trót làm rồi mới biết là dư thừa dùng "needn’t have + V3".', difficulty: 2 }),
      gEx({ id: 'qc1-19-2', topicId: 'gram-c1-19-dare-need-semi-modals', type: 'fill_blank', instruction: 'Use active-form passive-sense gerund cleanly.', prompt: 'Notice how loud the rear bike chain squeaks—it definitely needs ___ (oil) tonight!', correctAnswer: 'oiling', acceptableAnswers: ['to be oiled'], explanation: 'Inanimate subject after "need" takes passive-meaning V-ing ("needs oiling") or "to be oiled".', explanationVi: 'Đồ vật đi với "need + V-ing" mang nghĩa bị động ("cần được tra dầu"): "oiling".', difficulty: 2 }),
      gEx({ id: 'qc1-19-3', topicId: 'gram-c1-19-dare-need-semi-modals', type: 'error_correction', instruction: 'Keep pure modal syntax intact.', prompt: 'Rewrite accurately: "She needn’t to wake up before six when trains depart from Pier One."', correctAnswer: 'She needn’t wake up before six when trains depart from Pier One.', acceptableAnswers: ['She doesn’t need to wake up before six when trains depart from Pier One.'], explanation: 'Modal "needn’t" excludes "to", requiring bare V1 "wake" (or lexical "doesn’t need to wake").', explanationVi: 'Khuyết thiếu phủ định "needn’t" đi thẳng với nguyên mẫu không "to": "needn’t wake".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-20-aspect-shifts-stative-narrative',
    cefrLevel: 'C1',
    title: 'Aspect Shifts & Nuance (You’re Being Polite / Politeness Distancing / Historical Present)',
    summary: 'Interpret subtle temporary shifts on stative verbs and soft past-tense distancing in diplomatic requests.',
    summaryVi: 'Biến đổi sắc thái thể (Aspect Shifts): dùng tiếp diễn với tính cách nhất thời ("is being rude"), lùi thì lịch sự ("I was wondering if..."), và Hiện tại lịch sử.',
    objectives: [
      'Explain "You’re being stubborn" (acting stubborn right now!) vs. "You’re stubborn" (permanent personality).',
      'Soften high-stakes polite favors using Past Continuous distancing ("I was hoping you might look over...").',
      'Track "Historic Present" ("In chapter one, Hamlet meets...") cleanly inside book/film summaries.',
    ],
    detailedExplanation:
      'Beyond black-and-white textbook rules, C1 speakers bend tense and continuous "-ing" intentionally to signal subtle attitude! Adding continuous "-ing" to "be" ("He’s being strangely quiet today") spotlights TEMPORARY ACTED BEHAVIOR right now, never permanent character. Putting an apology or favor into Past Continuous ("I was hoping / I wondered whether you had a moment...") creates warm psychological space ("distancing") so listeners never feel cornered!',
    structures: [
      { label: 'Temporary Behavior Be', formula: 'S + am/is/are + BEING + Deliberate Behavior Adj (patient / noisy / rude)', example: 'Kids are being surprisingly polite today!' },
      { label: 'Diplomatic Past Distancing', formula: 'I was hoping / I wondered if you could / might + V1...', example: 'I was wondering if you’d kindly check my slides.' },
      { label: 'Critical Analysis Present', formula: 'Literature / Film Plot Summary -> Present Simple (+ Present Perfect earlier)', example: 'In Act Two, the heroine leaves the harbor quietly.' },
    ],
    usageRules: [
      'NEVER apply "being + adj" to non-voluntary states like hunger, tiredness, or age (*"I’m being hungry"*, *"The bridge is being tall"* are ALWAYS wrong!).',
      'Watch perception verbs ("see / hear") vs. involuntary "feel": say "My ankle IS aching" or "My ankle aches" interchangeably for live physical sensation!',
    ],
    exceptions: [
      '"Understand / Cost / Contain / Consist" almost never allow "-ing" EXCEPT in poetic gradual focus ("I’m seeing clearer now = gradually realizing"!).',
    ],
    examples: [
      { english: 'Forgive Leo—he’s just being dramatic because his favorite kite snapped.', vietnamese: 'Thông cảm cho Leo nhé—cậu ấy chỉ đang làm quá chút xíu vì con diều yêu thích bị đứt dây.' },
      { english: 'Excuse me, I was wondering if you might spare three quiet minutes.', vietnamese: 'Xin lỗi, tôi đang tự hỏi liệu anh chị có thể dành giúp ba phút yên tĩnh không.' },
      { english: 'Throughout chapter three, the quiet baker restores faith among neighbors.', vietnamese: 'Suốt chương ba, người thợ làm bánh trầm lặng khơi lại niềm tin cho bà con lối xóm.' },
      { english: 'How are you finding the cool morning mists up in Da Lat?', vietnamese: 'Bạn thấy sương sớm se lạnh trên Đà Lạt dạo này thế nào?' },
      { english: 'I wanted to ask whether Tuesday afternoons worked smoothly for you.', vietnamese: 'Mình muốn hỏi xem các chiều thứ Ba có thuận tiện cho bạn không.' },
    ],
    commonMistakes: [
      { wrong: 'Walkers felt cold, and their water flasks were being empty soon.', right: 'Walkers felt cold, and their water flasks were soon empty.', why: 'Physical objects ("water flasks") cannot deliberately "act empty"—omit "being".' },
      { wrong: 'Yesterday in the museum gallery guide, the portrait smiled back and told...', right: 'In the film’s opening scene, the lantern floats upstream and guides villagers.', why: 'Plot/literary analysis uses consistent Historical Present ("floats... and guides"), avoiding mixed tense whipsawing.' },
    ],
    comparisons: [
      { structure: 'Do you want coffee? vs. Did you want coffee?', difference: 'Shopkeepers asking "Did you want milk with that?" use respectful past distancing to soften tone NOW—not asking about yesterday!', example: 'I hope you help vs. I was hoping you might help.' },
    ],
    speakingTip: 'Try "I was wondering if..." and "Did you mean...?" with senior staff or teachers—instant empathetic politeness!',
    writingTip: 'Keep book, film, and policy reports strictly in Present Simple throughout ("Shakespeare illustrates...", "The policy targets..."), saving Past for historical dates.',
    reviewSummary: 'am/is + BEING + temporary voluntary act; "I was wondering/hoping..." = polite distancing; Book/film plots stay Historical Present.',
    quiz: [
      gEx({ id: 'qc1-20-1', topicId: 'gram-c1-20-aspect-shifts-stative-narrative', type: 'multiple_choice', instruction: 'Respect voluntary-behavior guard on "being".', prompt: 'Look at our cheerful terrier sitting silently beside guests—he ___ unusually calm today!', options: ['is being', 'being', 'is having', 'is knowing'], correctAnswer: 'is being', explanation: 'Living subject acting out temporary contrasting behavior takes "is being calm".', explanationVi: 'Chỉ hành vi ứng xử khác thường mang tính tạm thời của sinh vật dùng "is being + tính từ".', difficulty: 2 }),
      gEx({ id: 'qc1-20-2', topicId: 'gram-c1-20-aspect-shifts-stative-narrative', type: 'fill_blank', instruction: 'Use diplomatic past distancing cleanly.', prompt: 'Excuse me, I was ___ (wonder) if I might exchange this damp map for a dry copy.', correctAnswer: 'wondering', explanation: 'Polite tentative favor request uses Past Continuous distancing "I was wondering if...".', explanationVi: 'Lối hỏi nhờ lịch sự có độ lùi nhẹ nhàng dùng Quá khứ tiếp diễn "I was wondering if...".', difficulty: 1 }),
      gEx({ id: 'qc1-20-3', topicId: 'gram-c1-20-aspect-shifts-stative-narrative', type: 'error_correction', instruction: 'Remove invalid continuous stative.', prompt: 'Rewrite accurately: "Those limestone steps beside the creek are being terribly steep today."', correctAnswer: 'Those limestone steps beside the creek are terribly steep.', explanation: 'Inanimate physical geometry ("steep") cannot act deliberately with "are being"; use plain "are".', explanationVi: 'Đặc tính vật lý bất biến của sự vật ("bậc đá dốc") không dùng "are being"; dùng Hiện tại đơn "are".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-21-prep-determiner-relatives',
    cefrLevel: 'C1',
    title: 'Formal Quantified Relatives (Half of Whom / The Extent to Which / Whereby)',
    summary: 'Link quantified subsets and abstract methods cleanly in formal writing using preposition + whom/which and "whereby".',
    summaryVi: 'Mệnh đề quan hệ học thuật có lượng từ & giới từ: half of whom/which, the extent to which, và "whereby" (cơ chế mà theo đó).',
    objectives: [
      'Form smooth non-defining subset summaries ("Thirty interns applied, HALF OF WHOM spoke three dialects") — avoiding comma-spliced *"half of them"*!',
      'Handle high-yield IELTS nominal stems cleanly ("the extent TO which", "the rate AT which", "the reason FOR which").',
      'Apply "whereby" (= by which mechanism/process) gracefully in explanations of laws, apps, and systems.',
    ],
    detailedExplanation:
      'One classic comma-splice error trips even advanced writers: *"We surveyed forty mentors, MOST OF THEM preferred spaced practice."* Why does that break? Because "most of THEM" begins a brand-new independent clause after only a comma! Fix it cleanly in one second by changing "THEM" to relative "WHOM" (or "which" for things!): "We surveyed forty mentors, MOST OF WHOM preferred spaced practice." Same pattern unlocks crisp statistics ("all of which", "two of whom") and abstract links ("the degree TO which", "a system WHEREBY...").',
    structures: [
      { label: 'Quantifier + Of Whom/Which', formula: 'Clause, + all / most / half / many / none + OF + WHOM / WHICH + Verb', example: 'She owns twenty books, half of which look vintage.' },
      { label: 'Preposition + Which Collocations', formula: 'extent TO which | rate AT which | ground ON which | case IN which', example: 'Evaluate the degree to which bus lanes speed trips.' },
      { label: 'Process Mechanism "Whereby"', formula: 'system / policy / process + WHEREBY + S + V (means "by which")', example: 'We built a loop whereby notes repeat timely.' },
    ],
    usageRules: [
      'Match verb number strictly to the quantifier BEFORE "of whom/which": "NONE of whom WAS/WERE..." (prefer singular if uncountable "of which") vs. "SEVERAL of whom WERE...".',
      'Never omit "whom/which" right after "of" (*"two of that stayed"* is always impossible!).',
    ],
    exceptions: [
      'Notice spoken equivalents keep two separate sentences cleanly ("Forty mentors joined. Most of them agreed.") rather than sounding overly legalistic in casual banter.',
    ],
    examples: [
      { english: 'Inspectors tested twelve bamboo bridges, all of which exceeded load limits.', vietnamese: 'Kiểm định viên đã thử tải mười hai cây cầu tre, tất cả đều vượt chuẩn chịu lực.' },
      { english: 'The report measures the extent to which shaded plazas lower surface glare.', vietnamese: 'Báo cáo đo lường mức độ mà quảng trường rợp bóng mát làm giảm chói bề mặt.' },
      { english: 'Libraries designed a voucher scheme whereby volunteers earn free concert tickets.', vietnamese: 'Các thư viện lập cơ chế phiếu thưởng mà theo đó tình nguyện viên đổi được vé hòa nhạc.' },
      { english: 'Eight rural nurses attended training, three of whom traveled over hills.', vietnamese: 'Tám y tá nông thôn dự tập huấn, trong đó ba người đã băng qua nhiều đồi núi.' },
      { english: 'Notice the rapid pace at which afternoon mist turns sunlit trails damp.', vietnamese: 'Chú ý tốc độ nhanh chóng mà sương chiều biến đường mòn nắng thành ẩm ướt.' },
    ],
    commonMistakes: [
      { wrong: 'Our ferry carried ninety commuters, nearly half of them carried folding bicycles.', right: 'Our ferry carried ninety commuters, nearly half of whom carried folding bicycles.', why: 'Linking a comma-separated non-defining quantifier clause requires relative "whom", never personal "them".' },
      { wrong: 'Public surveys show the extent which bus spacing lifts ridership.', right: 'Public surveys show the extent to which bus spacing lifts ridership.', why: 'Keep required noun preposition "to" ("to this extent") before relative "which".' },
    ],
    comparisons: [
      { structure: ', most of whom vs. ; most of them', difference: 'Use relative "whom/which" after a COMMA; use personal "them/it" only after a SEMICOLON or PERIOD!', example: 'Ten friends came, two of whom stayed = Ten friends came; two of them stayed.' },
    ],
    speakingTip: 'Drop "the degree to which..." naturally inside Part 3 analytical answers when grading causes instead of giving simple yes/no answers.',
    writingTip: '"[N], the majority of which..." turns raw Task 1 numbers into sparkling Band 8.5 complex sentences effortlessly.',
    reviewSummary: ', quantifier + OF WHOM / WHICH (NO comma + them!); keep prep ("extent to which", "rate at which"); system WHEREBY...',
    quiz: [
      gEx({ id: 'qc1-21-1', topicId: 'gram-c1-21-prep-determiner-relatives', type: 'multiple_choice', instruction: 'Prevent comma splice with quantified relative.', prompt: 'The hillside cooperative sorted sixty wicker tea crates, over a third of ___ shipped overseas.', options: ['them', 'whom', 'which', 'that'], correctAnswer: 'which', explanation: 'Inanimate crates after comma + quantifier require relative "of which" (never "them" or "that").', explanationVi: 'Sau dấu phẩy và cụm chỉ lượng cho vật ("tea crates") dùng đại từ quan hệ "of which" (tránh lỗi dấu phẩy nối mệnh đề với "them").', difficulty: 2 }),
      gEx({ id: 'qc1-21-2', topicId: 'gram-c1-21-prep-determiner-relatives', type: 'fill_blank', instruction: 'Select mechanism relative adverb cleanly.', prompt: 'The guild established an apprentice system ___ skilled potters mentor two teens weekly.', correctAnswer: 'whereby', explanation: 'Formal mechanism link meaning "according to / by which process" is "whereby".', explanationVi: 'Từ quan hệ chỉ cơ chế/quy trình ("mà theo đó...") dùng "whereby".', difficulty: 3 }),
      gEx({ id: 'qc1-21-3', topicId: 'gram-c1-21-prep-determiner-relatives', type: 'error_correction', instruction: 'Restore missing preposition before which.', prompt: 'Rewrite accurately: "Review the precise speed which desert basalt warms under midday glare."', correctAnswer: 'Review the precise speed at which desert basalt warms under midday glare.', explanation: '"Speed" requires preposition "at" ("warms AT a speed") kept right before "which".', explanationVi: 'Danh từ "speed" đi với giới từ "at" ("at this speed") nên phải giữ giới từ trước "which": "at which".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-22-scope-focus-adverbs',
    cefrLevel: 'C1',
    title: 'Scope Focus Particles (Only / Even / Merely / Solely) & Meaning Placement',
    summary: 'Eliminate accidental ambiguity by positioning "only", "even", and "solely" right beside the exact element they focus on.',
    summaryVi: 'Vị trí tiểu từ nhấn mạnh phạm vi (only, even, merely, solely): dịch chuyển một vị trí làm đổi toàn bộ trọng tâm nghĩa trong văn viết chuẩn.',
    objectives: [
      'Trace how sliding "ONLY" changes meaning dramatically ("Only Minh drank tea" vs. "Minh drank ONLY tea" vs. "Minh drank tea ONLY yesterday").',
      'Avoid the careless mid-clause *"She only reads textbooks on Sundays"* ambiguity in academic writing by pinning focus tightly!',
      'Handle "Not only ... but also" and negative scope of "even" ("Not even the captain..." vs. "didn’t even notice").',
    ],
    detailedExplanation:
      'In relaxed speech, vocal stress clarifies "I only brought ONE umbrella" effortlessly. On paper, readers lack your voice! Sliding "only, just, even, merely, solely" carelessly before the main verb creates confusing double meanings: does "Lan ONLY sketches bridges on Tuesdays" mean she NEVER paints them (only sketches), NEVER draws houses (only bridges), OR works ONE day a week (only on Tuesdays)? In formal precision writing, place the focus particle IMMEDIATELY BEFORE the exact word/phrase you restrict!',
    structures: [
      { label: 'Focus on Subject', formula: 'ONLY / EVEN + Subject + Verb', example: 'Only three scouts noticed owl tracks. (Nobody else!)' },
      { label: 'Focus on Object / Number', formula: 'Verb + ONLY / MERELY + Target Object / Price', example: 'We brought ONLY spare film (no extra snacks!).' },
      { label: 'Focus on Time / Condition', formula: '... ONLY + when / if / on Tuesdays', example: 'She practices scales only on quiet evenings.' },
    ],
    usageRules: [
      'Place "even" directly before its target or before auxiliary-negated verbs ("She didn’t even blink"; "Even beginners spotted it!").',
      'Watch "only too happy / glad" — here "only" intensifies warmth ("I’d be ONLY TOO delighted to help" = extremely eager!), NOT negative limit!',
    ],
    exceptions: [
      'Informally, pre-verb "only" ("We only talked for five minutes") stays idiomatic when followed closely by an obvious time or quantity phrase.',
    ],
    examples: [
      { english: 'The hillside spring yields safe drinking water only after deep winter rain.', vietnamese: 'Suối trên đồi chỉ cho nước uống an toàn duy nhất sau những trận mưa đông lớn.' },
      { english: 'Our repair shop guarantees parts solely for locally assembled bicycles.', vietnamese: 'Cửa hàng chỉ bảo hành linh kiện riêng cho dòng xe đạp lắp ráp tại chỗ.' },
      { english: 'Not even the oldest ferryman had witnessed tides recede so swiftly.', vietnamese: 'Ngay cả bác lái đò cao tuổi nhất cũng chưa từng thấy thủy triều rút nhanh đến vậy.' },
      { english: 'She asked merely for calm silence—not glowing applause—during warm-ups.', vietnamese: 'Cô ấy chỉ mong có sự yên lặng dịu dàng chứ không đòi vỗ tay rầm rộ lúc khởi động.' },
      { english: 'Only Minh remembered to pack dry wool socks inside waterproof sleeves.', vietnamese: 'Chỉ có mình Minh nhớ bỏ tất len khô vào túi bọc chống nước.' },
    ],
    commonMistakes: [
      { wrong: 'Ambiguous academic edit: This grant only supports electric ferries in June -> clarify sole target!', right: 'This grant supports electric ferries only in June.', why: 'Pin "only" right before "in June" (if timing limit) or "solely" right before "electric ferries" (if vehicle limit).' },
      { wrong: 'We’d be very much only happy to share spare notes.', right: 'We’d be only too happy to share spare notes.', why: 'Idiomatic enthusiastic agreement is fixed phrase "only too happy/pleased".' },
    ],
    comparisons: [
      { structure: 'Even after rain vs. Not even after rain', difference: '"Even X" expands upward surprisingly ("Even Grandpa biked!"); "Not even X" sets a dramatic negative floor ("Not even X worked!").', example: 'Even interns spotted it vs. Not even pros caught it.' },
    ],
    speakingTip: 'Match vocal stress right onto the word after "only / even" aloud so natural rhythm reinforces clarity automatically.',
    writingTip: 'Scan IELTS Task 2 policy arguments for wandering "only": sliding "only" straight onto the target phrase ("...taxes target ONLY oversized trucks") eliminates reader doubt cleanly!',
    reviewSummary: 'Place focus words ("only, merely, solely, even") IMMEDIATELY BEFORE the exact phrase they limit; "only too happy" = gladly eager.',
    quiz: [
      gEx({ id: 'qc1-22-1', topicId: 'gram-c1-22-scope-focus-adverbs', type: 'multiple_choice', instruction: 'Pin exact focus scope without ambiguity.', prompt: 'To limit funding strictly to green public buses (excluding taxis or private vans), write cleanly:', options: ['The fund only builds green public buses rather than taxis.', 'The fund finances solely green public buses.', 'Only the fund finances green public buses.', 'The fund finances green public buses even.'], correctAnswer: 'The fund finances solely green public buses.', explanation: 'Placing "solely" immediately before "green public buses" restricts the beneficiary cleanly without timing or agent ambiguity.', explanationVi: 'Đặt tiểu từ giới hạn phạm vi "solely" ngay sát cụm "green public buses" để loại bỏ mọi hiểu nhầm đối tượng.', difficulty: 2 }),
      gEx({ id: 'qc1-22-2', topicId: 'gram-c1-22-scope-focus-adverbs', type: 'fill_blank', instruction: 'Complete warm idiomatic phrase cleanly.', prompt: 'Waiters smiled warmly and replied they would be ___ too pleased to warm milk for babies.', correctAnswer: 'only', explanation: 'Idiomatic eager politeness is fixed phrase "only too pleased / happy".', explanationVi: 'Thành ngữ sẵn lòng vui vẻ giúp đỡ là "only too pleased / happy".', difficulty: 2 }),
      gEx({ id: 'qc1-22-3', topicId: 'gram-c1-22-scope-focus-adverbs', type: 'error_correction', instruction: 'Position "not even" accurately at sentence start.', prompt: 'Rewrite accurately: "Even the calmest guide didn’t predict sudden hail -> use emphatic opener without don’t:"', correctAnswer: 'Not even the calmest guide predicted sudden hail.', explanation: 'Combine negative floor idiom at front cleanly: "Not even + Subject + Past Simple".', explanationVi: 'Mở đầu nhấn mạnh phủ định dùng "Not even + Chủ ngữ + Động từ khẳng định (predicted)".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-23-possessive-gerund-clauses',
    cefrLevel: 'C1',
    title: 'Possessives & Nouns Before Gerunds ("Her Postponing / Appreciated Your Helping")',
    summary: 'Control formal register and eliminate dangling pronoun confusion when another person performs a gerund action.',
    summaryVi: 'Sở hữu cách đứng trước danh động từ trong văn viết chuẩn C1: "His arriving early..." vs. "I appreciate your checking...".',
    objectives: [
      'Use possessive determiners ("my, your, his, her, Minh’s") before a gerund when functioning as a sentence Subject or formal Object ("Her speaking calmly reassured crowds").',
      'Spot when object pronouns ("him, me") create ambiguous readings vs. possessive clarity ("I saw him leaving" = watching HIM vs. "I appreciated HIS leaving early" = appreciated THE ACT!).',
      'Choose natural object forms smoothly when noun phrases are long or stacked ("despite two trains breaking down").',
    ],
    detailedExplanation:
      'Think carefully about WHAT your verb is targeting: when watching someone act in motion ("I watched HIM crossing the square"), you literally saw HIM -> object pronoun! Yet when thanking, praising, or explaining an entire EVENT acted as a noun ("I deeply appreciated HIS coming early", "HIS delaying the trip cost money"), the core noun IS THE "-ING" ACTION ("coming / delaying")! Putting "Him coming" at the start of a formal sentence (*"Him arriving late upset plans"*) feels ungrammatical on C1 exams — always polish it cleanly to possessive "His arriving late upset plans"!',
    structures: [
      { label: 'Formal Gerund Subject', formula: 'My / Your / His / Her / Name’s + V-ing + SINGULAR Verb', example: 'Lan’s double-checking footnotes prevented print errors.' },
      { label: 'Formal Appreciation / Objection', formula: 'appreciate / excuse / forgive / object to + POSSESSIVE + V-ing', example: 'Hold on—would you forgive my interrupting briefly?' },
      { label: 'Sensory / Long Noun Phrase', formula: 'watch / hear + Object + V-ing | despite [long group] + V-ing', example: 'We saw lanterns drifting. Despite buses stopping...' },
    ],
    usageRules: [
      'Avoid clumsy double-’s stacks on long clunky phrases (*"the woman next door’s son’s speaking"* -> rewrite with clause or "the speech by...")!',
      'Keep verbs AFTER possessive + gerund subjects strictly SINGULAR ("Their postponing those three matches IS prudent", NEVER *"are"*!).',
    ],
    exceptions: [
      'In casual daily English, *"I don’t mind him practicing downstairs"* stays natural, yet academic/formal proofreading favors "his practicing".',
    ],
    examples: [
      { english: 'Her speaking steadily during unexpected mic hums impressed every judge.', vietnamese: 'Việc cô ấy nói đều giọng giữa lúc micro bất ngờ rè tiếng khiến mọi giám khảo nể phục.' },
      { english: 'We genuinely appreciate your taking fifteen extra minutes to review scripts.', vietnamese: 'Chúng tôi thực sự trân trọng việc bạn dành thêm mười lăm phút xem lại kịch bản.' },
      { english: 'Minh’s forgetting spare bike lights forced an early sunset return.', vietnamese: 'Việc Minh quên đèn xe đạp dự phòng khiến cả nhóm phải quay về trước lúc mặt trời lặn.' },
      { english: 'Do you recall their suggesting a calm acoustic corner before finals?', vietnamese: 'Bạn có nhớ việc họ từng gợi ý một góc đọc yên tĩnh trước kỳ thi không?' },
      { english: 'Despite several coastal ferries running slowly, everyone arrived rested.', vietnamese: 'Mặc dù vài chuyến phà ven biển chạy chậm lại, mọi người vẫn đến nơi khỏe khoắn.' },
    ],
    commonMistakes: [
      { wrong: 'Him leaving without saying goodbye puzzled the whole team.', right: 'His leaving without saying goodbye puzzled the whole team.', why: 'Sentence-subject gerund phrases formally require possessive "His" (never *"Him"*).' },
      { wrong: 'We appreciated you fixing the terrace hinge so swiftly.', right: 'We appreciated your fixing the terrace hinge so swiftly.', why: 'Formal gratitude toward the act takes possessive determiner "your" before "fixing".' },
    ],
    comparisons: [
      { structure: 'heard him singing vs. regretted his singing', difference: 'Sensory verb "hear" observes the singer ("him"); judgment verb "regret" evaluates the event ("his singing").', example: 'Watched them leaving vs. Understood their leaving.' },
    ],
    speakingTip: 'Use "I really appreciate your letting us know early!" — crisp, grateful, natural workplace fluency.',
    writingTip: 'Guard formal Task 2 openers: "People’s relying exclusively on single-use apps risks..." or convert even smoother to "...excessive reliance on..."!',
    reviewSummary: 'Gerund as abstract event subject/formal object -> Possessive (his/your/Lan’s + V-ing + singular verb); sensory perception -> Object + V-ing.',
    quiz: [
      gEx({ id: 'qc1-23-1', topicId: 'gram-c1-23-possessive-gerund-clauses', type: 'multiple_choice', instruction: 'Pick formal possessive gerund subject.', prompt: '___ refusing to sign incomplete logs early protected customers from faulty brake pads.', options: ['Him', 'He', 'His', 'Himself'], correctAnswer: 'His', explanation: 'Opening formal gerund subject requires possessive determiner "His" before "refusing".', explanationVi: 'Cụm danh động từ làm chủ ngữ trang trọng đầu câu phải dùng sở hữu cách "His" trước "refusing".', difficulty: 2 }),
      gEx({ id: 'qc1-23-2', topicId: 'gram-c1-23-possessive-gerund-clauses', type: 'fill_blank', instruction: 'Keep formal appreciation modifier crisp.', prompt: 'I truly appreciate ___ (you) pointing out that subtle stress error right away.', correctAnswer: 'your', explanation: 'Formal focus on the helpful action uses possessive "your" ahead of "pointing".', explanationVi: 'Nhấn mạnh vào hành động được trân trọng trong văn phong chuẩn dùng sở hữu "your".', difficulty: 2 }),
      gEx({ id: 'qc1-23-3', topicId: 'gram-c1-23-possessive-gerund-clauses', type: 'error_correction', instruction: 'Fix singular agreement after gerund subject.', prompt: 'Rewrite accurately: "Their planting four hundred bamboo shoots along banks prevent swift mud slides."', correctAnswer: 'Their planting four hundred bamboo shoots along banks prevents swift mud slides.', explanation: 'Gerund subject ("Their planting...") is singular, requiring "-s" verb "prevents".', explanationVi: 'Chủ ngữ cốt lõi là danh động từ số ít ("Their planting...") nên động từ chính phải thêm "-s": "prevents".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-24-appositives-restrictive-nuance',
    cefrLevel: 'C1',
    title: 'Precision Appositives & Commas (Essential vs. Non-Essential Identifiers)',
    summary: 'Pack background facts smoothly next to nouns and signal instantly via commas whether ONE unique person or ONE OF MANY is meant.',
    summaryVi: 'Cụm đồng vị từ (Appositives) và dấu phẩy phân biệt danh tính duy nhất vs. chọn một trong nhiều ("My sister, Lan" vs. "My sister Lan").',
    objectives: [
      'Explain the sharp meaning flip caused purely by commas around names ("My brother, Minh, cooks" = ONLY 1 brother vs. "My brother Minh cooks" = ONE of my several brothers!).',
      'Condense clunky "which is a..." relative clauses into sleek noun appositives ("Hoi An, an ancient river port, welcomes...").',
      'Position appositives cleanly either mid-sentence (inside twin commas), at start ("A veteran potter, Uncle Hung..."), or end.',
    ],
    detailedExplanation:
      'An appositive places a sleek second noun phrase right next to a noun to rename or explain it without bulky relative "who is / which was". Crucially, commas around a short appositive signal EXTRA INFO about a ALREADY UNIQUE item! Notice the classic C1 logic test: writing "My sister, Lan, lives in Hue" tells readers Lan is your ONLY sister; removing commas ("My sister Lan lives in Hue") tells readers you have MORE THAN ONE sister and Lan specifies WHICH one! Keep twin commas symmetrical—never drop the second comma mid-sentence!',
    structures: [
      { label: 'Non-Essential Bonus (Twin Commas!)', formula: 'Unique Noun, + Explanatory Noun Phrase, + Verb ...', example: 'Phu Quoc, Vietnam’s largest southern island, draws winter divers.' },
      { label: 'Essential Identifier (NO Commas!)', formula: 'Category Noun + Identifying Name + Verb', example: 'The coastal poet Xuan Quynh wrote tenderly.' },
      { label: 'Fronted Appositive Intro', formula: 'Noun Phrase Summary, + Named Subject + Verb', example: 'A patient mentor, Mr. Duc reviewed every outline.' },
    ],
    usageRules: [
      'Always enclose a mid-sentence non-defining appositive in TWO commas (opening AND closing) — omitting comma #2 breaks subject-verb clarity!',
      'Notice em-dashes ("—an astonishing feat—") serve identically to twin commas when your appositive itself already contains internal commas!',
    ],
    exceptions: [
      'When an appositive contains a list with commas ("those bright items—copper kettles, clay mugs, and cloth sieves—warmed shelves"), replace outer commas cleanly with em-dashes!',
    ],
    examples: [
      { english: 'The Mekong, Southeast Asia’s longest river, nourishes rich rice deltas.', vietnamese: 'Sông Mê Kông, con sông dài nhất Đông Nam Á, bồi đắp những vùng đồng bằng lúa trù phú.' },
      { english: 'My brother Minh runs downtown, whereas my brother Nam teaches in Da Lat.', vietnamese: 'Anh trai Minh của mình làm ở trung tâm, còn anh Nam lại dạy học trên Đà Lạt.' },
      { english: 'A veteran woodcarver since 1982, Uncle Tuan repairs temple pillars deftly.', vietnamese: 'Là thợ chạm gỗ kỳ cựu từ năm 1982, chú Tuấn tu sửa các cột đình vô cùng khéo léo.' },
      { english: 'Two coastal staples—dried squid, crisp rice paper, and sesame salt—packed neatly.', vietnamese: 'Những món đặc sản vùng biển—mực khô, bánh tráng giòn và muối vừng—được đóng gói gọn gàng.' },
      { english: 'English Quest prioritizes spaced retrieval, a proven cognitive memory lever.', vietnamese: 'English Quest ưu tiên gợi nhớ giãn cách, một đòn bẩy ghi nhớ đã được khoa học chứng minh.' },
    ],
    commonMistakes: [
      { wrong: 'Mrs. Hoa, our new acoustics coordinator explained safe mic gain carefully.', right: 'Mrs. Hoa, our new acoustics coordinator, explained safe mic gain carefully.', why: 'Mid-sentence non-defining appositives require BOTH an opening AND closing comma before "explained".' },
      { wrong: 'My friend, Huy (when you have several friends!) lives near Pine Bridge.', right: 'My friend Huy lives near Pine Bridge.', why: 'Essential identifying names selecting one friend from many take NO commas.' },
    ],
    comparisons: [
      { structure: 'The writer, Nguyen Du, vs. The poet Nguyen Du', difference: 'Title + common noun identifier before famous names ("The biologist Pasteur") normally drops commas when tight.', example: 'My cousin, Mai (only cousin!) vs. My cousin Mai (one of five cousins!).' },
    ],
    speakingTip: 'Slip smooth appositive asides into speeches ("Coffee—our town’s proudest morning ritual—unites neighbors quickly") with calm drops in pitch.',
    writingTip: 'Cutting clunky ", which is a..." down to sleek noun appositives (", a cost-effective step,") tightens word count cleanly in summaries!',
    reviewSummary: 'Non-unique selection -> NO commas ("My brother Nam"); Extra info on unique noun -> TWIN commas; Lists with commas inside appositive -> em-dashes.',
    quiz: [
      gEx({ id: 'qc1-24-1', topicId: 'gram-c1-24-appositives-restrictive-nuance', type: 'multiple_choice', instruction: 'Respect symmetric punctuation around mid-sentence appositive.', prompt: 'Pick the accurately punctuated sentence identifying one uniquely known city:', options: ['Hoi An a tranquil riverside lantern port welcomes eco-tours.', 'Hoi An, a tranquil riverside lantern port welcomes eco-tours.', 'Hoi An, a tranquil riverside lantern port, welcomes eco-tours.', 'Hoi An—a tranquil riverside lantern port welcomes eco-tours.'], correctAnswer: 'Hoi An, a tranquil riverside lantern port, welcomes eco-tours.', explanation: 'Mid-sentence non-defining appositives strictly need matching twin commas (before AND after).', explanationVi: 'Cụm đồng vị từ giải thích thêm giữa câu bắt buộc có CẢ hai dấu phẩy mở và đóng.', difficulty: 1 }),
      gEx({ id: 'qc1-24-2', topicId: 'gram-c1-24-appositives-restrictive-nuance', type: 'fill_blank', instruction: 'Select the cleanest punctuation mark when an appositive contains commas.', prompt: 'Three handy desk tools ___ a pencil, brass ruler, and clean eraser — stayed safely boxed.', correctAnswer: '—', acceptableAnswers: ['-', '--'], explanation: 'Matching em-dashes cleanly enclose internal-comma lists inside appositives.', explanationVi: 'Cặp dấu gạch ngang dài (em-dash: —) tách gọn cụm liệt kê có chứa dấu phẩy con bên trong.', difficulty: 2 }),
      gEx({ id: 'qc1-24-3', topicId: 'gram-c1-24-appositives-restrictive-nuance', type: 'error_correction', instruction: 'Remove false commas around identifying sibling name.', prompt: 'Rewrite accurately (Minh has THREE sisters and speaks specifically of Lan): "Minh’s sister, Lan, cycles daily while Mai and Thu walk."', correctAnswer: 'Minh’s sister Lan cycles daily while Mai and Thu walk.', explanation: 'Identifying which of three sisters is meant takes essential no-comma appositive "Minh’s sister Lan".', explanationVi: 'Khi có nhiều chị em và cần nêu tên đích danh để phân biệt ("Minh’s sister Lan") thì KHÔNG dùng dấu phẩy bao tên.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-25-anticipatory-it-and-pseudo-passive',
    cefrLevel: 'C1',
    title: 'Anticipatory Object "It" (Find It Easy To / Owe It To) & Get/Have Adversity',
    summary: 'Avoid broken English like *"I found hard to read"* by mastering mandatory dummy "it" after opinion/thank/owe verbs.',
    summaryVi: 'Tân ngữ giả "It" bắt buộc ("find it hard to V1 / owe it to / make it clear that") và thể bị động chịu tác động ngoài ý muốn với get/have.',
    objectives: [
      'Always keep preparatory "IT" inside "find / think / consider / make + IT + Adj + to V1 / that..." ("found IT refreshing to walk", NEVER *"found refreshing to walk"*!).',
      'Spot "take it for granted that..." and "owe it to someone to..." idiomatic C1 chunks.',
      'Differentiate accidental passive "get stuck / have one’s bag soaked" from planned causative services.',
    ],
    detailedExplanation:
      'Vietnamese happily says "Tôi thấy rất khó để học thuộc..." directly, tricking learners into dropping "it" in English (*"I find difficult to memorize..."* -> BROKEN!). Whenever a mental-judgment or change verb (FIND, THINK, BELIEVE, CONSIDER, MAKE, FEEL) evaluates a long "to + V1" or "that"-clause, English REQUIRES dummy object "IT" immediately after the verb ("I find IT rewarding to teach")! The identical dummy "it" locks inside idioms like "owe IT to yourself" and "see to IT that...".',
    structures: [
      { label: 'Mandatory Dummy "It"', formula: 'find / consider / make / think + IT + Adj/Noun + to V1 / THAT-Clause', example: 'Rainy days made it tricky to dry linen outdoors.' },
      { label: 'Idiomatic Dummy "It" Verbs', formula: 'take IT for granted that / see to IT that / owe IT to sb to', example: 'Don’t take it for granted that trains run Sunday!' },
      { label: 'Adversity / Accidental Get-Have', formula: 'get + stuck / soaked / lost | have + Item + V3 (unexpected)', example: 'Hikers got caught in mist and had maps soaked.' },
    ],
    usageRules: [
      'Keep "IT" mandatory even when flipping "impossible / vital / clear" inside "make": say "Fog made IT impossible to spot piers", NEVER *"made impossible to spot"*!',
      'Notice the exception: "consider" can skip "it" ONLY if replacing the whole thing with "consider + V-ing + Adj" or "...to be..." directly without a trailing "to V1" ("We consider daily spacing vital")!',
    ],
    exceptions: [
      'Contrast "make it clear THAT..." (requires "it") vs. "explain clearly THAT..." (takes NO "it"!).',
    ],
    examples: [
      { english: 'Newcomers often find it reassuring to shadow short dialogues slowly first.', vietnamese: 'Người mới học thường thấy yên tâm hơn khi bắt đầu nói đuổi theo hội thoại ngắn chậm.' },
      { english: 'Thick afternoon fog made it impossible to distinguish channel buoys clearly.', vietnamese: 'Sương dày buổi chiều khiến không tài nào phân biệt rõ các phao luồng biển.' },
      { english: 'Never take it for granted that fragile mountain roads stay open year-round.', vietnamese: 'Đừng bao giờ coi mặc định rằng đường đèo mong manh luôn thông suốt quanh năm.' },
      { english: 'Always see to it that brass lantern latches snap tightly before climbing.', vietnamese: 'Luôn đảm bảo chốt đèn lồng bằng đồng đã cài chặt trước khi leo lên.' },
      { english: 'Unfortunately, two cyclists got soaked in sudden squalls and had brakes rusted.', vietnamese: 'Tiếc là hai người đi xe đạp bị ướt sũng trong cơn giông bất ngờ và bị rỉ phanh.' },
    ],
    commonMistakes: [
      { wrong: 'Heavy clay trails made exhausting to hike past midday.', right: 'Heavy clay trails made it exhausting to hike past midday.', why: 'Insert anticipatory dummy object "it" before adjective + infinitive: "made it exhausting to hike".' },
      { wrong: 'Many travelers consider vital to bring waterproof phone sleeves.', right: 'Many travelers consider it vital to bring waterproof phone sleeves.', why: 'Verb + Adj + to-V1 requires dummy object "it" ("consider it vital to bring").' },
    ],
    comparisons: [
      { structure: 'made it clear that vs. proved that', difference: '"make / think / find + ADJ + that" MUST carry dummy "it" ("made it clear that"); ordinary direct verbs ("showed / proved that") skip "it"!', example: 'She made it clear that... vs. She proved that...' },
    ],
    speakingTip: 'Drop "I find it super helpful to..." immediately into IELTS Speaking study-habit questions—sounds smooth, effortless, and spot-on grammatically!',
    writingTip: '"Rapid sprawl has made it increasingly urgent for municipalities to..." delivers crisp Band 8 causal prose cleanly.',
    reviewSummary: 'find/make/consider + IT + Adj + to V1 / that...; fixed idioms: take IT for granted / see to IT that.',
    quiz: [
      gEx({ id: 'qc1-25-1', topicId: 'gram-c1-25-anticipatory-it-and-pseudo-passive', type: 'multiple_choice', instruction: 'Supply mandatory dummy object.', prompt: 'Acoustic classroom carpets make ___ significantly easier for soft speakers to be heard.', options: ['that', 'this', 'it', 'what'], correctAnswer: 'it', explanation: 'Pattern "make + dummy IT + comparative adj + for... + to V1" requires "it".', explanationVi: 'Cấu trúc "make + IT + tính từ + (for sb) + to V1" bắt buộc dùng tân ngữ giả "it".', difficulty: 2 }),
      gEx({ id: 'qc1-25-2', topicId: 'gram-c1-25-anticipatory-it-and-pseudo-passive', type: 'fill_blank', instruction: 'Complete fixed dummy-it idiom cleanly.', prompt: 'City residents rarely pause to think—many simply take ___ for granted that taps flow smoothly.', correctAnswer: 'it', explanation: 'Idiom meaning overlook carelessly is "take it for granted that...".', explanationVi: 'Thành ngữ "coi điều gì là hiển nhiên" luôn giữ chữ "it": "take it for granted that...".', difficulty: 2 }),
      gEx({ id: 'qc1-25-3', topicId: 'gram-c1-25-anticipatory-it-and-pseudo-passive', type: 'error_correction', instruction: 'Insert missing anticipatory object.', prompt: 'Rewrite accurately: "Many evening learners find deeply calming to review notes beside lotus tea."', correctAnswer: 'Many evening learners find it deeply calming to review notes beside lotus tea.', explanation: 'Insert "it" between "find" and "deeply calming" before "to review".', explanationVi: 'Phải chèn tân ngữ giả "it" ngay sau "find" trước tính từ + "to V1": "find it deeply calming...".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-c1-26-subjunctive-vs-indicative-meaning',
    cefrLevel: 'C1',
    title: 'Subjunctive vs. Indicative Meaning Split (Insist That S + Be vs. Was / Should)',
    summary: 'Distinguish urgent formal policy demands ("insist he leave") from plain factual reports ("insist he left").',
    summaryVi: 'Phân biệt sắc thái bàng thái cách (Yêu cầu quy tắc: "insisted that he BE") vs. tường thuật sự thật hiển nhiên ("insisted that he WAS").',
    objectives: [
      'Spot dual triggers ("insist / suggest / maintain") changing grammar strictly by intent: Rule/Demand -> bare subjunctive V1/be; Factual claim -> normal Indicative tense!',
      'Form negative subjunctive effortlessly by dropping "don’t / isn’t" and placing plain "NOT" before bare verb ("require that bikes NOT be parked").',
      'Compare US formal bare subjunctive ("suggest he stay") cleanly against UK "suggest he should stay".',
    ],
    detailedExplanation:
      'English preserves the Mandative Subjunctive after urgency verbs (recommend, demand, require, propose, stipulate, insist, urge) and urgency adjectives (vital, essential, imperative, crucial, urgent). Drop ALL "-s", "-ed", "is/are/was" in the "that"-clause, leaving pure bare V1 or bare "BE" ("The judge demanded that records BE opened immediately"). Crucially, watch INSIST and SUGGEST when reporting FACTS rather than rules: "Witnesses insisted the gate WAS unlocked" states an alleged historical fact -> keep normal past "WAS"!',
    structures: [
      { label: 'Urgent Rule / Proposal', formula: 'insist / require / vital + THAT + Subject + (not) BARE V1 / BE', example: 'Safety codes stipulate that exit corridors stay clear.' },
      { label: 'Passive Subjunctive', formula: '...THAT + Subject + (not) + BE + V3', example: 'Auditors recommended that funds be audited annually.' },
      { label: 'Factual Assertion Contrast', formula: 'insist / suggest (as clue) + THAT + Normal Tense', example: 'Clues suggest the tide rose earlier. (Fact, not rule!)' },
    ],
    usageRules: [
      'Even after a PAST main verb ("He insisted yesterday that..."), keep the subjunctive verb BARE ("...that every bike WEAR reflectors")!',
      'Negative subjunctive omits "do/did" entirely: write "...that drivers NOT overtake", NEVER *"that drivers don’t overtake"* in formal policy!',
    ],
    exceptions: [
      'Notice colloquial British speech comfortably substitutes indicative ("It’s vital he remembers") OR "should" ("It’s vital he should remember"), while C1 tests examine formal bare subjunctive!',
    ],
    examples: [
      { english: 'Coastal safety laws stipulate that every passenger ferry carry dry flares.', vietnamese: 'Luật an toàn đường thủy quy định mỗi phà chở khách đều phải mang pháo sáng khô.' },
      { english: 'It is imperative that wet ceramic jars not be stacked before firing finishes.', vietnamese: 'Điều tối quan trọng là các hũ gốm ướt không được xếp chồng trước khi nung xong.' },
      { english: 'Meanwhile, hikers insisted that the bridge had shook before noon—plain fact!', vietnamese: 'Trong khi đó, khách leo núi khẳng định cây cầu đã rung lắc từ trước trưa—chỉ sự thật!' },
      { english: 'The harbor board proposed that electric shuttle tickets remain subsidized yearly.', vietnamese: 'Ban quản lý cảng đề xuất vé xe trung chuyển điện tiếp tục được trợ giá hằng năm.' },
      { english: 'Evidence suggests that early sea breezes cooled valley rice cleanly.', vietnamese: 'Số liệu gợi ý rằng gió biển sớm đã làm dịu mát đồng lúa thung lũng.' },
    ],
    commonMistakes: [
      { wrong: 'The safety manual requires that every technician wears thick rubber boots.', right: 'The safety manual requires that every technician wear thick rubber boots.', why: 'Mandative subjunctive after "requires that" drops third-person "-s": use bare "wear".' },
      { wrong: 'Editors requested that confidential draft proofs aren’t circulated online.', right: 'Editors requested that confidential draft proofs not be circulated online.', why: 'Negative passive subjunctive uses "not be + V3", never *"aren’t"*.' },
    ],
    comparisons: [
      { structure: 'insist that she BE vs. insist that she WAS', difference: '"insist she BE there" = demanding future/rule attendance; "insist she WAS there" = defending past factual testimony!', example: 'Boss insisted Minh BE prompt vs. Minh insisted he WAS prompt.' },
    ],
    speakingTip: 'In formal meetings, "I suggest we take ten minutes..." sounds crisp, natural, and idiomatic without needing "should" or stiff endings.',
    writingTip: 'One precision subjunctive recommendation ("It is vital that municipal funding be ring-fenced for buses") shines naturally inside IELTS Task 2 conclusions!',
    reviewSummary: 'Rule/Demand ("require/vital that") -> S + (not) BARE V1 / BE; Alleged Fact ("insist/suggest clue") -> Normal Indicative tense!',
    quiz: [
      gEx({ id: 'qc1-26-1', topicId: 'gram-c1-26-subjunctive-vs-indicative-meaning', type: 'multiple_choice', instruction: 'Separate factual report from policy mandate.', prompt: 'Three eye-witnesses firmly insisted that the outer quay lantern ___ lit at ten o’clock yesterday.', options: ['be', 'was', 'were being', 'not be'], correctAnswer: 'was', explanation: 'Here "insisted" asserts a factual past testimony ("was lit yesterday"), taking normal Indicative "was"!', explanationVi: 'Ở đây "insisted" khẳng định một sự thật quá khứ ("hôm qua đèn đã sáng") chứ không phải ra lệnh/quy tắc nên chia bình thường "was".', difficulty: 3 }),
      gEx({ id: 'qc1-26-2', topicId: 'gram-c1-26-subjunctive-vs-indicative-meaning', type: 'fill_blank', instruction: 'Apply formal negative passive subjunctive.', prompt: 'The festival charter insists that paper lanterns ___ (not release) near dry timber roofs.', correctAnswer: 'not be released', acceptableAnswers: ['should not be released'], explanation: 'Formal negative passive mandate omits "do/are" and keeps "not be + V3".', explanationVi: 'Bàng thái cách phủ định bị động dùng trực tiếp "not be + V3": "not be released".', difficulty: 3 }),
      gEx({ id: 'qc1-26-3', topicId: 'gram-c1-26-subjunctive-vs-indicative-meaning', type: 'error_correction', instruction: 'Remove indicative -s in mandative clause.', prompt: 'Rewrite accurately: "Doctors urged that Grandma rests peacefully outdoors after sunrise walks."', correctAnswer: 'Doctors urged that Grandma rest peacefully outdoors after sunrise walks.', acceptableAnswers: ['Doctors urged that Grandma should rest peacefully outdoors after sunrise walks.'], explanation: 'Urgency verb "urged that" governs bare subjunctive base verb "rest" without "-s".', explanationVi: 'Động từ yêu cầu khẩn thiết "urged that" đòi hỏi nguyên mẫu không chia "-s": "rest".', difficulty: 2 }),
    ],
  }),
];
