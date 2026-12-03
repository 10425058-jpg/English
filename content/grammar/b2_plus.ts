import type { GrammarTopic } from '@english-quest/shared';
import { createGrammarLesson, gEx } from './helpers';

export const B2_GRAMMAR_TOPICS_PLUS: GrammarTopic[] = [
  createGrammarLesson({
    id: 'gram-b2-09-wish-if-only-three-times',
    cefrLevel: 'B2',
    title: 'Wish & If Only — Present Unreality, Past Regret & Annoying Habits',
    summary: 'Express wishes gracefully across present reality, finished past regrets, and requests for others to change behavior.',
    summaryVi: 'Cấu trúc "Wish / If only" ở 3 mốc: mong ước trái hiện tại (V2/were), hối tiếc quá khứ (had V3) và phàn nàn mong người khác đổi thói quen (would V1).',
    objectives: [
      'Apply Past Simple / "were" after "wish" when imagining a different NOW ("If only we lived closer!").',
      'Apply Past Perfect ("had V3") cleanly for irreversible past regrets ("I wish I hadn’t skipped breakfast").',
      'Apply "wish + OTHER subject + would V1" to express gentle complaint ("I wish buses wouldn’t arrive all at once!").',
    ],
    detailedExplanation:
      '"Wish" and dramatic "If only" step one tense backward to mark unreality. Wishing today’s world were different steps back to Past Simple / "were" ("I wish I understood violin notes"). Wishing yesterday had gone differently steps back to Past Perfect ("If only I had packed a spare cable"). Finally, when annoyed by someone else’s recurring habit—or stubborn weather!—pair the DIFFERENT subject with "would + V1" ("I wish neighbors wouldn’t honk at dawn"), NEVER *"I wish I would..."* for yourself!',
    structures: [
      { label: 'Different NOW', formula: 'S + wish / If only + S + V2 / were / could V1', example: 'I wish our alley were shaded by tall pines.' },
      { label: 'Different PAST (Regret)', formula: 'S + wish / If only + S + had (n’t) + V3', example: 'Minh wishes he had checked brake pads earlier.' },
      { label: 'Wish Outside Change', formula: 'S1 + wish / If only + S2 + would (n’t) + V1', example: 'I wish the monsoon drizzle would pause for an hour!' },
    ],
    usageRules: [
      'Avoid *"I wish I would speak fluently"* — you control yourself! Switch to "I wish I could speak fluently" or "I wish I spoke fluently".',
      'Watch "wish + to V1" vs. "wish + that": saying "We wish TO inform..." simply acts as formal "want to" (zero unreality!).',
    ],
    exceptions: [
      'Everyday blessings ("Wish you safe travels!") pair "wish + Person + Noun", NEVER "wish + Person + to V1" (*"I wish you to pass"* -> "I hope you pass"!).',
    ],
    examples: [
      { english: 'If only I spoke calmer Italian before visiting Florence next month!', vietnamese: 'Giá mà mình nói tiếng Ý điềm tĩnh hơn trước khi thăm Florence tháng tới!' },
      { english: 'Looking back, Lan wishes she hadn’t rushed through her speaking intro.', vietnamese: 'Nghĩ lại thì Lan ước gì mình đã không lướt quá vội phần mở đầu bài nói.' },
      { english: 'I wish delivery scooters wouldn’t race past quiet school alleys.', vietnamese: 'Ước gì xe giao hàng đừng phóng nhanh qua mấy con ngõ trường học yên tĩnh.' },
      { english: 'Hold on—we all wish we had brought lighter cotton shirts for humid hikes!', vietnamese: 'Ôi—cả nhóm đều ước gì lúc đi đã mang áo cotton mỏng nhẹ hơn cho chuyến leo ẩm ướt!' },
      { english: 'I hope you have a smooth flight home!', vietnamese: 'Chúc bạn có một chuyến bay về nhà thật suôn sẻ nhé!' },
    ],
    commonMistakes: [
      { wrong: 'I wish you to win the regional debate trophy.', right: 'I hope you win the regional debate trophy.', why: 'Never follow "wish + person" with "to V1" for future success; use "hope + clause" (or "wish you good luck").' },
      { wrong: 'She wishes she didn’t buy those tight leather boots yesterday.', right: 'She wishes she hadn’t bought those tight leather boots yesterday.', why: 'Regret tied to a finished past date ("yesterday") requires Past Perfect "hadn’t bought".' },
    ],
    comparisons: [
      { structure: 'wish + were vs. wish + would', difference: '"I wish it WERE warmer" describes static preference; "I wish it WOULD stop raining" asks dynamic change!', example: 'Wish you were here (state) vs. Wish you would write more often (behavior).' },
    ],
    speakingTip: 'Replace stiff regrets naturally in personal interviews with "Looking back, I wish I’d started reading aloud earlier!"',
    writingTip: 'Use "If only..." sparingly—save it mainly for vivid creative essays or reflective conclusion sentences.',
    reviewSummary: 'Different NOW -> V2/were/could; Past regret -> had V3; Annoying habit change (different S!) -> would V1.',
    quiz: [
      gEx({ id: 'qb2-09-1', topicId: 'gram-b2-09-wish-if-only-three-times', type: 'multiple_choice', instruction: 'Pick past regret verb form.', prompt: 'The ferry gate slid shut early! If only we ___ ten minutes ahead of schedule.', options: ['left', 'had left', 'would leave', 'were leaving'], correctAnswer: 'had left', explanation: 'Irreversible missed past event requires Past Perfect "had left".', explanationVi: 'Sự hối tiếc về việc đã trót bỏ lỡ trong quá khứ dùng Quá khứ hoàn thành "had left".', difficulty: 2 }),
      gEx({ id: 'qb2-09-2', topicId: 'gram-b2-09-wish-if-only-three-times', type: 'fill_blank', instruction: 'Use counterfactual Present Wish safely.', prompt: 'I wish I ___ (know) how to tune a bamboo flute cleanly without screeching.', correctAnswer: 'knew', explanation: 'Wishing a present skill were true steps back to Past Simple "knew".', explanationVi: 'Mong ước một khả năng chưa có ở hiện tại lùi về Quá khứ đơn "knew".', difficulty: 1 }),
      gEx({ id: 'qb2-09-3', topicId: 'gram-b2-09-wish-if-only-three-times', type: 'error_correction', instruction: 'Fix "wish you to..." pattern.', prompt: 'Rewrite accurately: "My friends wish me to recover smoothly before Sunday’s race."', correctAnswer: 'My friends hope I recover smoothly before Sunday’s race.', explanation: 'Express future goodwill for someone using "hope + clause", never *"wish + person + to V1"*.', explanationVi: 'Chúc ai đó chuyện tốt sắp xảy ra dùng "hope + mệnh đề", không viết *"wish me to..."*.', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-10-its-high-time-unreal-past',
    cefrLevel: 'B2',
    title: 'Unreal Past Frameworks (It’s High Time / As If / Suppose + Past)',
    summary: 'Signal overdue urgency and vivid hypothetical comparisons by using Past Simple shapes with present meaning.',
    summaryVi: 'Cấu trúc Quá khứ giả định cho hiện tại: "It’s high time S + V2", "as if / as though + V2/had V3", và "Suppose / Imagine".',
    objectives: [
      'Separate neutral "It’s time TO go" from urgent overdue "It’s (high/about) time we LEFT!".',
      'Distinguish real appearance ("It looks as if it IS going to rain") from counterfactual "He acts as if he OWNED the cafe".',
      'Avoid mixing future "will" or "should" inside "It’s high time + Subject" clauses.',
    ],
    detailedExplanation:
      'In English, Past Simple does not always mean yesterday — sometimes it signals DISTANCE FROM REALITY ("unreal past"). Whenever a subject follows "It’s time / It’s high time / It’s about time...", jump straight to Past Simple V2 to imply "We really should have done this already — let’s move now!" ("It’s high time cities built shaded lanes"). Similarly, "as if / as though" stays present when believable ("looks as if it’s raining") yet steps backward when clearly fake or imaginary ("looks as though he hadn’t slept for days").',
    structures: [
      { label: 'Overdue Urgency', formula: 'It’s (high / about) time + Subject + Past Simple V2', example: 'It’s high time we backed up our recordings!' },
      { label: 'Neutral Prompt', formula: 'It’s time (for + Object) + TO + V1', example: 'It’s time for us to head downstairs.' },
      { label: 'Unreal Manner', formula: 'S + verb + AS IF / AS THOUGH + Past / Were / Had V3', example: 'She guided the boat as if she had sailed decades.' },
    ],
    usageRules: [
      'NEVER insert "should" or present tense after "It’s high time + S": write "It’s high time he APOLOGIZED", NOT *"should apologize"* or *"apologizes"*.',
      '"Suppose / Imagine" opens neat verbal thought experiments with Past Simple ("Imagine we lived without plastics—how would shops pack tea?").',
    ],
    exceptions: [
      'Note "It’s time" allows continuous Past if an action should ALREADY be in progress right now ("It’s ten—it’s high time you were heading to Gate 3!").',
    ],
    examples: [
      { english: 'The kitchen clock reads seven—it’s high time we started dinner.', vietnamese: 'Đồng hồ bếp chỉ bảy giờ rồi—đã đến lúc chúng ta bắt đầu nấu bữa tối ngay thôi.' },
      { english: 'Even as a newcomer, he spoke as though he had lived here years.', vietnamese: 'Dù là người mới đến, anh ấy nói chuyện cứ như thể đã sống ở đây nhiều năm rồi.' },
      { english: 'Look at that calm clear sky—it hardly looks as if rain will fall.', vietnamese: 'Nhìn bầu trời trong veo kìa—trông chẳng có vẻ gì sắp mưa cả.' },
      { english: 'It’s about time neighborhood parks planted more drought-tolerant oaks.', vietnamese: 'Đã quá lúc các công viên khu phố trồng thêm cây sồi chịu hạn rồi.' },
      { english: 'Supposing ferry tickets doubled overnight, how would islanders commute?', vietnamese: 'Giả sử giá vé phà tăng gấp đôi sau một đêm, người dân đảo đi lại ra sao?' },
    ],
    commonMistakes: [
      { wrong: 'Your kettle has rattled five minutes—it’s high time you turn it off!', right: 'Your kettle has rattled five minutes—it’s high time you turned it off!', why: 'Subject clause after "It’s high time" strictly takes unreal Past Simple "turned".' },
      { wrong: 'He gives orders loudly as though he is the harbor chief.', right: 'He gives orders loudly as though he were the harbor chief.', why: 'Counterfactual false pretense prefers "were" (or Past Simple) rather than "is".' },
    ],
    comparisons: [
      { structure: 'It’s time to leave vs. It’s high time we left', difference: '"to leave" calmly announces schedule; "high time we left" adds urgent "we’re running late!" punch.', example: 'Time to go (8:00) vs. High time we went (8:25!).' },
    ],
    speakingTip: 'Drop "It’s high time..." naturally when critiquing urban headaches in IELTS Speaking Part 3 ("It’s high time cities protected bike lanes clearly!").',
    writingTip: 'In IELTS Task 2 policy arguments, "It is imperative that..." sounds academic, while "It is high time authorities addressed..." fits lively opinion pieces.',
    reviewSummary: 'It’s high time + S + V2 (urgent overdue now); as if + V2/were/had V3 (unreal comparison); never "should" after high time.',
    quiz: [
      gEx({ id: 'qb2-10-1', topicId: 'gram-b2-10-its-high-time-unreal-past', type: 'multiple_choice', instruction: 'Apply unreal past after high time.', prompt: 'Those dripping copper pipes have leaked since autumn—it’s high time the landlord ___ them.', options: ['repairs', 'will repair', 'repaired', 'has repaired'], correctAnswer: 'repaired', explanation: '"It’s high time + subject" takes unreal Past Simple "repaired".', explanationVi: 'Cấu trúc "It’s high time + chủ ngữ" luôn chia Quá khứ đơn "repaired".', difficulty: 2 }),
      gEx({ id: 'qb2-10-2', topicId: 'gram-b2-10-its-high-time-unreal-past', type: 'fill_blank', instruction: 'Express counterfactual unreal manner.', prompt: 'Waiters stared because the toddler counted bamboo spoons as if she ___ (be) an auditor.', correctAnswer: 'were', acceptableAnswers: ['was'], explanation: 'Unreal counterfactual "as if" uses subjunctive "were" cleanly.', explanationVi: 'Giả định không có thật sau "as if" ưu tiên dùng "were".', difficulty: 2 }),
      gEx({ id: 'qb2-10-3', topicId: 'gram-b2-10-its-high-time-unreal-past', type: 'error_correction', instruction: 'Correct tense after about time.', prompt: 'Rewrite accurately: "Look at muddy boots everywhere—it’s about time everyone buys shoe racks."', correctAnswer: 'Look at muddy boots everywhere—it’s about time everyone bought shoe racks.', explanation: 'Subject clause after "It’s about time" requires Past Simple "bought".', explanationVi: 'Sau "It’s about time + chủ ngữ" động từ phải lùi về Quá khứ đơn "bought".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-11-past-modals-deduction-regret',
    cefrLevel: 'B2',
    title: 'Modal Perfects (must have / can’t have / might have / should have + V3)',
    summary: 'Evaluate evidence about finished past events and judge past decisions cleanly using modal + have + V3.',
    summaryVi: 'Động từ khuyết thiếu quá khứ + have + V3: suy luận logic (must have, can’t have, might have) và phê bình/hối tiếc (should have).',
    objectives: [
      'Express near-certain past deductions ("must have forgotten"), impossibilities ("can’t have known"), and open guesses ("might have missed").',
      'Express hindsight regret or criticism accurately using "should have V3" vs. "shouldn’t have V3".',
      'Avoid *"mustn’t have"* when concluding something was impossible — always switch to "can’t have" / "couldn’t have"!',
    ],
    detailedExplanation:
      'Attaching "have + V3" behind modal verbs turns them backward in time cleanly—never conjugate "have" to *"has"* or *"had"*! Distinguish TWO families clearly. Family 1 (Deductive Evidence): look at clues today and infer what happened yesterday ("Streets look soaked -> it MUST have poured overnight"; "No way Minh drove -> he CAN’T have driven without his glasses!"). Family 2 (Hindsight Advice): judge choices after the fact ("We SHOULD have booked Tuesday instead of Friday").',
    structures: [
      { label: 'Past Certainty (~95% True)', formula: 'S + must have + V3 / been V-ing', example: 'No light inside—they must have gone out early.' },
      { label: 'Past Impossibility (~95% False)', formula: 'S + can’t / couldn’t have + V3', example: 'You can’t have seen Nam in Hue; he’s here!' },
      { label: 'Past Regret / Criticism', formula: 'S + should (n’t) / ought to have + V3', example: 'Drivers shouldn’t have parked blocking hydrants.' },
    ],
    usageRules: [
      'ALWAYS use "can’t have" or "couldn’t have" (NEVER *"mustn’t have"*) as the logical negative of "must have V3"!',
      '"Could have + V3" carries TWO distinct meanings: (a) Maybe ("She could have missed the boat"), OR (b) Unused ability that nearly happened ("Watch out! You could have fallen!").',
    ],
    exceptions: [
      '"Would have + V3" describes an unrealized past outcome had conditions differed ("I would have helped earlier, but nobody told me!").',
    ],
    examples: [
      { english: 'The kettle lid is warm—someone must have brewed tea just minutes ago.', vietnamese: 'Nắp ấm vẫn còn âm ấm—chắc chắn vừa có ai pha trà cách đây vài phút.' },
      { english: 'He can’t have memorized forty irregular scripts in twenty minutes!', vietnamese: 'Cậu ấy không thể nào thuộc làu bốn mươi bài bất quy tắc trong hai mươi phút được!' },
      { english: 'We ought to have brought insect balm before walking beside lotus ponds.', vietnamese: 'Đáng lẽ chúng mình nên mang dầu chống muỗi trước khi dạo quanh hồ sen.' },
      { english: 'Luckily the loose roof tile missed bikes below—someone could have got hurt.', vietnamese: 'May quá viên ngói lỏng rơi hụt mấy chiếc xe bên dưới—suýt nữa thì có người bị thương.' },
      { english: 'Do you think the coastal express might have delayed due to tidal waves?', vietnamese: 'Bạn có nghĩ tàu tốc hành ven biển có thể bị trễ do triều cường không?' },
    ],
    commonMistakes: [
      { wrong: 'Grandpa mustn’t have left without his silver walking cane.', right: 'Grandpa can’t have left without his silver walking cane.', why: 'Logical impossibility in the past uses "can’t have / couldn’t have", never *"mustn’t have"*.' },
      { wrong: 'I should had backed up my voice files before updating the tablet.', right: 'I should have backed up my voice files before updating the tablet.', why: 'Modal verbs always take bare "have", never *"had"* or *"has"*.' },
    ],
    comparisons: [
      { structure: 'must have V3 vs. should have V3', difference: '"must have V3" deduces fact from clues ("No blame!"); "should have V3" criticizes a past mistake.', example: 'It must have rained (clue!) vs. You should have packed umbrellas (advice!).' },
    ],
    speakingTip: 'Notice spoken blend: "must’ve, could’ve, shouldn’t’ve" sound like "-of", yet ALWAYS spell full "have" in writing (never *"should of"*)!',
    writingTip: 'Use "might have contributed to..." or "could have prevented..." cleanly in history or policy cause analysis.',
    reviewSummary: 'Modal + HAVE + V3: must (sure clue), can’t/couldn’t (impossible), might/could (maybe/near-miss), should (advice regret).',
    quiz: [
      gEx({ id: 'qb2-11-1', topicId: 'gram-b2-11-past-modals-deduction-regret', type: 'multiple_choice', instruction: 'Pick past logical impossibility.', prompt: 'Those library gates stay electronically sealed until eight—Minh ___ picked up books at six!', options: ['mustn’t have', 'can’t have', 'shouldn’t had', 'needn’t had'], correctAnswer: 'can’t have', explanation: 'Logical certainty that a past event was impossible takes "can’t have + V3".', explanationVi: 'Suy luận chắc chắn điều gì đó không thể đã xảy ra dùng "can’t have" (tuyệt đối không dùng "mustn’t have").', difficulty: 2 }),
      gEx({ id: 'qb2-11-2', topicId: 'gram-b2-11-past-modals-deduction-regret', type: 'fill_blank', instruction: 'Keep base "have" intact after should.', prompt: 'Cyclists should ___ (check) night reflector bulbs before crossing mountain bridges.', correctAnswer: 'have checked', explanation: 'Past hindsight criticism always takes "should have + V3": "have checked".', explanationVi: 'Phê bình/hối tiếc chuyện đã qua luôn giữ "have" nguyên mẫu rồi cộng V3: "have checked".', difficulty: 2 }),
      gEx({ id: 'qb2-11-3', topicId: 'gram-b2-11-past-modals-deduction-regret', type: 'error_correction', instruction: 'Fix "could of" phonetic trap.', prompt: 'Rewrite accurately: "Careless walkers could of slipped down moss-covered temple stairs."', correctAnswer: 'Careless walkers could have slipped down moss-covered temple stairs.', explanation: 'Always write modal auxiliary "have", never phonetic *"of"*.', explanationVi: 'Luôn viết đầy đủ trợ động từ "have", tuyệt đối không viết nhầm theo âm đọc thành *"of"*.', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-12-was-supposed-to-was-going-to',
    cefrLevel: 'B2',
    title: 'Unfulfilled Past Intentions (Was Going To vs. Was Supposed To vs. Was To Have V3)',
    summary: 'Explain missed deadlines, altered bookings, and broken expectations without blaming yourself needlessly.',
    summaryVi: 'Diễn tả dự định hoặc kỳ vọng dang dở trong quá khứ: was going to (tính làm nhưng thôi), was supposed to (theo lịch/bổn phận), và was to have V3.',
    objectives: [
      'Distinguish personal aborted intent ("We were going to walk, but hail started") from external duty/schedule ("The van was supposed to come at five").',
      'Form past scheduled expectations smoothly using "was/were supposed to + V1".',
      'Spot "was/were to have V3" in advanced reporting for cancelled high-profile plans.',
    ],
    detailedExplanation:
      'Every time real life cancels or flips a plan, two high-value past structures shine. Use "was / were going to + V1" when YOU planned something in your head, then switched course ("I was going to write earlier, then the power blinked out!"). Use "was / were supposed to + V1" when an expected duty, timetable, or rule failed ("Buses were supposed to stop here every ten minutes" — clearly they haven’t!). Notice how "was supposed to" politely spotlights failed promises without rude anger!',
    structures: [
      { label: 'Aborted Personal Plan', formula: 'was / were going to + V1 (, but ...)', example: 'We were going to swim, yet waves looked rough.' },
      { label: 'Missed Duty / Timetable', formula: 'was / were supposed to + V1', example: 'You were supposed to lock the back shed!' },
      { label: 'Formal Cancelled Official Event', formula: 'was / were to have + V3', example: 'The mayor was to have opened the park Tuesday.' },
    ],
    usageRules: [
      'Watch present duty vs. past missed duty: "I AM supposed to attend at nine" (present rule/expectation) vs. "I WAS supposed to attend yesterday" (usually implies you missed/skipped it!).',
      'Add "just" nicely inside polite excuses: "I was just going to call you!"',
    ],
    exceptions: [
      '"Meant to" works smoothly as a gentle conversational twin to "was going to" ("Oh, I meant to pack two tea bags!").',
    ],
    examples: [
      { english: 'The morning ferry was supposed to depart calmly at six fifteen.', vietnamese: 'Chuyến phà sáng lẽ ra phải khởi hành êm xuôi vào sáu giờ mười lăm.' },
      { english: 'Sorry—I was going to bring your umbrella back, yet left it upstairs.', vietnamese: 'Xin lỗi nhé—lúc đầu mình định mang trả bạn cái ô mà lại để quên trên lầu.' },
      { english: 'Waiters weren’t supposed to stack heavy glass plates over six high.', vietnamese: 'Nhân viên vốn không được phép xếp chồng đĩa thủy tinh nặng quá sáu chiếc.' },
      { english: 'Our visiting speaker was to have flown in earlier before fog settled.', vietnamese: 'Diễn giả khách mời theo kế hoạch đã đáp chuyến bay sớm hơn trước khi sương mù phủ kín.' },
      { english: 'Look at that drizzle—was the weather really supposed to turn sunny today?', vietnamese: 'Nhìn trời mưa phùn kìa—chẳng phải hôm nay dự báo lẽ ra nắng ráo sao?' },
    ],
    commonMistakes: [
      { wrong: 'Our train was suppose to stop right at Platform Two.', right: 'Our train was supposed to stop right at Platform Two.', why: 'Always keep final "-d" on passive adjective "supposed" ("was supposed to").' },
      { wrong: 'She was going to telling me the whole story after lunch.', right: 'She was going to tell me the whole story after lunch.', why: 'Follow "was going to" with bare base verb V1 ("tell"), never "-ing".' },
    ],
    comparisons: [
      { structure: 'should have vs. was supposed to', difference: '"should have V3" expresses moral/practical regret; "was supposed to V1" points calmly to broken schedules or rules.', example: 'Should have packed spare water vs. Was supposed to ship Friday.' },
    ],
    speakingTip: 'Sound immediately natural in friendly excuses using "I meant to..." or "I was going to..., when suddenly...!"',
    writingTip: 'Ensure exact "-d" spelling inside "supposed to" — silent /t/ often blends into "to" aloud, making writers drop "-d"!',
    reviewSummary: 'Personal cancelled plan -> was going to + V1; Broken schedule/expectation -> was supposed to + V1 (keep -d!).',
    quiz: [
      gEx({ id: 'qb2-12-1', topicId: 'gram-b2-12-was-supposed-to-was-going-to', type: 'multiple_choice', instruction: 'Pick accurate failed expectation phrasing.', prompt: 'Check the booking sheet—fresh linens ___ delivered cleanly yesterday morning before guests arrived.', options: ['were suppose to be', 'were supposed to be', 'were going be', 'supposed to'], correctAnswer: 'were supposed to be', explanation: 'Past unfulfilled scheduled obligation requires "were supposed to be".', explanationVi: 'Kế hoạch/nghĩa vụ theo lịch bị trễ trong quá khứ dùng đủ bộ "were supposed to be".', difficulty: 2 }),
      gEx({ id: 'qb2-12-2', topicId: 'gram-b2-12-was-supposed-to-was-going-to', type: 'fill_blank', instruction: 'Complete an aborted personal intention.', prompt: 'We were ___ to cycle across the dike at dusk, but sudden hail hit.', correctAnswer: 'going', explanation: 'Cancelled prior intent uses "were going to + V1".', explanationVi: 'Dự định định làm nhưng thay đổi vì hoàn cảnh dùng "were going to".', difficulty: 1 }),
      gEx({ id: 'qb2-12-3', topicId: 'gram-b2-12-was-supposed-to-was-going-to', type: 'error_correction', instruction: 'Restore silent "-d" spelling.', prompt: 'Rewrite accurately: "Volunteers were suppose to gather beside the wooden pavilion."', correctAnswer: 'Volunteers were supposed to gather beside the wooden pavilion.', explanation: 'Always write full past participle spelling "supposed to".', explanationVi: 'Luôn viết đầy đủ chữ "-d" ở cuối: "supposed to".', difficulty: 1 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-13-past-perfect-continuous',
    cefrLevel: 'B2',
    title: 'Past Perfect Continuous (had been + V-ing) — Duration & Evidence Before Past Events',
    summary: 'Show how long an ongoing activity had already lasted—or explain visible past tiredness/mess—before a later past moment.',
    summaryVi: 'Thì Quá khứ hoàn thành tiếp diễn (had been + V-ing): nhấn mạnh độ dài liên tục hoặc bằng chứng để lại trước một mốc quá khứ.',
    objectives: [
      'Form "had (not) been + V-ing" cleanly across stories and news reports.',
      'Pair duration counts ("for three hours / since noon") before a past anchor ("when the rain stopped") cleanly with "had been V-ing".',
      'Separate completed Past Perfect Simple counts ("had painted four walls") from ongoing Past Perfect Continuous ("had been painting all day").',
    ],
    detailedExplanation:
      'Think of Past Perfect Continuous as the backward brother of Present Perfect Continuous. While Present Perfect Continuous tracks duration up to NOW ("Look at your muddy shoes—have you BEEN hiking all morning?"), Past Perfect Continuous shifts that entire picture back to a PAST anchor ("When Mai reached camp, her knees ached because she HAD BEEN HIKING for five straight hours!"). Keep non-action state verbs ("know, own, belong") in Simple Past Perfect ("had known"), NEVER "-ing"!',
    structures: [
      { label: 'Duration Before Past Event', formula: 'S + had been + V-ing + for/since ... + when + S + V2', example: 'Bakers had been kneading dough since three before doors opened.' },
      { label: 'Visible Past Evidence', formula: 'Past Clues because S + had been + V-ing', example: 'The deck gleamed wet because drizzle had been falling.' },
      { label: 'Negative & Questions', formula: 'Had S been V-ing? | hadn’t been V-ing', example: 'Had they been practicing long before tutors arrived?' },
    ],
    usageRules: [
      'Quantified completed outputs ("had repaired THREE bikes / had read FIFTY pages") ALWAYS switch cleanly back to Past Perfect Simple ("had V3"), NOT continuous!',
      'Stative verbs ("have = own, know, believe, be") stay strictly in Simple "had V3" ("They had known each other for years before partnering").',
    ],
    exceptions: [
      'Notice repeated intermittent past events ("tried five times") keep Simple "had tried", reserving continuous for unbroken exertion.',
    ],
    examples: [
      { english: 'Runners had been climbing steep wet slate for forty minutes before fog lifted.', vietnamese: 'Các vận động viên đã leo bậc đá phiến ướt suốt bốn mươi phút trước khi sương tan.' },
      { english: 'Her fingertips felt warm and stained because she had been grating turmeric.', vietnamese: 'Đầu ngón tay bà ấm và nhuộm vàng vì vừa nãy bà đã ngồi bào nghệ.' },
      { english: 'How long had the boatmen been rowing upstream before engines fixed?', vietnamese: 'Các bác chèo đò đã chèo ngược dòng bao lâu trước khi động cơ sửa xong?' },
      { english: 'By noon, carpenters had assembled six sturdy pine tables smoothly.', vietnamese: 'Tới trưa thì thợ mộc đã lắp ráp xong xuôi sáu chiếc bàn gỗ thông chắc chắn.' },
      { english: 'They hadn’t been waiting five minutes before the village shuttle pulled up.', vietnamese: 'Họ chưa chờ nổi năm phút thì xe trung chuyển làng đã tới nơi.' },
    ],
    commonMistakes: [
      { wrong: 'Before storms arrived, villagers were waiting by piers for two full hours.', right: 'Before storms arrived, villagers had been waiting by piers for two full hours.', why: 'Ongoing duration leading UP TO a past benchmark requires "had been waiting", not Past Continuous.' },
      { wrong: 'We had been reading six full travel chapters before bedtime.', right: 'We had read six full travel chapters before bedtime.', why: 'Completed specific counts ("six full chapters") use Past Perfect Simple "had read".' },
    ],
    comparisons: [
      { structure: 'was V-ing vs. had been V-ing', difference: '"was waiting when I arrived" = mid-moment snapshot without asking how long; "had been waiting an hour" = elapsed burden up to arrival.', example: 'She was cooking at six vs. She had been cooking all afternoon.' },
    ],
    speakingTip: 'Explain past tiredness or messy clothes seamlessly in IELTS Part 2 stories using "...because we’d been walking/painting all morning!"',
    writingTip: 'Use Past Perfect Continuous smoothly in narrative reports to show accumulated effort before breakthroughs.',
    reviewSummary: 'had been + V-ing = ongoing effort or physical evidence BEFORE a past event; completed counts & state verbs -> had + V3!',
    quiz: [
      gEx({ id: 'qb2-13-1', topicId: 'gram-b2-13-past-perfect-continuous', type: 'multiple_choice', instruction: 'Match duration before a past anchor.', prompt: 'By the time dry rescue vans spotted them, trekkers ___ through chilly mist for three hours.', options: ['were hiking', 'had been hiking', 'have been hiking', 'hiked'], correctAnswer: 'had been hiking', explanation: 'Continuous effort measured by duration ("for three hours") before past rescue ("spotted") takes "had been hiking".', explanationVi: 'Hành động kéo dài liên tục tính bằng thời lượng trước một mốc quá khứ dùng "had been hiking".', difficulty: 2 }),
      gEx({ id: 'qb2-13-2', topicId: 'gram-b2-13-past-perfect-continuous', type: 'fill_blank', instruction: 'Respect stative verb rule before past event.', prompt: 'Uncle Nam ___ (own) that red boat for twenty years before handing it to his nephew.', correctAnswer: 'had owned', explanation: 'Possession verb "own" is stative and must stay Past Perfect Simple "had owned".', explanationVi: 'Động từ trạng thái sở hữu ("own") không chia tiếp diễn—dùng "had owned".', difficulty: 2 }),
      gEx({ id: 'qb2-13-3', topicId: 'gram-b2-13-past-perfect-continuous', type: 'error_correction', instruction: 'Fix counted output aspect.', prompt: 'Rewrite accurately: "Before lights went out, Lan had been typing four whole pages calmly."', correctAnswer: 'Before lights went out, Lan had typed four whole pages calmly.', explanation: 'Quantified completed count ("four whole pages") uses Past Perfect Simple "had typed".', explanationVi: 'Khi nêu rõ số lượng sản phẩm hoàn tất ("four whole pages") dùng Quá khứ hoàn thành đơn "had typed".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-14-future-perfect-forms',
    cefrLevel: 'B2',
    title: 'Future Perfect (will have V3) & Future Perfect Continuous (will have been V-ing)',
    summary: 'Project completed milestones by future deadlines and measure long future anniversaries cleanly.',
    summaryVi: 'Thì Tương lai hoàn thành (will have V3 — xong trước mốc) và Tương lai hoàn thành tiếp diễn (will have been V-ing — đạt thâm niên tới mốc).',
    objectives: [
      'Pair "by + deadline / by the time + Present Simple" cleanly with "will have + V3".',
      'Track milestone anniversaries ("By next June, she will have been teaching here for ten years") with "will have been V-ing".',
      'Keep "by the time + S + Present Simple" free of future "will" inside the subordinate clause.',
    ],
    detailedExplanation:
      'Step forward in your mind to a future milestone—Friday noon, next year, or 2030—and look BACK at what will ALREADY sit finished! Completion by a cutoff takes [will have + V3] ("By sunset tomorrow, workers will have sealed all joints"). When highlighting HOW LONG something will have continued right up to that future milestone ("By 2028, our club will have been mentoring students for fifteen years"), switch to [will have been + V-ing] (keeping state verbs in Simple "will have lived/known").',
    structures: [
      { label: 'Completed by Cutoff', formula: 'BY + deadline / By the time S + V1, S + will have + V3', example: 'By August, she will have passed all six modules.' },
      { label: 'Elapsed Future Milestone', formula: 'By [future date], S + will have been + V-ing + FOR [duration]', example: 'By Friday, we’ll have been rehearsing two whole weeks.' },
      { label: 'State Verb Anniversary', formula: 'By [future date], S + will have + known/owned/lived + FOR ...', example: 'Next month they’ll have owned that house thirty years.' },
    ],
    usageRules: [
      'Spot "BY" ("at or before deadline") vs. "UNTIL" ("continuous up to"): Future Perfect almost ALWAYS rides with "by", "within", or "before"!',
      'Inside "By the time + clause", NEVER put "will" (*"By the time trains will arrive"* -> "By the time trains ARRIVE")!',
    ],
    exceptions: [
      'Notice "will have V3" can also express present confident assumption about just-completed news ("He’ll have landed by now—check your texts!").',
    ],
    examples: [
      { english: 'By the time autumn festivals begin, carpenters will have finished the gate.', vietnamese: 'Trước khi lễ hội mùa thu khai mạc, thợ mộc sẽ đã hoàn thiện xong chiếc cổng.' },
      { english: 'Next May, our town library will have been serving readers for sixty years.', vietnamese: 'Tháng Năm tới, thư viện thị trấn sẽ tròn sáu mươi năm liên tục phục vụ bạn đọc.' },
      { english: 'Do you think ferry crews will have pumped rain out by four p.m.?', vietnamese: 'Bạn có nghĩ đội tàu sẽ bơm cạn nước mưa xong trước bốn giờ chiều không?' },
      { english: 'Without delays, coastal vans won’t have burned half their solar reserve.', vietnamese: 'Nếu không kẹt đường, xe ven biển sẽ chưa dùng hết một nửa pin mặt trời.' },
      { english: 'By midnight, Grandpa will have fallen peacefully asleep upstairs.', vietnamese: 'Tới nửa đêm thì chắc chắn ông ngoại đã ngủ say trên gác rồi.' },
    ],
    commonMistakes: [
      { wrong: 'By the time guests will walk indoors, soup will have cooled nicely.', right: 'By the time guests walk indoors, soup will have cooled nicely.', why: 'Drop "will" inside future time clause "By the time guests walk...".' },
      { wrong: 'By next Sunday, I will learn English steadily for five whole years.', right: 'By next Sunday, I will have been learning English steadily for five whole years.', why: 'Measuring cumulative duration up to a future date requires "will have been learning".' },
    ],
    comparisons: [
      { structure: 'will have V3 vs. will be V-ing', difference: '"By noon I’ll have graded tests" = stack finished! "At 11 a.m. I’ll be grading tests" = red pen still moving!', example: 'Finished BY deadline vs. Mid-action AT clock hour.' },
    ],
    speakingTip: 'Predict personal study milestones confidently in Part 1/3 ("By this time next year, I’ll have read twelve full English novels!").',
    writingTip: 'In IELTS Task 1 charts projecting to 2040, "By 2040, solar output will have surpassed coal" showcases Band 8 tense range cleanly.',
    reviewSummary: 'BY deadline -> will have V3; Cumulative FOR-duration up to future milestone -> will have been + V-ing; NO "will" after "by the time".',
    quiz: [
      gEx({ id: 'qb2-14-1', topicId: 'gram-b2-14-future-perfect-forms', type: 'multiple_choice', instruction: 'Pick completed future milestone.', prompt: 'By the end of this month, the restoration crew ___ every weathered cedar pillar smoothly.', options: ['will varnish', 'will have varnished', 'are varnishing', 'have varnished'], correctAnswer: 'will have varnished', explanation: 'Completion prior to future cutoff ("By the end of this month") requires "will have varnished".', explanationVi: 'Hoàn tất trọn vẹn trước mốc tương lai ("By the end of...") dùng "will have varnished".', difficulty: 2 }),
      gEx({ id: 'qb2-14-2', topicId: 'gram-b2-14-future-perfect-forms', type: 'fill_blank', instruction: 'Keep future time clause Present Simple.', prompt: 'By the time evening winds ___ (drop), lanterns will have dried completely.', correctAnswer: 'drop', explanation: 'Subordinate time clause "By the time..." uses Present Simple "drop".', explanationVi: 'Mệnh đề phụ chỉ thời gian "By the time..." luôn chia Hiện tại đơn "drop".', difficulty: 2 }),
      gEx({ id: 'qb2-14-3', topicId: 'gram-b2-14-future-perfect-forms', type: 'error_correction', instruction: 'Add missing cumulative duration aspect.', prompt: 'Rewrite accurately: "Next Friday, Aunt Lan will be running her neighborhood tea kiosk for twenty years."', correctAnswer: 'Next Friday, Aunt Lan will have been running her neighborhood tea kiosk for twenty years.', explanation: 'Duration spanning up to a future milestone takes Future Perfect Continuous "will have been running".', explanationVi: 'Đo thâm niên liên tục chạm mốc tương lai dùng "will have been running".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-15-no-sooner-hardly-when',
    cefrLevel: 'B2',
    title: 'Split-Second Sequences (No Sooner...Than vs. Hardly/Scarcely...When)',
    summary: 'Express dramatic immediate back-to-back events using exact linker pairings and inverted Past Perfect syntax.',
    summaryVi: 'Cấu trúc "Vừa mới... thì đã..." đảo ngữ: No sooner + had + S + V3 + THAN... và Hardly / Scarcely + had + S + V3 + WHEN...',
    objectives: [
      'Match paired conjunctions strictly: "No sooner ... THAN" vs. "Hardly / Scarcely ... WHEN".',
      'Invert Past Perfect cleanly at sentence front ("No sooner had we sat down than rain fell").',
      'Spot the uninverted option too ("We had no sooner sat down than...") without breaking verb choice.',
    ],
    detailedExplanation:
      'When Action B slams right onto the heels of Action A within seconds ("The exact second I opened my umbrella, sunlight burst out!"), English deploys dramatic inverted correlatives. Match TWO rules religiously: (1) Pair the exact linker—"No sooner" ends in comparative "-er", so ONLY "THAN" fits; "Hardly / Scarcely / Barely" take "WHEN". (2) Fronting any negative expression flips the auxiliary BEFORE the subject: "No sooner HAD + Subject + V3"!',
    structures: [
      { label: 'Comparative Immediate Pair', formula: 'No sooner + HAD + S + V3 + THAN + S + Past Simple V2', example: 'No sooner had we left than the kettle whistled.' },
      { label: 'Restrictive Immediate Pair', formula: 'Hardly / Scarcely + HAD + S + V3 + WHEN + S + V2', example: 'Hardly had ships anchored when swells calmed.' },
      { label: 'Normal Mid-Order Option', formula: 'S + had + no sooner + V3 + THAN... | S + had + hardly + V3 + WHEN...', example: 'They had hardly begun singing when lights dimmed.' },
    ],
    usageRules: [
      'Notice the tense asymmetry: Clause 1 (fronted inverted half) uses Past Perfect "HAD + V3"; Clause 2 (after than/when) stays crisp Past Simple V2!',
      'NEVER mix pairs (*"Hardly had I left than..."* or *"No sooner had I left when..."*) — exam questions test this exact swap constantly!',
    ],
    exceptions: [
      'Rare present/habitual narration ("No sooner does rain stop than cicadas sing") switches cleanly to "does/do" instead of "had".',
    ],
    examples: [
      { english: 'No sooner had the train cleared the tunnel than emerald sea appeared.', vietnamese: 'Đoàn tàu vừa mới ra khỏi hầm thì biển xanh biếc đã hiện ra trước mắt.' },
      { english: 'Hardly had our tent poles snapped shut when mountain mist lifted.', vietnamese: 'Cọc lều vừa mới cắm gọn xuống đất thì sương núi đã bắt đầu tan.' },
      { english: 'Scarcely had the cellist rested her bow when applause rippled smoothly.', vietnamese: 'Nghệ sĩ cello vừa mới hạ vĩ cầm xuống thì tràng pháo tay đã vang lên êm dịu.' },
      { english: 'We had no sooner unlocked dry lockers than monsoon drizzle tapped the glass.', vietnamese: 'Chúng mình vừa mở khóa tủ khô xong thì mưa phùn gió mùa gõ nhẹ lên cửa kính.' },
      { english: 'No sooner did morning lights switch on than sparrows hopped along ledges.', vietnamese: 'Hễ đèn sáng vừa bật lên là bầy sẻ đã nhảy nhót dọc bệ cửa sổ.' },
    ],
    commonMistakes: [
      { wrong: 'Hardly had hikers put packs down than icy hail began tapping.', right: 'Hardly had hikers put packs down when icy hail began tapping.', why: '"Hardly" strictly pairs with "when" (reserve "than" solely for "No sooner").' },
      { wrong: 'No sooner the postman rang the bell than dogs bounded outside.', right: 'No sooner had the postman rung the bell than dogs bounded outside.', why: 'Fronting negative "No sooner" requires auxiliary inversion ("had + subject + rung" or "did + ring").' },
    ],
    comparisons: [
      { structure: 'No sooner...than vs. As soon as', difference: '"As soon as we arrived, tea boiled" stays uninverted & everyday; "No sooner had we arrived than..." adds literary immediacy.', example: 'As soon as I sat vs. Hardly had I sat when...' },
    ],
    speakingTip: 'Try using "Hardly had I stepped off the plane when..." once inside IELTS Part 2 travel storytelling—instant C1 flair!',
    writingTip: 'Verify "had" + irregular V3 inside inverted sentences ("rung, spoken, risen, written, left") rather than V2 ("rang, spoke")!',
    reviewSummary: 'No sooner + had S V3 + THAN; Hardly/Scarcely + had S V3 + WHEN; ALWAYS invert auxiliary when fronted!',
    quiz: [
      gEx({ id: 'qb2-15-1', topicId: 'gram-b2-15-no-sooner-hardly-when', type: 'multiple_choice', instruction: 'Pick matching immediate linker.', prompt: 'Scarcely had volunteer crews swept mud off pier planks ___ bright sunshine warmed boards dry.', options: ['than', 'when', 'then', 'until'], correctAnswer: 'when', explanation: '"Hardly / Scarcely" strictly pairs with "when", never "than".', explanationVi: '"Hardly" và "Scarcely" luôn đi cặp với "when" (chỉ "No sooner" dùng "than").', difficulty: 2 }),
      gEx({ id: 'qb2-15-2', topicId: 'gram-b2-15-no-sooner-hardly-when', type: 'fill_blank', instruction: 'Invert auxiliary cleanly at the front.', prompt: 'No sooner ___ the guide blown the silver whistle than every rower dipped oars cleanly.', correctAnswer: 'had', explanation: 'Fronted "No sooner" with past participle "blown" demands inverted Past Perfect auxiliary "had".', explanationVi: 'Đảo ngữ "No sooner + had + S + V3" cùng phân từ "blown" dùng trợ động từ "had".', difficulty: 2 }),
      gEx({ id: 'qb2-15-3', topicId: 'gram-b2-15-no-sooner-hardly-when', type: 'error_correction', instruction: 'Fix participle and inversion.', prompt: 'Rewrite accurately: "Hardly had the clock struck six when bells rang" -> check error: "No sooner had the singer sang the refrain than crowds stood."', correctAnswer: 'No sooner had the singer sung the refrain than crowds stood.', explanation: 'After "had", use past participle V3 "sung" rather than Past Simple "sang".', explanationVi: 'Sau trợ động từ "had" phải chia phân từ ba V3 "sung", không dùng quá khứ đơn "sang".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-16-complex-conditional-linkers',
    cefrLevel: 'B2',
    title: 'Complex Conditional Linkers (Provided That / As Long As / Supposing / Otherwise)',
    summary: 'Upgrade beyond repetitive "If..." using crisp formal stipulations, continuous boundaries, and hypothetical pivots.',
    summaryVi: 'Các liên từ điều kiện nâng cao thay thế "If": provided (that) / as long as (với điều kiện là), supposing (giả sử), unless, và otherwise (nếu không thì).',
    objectives: [
      'Introduce binding conditions smoothly with "provided (that) / on condition that / as long as" + Present Simple for future.',
      'Replace "What if...?" cleanly using "supposing / imagine" inside Type 1 or Type 2 questions.',
      'Use "otherwise / or else" accurately between independent clauses with clean punctuation.',
    ],
    detailedExplanation:
      'Academic writing and polite workplace negotiations sound far sharper when varied conditional linkers replace plain "if". "Provided (that)", "providing (that)", "so/as long as", and legalistic "on condition that" all mean "ONLY IF this requirement holds true" — and just like "if", NEVER put "will" right after them! Meanwhile, "otherwise" skips repeating a whole negative "if not" clause ("Keep lids tight; otherwise, ginger aroma escapes").',
    structures: [
      { label: 'Binding Stipulation', formula: 'Provided (that) / As long as / On condition that + PRESENT, S + will/can', example: 'You may borrow studio mics provided you return cases.' },
      { label: 'Imagined Pivot', formula: 'Supposing / Imagine + S + Past Simple (what if?)', example: 'Supposing funding doubled—which lab opens first?' },
      { label: 'Negative Alternative', formula: 'Clause 1; otherwise, Clause 2 (would / will)', example: 'Lock brakes firmly; otherwise, carts roll.' },
    ],
    usageRules: [
      'Remember "even if" (= whether yes or no, same result!) differs sharply from "even though" (= known true fact!).',
      'Always keep "as long as" positive ("only if") rather than misusing *"unless you don’t"*!',
    ],
    exceptions: [
      '"So long as" and "as long as" behave identically in informal/mid-formal prose; "provided (that)" or "on condition that" elevates academic policy tone.',
    ],
    examples: [
      { english: 'Night bikes ride harbor decks safely as long as front lamps stay bright.', vietnamese: 'Xe đạp ban đêm qua sàn cảng an toàn miễn là đèn trước luôn sáng rõ.' },
      { english: 'Auditors approved grants on condition that reports stayed wholly open.', vietnamese: 'Kiểm toán viên phê duyệt tài trợ với điều kiện báo cáo hoàn toàn minh bạch.' },
      { english: 'Carry spare batteries carefully; otherwise, recorders halt mid-dialogue.', vietnamese: 'Nhớ mang pin dự phòng cẩn thận; nếu không thì máy ghi âm sẽ tắt giữa chừng.' },
      { english: 'Even if misty showers linger Sunday morning, museum tours run indoors.', vietnamese: 'Ngay cả khi mưa phùn kéo dài sáng Chủ nhật, tour bảo tàng vẫn diễn ra trong nhà.' },
      { english: 'Supposing morning ferries stalled due to silt, could buses fill the gap?', vietnamese: 'Giả sử phà sáng bị kẹt do bùn bồi, xe buýt có lấp khoảng trống nổi không?' },
    ],
    commonMistakes: [
      { wrong: 'You can park safely inside provided that you will display student tags.', right: 'You can park safely inside provided that you display student tags.', why: 'Drop future "will" inside future conditional clauses after "provided that".' },
      { wrong: 'Pack dry wool gloves, however fingers turn stiff on misty ridges.', right: 'Pack dry wool gloves; otherwise, fingers turn stiff on misty ridges.', why: 'Express "if you do not..." consequence cleanly using "; otherwise,", not contrast "however".' },
    ],
    comparisons: [
      { structure: 'even if vs. even though', difference: '"even if" = imaginary possible obstacle ("Maybe rain falls, maybe not!"); "even though" = factual current reality ("Rain IS falling right now!").', example: 'I’ll walk even if it rains vs. I walked even though it poured.' },
    ],
    speakingTip: 'Respond calmly to friend caveats using "Sure, as long as..." or "Yes, provided it stops pouring by five!"',
    writingTip: 'Use "provided that..." inside IELTS Task 2 concession/recommendation endings ("Remote study proves fruitful provided students maintain structured routines").',
    reviewSummary: 'Provided that / as long as + PRESENT = strict condition (NO "will"); ; otherwise, = if not; even if (hypothetical) vs. even though (fact).',
    quiz: [
      gEx({ id: 'qb2-16-1', topicId: 'gram-b2-16-complex-conditional-linkers', type: 'multiple_choice', instruction: 'Separate real concession from conditional.', prompt: 'Hold on—we’ll still climb that lower hill path tomorrow ___ heavy clouds drift overhead.', options: ['even though', 'despite', 'even if', 'whereas'], correctAnswer: 'even if', explanation: 'Uncertain hypothetical future possibility ("tomorrow") uses "even if" (not factual "even though").', explanationVi: 'Điều kiện giả định có thể xảy ra vào ngày mai dùng "even if" ("ngay cả nếu...").', difficulty: 2 }),
      gEx({ id: 'qb2-16-2', topicId: 'gram-b2-16-complex-conditional-linkers', type: 'fill_blank', instruction: 'Keep present verb after as long as.', prompt: 'Volunteers may borrow studio cameras as long as every lens ___ (come) back dry.', correctAnswer: 'comes', explanation: 'Conditional clause "as long as" describing future uses Present Simple "comes".', explanationVi: 'Mệnh đề điều kiện sau "as long as" chia Hiện tại đơn "comes", không dùng "will".', difficulty: 2 }),
      gEx({ id: 'qb2-16-3', topicId: 'gram-b2-16-complex-conditional-linkers', type: 'error_correction', instruction: 'Fix negative conditional sentence.', prompt: 'Rewrite accurately: "No passenger may enter engine decks on condition that they don’t hold passes."', correctAnswer: 'No passenger may enter engine decks unless they hold passes.', acceptableAnswers: ['Passengers may enter engine decks on condition that they hold passes.'], explanation: '"On condition that" requires a positive required stipulation ("unless they hold passes" or positive "may enter... on condition that").', explanationVi: 'Đổi nghĩa phủ định điều kiện loại trừ thành "unless they hold passes" (hoặc khẳng định "may enter... on condition that they hold").', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-17-gradable-extreme-adjectives',
    cefrLevel: 'B2',
    title: 'Gradable vs. Non-Gradable / Extreme Adjectives (very tired vs. utterly exhausted)',
    summary: 'Boost natural collocation accuracy by matching mild intensifiers vs. absolute adverbs ("absolutely, utterly, completely").',
    summaryVi: 'Cặp tính từ có thể chia mức độ (gradable: cold, tired -> very/fairly) và tính từ cực độ / tuyệt đối (non-gradable: freezing, exhausted -> absolutely/utterly).',
    objectives: [
      'Never pair *"very"* with extreme adjectives ("boiling, freezing, fascinating, terrifying, huge, tiny, furious, delicious")!',
      'Pair extreme/absolute adjectives naturally with "absolutely, completely, utterly, totally, really".',
      'Spot how "QUITE" switches meaning ("quite good" = fairly nice ~70% vs. "quite extraordinary!" = 100% completely!).',
    ],
    detailedExplanation:
      'English divides adjectives along measurability. GRADABLE adjectives ("cold, angry, busy, good, tired") sit along a sliding thermometer, pairing naturally with "a bit, fairly, very, extremely". EXTREME or ABSOLUTE adjectives ("freezing, furious, exhausted, impossible, empty, unique") already stand at the maximum tip or edge of the scale! Placing *"very freezing"* or *"more unique"* clashes clumsily. Upgrade extreme words with "absolutely, utterly, completely" — notice friendly all-rounder "REALLY" works smoothly with BOTH sets!',
    structures: [
      { label: 'Gradable Scale', formula: 'a bit / fairly / quite / VERY / extremely + cold / hot / tired / good', example: 'Morning trails felt very chilly yet fairly bright.' },
      { label: 'Extreme Maximum', formula: 'ABSOLUTELY / UTTERLY / COMPLETELY / REALLY + freezing / boiling / exhausted', example: 'After uphill sprints, hikers felt utterly exhausted.' },
      { label: 'Absolute Binary Limits', formula: 'almost / completely / virtually + impossible / empty / unique / dead', example: 'The square felt virtually empty by dawn.' },
    ],
    usageRules: [
      'Avoid *"more unique"* or *"most unique"* in formal essays — since "unique" strictly means "one of a kind", qualify it cleanly with "rare", "distinctive", or "truly unique".',
      'Watch "pretty": casual spoken "pretty good" matches "fairly/quite good" (ONLY with gradable adjectives!).',
    ],
    exceptions: [
      '"Really" safely modifies BOTH sides ("really cold" AND "really freezing"), making it a super reliable spoken bridge.',
    ],
    examples: [
      { english: 'Coastal dawn breezes felt quite cool, yet valley meadows sat completely empty.', vietnamese: 'Gió biển lúc rạng sáng hơi se lạnh, nhưng đồng cỏ dưới thung lũng vắng tanh hoàn toàn.' },
      { english: 'The freshly roasted cashew dish tasted absolutely delicious!', vietnamese: 'Món hạt điều rang mới này ngon tuyệt vời luôn!' },
      { english: 'Reading historical harbor logbooks turned out totally fascinating.', vietnamese: 'Đọc những cuốn sổ nhật ký bến cảng xưa hóa ra lại hấp dẫn tuyệt đối.' },
      { english: 'Hold on—you look very tired; switch off lights and rest early!', vietnamese: 'Này—bạn trông mệt lắm rồi đấy; tắt đèn đi ngủ sớm đi nhé!' },
      { english: 'That quiet limestone archway seems utterly remarkable against sunset gold.', vietnamese: 'Mái vòm đá vôi tĩnh lặng ấy trông thật kỳ vĩ giữa sắc vàng hoàng hôn.' },
    ],
    commonMistakes: [
      { wrong: 'After fifteen climbs, our tour leader looked very exhausted.', right: 'After fifteen climbs, our tour leader looked utterly exhausted.', why: 'Extreme adjective "exhausted" clashes with "very"; use "utterly / absolutely / really".' },
      { wrong: 'Walking inside winter mountain streams felt fairly freezing!', right: 'Walking inside winter mountain streams felt absolutely freezing!', why: 'Do not pair mild grading "fairly" with extreme "freezing".' },
    ],
    comparisons: [
      { structure: 'quite warm vs. quite extraordinary', difference: 'Before gradable "warm", "quite" softens to "fairly"; before extreme "extraordinary", "quite" rises to "100% completely!".', example: 'Quite clear (fairly clear) vs. Quite brilliant (totally brilliant!).' },
    ],
    speakingTip: 'Replace tired "very good / very big / very interesting" immediately in Part 2 with "absolutely fascinating / completely effortless / utterly spotless"!',
    writingTip: 'Never write *"extremely impossible"* or *"very dead"* — keep absolute limits crisp with "virtually" or "completely".',
    reviewSummary: 'Gradable -> very/extremely + cold/tired; Extreme/Absolute -> absolutely/utterly/completely + freezing/exhausted/impossible.',
    quiz: [
      gEx({ id: 'qb2-17-1', topicId: 'gram-b2-17-gradable-extreme-adjectives', type: 'multiple_choice', instruction: 'Match modifier to extreme adjective.', prompt: 'Swimming barefoot past icy spring currents turned ankles ___ freezing within seconds.', options: ['very', 'a bit', 'absolutely', 'extremely'], correctAnswer: 'absolutely', explanation: 'Non-gradable extreme adjective "freezing" rejects "very/extremely" and takes "absolutely".', explanationVi: 'Tính từ cực độ "freezing" (lạnh cóng) không đi với "very/extremely"; dùng "absolutely / completely".', difficulty: 2 }),
      gEx({ id: 'qb2-17-2', topicId: 'gram-b2-17-gradable-extreme-adjectives', type: 'fill_blank', instruction: 'Use the all-purpose spoken intensifier cleanly.', prompt: 'Both coastal lanterns and river reflections looked ___ amazing tonight!', correctAnswer: 'really', explanation: '"Really" modifies both gradable and extreme adjectives ("really amazing") cleanly.', explanationVi: 'Trạng từ đa năng "really" kết hợp tự nhiên được với cả tính từ thường lẫn tính từ cực độ ("really amazing").', difficulty: 2 }),
      gEx({ id: 'qb2-17-3', topicId: 'gram-b2-17-gradable-extreme-adjectives', type: 'error_correction', instruction: 'Eliminate grading clash.', prompt: 'Rewrite accurately: "Finding silent alleys downtown on Saturday nights feels very impossible."', correctAnswer: 'Finding silent alleys downtown on Saturday nights feels virtually impossible.', acceptableAnswers: ['Finding silent alleys downtown on Saturday nights feels completely impossible.', 'Finding silent alleys downtown on Saturday nights feels nearly impossible.'], explanation: 'Absolute adjective "impossible" pairs naturally with "virtually / completely / nearly", never "very".', explanationVi: 'Tính từ tuyệt đối "impossible" không dùng chung với "very"; hãy thay bằng "virtually / nearly / completely".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-18-sentence-comment-adverbs',
    cefrLevel: 'B2',
    title: 'Comment & Viewpoint Adverbs (Ironically / Presumably / Notably / Fortunately)',
    summary: 'Frame speaker attitude and academic focus gracefully right at the beginning or middle of whole sentences.',
    summaryVi: 'Trạng từ nhận xét bình luận cả câu (Fortunately, Ironically, Presumably, Financially): bày tỏ thái độ, góc nhìn và điểm nhấn học thuật.',
    objectives: [
      'Separate sentence-level comment adverbs ("Clearly, the bridge needs paint") from manner adverbs inside clauses ("He spoke clearly").',
      'Deploy academic viewpoint limiters cleanly ("Economically, the ferry remains viable"; "Scientifically speaking...").',
      'Match punctuation cleanly with comma pauses when fronting comment adverbs.',
    ],
    detailedExplanation:
      'Manner adverbs tell HOW a verb happens ("She read carefully"). Sentence adverbs step OUTSIDE the sentence to express the writer’s comment, logic, or angle on the WHOLE statement ("Fortunately, trains waited"; "Ironically, widening roads often raises traffic"; "Historically, silk traveled overland"). Put a comma immediately after fronted sentence adverbs, or slide them cleanly inside commas mid-sentence ("This shortcut, surprisingly, saved ten full minutes").',
    structures: [
      { label: 'Front Attitude Comment', formula: 'Fortunately / Ironically / Presumably / Ideally, + Full Clause', example: 'Ironically, skipping breaks actually slows work.' },
      { label: 'Mid-Clause Evaluation', formula: 'Subject + has + ADMITTEDLY / CLEARLY / ARGUABLY + Verb', example: 'Public buses have arguably improved clarity.' },
      { label: 'Viewpoint Domain Frame', formula: 'Economically / Technically / Culturally, + Clause', example: 'Financially, repairing old hulls makes clear sense.' },
    ],
    usageRules: [
      'Check meaning traps carefully: "Frankly / Honestly" signals blunt candor; "Presumably" means "logically likely based on clues"; "Undoubtedly" states strong consensus.',
      'Avoid *"Hopefully"* confusion in ultra-strict traditional style by recognizing modern acceptance ("Hopefully rain clears soon") vs. formal "It is hoped that...".',
    ],
    exceptions: [
      'Watch placement switch changing whole meaning: "Naturally, he spoke" (= of course!) vs. "He spoke naturally" (= calm unforced delivery!).',
    ],
    examples: [
      { english: 'Fortunately, every ferry passenger kept warm raincoats inside packs.', vietnamese: 'May mắn thay, hành khách nào trên phà cũng mang sẵn áo mưa ấm trong ba lô.' },
      { english: 'Ironically, loud café chatter actually helps some writers concentrate.', vietnamese: 'Trớ trêu thay, tiếng trò chuyện râm ran ở quán cà phê lại giúp một số người viết tập trung hơn.' },
      { english: 'Economically, electric bus fleets cut maintenance costs smoothly over time.', vietnamese: 'Về mặt kinh tế, đội xe buýt điện giúp giảm chi phí bảo trì đều đặn theo thời gian.' },
      { english: 'The tiny wooden dock, surprisingly, weathered three winter storms intact.', vietnamese: 'Thật bất ngờ là bến gỗ nhỏ lại trụ vững nguyên vẹn qua ba cơn bão mùa đông.' },
      { english: 'Presumably, hikers chose the dry stone path over slick muddy steps.', vietnamese: 'Chắc hẳn các bạn leo núi đã chọn lối đá khô ráo thay cho bậc bùn trơn.' },
    ],
    commonMistakes: [
      { wrong: 'Fortunately we didn’t miss the coastal morning bus.', right: 'Fortunately, we didn’t miss the coastal morning bus.', why: 'Always place a comma after a fronted sentence comment adverb.' },
      { wrong: 'He answered honestly, so -> contrast: Honestly, the speaker answered my question.', right: 'Honestly, the speaker answered my question very clearly.', why: 'Check comment ("To be honest...") vs. manner ("spoke honestly"); punctuate fronted attitude words with a comma.' },
    ],
    comparisons: [
      { structure: 'Clearly, he won vs. He spoke clearly', difference: '"Clearly," = Obviously to everyone (sentence evaluation); "spoke clearly" = crisp pronunciation (manner).', example: 'Naturally, they agreed (Of course!) vs. Walk naturally (relaxed).' },
    ],
    speakingTip: 'Start nuanced Part 3 answers gracefully using "Actually, surprisingly..." or "Personally / Realistically..." with natural brief pauses.',
    writingTip: 'Use "Notably,", "Significantly,", and "Crucially," cleanly inside IELTS Task 1 data reports to spotlight main peaks and turns!',
    reviewSummary: 'Sentence adverbs comment on whole statements + comma ("Ironically, ...", "Economically, ..."); watch meaning shift vs. manner end-position.',
    quiz: [
      gEx({ id: 'qb2-18-1', topicId: 'gram-b2-18-sentence-comment-adverbs', type: 'multiple_choice', instruction: 'Pick the sentence attitude adverb.', prompt: '___, the quietest student in our cohort delivered the sharpest impromptu debate speech.', options: ['Ironical', 'Surprisingly', 'Natural', 'Carefully'], correctAnswer: 'Surprisingly', explanation: 'Comment adverb modifying the whole clause outside the verb requires "-ly" + comma: "Surprisingly,".', explanationVi: 'Trạng từ bình luận đầu cả câu ("Thật bất ngờ thay...") dùng "Surprisingly,".', difficulty: 2 }),
      gEx({ id: 'qb2-18-2', topicId: 'gram-b2-18-sentence-comment-adverbs', type: 'fill_blank', instruction: 'Select domain perspective adverb.', prompt: '___ (Finance), repairing steel hulls beats buying brand-new boats early.', correctAnswer: 'Financially', explanation: 'Domain framing adverb at sentence start uses "Financially".', explanationVi: 'Trạng từ mở đầu câu định khung góc độ tài chính là "Financially".', difficulty: 2 }),
      gEx({ id: 'qb2-18-3', topicId: 'gram-b2-18-sentence-comment-adverbs', type: 'error_correction', instruction: 'Punctuate fronted sentence comment.', prompt: 'Rewrite accurately: "Admittedly early ferry rides feel chilly before morning sunlight climbs."', correctAnswer: 'Admittedly, early ferry rides feel chilly before morning sunlight climbs.', explanation: 'Place a comma directly after fronted comment adverb "Admittedly".', explanationVi: 'Cần đặt dấu phẩy ngay sau trạng từ nhận xét đứng đầu câu "Admittedly,".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-19-parallelism-correlatives',
    cefrLevel: 'B2',
    title: 'Parallel Structure & Correlative Pairs (Not Only...But Also / Both...And / Either...Or)',
    summary: 'Balance every item in lists and correlative frames so your writing reads smoothly, rhythmically, and professionally.',
    summaryVi: 'Cấu trúc song hành (Parallelism) trong phép liệt kê và liên từ cặp: not only... but also, both... and, neither... nor, rather than.',
    objectives: [
      'Ensure items connected by "and, or, rather than" match exact grammatical categories (gerund + gerund, noun + noun, clause + clause).',
      'Align correlatives strictly ("not only + [structure X] + but also + [IDENTICAL structure X]").',
      'Spot and fix broken list asymmetry instantly during IELTS essay revision.',
    ],
    detailedExplanation:
      'Parallelism acts like architectural symmetry inside English sentences: whatever grammatical frame sits on the left side of "and", "or", or "but also" MUST mirror the exact same frame on the right! If you open with infinitives ("to listen clearly and to respond calmly"), don’t switch abruptly midway into "-ing" (*"...and responding calmly"*)! Watch "not only... but also" closely: cover what stands BEFORE "not only" — does the leftover chunk attach cleanly to BOTH halves without shifting words?',
    structures: [
      { label: 'Balanced Lists', formula: 'Verb/Noun/Infinitive A, B, and C (identical shape!)', example: 'Good notes require active listening, clean grouping, and spaced review.' },
      { label: 'Balanced Correlatives', formula: 'not only + X + but also + X | both + X + and + X', example: 'He cooks not only fast dinners but also delicate broths.' },
      { label: 'Preposition Consistency', formula: 'Either repeat Prep ("to X and to Y") or place BEFORE correlative ("to both X and Y")', example: 'Useful in both workshops and exams.' },
    ],
    usageRules: [
      'Preferred crisp preposition rule: place shared prepositions/modals BEFORE "both / not only" ("interested IN both design AND music", rather than *"both in design and music"*!).',
      'Avoid mixing active predicates with passive predicates unnecessarily inside one smooth series.',
    ],
    exceptions: [
      'With multiple "to"-infinitives after one shared subject, repeating "to" before item 1 allows bare V1 cleanly on item 2 ("He wants to relax and read").',
    ],
    examples: [
      { english: 'Daily immersion sharpens vowel accuracy, widens idioms, and builds poise.', vietnamese: 'Đắm mình hằng ngày giúp sắc nét nguyên âm, mở rộng thành ngữ và rèn phong thái vững vàng.' },
      { english: 'Electric ferries travel not only quietly across channels but also reliably in rain.', vietnamese: 'Phà điện không chỉ di chuyển êm ái qua lạch mà còn ổn định dưới mưa.' },
      { english: 'She volunteered at both village clinics and regional harbor cleanups.', vietnamese: 'Bạn ấy làm tình nguyện tại cả phòng khám thôn lẫn chiến dịch dọn cảng vùng.' },
      { english: 'We prefer practicing clear short prompts rather than cramming word lists.', vietnamese: 'Tụi mình thích luyện câu mẫu ngắn gọn hơn là học nhồi danh sách từ vựng.' },
      { english: 'Neither cold dawn drizzle nor bumpy hill stairs slowed our guide down.', vietnamese: 'Cả mưa phùn lạnh sớm mai lẫn bậc dốc gập ghềnh đều chẳng làm anh dẫn đường chùn bước.' },
    ],
    commonMistakes: [
      { wrong: 'My mentor enjoys cycling, baking tarts, and to sketch bridges.', right: 'My mentor enjoys cycling, baking tarts, and sketching bridges.', why: 'Match gerund "-ing" across all three parallel objects of "enjoys".' },
      { wrong: 'This dictionary not only is light to pack but also covers idioms.', right: 'This dictionary is not only light to pack but also rich in idioms.', why: 'Keep verb "is" BEFORE "not only" so both halves share the same linking structure.' },
    ],
    comparisons: [
      { structure: 'both in A and B vs. in both A and B', difference: 'Moving shared word "in" BEFORE "both" keeps both halves spotless nouns ("in both Hanoi and Hue").', example: 'Either by bus or by train = by either bus or train.' },
    ],
    speakingTip: 'Group lists comfortably in rhythmic threes ("Clear, concise, and practical!") to sound confident and well-organized aloud.',
    writingTip: 'Check thesis statements in Task 2 essays for exact parallelism ("By improving transit, curbing emissions, and widening sidewalks...").',
    reviewSummary: 'Match parts of speech across "and/or/rather than" AND strictly around "both/neither/not only... but also"!',
    quiz: [
      gEx({ id: 'qb2-19-1', topicId: 'gram-b2-19-parallelism-correlatives', type: 'multiple_choice', instruction: 'Pick balanced parallel structure.', prompt: 'Effective note-taking builds clarity by filtering noise, grouping themes, and ___ timely reviews.', options: ['schedule', 'to schedule', 'scheduling', 'having scheduled'], correctAnswer: 'scheduling', explanation: 'Preposition "by" governs three parallel gerunds: "filtering..., grouping..., and scheduling".', explanationVi: 'Cả ba cụm liệt kê sau giới từ "by" đều phải song hành ở dạng danh động từ V-ing ("scheduling").', difficulty: 2 }),
      gEx({ id: 'qb2-19-2', topicId: 'gram-b2-19-parallelism-correlatives', type: 'fill_blank', instruction: 'Complete exact correlative word order.', prompt: 'Waiters placed fresh herbs in ___ green bowls and ceramic plates.', correctAnswer: 'both', explanation: 'Preposition "in" precedes clean correlative "both [A] and [B]".', explanationVi: 'Đặt giới từ chung "in" ra ngoài rồi ghép cặp "both ... and ...".', difficulty: 1 }),
      gEx({ id: 'qb2-19-3', topicId: 'gram-b2-19-parallelism-correlatives', type: 'error_correction', instruction: 'Fix unbalanced mixed list.', prompt: 'Rewrite accurately: "Good mentors listen patiently, answer honestly, and encouraging questions."', correctAnswer: 'Good mentors listen patiently, answer honestly, and encourage questions.', explanation: 'All three parallel verbs share simple present predicate form ("listen..., answer..., and encourage").', explanationVi: 'Cả ba động từ cùng làm vị ngữ cho "Good mentors" phải chia đồng dạng Hiện tại đơn: "encourage".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-20-reporting-verb-patterns',
    cefrLevel: 'B2',
    title: 'Advanced Reporting Verbs (deny V-ing, refuse to, accuse of, insist on)',
    summary: 'Eliminate boring "He said..." repetition and match each precise reporting verb to its mandatory syntax frame.',
    summaryVi: 'Động từ tường thuật nâng cao và khung ngữ pháp bắt buộc: verb + V-ing (deny, admit), verb + to V1 (refuse, offer) và verb + O + giới từ + V-ing (accuse of, congratulate on).',
    objectives: [
      'Sort high-value reporting verbs reliably across 4 syntax buckets: to V1, V-ing, Object + to V1, and Prep + V-ing.',
      'Master top IELTS traps: "refuse TO do" vs. "deny DOING"; "accuse someone OF" vs. "blame someone FOR".',
      'Rewrite direct dialogue quotes naturally into concise reported prose.',
    ],
    detailedExplanation:
      'Instead of repeating "said" or "told" ten times, high-level speakers pick verbs that name the speaker’s EXACT attitude—warning, denying, boasting, apologizing, accusing, urging. Remember that choosing the verb locks its syntax grammar! Saying *"He denied to break"* or *"She accused him for lying"* ruins an otherwise fluent sentence. Learn them cleanly in small preposition-paired buckets!',
    structures: [
      { label: 'Verb + to V1', formula: 'agree / offer / promise / refuse / threaten + to V1', example: 'Minh offered to carry heavy glass crates.' },
      { label: 'Verb + V-ing', formula: 'admit / deny / suggest / recommend + V-ing', example: 'The driver denied speeding past signs.' },
      { label: 'Verb (+ O) + Prep + V-ing', formula: 'apologize FOR | insist ON | accuse [sb] OF | blame [sb] FOR | congratulate [sb] ON + V-ing', example: 'Critics praised planners for saving trees.' },
    ],
    usageRules: [
      '"Object + to V1" covers interpersonal persuasion: "warn, urge, remind, persuade, advise, encourage, forbid + someone + (not) + to V1".',
      'Watch "explain / complain / suggest": NEVER put a listener immediately after them without "to" — say "complained TO the host THAT...", NOT *"complained the host"*!',
    ],
    exceptions: [
      'Many verbs ("admit, deny, promise, insist") also accept flexible "that"-clauses cleanly ("She admitted that she’d forgotten").',
    ],
    examples: [
      { english: 'The honest carpenter refused to accept tips for tiny hinge repairs.', vietnamese: 'Bác thợ mộc thật thà từ chối nhận tiền boa cho việc sửa mấy bản lề nhỏ.' },
      { english: 'Witnesses firmly denied seeing any trucks enter the narrow dike.', vietnamese: 'Nhân chứng kiên quyết phủ nhận việc thấy xe tải nào đi vào con đê hẹp.' },
      { english: 'Our instructor congratulated everyone on passing timed mocks.', vietnamese: 'Cô hướng dẫn chúc mừng cả lớp đã vượt qua bài thi thử tính giờ.' },
      { english: 'Park wardens urged campers not to light stoves near dry pine needles.', vietnamese: 'Kiểm lâm khuyên nhắc người cắm trại không châm bếp gần lá thông khô.' },
      { english: 'Waiters apologized warmly to delayed guests for mixing up table tickets.', vietnamese: 'Nhân viên chân thành xin lỗi khách bị trễ vì nhầm thẻ bàn.' },
    ],
    commonMistakes: [
      { wrong: 'Tourists accused the ferry vendor for overcharging snacks.', right: 'Tourists accused the ferry vendor of overcharging for snacks.', why: 'Verb "accuse" strictly takes preposition "of" (contrast "blame someone FOR").' },
      { wrong: 'He explained me clearly how to convert kilometers.', right: 'He explained to me clearly how to convert kilometers.', why: '"Explain" always takes "to + listener" ("explain [sth] to someone").' },
    ],
    comparisons: [
      { structure: 'deny + V-ing vs. refuse + to V1', difference: '"deny" rejects truth of a past event ("denied breaking it"); "refuse" rejects an upcoming command/offer ("refused to sign").', example: 'He denied taking it vs. He refused to help.' },
    ],
    speakingTip: 'Replace "He told me not to..." naturally with "He warned me not to..." or "She reminded me to..." during narrative stories.',
    writingTip: 'Academic citations love neutral reporting frames: "researchers argue that...", "critics point out that...", "authorities urge cities to...".',
    reviewSummary: 'refuse/offer + to V1; deny/suggest + V-ing; urge/warn O + to V1; accuse OF / congratulate ON / insist ON + V-ing.',
    quiz: [
      gEx({ id: 'qb2-20-1', topicId: 'gram-b2-20-reporting-verb-patterns', type: 'multiple_choice', instruction: 'Select exact preposition + verb form.', prompt: 'Coast guards praised volunteers ___ guiding lost kayak paddlers safely out of fog.', options: ['on', 'for', 'about', 'of'], correctAnswer: 'for', explanation: 'Pattern is "praise [someone] FOR [doing something]" ("congratulate ON" vs. "praise FOR"!).', explanationVi: 'Cấu trúc đúng là "praise [ai] FOR [V-ing]" (khen ngợi vì làm gì — khác "congratulate ON").', difficulty: 2 }),
      gEx({ id: 'qb2-20-2', topicId: 'gram-b2-20-reporting-verb-patterns', type: 'fill_blank', instruction: 'Apply gerund pattern after deny.', prompt: 'The cheerful cook strongly denied ___ (burn) any garlic in the broth.', correctAnswer: 'burning', acceptableAnswers: ['having burned', 'having burnt'], explanation: '"Deny" rejects past facts using "-ing" ("burning" or "having burned").', explanationVi: 'Động từ "deny" (phủ nhận chuyện đã làm) theo sau là V-ing ("burning").', difficulty: 2 }),
      gEx({ id: 'qb2-20-3', topicId: 'gram-b2-20-reporting-verb-patterns', type: 'error_correction', instruction: 'Fix "apologize" and "explain" missing "to".', prompt: 'Rewrite accurately: "She apologized her mentor politely for arriving late."', correctAnswer: 'She apologized to her mentor politely for arriving late.', explanation: 'Verb "apologize" requires preposition "to" before the listener ("apologize to someone for...").', explanationVi: 'Động từ "apologize" luôn cần giới từ "to" trước người nghe: "apologized to her mentor".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-21-noun-clauses-whether-vs-if',
    cefrLevel: 'B2',
    title: 'Noun Clauses & Whether vs. If ("Whether she arrives remains unclear")',
    summary: 'Turn entire questions or doubts smoothly into sentence subjects and prepositional objects using exact word order.',
    summaryVi: 'Mệnh đề danh từ làm chủ ngữ/tân ngữ và sự khác biệt chặt chẽ giữa "Whether" và "If" (đầu câu, sau giới từ, trước "or not").',
    objectives: [
      'Spot the four slots where ONLY "WHETHER" works and "if" fails (sentence subject, after preposition, before "to V1", directly with "whether or not").',
      'Begin authoritative formal sentences with "Whether / What / Why / How + S + V..." + SINGULAR verb.',
      'Maintain uninverted Subject + Verb word order inside every Wh- noun clause.',
    ],
    detailedExplanation:
      'Think of a Noun Clause ("what she said", "whether boats run") as a full mini-sentence acting inside ONE noun slot—as Subject, Verb Object, or Preposition Object! Beginners use "if" and "whether" interchangeably inside simple verb objects ("Ask if/whether it’s open"). Move to B2+ mastery by observing FOUR iron barriers blocking "if": (1) Starting a sentence as SUBJECT ("Whether costs fall remains unclear"); (2) Sitting right after a PREPOSITION ("depends ON whether..."); (3) Directly before "to V1" ("unsure whether to stay"); (4) Tightly fused "whether or not"!',
    structures: [
      { label: 'Sentence Subject Clause', formula: 'Whether / What / How + S + V + SINGULAR VERB', example: 'Whether ferries operate Sunday depends on tides.' },
      { label: 'Preposition Object', formula: 'agree ON / depend ON / curious ABOUT + WHETHER / Wh- + S + V', example: 'Plans hinge on whether bridges clear mist.' },
      { label: 'Decision Before Infinitive', formula: 'decide / ask / wonder + WHETHER / what / how + to + V1', example: 'She couldn’t decide whether to pack boots.' },
    ],
    usageRules: [
      'Always keep singular verbs after ANY noun-clause subject ("What we need IS patience", NOT *"are"*!).',
      'Watch "whether ... or not": "whether or not they join" is 100% clean, whereas *"if or not"* placed together fails!',
    ],
    exceptions: [
      'Informally at the end, "if ... or not" works separated ("Ask if they’re ready or not"), yet "whether" stays cleaner everywhere in formal essays.',
    ],
    examples: [
      { english: 'Whether coastal rain stops before dawn decides our entire bike route.', vietnamese: 'Việc mưa biển có tạnh trước bình minh không sẽ quyết định cả cung đường đạp xe.' },
      { english: 'Everything depends cleanly on whether mechanics receive brake cables.', vietnamese: 'Mọi thứ phụ thuộc hoàn toàn vào việc thợ máy có nhận được dây phanh hay không.' },
      { english: 'Young graduates often wonder whether to take internships right away.', vietnamese: 'Sinh viên mới tốt nghiệp thường băn khoăn không biết có nên đi thực tập ngay không.' },
      { english: 'What surprised foreign guests most was our town’s early calm energy.', vietnamese: 'Điều khiến du khách nước ngoài ngạc nhiên nhất là nhịp sống sớm mai yên ả của phố.' },
      { english: 'That small daily spacing doubles recall accuracy is no longer doubted.', vietnamese: 'Việc chia nhỏ ôn tập đều đặn hằng ngày giúp nhân đôi trí nhớ không còn gì phải bàn cãi.' },
    ],
    commonMistakes: [
      { wrong: 'If solar passes cut bills quickly remains carefully studied.', right: 'Whether solar passes cut bills quickly remains carefully studied.', why: 'Only "Whether" (never "If") can begin a subject noun clause.' },
      { wrong: 'Her decision depends entirely on if morning mist clears.', right: 'Her decision depends entirely on whether morning mist clears.', why: 'After preposition "on", always choose "whether" rather than "if".' },
    ],
    comparisons: [
      { structure: 'whether vs. if', difference: 'Both work inside direct verb objects ("Ask if/whether it’s dry"); ONLY "whether" handles subjects, prepositions, "to V1", and adjacent "or not".', example: 'Depends on whether (YES!) vs. *Depends on if (NO!).' },
    ],
    speakingTip: 'Start strong balanced speaking opinions using "What really matters is..." or "Whether X works depends heavily on...".',
    writingTip: 'Note end-weight balance: if a subject noun clause feels extra long, slide it gracefully behind "It remains uncertain whether..."!',
    reviewSummary: 'Noun clauses take uninverted S+V & singular verbs; ONLY "whether" leads subjects, follows prepositions, precedes "to V1", or attaches "or not".',
    quiz: [
      gEx({ id: 'qb2-21-1', topicId: 'gram-b2-21-noun-clauses-whether-vs-if', type: 'multiple_choice', instruction: 'Respect prepositional "whether" rule.', prompt: 'Much of tomorrow’s outdoor photography walk depends entirely on ___ valley mist lifts early.', options: ['if', 'whether', 'that', 'does'], correctAnswer: 'whether', explanation: 'Prepositions ("on") strictly require "whether" rather than "if" or "that".', explanationVi: 'Ngay sau giới từ ("on") chỉ dùng được "whether" (không dùng "if" hay "that").', difficulty: 2 }),
      gEx({ id: 'qb2-21-2', topicId: 'gram-b2-21-noun-clauses-whether-vs-if', type: 'fill_blank', instruction: 'Complete infinitive choice clause cleanly.', prompt: 'Hold on—we haven’t decided ___ to brew peppermint tea or fresh lime juice first.', correctAnswer: 'whether', explanation: 'Before "to + infinitive" ("to brew"), only "whether" works (never "if to").', explanationVi: 'Đứng ngay trước động từ nguyên mẫu có to ("to brew") chỉ dùng "whether".', difficulty: 2 }),
      gEx({ id: 'qb2-21-3', topicId: 'gram-b2-21-noun-clauses-whether-vs-if', type: 'error_correction', instruction: 'Fix "If" starting a subject clause.', prompt: 'Rewrite accurately: "If electric buses lower street noise noticeably is beyond doubt."', correctAnswer: 'Whether electric buses lower street noise noticeably is beyond doubt.', acceptableAnswers: ['That electric buses lower street noise noticeably is beyond doubt.'], explanation: 'Subject noun clauses cannot begin with "If"; start with "Whether" (or "That" for settled facts).', explanationVi: 'Mệnh đề danh từ làm chủ ngữ đầu câu không dùng "If"; dùng "Whether" hoặc "That".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-22-infinitive-purpose-vs-only-to',
    cefrLevel: 'B2',
    title: 'Infinitive Purpose Nuance (So As Not To vs. Unexpected ", Only To V1")',
    summary: 'Express negative precautions gracefully and narrate dramatic anti-climaxes using ", only to discover...".',
    summaryVi: 'Mệnh đề nguyên mẫu nâng cao: mục đích phủ định ("in order / so as not to V1") và kết quả trớ trêu bất ngờ (", only to V1").',
    objectives: [
      'Form smooth negative goals using "in order not to" and "so as not to" (rather than awkward *"to not"*).',
      'Use ", only to V1" to express ironical disappointment or unexpected twists right after strenuous effort.',
      'Spot "adj + enough to" and "too + adj to" infinitives cleanly with clear subjects.',
    ],
    detailedExplanation:
      'At B2, simple "to + V1" splits into two crucial advanced tools. First, when your goal is AVOIDING something bad ("I crept softly so I wouldn’t wake Grandpa"), use "in order not to" or "so as not to" ("I crept softly so as not to wake Grandpa"). Second, when a character works hard hoping for A, yet runs straight into surprising B ("She ran three blocks to catch the ferry, ONLY TO FIND the gate locked!"), attach ", only to + V1" — it compresses irony effortlessly!',
    structures: [
      { label: 'Positive Formal Goal', formula: 'in order to / so as to + V1 (also open clause: In order to...)', example: 'In order to keep reeds supple, wipe saliva cleanly.' },
      { label: 'Negative Precaution', formula: 'in order NOT to / so as NOT to + V1', example: 'Speak gently so as not to startle roosting cranes.' },
      { label: 'Unexpected Twist Outcome', formula: 'Effort Clause + , ONLY TO + find / discover / realize + Bad Twist', example: 'He hiked uphill three miles, only to realize keys stayed inside!' },
    ],
    usageRules: [
      'Notice comma placement: always drop a crisp comma BEFORE ", only to V1" when contrasting results, whereas "in order to" at the end takes NO comma!',
      'Keep the subject of both halves aligned ("To improve rhythm, YOU should shadow..." — NOT *"To improve rhythm, headphones helped"*!).',
    ],
    exceptions: [
      'In informal spoken English, *"Try to not stress"* occurs freely, yet exams prefer "try not to stress" or "so as not to stress".',
    ],
    examples: [
      { english: 'Minh packed thin wool gloves so as not to freeze at dawn ridges.', vietnamese: 'Minh gói đôi găng len mỏng để không bị cóng tay trên sống núi lúc bình minh.' },
      { english: 'She sprinted briskly downstairs, only to find the library closed for inventory.', vietnamese: 'Cô ấy chạy vội xuống cầu thang, ai ngờ phát hiện thư viện đóng cửa kiểm kê mất rồi.' },
      { english: 'To preserve delicate rice aroma, keep lids tightly sealed for five minutes.', vietnamese: 'Để giữ hương thơm tinh tế của gạo, hãy đậy kín vung thêm năm phút.' },
      { english: 'Check microphone levels twice in order not to distort sharp vowels.', vietnamese: 'Kiểm tra âm lượng micro hai lần để không làm vỡ các âm nguyên âm cao.' },
      { english: 'Explorers opened antique cedar chests, only to discover folded silk maps.', vietnamese: 'Các nhà thám hiểm mở rương gỗ tuyết tùng cổ ra, bất ngờ thấy những tấm bản đồ lụa gấp gọn.' },
    ],
    commonMistakes: [
      { wrong: 'Walk calmly inside so as to not rattle wooden floor planks.', right: 'Walk calmly inside so as not to rattle wooden floor planks.', why: 'Place negative word "not" cleanly BETWEEN "so as" and "to": "so as not to".' },
      { wrong: 'To build stronger calves, running uphill every week helps.', right: 'To build stronger calves, you should run uphill every week.', why: 'Align the implied subject ("you") right after an opening infinitive of purpose ("To build...").' },
    ],
    comparisons: [
      { structure: 'only to find vs. in order to find', difference: '", only to find" signals accidental frustrating surprise AFTER effort; "in order to find" states deliberate goal BEFORE effort!', example: 'Looked everywhere, only to lose keys vs. Looked carefully in order to find keys.' },
    ],
    speakingTip: 'Tell humorous mini-fails in Part 2 seamlessly using "...spent an hour packing, only to realize the event was next Saturday!"',
    writingTip: 'Check opening infinitives ("To reduce grid loss, cities...") so the very next word after the comma is the agent performing that goal!',
    reviewSummary: 'Negative goal -> so as NOT to / in order NOT to + V1; Ironic unexpected result -> ", only to + V1"; align opening purpose subjects!',
    quiz: [
      gEx({ id: 'qb2-22-1', topicId: 'gram-b2-22-infinitive-purpose-vs-only-to', type: 'multiple_choice', instruction: 'Identify ironic surprise syntax.', prompt: 'Tourists hiked through steep bamboo groves for two steady hours, ___ fog hid every distant peak.', options: ['so as to find', 'only to discover', 'in order not to see', 'just for see'], correctAnswer: 'only to discover', explanation: 'Frustrating ironic outcome immediately following hard effort requires ", only to discover".', explanationVi: 'Kết quả bất ngờ trái ngược đầy hụt hẫng sau nỗ lực dùng ", only to discover".', difficulty: 2 }),
      gEx({ id: 'qb2-22-2', topicId: 'gram-b2-22-infinitive-purpose-vs-only-to', type: 'fill_blank', instruction: 'Arrange negative purpose cleanly.', prompt: 'Turn speaker chimes off politely so as ___ wake afternoon readers.', correctAnswer: 'not to', explanation: 'Standard negative formal purpose sits "not" before "to": "so as not to".', explanationVi: 'Cấu trúc mục đích phủ định chuẩn đặt "not" trước "to": "so as not to".', difficulty: 2 }),
      gEx({ id: 'qb2-22-3', topicId: 'gram-b2-22-infinitive-purpose-vs-only-to', type: 'error_correction', instruction: 'Fix dangling opening infinitive subject.', prompt: 'Rewrite accurately: "To cool green rice tea quickly, ceramic cups work cleanly."', correctAnswer: 'To cool green rice tea quickly, you should pour it into ceramic cups.', acceptableAnswers: ['To cool green rice tea quickly, use wide ceramic cups.'], explanation: 'Ensure the subject after the comma matches whoever intends "To cool..." ("you" or imperative "use").', explanationVi: 'Chủ ngữ sau dấu phẩy phải là người thực hiện mục đích ("To cool..."), tránh để chủ ngữ đồ vật bị treo.', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-23-linking-adverbs-punctuation',
    cefrLevel: 'B2',
    title: 'Conjunctive Adverbs & Semicolons (; however, / ; nevertheless, / ; consequently,)',
    summary: 'Eliminate Band-lowering comma splices when linking contrasting or causal clauses in essays and emails.',
    summaryVi: 'Trạng từ nối và quy tắc dấu câu chấm phẩy: phân biệt liên từ (, but / , so) với trạng từ nối (; however, / ; consequently,) để tránh lỗi Comma Splice.',
    objectives: [
      'Spot and fix comma splices (*"Rain fell, however, buses ran"*) using semicolons or periods.',
      'Pair causal, contrasting, and additive adverbs cleanly: "therefore / consequently / nonetheless / nevertheless / furthermore / meanwhile".',
      'Use mid-clause adverb interruption cleanly inside twin commas ("Prices, however, remained fair").',
    ],
    detailedExplanation:
      'One punctuation boundary divides intermediate writing from Band 7.5+ prose: knowing that words like HOWEVER, THEREFORE, MOREOVER, CONSEQUENTLY, and MEANWHILE are ADVERBS, NOT conjunctions! They lack the grammatical glue to hold two sentences together with a bare comma. Place a period OR semicolon BEFORE them and a comma AFTER them ("Rates climbed; however, demand stayed steady"), OR tuck them neatly between twin commas right inside the second sentence ("Demand, however, stayed steady").',
    structures: [
      { label: 'Semicolon Bridge', formula: 'Clause 1 ; however / therefore / moreover , Clause 2', example: 'Coastal mist rose early; nevertheless, boats sailed.' },
      { label: 'Sentence Start', formula: 'Clause 1. Consequently / Meanwhile / Nonetheless, Clause 2.', example: 'Solar tiles dropped costs. Consequently, cabins adopted them.' },
      { label: 'Mid-Clause Slide (Stylish!)', formula: 'S, however / therefore / indeed, + Verb ...', example: 'Electric bikes, however, handle gentle slopes easily.' },
    ],
    usageRules: [
      'Check every "however" in your draft: does a complete sentence sit on BOTH sides? Yes -> change front comma to semicolon (or split into two sentences)!',
      'Watch short emphatic shifts: when two ideas contrast directly without "however", a lone semicolon works cleanly too ("Tea warms hands; shade cools brows").',
    ],
    exceptions: [
      'Notice "however + ADJ" ("However tricky the puzzle seems, keep calm") IS a subordinator meaning "no matter how" — ONLY a comma sits after that clause, never a semicolon!',
    ],
    examples: [
      { english: 'The morning timetable looked tight; however, ferry boarding finished early.', vietnamese: 'Lịch buổi sáng có vẻ gấp gáp; tuy nhiên, việc lên phà lại xong sớm.' },
      { english: 'Two mountain bridges reopened Friday; consequently, cargo loops shortened by half.', vietnamese: 'Hai cây cầu núi mở lại vào thứ Sáu; do đó, quãng đường chở hàng rút ngắn một nửa.' },
      { english: 'Acoustic panels dampened hallway clatter; meanwhile, thick curtains softened sun glare.', vietnamese: 'Tấm tiêu âm giảm tiếng ồn hành lang; trong khi đó, rèm dày làm dịu nắng chói.' },
      { english: 'Rural clinic roads remained steep; nonetheless, nurses arrived on time daily.', vietnamese: 'Đường vào trạm xá vùng cao vẫn dốc; dẫu vậy, các y tá vẫn đến đúng giờ mỗi ngày.' },
      { english: 'Handmade rice bowls, however, retain warmth significantly longer than thin tin mugs.', vietnamese: 'Tuy vậy, bát gốm thủ công lại giữ ấm lâu hơn hẳn cốc thiếc mỏng.' },
    ],
    commonMistakes: [
      { wrong: 'Our train hit fog near the river pass, therefore, arrival delayed ten minutes.', right: 'Our train hit fog near the river pass; therefore, arrival was delayed ten minutes.', why: 'Replace the front comma splice before "therefore" with a semicolon ";" and keep passive "was delayed".' },
      { wrong: 'She brought warm socks, meanwhile, forgot dry hiking laces.', right: 'She brought warm socks; meanwhile, she forgot dry hiking laces.', why: 'Join two complete sentences using "; meanwhile," and keep subject "she" in clause two.' },
    ],
    comparisons: [
      { structure: ', but vs. ; however,', difference: '"but" is a coordinating conjunction gluing with a comma; "however" is an adverb requiring period or semicolon + comma.', example: 'Rain fell, but crowds cheered. = Rain fell; however, crowds cheered.' },
    ],
    speakingTip: 'Notice spoken "however" often slides comfortably mid-clause ("Personally, though, I’d choose trains") rather than sounding stiff at the start.',
    writingTip: 'Replacing just two clunky "However," starters per essay with crisp mid-clause "..., however,..." lifts essay cohesion rhythm markedly.',
    reviewSummary: 'NEVER ", however," between two clauses! Use "; however," OR "." OR mid-clause "S, however, V"; FANBOYS (", but / , so") keep bare commas.',
    quiz: [
      gEx({ id: 'qb2-23-1', topicId: 'gram-b2-23-linking-adverbs-punctuation', type: 'multiple_choice', instruction: 'Select valid punctuation before nevertheless.', prompt: 'High-speed night trains take an extra hour___ nevertheless, travelers arrive rested and ready.', options: [',', ';', ':', '—'], correctAnswer: ';', explanation: 'Conjunctive adverb "nevertheless" linking two independent clauses takes a semicolon ";".', explanationVi: 'Trạng từ nối "nevertheless" nối hai mệnh đề độc lập bắt buộc dùng dấu chấm phẩy ";".', difficulty: 2 }),
      gEx({ id: 'qb2-23-2', topicId: 'gram-b2-23-linking-adverbs-punctuation', type: 'fill_blank', instruction: 'Pick balanced contrast adverb.', prompt: 'Waiters warned that limestone steps stayed slick; ___, three cyclists rode slowly anyway.', correctAnswer: 'nonetheless', acceptableAnswers: ['nevertheless', 'however'], explanation: 'Expressing surprising continuation ("anyway") takes "; nonetheless," / "; however,".', explanationVi: 'Chỉ ý tương phản "dẫu vậy vẫn làm" dùng "nonetheless" hoặc "however".', difficulty: 2 }),
      gEx({ id: 'qb2-23-3', topicId: 'gram-b2-23-linking-adverbs-punctuation', type: 'error_correction', instruction: 'Eliminate the comma splice.', prompt: 'Rewrite accurately: "Small neighborhood bookshops lowered rental rates, furthermore, weekly workshops expanded."', correctAnswer: 'Small neighborhood bookshops lowered rental rates; furthermore, weekly workshops expanded.', explanation: 'Upgrade the comma before conjunctive adverb "furthermore" to a semicolon ";".', explanationVi: 'Thay dấu phẩy sai trước trạng từ nối "furthermore" bằng dấu chấm phẩy ";".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-24-comparative-modifiers-proportional',
    cefrLevel: 'B2',
    title: 'Precision Comparisons ("Far More / Nowhere Near As / The More..., The More...")',
    summary: 'Measure exact gaps in comparisons ("twice as fast, nowhere near as costly") and express proportional cause-effect cleanly.',
    summaryVi: 'Từ bổ nghĩa cấp độ so sánh chính xác (far/significantly, slightly/marginally, nowhere near as, twice as) và so sánh kép tỷ lệ thuận ("The + so sánh hơn..., the + so sánh hơn...").',
    objectives: [
      'Grade large vs. tiny differences accurately ("far / considerably / nowhere near" vs. "slightly / marginally / almost").',
      'Apply multipliers cleanly ("twice as wide as / half as costly as", NEVER *"twice wider than"* in clean style!).',
      'Build idiomatic proportional correlatives ("The earlier we board, the smoother seats feel").',
    ],
    detailedExplanation:
      'Plain comparatives ("cheaper", "bigger") rarely show WHETHER a gap is huge or tiny — huge weakness in IELTS Task 1 graphs! Modify "-er / more" cleanly with big markers ("far / significantly / substantially") or small markers ("slightly / marginally"). With equality/inequality "as... as", plug multipliers straight BEFORE the first "as" ("Solar panels produce THREE TIMES AS much power AS older cells"). Finally, link paired shifts effortlessly using "THE + comparative..., THE + comparative...".',
    structures: [
      { label: 'Big vs. Small Comparative Gap', formula: 'much / far / significantly + more/-er | slightly / marginally + more/-er', example: 'Costs ran substantially lower yet slightly slower.' },
      { label: 'Multipliers & Fractions', formula: 'twice / three times / half + AS + base Adj/many/much + AS', example: 'Our new fan uses half as much power as older motors.' },
      { label: 'Proportional Double Scale', formula: 'THE + comparative + S + V, THE + comparative + S + V', example: 'The deeper you breathe, the calmer nerves grow.' },
    ],
    usageRules: [
      'Use "nowhere near as [adj] as" or "not nearly as [adj] as" for dramatic contrast ("Bus trips aren’t nearly as fast as night rails").',
      'Watch order in "The more...": pull the comparative ADJ/ADV straight after "the" ("The MORE carefully you read", NOT *"The more you read carefully"*!).',
    ],
    exceptions: [
      '"Every bit as [adj] as" emphasizes 100% equal quality positively ("Home-brewed ginger broth is every bit as comforting as shop bowls!").',
    ],
    examples: [
      { english: 'The new electric boat glides silently and uses half as much fuel as before.', vietnamese: 'Chiếc tàu điện mới lướt êm và chỉ tiêu tốn lượng nhiên liệu bằng một nửa trước đây.' },
      { english: 'Urban bike docks proved far cleaner, though slightly narrower than buses.', vietnamese: 'Các trạm xe đạp đô thị sạch sẽ hơn hẳn dù hẹp hơn chút ít so với xe buýt.' },
      { english: 'Hand-pressed soy milk feels nowhere near as sweet as canned bottled coffee.', vietnamese: 'Sữa đậu nành ép thủ công không ngọt gắt bằng cà phê đóng lon chút nào.' },
      { english: 'The closer monsoon rains climbed, the brisker valley breezes turned.', vietnamese: 'Mưa gió mùa càng tiến lại gần, gió thung lũng càng thổi mát rượi.' },
      { english: 'Northern pottery kilns stand three times as tall as courtyard flower vases.', vietnamese: 'Các lò gốm phía bắc cao gấp ba lần những bình hoa ngoài sân.' },
    ],
    commonMistakes: [
      { wrong: 'This new battery lasts two times longer than older models -> prefer crisp standard:', right: 'This new battery lasts twice as long as older models.', why: 'Standard English prefers "twice as + adj/adv + as" (never *"two times"* when meaning twice).' },
      { wrong: 'The more high we hike up pine trails, the fresher pine mist smells.', right: 'The higher we hike up pine trails, the fresher pine mist smells.', why: 'Short adjective "high" inflects with "-er" ("higher"), never *"more high"*.' },
    ],
    comparisons: [
      { structure: 'by far + superlative vs. far + comparative', difference: '"far + -er" precedes comparatives ("far simpler"); "by far the + -est" modifies superlatives ("by far the simplest!").', example: 'Far calmer than before vs. By far the calmest valley.' },
    ],
    speakingTip: 'Drop "nowhere near as..." and "by far the most..." seamlessly into personal favorites during Part 2/3 comparisons!',
    writingTip: 'Notice IELTS Task 1 power combo: "Twice as many commuters chose rail as took private taxis in 2025".',
    reviewSummary: 'far/slightly + comparative; twice/half + AS [adj/many/much] AS; THE + -er/more..., THE + -er/more...; BY FAR + the -est.',
    quiz: [
      gEx({ id: 'qb2-24-1', topicId: 'gram-b2-24-comparative-modifiers-proportional', type: 'multiple_choice', instruction: 'Select clean multiplier syntax.', prompt: 'Compact induction stoves waste ___ heat as open charcoal braziers outdoors.', options: ['two times less', 'half as much', 'half less than', 'twice fewer'], correctAnswer: 'half as much', explanation: 'Uncountable "heat" with fractional multipliers takes "half as much ... as".', explanationVi: 'So sánh gấp/một nửa với danh từ không đếm được ("heat") chuẩn là "half as much ... as".', difficulty: 2 }),
      gEx({ id: 'qb2-24-2', topicId: 'gram-b2-24-comparative-modifiers-proportional', type: 'fill_blank', instruction: 'Form proportional double comparative cleanly.', prompt: 'The ___ (early) we set out before sunrise, the cooler coastal highways remain.', correctAnswer: 'earlier', explanation: 'Adverb "early" becomes comparative "-ier" after "The": "earlier".', explanationVi: 'Cấu trúc so sánh kép ("Càng sớm... càng mát...") chia so sánh hơn: "earlier".', difficulty: 1 }),
      gEx({ id: 'qb2-24-3', topicId: 'gram-b2-24-comparative-modifiers-proportional', type: 'error_correction', instruction: 'Fix superlative intensifier phrasing.', prompt: 'Rewrite accurately: "This riverside tea terrace is far the peacefulest spot nearby."', correctAnswer: 'This riverside tea terrace is by far the most peaceful spot nearby.', explanation: 'Superlatives pair with "by far" (never bare "far") and two-syllable "peaceful" takes "most peaceful".', explanationVi: 'Nhấn mạnh cho so sánh nhất dùng "by far" và tính từ "peaceful" chuyển thành "the most peaceful".', difficulty: 2 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-25-prepositional-passives-process',
    cefrLevel: 'B2',
    title: 'Prepositional Passives & Academic Process Prose (was dealt with / is relied on)',
    summary: 'Maintain clean particle attachment in academic passives and write smooth agentless process descriptions.',
    summaryVi: 'Câu bị động với cụm động từ/giới từ (is relied upon, must be dealt with) và kỹ năng miêu tả quy trình khách quan chuẩn mực.',
    objectives: [
      'Preserve attached prepositions when turning phrasal/prepositional verbs passive ("Safety warnings weren’t acted ON").',
      'Sequence multi-step scientific and industrial processes naturally in Present Passive without clunky "you/workers".',
      'Spot when transitive direct passives beat over-wordy noun chains.',
    ],
    detailedExplanation:
      'Many everyday English verbs depend on a fixed preposition: "rely on", "deal with", "look into", "speak about", "dispose of", "carry out". When promoting their object into a PASSIVE sentence, NEVER lose that trailing preposition at the end! Think of "deal with" as ONE glued word block: "Planners dealt with delays" -> "Delays were DEALT WITH smoothly". Combined with sequencers ("Initially, ... Subsequently, ... Once cooled, ..."), passive process prose shines cleanly in technical briefs and IELTS Task 1 diagrams.',
    structures: [
      { label: 'Prepositional Verb Passive', formula: 'Subject + BE + V3 + Glued Preposition (+ by ...)', example: 'These safety manuals are relied upon daily.' },
      { label: '2-Particle / Phrasal Passive', formula: 'Subject + BE + V3 + Particle + Preposition', example: 'Single-use plastic forks should be done away with.' },
      { label: 'Process Sequence Passive', formula: 'First, Noun is V3. Once + V3, it is then V3...', example: 'Once dried, cacao beans are lightly roasted.' },
    ],
    usageRules: [
      'Adverbs modifying the verb sit cleanly right BEFORE the participle ("was thoroughly looked into", "must be strictly complied with").',
      'Keep verbs active when natural inanimate things act physically ("Water evaporates", "Juice drips downwards" — NOT *"is evaporated"* automatically unless heated by humans!).',
    ],
    exceptions: [
      '"Explain" and "describe" CANNOT passivize the human listener (*"I was explained the rule"* is impossible!) — always put the THING first ("The rule was explained TO me")!',
    ],
    examples: [
      { english: 'Every customer complaint regarding late ferries was promptly dealt with.', vietnamese: 'Mọi phản ánh của khách hàng về chuyến phà trễ đều đã được xử lý kịp thời.' },
      { english: 'Once harvested, ripe coffee cherries are washed and sorted by size.', vietnamese: 'Sau khi thu hái, quả cà phê chín được rửa sạch và phân loại theo kích cỡ.' },
      { english: 'Strict timber storage standards must be faithfully adhered to.', vietnamese: 'Các tiêu chuẩn bảo quản gỗ nghiêm ngặt phải được tuân thủ triệt để.' },
      { english: 'Our coastal weather alerts are heavily relied upon by morning captains.', vietnamese: 'Bản tin cảnh báo thời tiết biển của chúng tôi được các thuyền trưởng sáng tin dùng.' },
      { english: 'Notice the technical rule was carefully explained to all trainees first.', vietnamese: 'Lưu ý quy tắc kỹ thuật đã được giải thích kỹ cho toàn bộ học viên trước.' },
    ],
    commonMistakes: [
      { wrong: 'Those mysterious power spikes are carefully being looked by technicians.', right: 'Those mysterious power spikes are carefully being looked into by technicians.', why: 'Phrasal verb meaning "investigate" is "look into", so preserve "into" after V3.' },
      { wrong: 'Every intern was explained the new badge policy Monday.', right: 'The new badge policy was explained to every intern Monday.', why: 'You cannot make the person the passive subject of "explain"; start with "The new badge policy".' },
    ],
    comparisons: [
      { structure: 'was looked after vs. was explained to', difference: '"care for / deal with / rely on" passivize cleanly with kept prep ("was looked after"); "explain / suggest" passivize only the topic ("was explained to me").', example: 'Grandpa was looked after well vs. It was suggested to us.' },
    ],
    speakingTip: 'Explain hometown food making cleanly with process passives ("First rice flour is steamed flat, then fragrant filling is rolled neatly inside").',
    writingTip: 'Always double-check whether scientific process steps use ACTIVE natural motion ("The liquid cools") vs. PASSIVE human control ("The liquid is heated").',
    reviewSummary: 'Verb+Prep passive keeps preposition glued ("is dealt with / relied on"); NEVER *"I was explained"* ("It was explained to me").',
    quiz: [
      gEx({ id: 'qb2-25-1', topicId: 'gram-b2-25-prepositional-passives-process', type: 'multiple_choice', instruction: 'Preserve glued phrasal particle in passive.', prompt: 'Hazardous chemical tins must be safely ___ according to county disposal regulations.', options: ['disposed', 'disposed of', 'taken after', 'run into'], correctAnswer: 'disposed of', explanation: 'Transitive frame "dispose OF" requires keeping "of" directly after "disposed" in passive.', explanationVi: 'Cụm động từ "dispose of" (xử lý thải bỏ) phải giữ nguyên giới từ "of" ở thể bị động.', difficulty: 2 }),
      gEx({ id: 'qb2-25-2', topicId: 'gram-b2-25-prepositional-passives-process', type: 'fill_blank', instruction: 'Write clean process step.', prompt: 'Once fresh ginger slices are washed, excess moisture ___ (drain) cleanly on mesh.', correctAnswer: 'is drained', explanation: 'Singular uncountable "excess moisture" takes Present Passive "is drained" (or active "drains").', explanationVi: 'Danh từ không đếm được "moisture" trong quy trình dùng bị động Hiện tại đơn "is drained".', difficulty: 2 }),
      gEx({ id: 'qb2-25-3', topicId: 'gram-b2-25-prepositional-passives-process', type: 'error_correction', instruction: 'Fix illegal person-passive on suggest.', prompt: 'Rewrite accurately: "Visitors were suggested calm shaded bicycle trails near the lake."', correctAnswer: 'Calm shaded bicycle trails near the lake were suggested to visitors.', explanation: '"Suggest" cannot take a person as passive subject; promote the suggested item ("trails") + "to visitors".', explanationVi: '"Suggest" không đảo người lên làm chủ ngữ bị động—đưa vật được gợi ý lên đầu kèm "to visitors".', difficulty: 3 }),
    ],
  }),

  createGrammarLesson({
    id: 'gram-b2-26-hyphenation-noun-modifiers',
    cefrLevel: 'B2',
    title: 'Compound Modifiers, Hyphenation Nuances & Compound Noun Plurals',
    summary: 'Punctuate multi-word modifiers like a copyeditor and pluralize compound nouns like "passers-by" and "fathers-in-law" accurately.',
    summaryVi: 'Quy tắc gạch nối tính từ ghép trước/sau danh từ ("up-to-date schedule" vs. "up to date") và số nhiều danh từ ghép bất quy tắc (passers-by, editors-in-chief).',
    objectives: [
      'Hyphenate multi-word units BEFORE a noun ("long-term strategy", "high-speed ferry") and drop hyphens AFTER linking verbs ("fits long term").',
      'Spot the ONE absolute ban: NEVER hyphenate adverbs ending in "-ly" + adjective ("widely used app", NEVER *"widely-used"*!).',
      'Pluralize the REAL head noun inside compound nouns ("passers-by", "mothers-in-law", "runners-up").',
    ],
    detailedExplanation:
      'Copyeditors treat hyphens like clarity glue: when two or three words work together AS ONE ADJECTIVE directly BEFORE a noun ("decision-making process", "cost-effective heater", "face-to-face interview"), join them cleanly with hyphens so readers don’t misread ("a little-used path" != "a little used path"!). Yet as soon as that modifier slides AFTER verb "be" ("The interview was face to face"), drop the hyphens! Crucially, skip hyphens cleanly after "-ly" adverbs ("clearly written guide", "brightly lit hall") because "-ly" already marks the bond!',
    structures: [
      { label: 'Hyphen BEFORE Noun', formula: 'up-to-date guide | well-maintained pier | state-of-the-art lab', example: 'We built a user-friendly pocket guide.' },
      { label: 'Open AFTER Verb Be', formula: 'The guide is up to date | The hall is well known', example: 'Keep safety checklists constantly up to date.' },
      { label: '-ly Adverb Guard (NO Hyphen!)', formula: 'clearly written / widely read / deeply respected + NOUN', example: 'Clearly labeled trails prevent wrong turns.' },
    ],
    usageRules: [
      'Pluralize the CORE NOUN inside hyphenated compounds: "three passers-by" (not *"passer-bys"*!), "two editors-in-chief", "runners-up".',
      'When no core noun sits inside a verb+particle compound ("breakthroughs, grown-ups, check-ins"), add "-s" cleanly at the very end.',
    ],
    exceptions: [
      'Contrast "well-known" (always drops hyphen after "be": "This tea is well known") vs. permanent dictionary compounds like "old-fashioned" or "short-sighted" (often keep hyphens anywhere!).',
    ],
    examples: [
      { english: 'Every newly printed atlas includes an up-to-date coastal ferry chart.', vietnamese: 'Mỗi tập bản đồ mới in đều kèm sơ đồ phà ven biển cập nhật mới nhất.' },
      { english: 'Hold on—check whether your emergency toolkit stays cleanly up to date.', vietnamese: 'Khoan—kiểm tra xem hộp dụng cụ khẩn cấp của bạn có còn cập nhật đủ đồ không.' },
      { english: 'Several curious passers-by stopped to admire wooden lantern carving.', vietnamese: 'Vài người đi đường tò mò dừng chân ngắm nghệ nhân chạm khắc đèn lồng gỗ.' },
      { english: 'Brightly lit crosswalks help commuters spot pedestrians effortlessly at dusk.', vietnamese: 'Vạch sang đường sáng đèn rực giúp người đi đường dễ nhận ra người đi bộ lúc chạng vạng.' },
      { english: 'Smooth face-to-face workshops built trust faster than silent slides.', vietnamese: 'Các buổi học trực tiếp mượt mà xây dựng tin cậy nhanh hơn trang chiếu im ắng.' },
    ],
    commonMistakes: [
      { wrong: 'That cafe uses freshly-roasted northern arabica coffee beans.', right: 'That cafe uses freshly roasted northern arabica coffee beans.', why: 'Never place a hyphen after an adverb ending in "-ly" ("freshly roasted").' },
      { wrong: 'Three helpful passer-bys carried fallen bamboo branches off roads.', right: 'Three helpful passers-by carried fallen bamboo branches off roads.', why: 'Pluralize the core person noun "passers", yielding "passers-by".' },
    ],
    comparisons: [
      { structure: 'a decision-making role vs. decision making (noun)', difference: 'Before another noun -> hyphenate ("decision-making role"); standalone noun phrase -> open ("Skillful decision making matters").', example: 'Long-term benefits vs. Succeed in the long term.' },
    ],
    speakingTip: 'Compact modifier adjectives ("time-saving, energy-efficient, eco-friendly") pack crisp high-scoring precision cleanly into speaking fluency.',
    writingTip: 'Never add "-ly" compound hyphens like *"widely-known"* — instant editorial polish mark for clean Task 2 academic style!',
    reviewSummary: 'Hyphen BEFORE noun ("up-to-date map"); Open AFTER "be"; NEVER hyphenate "-ly" adverbs ("widely read"); Pluralize head nouns ("passers-by").',
    quiz: [
      gEx({ id: 'qb2-26-1', topicId: 'gram-b2-26-hyphenation-noun-modifiers', type: 'multiple_choice', instruction: 'Observe "-ly" adverb hyphen ban.', prompt: 'Librarians carefully cataloged six ___ architectural blueprints inside acid-free sleeves.', options: ['handy-crafted', 'carefully-drawn', 'carefully drawn', 'well known'], correctAnswer: 'carefully drawn', explanation: 'Adverbs ending in "-ly" ("carefully") NEVER hyphenate before adjectives/participles.', explanationVi: 'Trạng từ kết thúc bằng "-ly" ("carefully") KHÔNG BAO GIỜ nối dấu gạch ngang với tính/phân từ đứng sau.', difficulty: 2 }),
      gEx({ id: 'qb2-26-2', topicId: 'gram-b2-26-hyphenation-noun-modifiers', type: 'fill_blank', instruction: 'Pluralize the compound noun accurately.', prompt: 'Notice how calm ___ (runner-up) congratulated winners warmly at the stage steps.', correctAnswer: 'runners-up', explanation: 'Core noun "runner" takes plural "-s": "runners-up".', explanationVi: 'Danh từ ghép có danh từ chính đứng đầu biến đổi số nhiều ở thành phần chính: "runners-up".', difficulty: 3 }),
      gEx({ id: 'qb2-26-3', topicId: 'gram-b2-26-hyphenation-noun-modifiers', type: 'error_correction', instruction: 'Fix predicate hyphenation after be.', prompt: 'Rewrite accurately: "Ensure these mountain trail altitude marks stay completely up-to-date."', correctAnswer: 'Ensure these mountain trail altitude marks stay completely up to date.', explanation: 'Drop hyphens when "up to date" sits after linking verb "stay" with no noun after it.', explanationVi: 'Đứng sau động từ nối ("stay/is") không có danh từ theo sau thì bỏ gạch nối: "up to date".', difficulty: 2 }),
    ],
  }),
];
