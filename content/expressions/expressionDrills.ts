import type { Exercise } from '@english-quest/shared';
import { exBank, exMatch } from '../exercises/helpers';

const BANK_ID = 'expr-multiword-bank';

/**
 * 120 interactive multiword expression drills across:
 * 1. Phrasal Verb Separability & Transitivity
 * 2. Particle Meaning Discrimination
 * 3. Collocation Accuracy & Vietnamese L1 Trap Corrections
 * 4. Idiom Register & Pragmatic Appropriateness
 * 5. Communicative Function Escalation (Basic -> Intermediate -> Advanced)
 */
export const EXPRESSION_DRILLS: Exercise[] = [
  // === SECTION 1: PHRASAL VERB SEPARABILITY & GRAMMAR (24 drills) ===
  exBank('exp-pv-01', BANK_ID, 'multiple_choice', 'Select the only grammatically natural pronoun placement:', 'The cedar lantern fell into dry leaves—please ___ cleanly right now.', 'pick it up', 'Pronoun objects (it, them, her, him) MUST sit between verb and particle for separable phrasal verbs like "pick up".', 'Với cụm động từ tách được như "pick up", đại từ tân ngữ (it/them) bắt buộc nằm kẹp giữa động từ và tiểu từ.', 'va2-pick-up', {
    options: ['pick it up', 'pick up it', 'pick up on it', 'pick to it up'],
    difficulty: 1,
    hint: 'Think where pronoun "it" goes with separable verbs.',
  }),
  exBank('exp-pv-02', BANK_ID, 'multiple_choice', 'Choose the correct inseparable prepositional order:', 'Kind grandmother agreed happily ___ all week while parents harvested orchard fruit.', 'to look after them', '"Look after" (care for) is strictly inseparable—even pronouns like "them" always follow after the particle.', '"Look after" là cụm không tách được—ngay cả đại từ "them" vẫn đứng sau toàn bộ cụm.', 'pv-c-look-after', {
    options: ['to look after them', 'to look them after', 'to look for them after', 'to look them after of'],
    difficulty: 2,
    hint: 'Prepositional phrasal verbs with "after" stay locked together.',
  }),
  exBank('exp-pv-03', BANK_ID, 'error_correction', 'Spot and fix the ungrammatical pronoun placement:', 'Sentence: "Your tea jacket turned muddy—take off it before stepping onto clean tatami mats!"', 'take it off', 'Separable clothing verbs ("take off", "put on") require pronoun "it" smoothly inside the middle: "take it off".', 'Cụm "take off" tách được nên đại từ "it" phải đứng giữa: "take it off".', 'va2-take-off', {
    options: ['take it off', 'take off its', 'take from it off', 'take away it'],
    difficulty: 1,
  }),
  exBank('exp-pv-04', BANK_ID, 'multiple_choice', 'Select the idiomatic pattern for "calmly put an urgent fix right":', 'Honest woodcarvers immediately stepped up ___ after rain warped terrace edges.', 'to put minor defects right', '"Put right" belongs to the small ALWAYS-SEPARATED group—the object stays directly between "put" and "right".', '"Put ... right" luôn tách hẳn—tân ngữ luôn đứng giữa "put" và "right".', 'pv-c-put-right', {
    options: ['to put minor defects right', 'to put right minor defects', 'to put defects onto right', 'to put rightly defects'],
    difficulty: 3,
    hint: 'Adjectival particle "right" follows after the object.',
  }),
  exBank('exp-pv-05', BANK_ID, 'fill_blank', 'Complete the natural separable reply (2 words + pronoun):', '"Did you note down the ferry gate number?" — "Yes, I wrote ___ carefully in ink."', 'it down', '"Write down" is separable, and pronoun "it" goes between "wrote" and "down".', '"Write down" tách được nên đại từ "it" đứng giữa: "wrote it down".', 'pv-c-write-down', {
    acceptableAnswers: ['it down'],
    difficulty: 2,
    hint: 'Use "it" + particle.',
  }),
  exBank('exp-pv-06', BANK_ID, 'multiple_choice', 'Identify which sentence correctly uses three-part inseparable "look forward to":', 'Which response accurately uses "look forward to" cleanly before an action?', 'We look forward to hosting you Saturday.', 'In "look forward TO", "to" is a PREPOSITION, so following verbs strictly take -ING gerund form ("hosting", never *"to host"*).', 'Trong "look forward to", chữ "to" là giới từ nên động từ theo sau bắt buộc dùng V-ing ("hosting").', 'va2-look-forward', {
    options: [
      'We look forward to hosting you Saturday.',
      'We look forward to host you Saturday.',
      'We look forward hosting you Saturday.',
      'We look you forward to hosting Saturday.',
    ],
    difficulty: 2,
  }),
  exBank('exp-pv-07', BANK_ID, 'multiple_choice', 'Which phrasal pattern is strictly INTRANSITIVE (never takes a direct object)?', 'After noisy storm lightning passed, backyard chickens came safely back once wind gusts began to ___.', 'die down', '"Die down" (become quieter/calmer) cannot take a direct object—winds themselves die down naturally.', '"Die down" là nội động từ—gió tự lắng xuống chứ không đi kèm tân ngữ trực tiếp phía sau.', 'pv-c-die-down', {
    options: ['die down', 'turn down it', 'calm it downing', 'switch down'],
    difficulty: 2,
  }),
  exBank('exp-pv-08', BANK_ID, 'sentence_reconstruction', 'Arrange tiles forming clean natural British/US phrasal ordering:', 'Reconstruct the reminder about turning lamps down softly:', 'Please turn the bright lamp down', 'Separable "turn down" allows noun phrases comfortably in either middle ("turn the lamp down") or end.', '"Turn down" cho phép cụm danh từ "the bright lamp" đứng giữa cụm một cách tự nhiên.', 'vb1-turn-down', {
    wordBank: ['down', 'bright', 'Please', 'the', 'turn', 'lamp'],
    difficulty: 1,
  }),
  exBank('exp-pv-09', BANK_ID, 'multiple_choice', 'Select the natural inseparable structure for "get on with / get along with":', 'Calm shy exchange freshmen usually ___ friendly host families within three tea evenings.', 'get along well with', 'Three-part prepositional phrasal verbs keep all three particles tightly connected ahead of the person ("get along with friends").', 'Cụm ba từ như "get along with" không tách rời; tân ngữ luôn đứng sau giới từ cuối.', 'vb1-get-along', {
    options: ['get along well with', 'get well them along', 'get with along them', 'get them along with'],
    difficulty: 2,
  }),
  exBank('exp-pv-10', BANK_ID, 'error_correction', 'Fix the illegal pronoun split inside inseparable "run into":', 'Faulty note: "Guess whom we ran old classmates into at the lotus market—we ran them into!"', 'ran into them', '"Run into" (meet unexpectedly) is inseparable, so pronouns always sit AFTER "into": "ran into them".', '"Run into" không tách được, nên đại từ phải đặt sau giới từ: "ran into them".', 'vb1-run-into', {
    options: ['ran into them', 'ran them into', 'ran into they', 'ran across them into'],
    difficulty: 2,
  }),
  exBank('exp-pv-11', BANK_ID, 'multiple_choice', 'Spot the ALWAYS-SEPARATED ethical caution pattern:', 'Transparent mentors treat teams fairly refusing ever ___ behind closed doors.', 'to play friends off against each other', '"Play A off against B" always separates around object A.', 'Cụm "play X off against Y" luôn kẹp tân ngữ X ở giữa "play" và "off".', 'pv-c-play-off', {
    options: [
      'to play friends off against each other',
      'to play off friends against each other',
      'to play each other against off friends',
      'to play off against friends',
    ],
    difficulty: 3,
  }),
  exBank('exp-pv-12', BANK_ID, 'fill_blank', 'Supply the missing final particle in the three-word verb:', 'Brave coastal wardens worked cleanly ___ storm alerts rather than blaming choppy waves.', 'around', '"Work around" (find a constructive path past an obstacle) uses particle AROUND.', '"Work around" nghĩa là tìm cách xoay xở vượt qua điểm nghẽn hoặc trở ngại.', 'pv-c-work-around', {
    acceptableAnswers: ['around'],
    difficulty: 2,
  }),

  // === SECTION 2: PARTICLE DISCRIMINATION & ACADEMIC PHRASAL VERBS (28 drills) ===
  exBank('exp-pv-13', BANK_ID, 'multiple_choice', 'Distinguish "put" particles accurately:', 'Due to heavy monsoon flooding along valley rails, outdoor concerts had to be ___ until sunny May.', 'put off', '"Put off" = postpone; "put out" = extinguish fire/inconvenience; "put up with" = tolerate.', '"Put off" là hoãn lại; phân biệt với "put out" (dập lửa) và "put up with" (chịu đựng).', 'vb1-put-off', {
    options: ['put off', 'put out', 'put away', 'put on'],
    difficulty: 1,
  }),
  exBank('exp-pv-14', BANK_ID, 'multiple_choice', 'Choose exact ecological meaning contrast ("die down" vs "die out"):', 'Linguists record elders’ folk bamboo lullabies kindly hoping gentle oral songs never completely ___.', 'die out', '"Die out" = become extinct/vanish forever; "die down" = grow temporarily quieter (like wind or chatter).', '"Die out" chỉ sự tuyệt chủng/mai một hoàn toàn; "die down" là lắng dịu xuống tạm thời.', 'pv-c-die-out', {
    options: ['die out', 'die down', 'die off of', 'die through'],
    difficulty: 2,
  }),
  exBank('exp-pv-15', BANK_ID, 'multiple_choice', 'Select the formal C1/C2 phrasal verb matching "comply with strict rules":', 'Every participating clinic pledges transparently ___ anonymized privacy safety charter protocols.', 'to abide by', '"Abide by" (formal, inseparable) = faithfully accept and follow agreed rules or verdicts.', '"Abide by" nghĩa là tuân thủ nghiêm túc quy định hoặc thỏa thuận.', 'pv-advabide-by', {
    options: ['to abide by', 'to allude to', 'to diverge on', 'to indulge by'],
    difficulty: 3,
  }),
  exBank('exp-pv-16', BANK_ID, 'multiple_choice', 'Pick the accurate preposition pairing "bear ___" (confirming claims with solid facts):', 'Longitudinal tide buoy data cleanly ___ early marine scientists’ seasonal salt predictions.', 'bore out', '"Bear out" = corroborate or confirm claims with solid evidence (irregular past: bore).', '"Bear out" mang nghĩa xác thực chứng minh lời nhận định trước đó là đúng.', 'pv-advbear-out', {
    options: ['bore out', 'bore down', 'bore off', 'bore in'],
    difficulty: 3,
  }),
  exBank('exp-pv-17', BANK_ID, 'multiple_choice', 'Choose the C1 academic verb for "investigate archives deeply line by line":', 'In Section Four, historians calmly ___ merchant canal ledgers preserved since 1880.', 'delve into', '"Delve into" = dig thoughtfully deep into records or evidence; far richer than plain "look at".', '"Delve into" diễn tả việc đào sâu nghiên cứu tài liệu/nguyên nhân một cách học thuật.', 'pv-advdelve-into', {
    options: ['delve into', 'gloss upon', 'taper across', 'skirt into'],
    difficulty: 3,
  }),
  exBank('exp-pv-18', BANK_ID, 'multiple_choice', 'Select the natural verb for gradually lessening rain or construction noise:', 'Thankfully loud jackhammer drilling outside elementary gardens began smoothly ___ past four o’clock.', 'to taper off', '"Taper off" = diminish gradually until fading out peacefully (ideal for rainfall, noise, or Task 1 slopes).', '"Taper off" là giảm dần thưa bớt rồi dứt hẳn (rất chuẩn cho mưa, tiếng ồn, biểu đồ).', 'pv-advtaper-off', {
    options: ['to taper off', 'to flare up', 'to ratchet up', 'to ramp out'],
    difficulty: 2,
  }),
  exBank('exp-pv-19', BANK_ID, 'multiple_choice', 'Pick the exact meaning for "pore over" (careful spelling distinction!):', 'Botanical painters love spending sunny mornings quietly ___ intricate copperplate fern sketches.', 'poring over', 'Spelling note: PORE over (examine closely line-by-line) — never *"pouring over"* like hot kettle water!', 'Phân biệt chính tả: PORE over (nghiền ngẫm đọc soi kỹ), khác hoàn toàn "pour over" (rót nước).', 'pv-advpore-over', {
    options: ['poring over', 'pouring over', 'panning over', 'parting over'],
    difficulty: 3,
  }),
  exBank('exp-pv-20', BANK_ID, 'multiple_choice', 'Select the formal verb contrasting "equate A ___ B":', 'Serious reading coaches warn schools never cleanly ___ hurried word memorization speed ___ real wisdom.', 'to equate ... with', 'Always "equate X WITH Y" (or TO) — warn thoughtfully against false equivalence.', 'Cụm chuẩn là "equate A with B" (đánh đồng A ngang bằng với B).', 'pv-advequate-with', {
    options: ['to equate ... with', 'to equate ... against', 'to equate ... into', 'to equate ... from'],
    difficulty: 3,
  }),
  exBank('exp-pv-21', BANK_ID, 'fill_blank', 'Type the missing verb forming C1 phrase "step in to defend/endure tough testing":', 'Sturdy double-stitched waxed canvas boots effortlessly ___ up to muddy steep autumn trails.', 'stand', '"Stand up to" (endure tough pressure/wear or courageously face bullying).', '"Stand up to" vừa nghĩa dũng cảm đối mặt vừa nghĩa bền bỉ chịu được thử thách/mài mòn.', 'pv-c-stand-up-to', {
    acceptableAnswers: ['stand'],
    difficulty: 2,
  }),
  exBank('exp-pv-22', BANK_ID, 'multiple_choice', 'Select the vivid IELTS/workplace phrase for settling disputed accounts or misunderstandings gently:', 'Thoughtful elders shared sweet iced mango bowls smoothly managing ___ yesterday’s small boundary mix-up.', 'to smooth over', '"Smooth over" = calmly ease tense misunderstandings restoring friendly peace.', '"Smooth over" là dàn xếp xoa dịu làm êm xuôi hiểu lầm hoặc mâu thuẫn.', 'pv-c-smooth-over', {
    options: ['to smooth over', 'to seal off', 'to rule out', 'to turn away'],
    difficulty: 2,
  }),
  exBank('exp-pv-23', BANK_ID, 'multiple_choice', 'Distinguish "check IN AT" hotels vs "check IN ___" mentors/friends:', 'Short cheerful five-minute Monday voice memos make distance trainees feel cared for remembering ___ buddies weekly.', 'to check in with', '"Check IN WITH [a person]" = verify warmly how a friend is doing; "check IN AT [a desk]" = register arrival.', '"Check in with + người" là hỏi thăm cập nhật tình hình với ai.', 'pv-c-check-in-with', {
    options: ['to check in with', 'to check in to', 'to check onto', 'to check at with'],
    difficulty: 2,
  }),
  exBank('exp-pv-24', BANK_ID, 'multiple_choice', 'Select the C2 verb matching "bring expertise/effort squarely to solve problems":', 'Rural engineers brought twenty steady years of coastal culvert data ___ on the flooded eastern road.', 'to bear', 'Fixed C2 idiom frame: "bring [skill/pressure] TO BEAR ON [issue]".', 'Cụm C2 trang trọng "bring X to bear on Y" = vận dụng dồn hết nguồn lực vào giải quyết Y.', 'pv-advbring-to-bear', {
    options: ['to bear', 'to carry', 'to lend', 'to cast'],
    difficulty: 3,
  }),
  exBank('exp-pv-25', BANK_ID, 'fill_blank', 'Supply the missing particle completing "slowly grow fond of":', 'Wait—initially shy tea drinkers didn’t trust spiced ginger chai, yet soon began to warm ___ to it!', 'up', '"Warm UP TO + noun" = move past early caution and gradually grow fond of an idea or flavor.', '"Warm up to" diễn tả sự dần dần hào hứng thích thú hơn với ý tưởng hoặc món mới.', 'pv-c-warm-up-to', {
    acceptableAnswers: ['up'],
    difficulty: 2,
  }),
  exMatch('exp-pv-26', BANK_ID, 'Match four high-utility B2–C1 phrasal verbs cleanly to exact meanings:', [
    ['stave off', 'successfully hold back crisis/shortage temporarily'],
    ['whittle down', 'gradually pare lists/costs down to essentials'],
    ['tease out', 'carefully extract subtle insights from dense interviews'],
    ['frown upon', 'silently disapprove of rude/questionable habits'],
  ], 'Notice crisp distinctions connecting physical origin metaphors (barrels, carving knives, wool fibers, raised eyebrows).', 'Ghi nhớ nhanh bốn cụm động từ B2–C1 giàu hình ảnh học thuật.', 'pv-advstave-off', 3),
  exMatch('exp-pv-27', BANK_ID, 'Match everyday household/study phrasal verbs with meanings:', [
    ['jot down', 'quickly scribble brief keywords in notebooks'],
    ['air out', 'open wooden windows freshening damp blankets'],
    ['fold up', 'collapse portable stools or umbrellas neatly'],
    ['measure out', 'carefully scoop exact dry ingredients for baking'],
  ], 'Everyday practical action verbs brighten IELTS Speaking storytelling past boring generic "put/take".', 'Những cụm động từ sinh hoạt chuẩn tự nhiên giúp bài nói Speaking Part 1–2 sinh động.', 'pv-c-jot-down', 2),
  exBank('exp-pv-28', BANK_ID, 'multiple_choice', 'Choose exact C2 formal match for "mention an issue subtly without naming it directly":', 'In Paragraph Three, the architect gently ___ past winter funding pauses without naming any department.', 'alluded to', '"Allude to" = refer subtly/indirectly to something.', '"Allude to" là nhắc khéo ám chỉ gián tiếp một vấn đề.', 'pv-advallude-to', {
    options: ['alluded to', 'veered off', 'concurred in', 'catered over'],
    difficulty: 3,
  }),

  // === SECTION 3: COLLOCATION ACCURACY & VIETNAMESE INTERFERENCE FIXES (40 drills) ===
  exBank('exp-col-01', BANK_ID, 'multiple_choice', 'Select natural English intensity pairing weather nouns accurately:', 'Hold dry umbrellas firmly outdoors—coast stations forecast sudden ___ plus ___ tonight!', 'heavy rain ... strong wind', 'Classic collocation split: English pairs HEAVY rain/snow alongside STRONG/HIGH wind (never *"big rain"* or *"heavy wind"*).', 'Mưa to dùng "heavy rain", còn gió lớn dùng "strong/high wind" (tránh dịch "mưa lớn gió nặng").', 'col-day-heavy-rain', {
    options: [
      'heavy rain ... strong wind',
      'big rain ... heavy wind',
      'strong rain ... big wind',
      'tall rain ... fat wind',
    ],
    difficulty: 1,
  }),
  exBank('exp-col-02', BANK_ID, 'error_correction', 'Fix the classic Vietnamese L1 literal transfer mistake:', 'Erroneous slip: "Stepping inside the dark study hall, please open the reading lamp!"', 'switch on the lamp', 'Electrical lights, fans, and radios turn/switch ON/OFF—never *"open/close lamps"* directly!', 'Đồ điện (đèn, quạt, TV) dùng "turn on / switch on", tuyệt đối không dịch *"open the light"*!', 'col-day-turn-on-the-light', {
    options: ['switch on the lamp', 'open the reading light', 'turn in the lamp', 'awake the reading lamp'],
    difficulty: 1,
  }),
  exBank('exp-col-03', BANK_ID, 'multiple_choice', 'Fix the redundant adjective pairing often made around money & prices:', 'Handmade indigo scarves shouldn’t carry an artificially ___ even in bustling city bazaars.', 'steep price', 'Avoid tautologies like *"expensive price"* or *"tall price"*: prices stay HIGH, LOW, FAIR, REASONABLE, or STEEP (items themselves are expensive!).', 'Giá cả dùng "high/low/steep/fair price", không viết *"expensive price"* (tính từ expensive dành cho món đồ).', 'col-day-steep-price', {
    options: ['steep price', 'expensive price', 'tall price', 'rich price'],
    difficulty: 2,
  }),
  exBank('exp-col-04', BANK_ID, 'error_correction', 'Repair the common *"do mistake / say mistake"* slip:', 'Draft slip: "Shy speakers feel scared they might say a small mistake ordering noodles."', 'make a mistake', 'Errors take MAKE ("make a mistake"), never *"do"* or *"say a mistake"*.', 'Mắc lỗi sai luôn đi với động từ MAKE ("make a mistake"), không dùng *do* hay *say*.', 'col-day-make-a-mistake', {
    options: ['make a mistake', 'do a mistake', 'say a mistake', 'work a mistake'],
    difficulty: 1,
  }),
  exBank('exp-col-05', BANK_ID, 'multiple_choice', 'Select correct beverage concentration adjectives (strong vs weak tea):', 'Since strong dark espresso disturbs midnight rest, grandmother prefers calm mild ___ at dusk.', 'weak chrysanthemum tea', 'Antonym pairing for STRONG coffee/tea concentration is strictly WEAK or MILD tea (never *"thin tea"* or *"light strong"*!).', 'Trái nghĩa với trà/cà phê đậm đặc ("strong") là trà loãng dịu ("weak" hoặc "mild"), không dùng *thin/soft*.', 'col-day-weak-tea', {
    options: ['weak chrysanthemum tea', 'thin chrysanthemum tea', 'soft chrysanthemum tea', 'low chrysanthemum tea'],
    difficulty: 1,
  }),
  exBank('exp-col-06', BANK_ID, 'multiple_choice', 'Verify preposition + gerund discipline in "have difficulty ___":', 'Beginners mastering crisp word rhythm early rarely ___ natural rapid podcasts later.', 'have difficulty following', 'Noun expressions "have difficulty / trouble / a hard time" take V-ING cleanly—NEVER *"difficulty to follow"*!', 'Sau "have difficulty / trouble" bắt buộc dùng V-ing ("following"), không dùng "to + V".', 'col-day-have-difficulty', {
    options: ['have difficulty following', 'have difficulty to follow', 'make difficulty following', 'feel difficult to following'],
    difficulty: 2,
  }),
  exBank('exp-col-07', BANK_ID, 'multiple_choice', 'Pick the accurate BORROW vs LEND directional grammar:', 'Happy neighborhood workshop carpenters regularly ___ clean planes ___ eager apprentices Friday mornings.', 'lend ... to', 'Directional rule: YOU borrow [item] FROM [library]; helpful hosts lend [item] TO [guest].', 'Hướng mượn-cho mượn: "borrow X from ai" (mượn từ ai) vs "lend X to ai" (cho ai mượn).', 'col-day-borrow-a-book', {
    options: ['lend ... to', 'borrow ... to', 'lend ... from', 'borrow ... with'],
    difficulty: 1,
  }),
  exBank('exp-col-08', BANK_ID, 'error_correction', 'Fix missing preposition inside APOLOGIZE:', 'Faulty draft: "Tired bicyclist Lâm politely turned around to apologize Grandmother immediately."', 'apologize to Grandmother', 'Never *"apologize + someone"*! Verb strictly uses APOLOGIZE TO [someone] FOR [something].', 'Động từ "apologize" không đứng ngay trước người—phải nói "apologize TO ai FOR việc gì".', 'col-day-apologize-for', {
    options: ['apologize to Grandmother', 'apologize Grandmother directly', 'apologize for Grandmother', 'say sorry Grandmother'],
    difficulty: 1,
  }),
  exBank('exp-col-09', BANK_ID, 'multiple_choice', 'Check accurate transitive verb vs noun preposition rules ("effect/impact" vs "affect"):', 'Cool leafy shade hedges alongside clinic walks have a wonderfully soothing ___ anxious tired guests.', 'effect on', 'Noun EFFECT/IMPACT governs ON ("effect on"); verbs AFFECT / IMPACT take zero preposition ("Trees soothe / affect mood").', 'Danh từ "effect/impact" đi với giới từ ON; còn động từ "affect/impact" nối thẳng tân ngữ không có giới từ.', 'col-day-effect-on', {
    options: ['effect on', 'effect to', 'affect on', 'effect onto'],
    difficulty: 2,
  }),
  exBank('exp-col-10', BANK_ID, 'multiple_choice', 'Solve the classic Task 1 exam preposition pair ("increase IN" vs "increase OF"):', 'Summer community bike trips recorded an encouraging ___ neighborhood rentals—a steep ___ 38%!', 'increase in ... increase of', 'IELTS Task 1 precision: AN INCREASE IN [category: rentals] vs AN INCREASE OF [numerical delta: 38%].', 'Viết biểu đồ Task 1 chuẩn: "increase IN [đối tượng]" và "increase OF [con số/tỷ lệ chênh lệch]".', 'col-day-increase-in', {
    options: [
      'increase in ... increase of',
      'increase of ... increase in',
      'increase on ... increase by',
      'increase about ... increase at',
    ],
    difficulty: 3,
  }),
  exBank('exp-col-11', BANK_ID, 'error_correction', 'Correct the classic L1 vehicle preposition slip ("by foot"):', 'Broken travel note: "We explored misty carved village lanes happily slowly by foot."', 'on foot', 'Vehicles use BY ("by ferry, by bike, by train") EXCEPT strictly walking: always ON FOOT!', 'Phương tiện dùng "by", nhưng đi bộ bắt buộc dùng "on foot" (tuyệt đối không viết *by foot*).', 'col-day-on-foot', {
    options: ['on foot', 'by foot', 'with foot', 'under foot'],
    difficulty: 1,
  }),
  exBank('exp-col-12', BANK_ID, 'multiple_choice', 'Distinguish WIN vs BEAT accurately:', 'Friendly county table-tennis rivals cheered loudly after village rookies surprisingly ___ defending regional champions!', 'beat', 'Rule: YOU BEAT [an opposing person/team]; YOU WIN [a match, trophy, prize, election]!', 'Phân biệt rõ: BEAT + đối thủ; WIN + trận đấu / giải thưởng / huy chương.', 'col-mst-beat-an-opponent', {
    options: ['beat', 'won', 'scored', 'gained'],
    difficulty: 1,
  }),
  exBank('exp-col-13', BANK_ID, 'multiple_choice', 'Correctly match ACADEMIC EXAM verb collocations:', 'Well-rested morning students arrive quietly calmly beside cool wooden halls ready ___ their certification exam.', 'to sit', 'Notice perspective: students TAKE or SIT an exam (professors SET or GIVE exams — never students *"doing/making an exam"*!).', 'Thí sinh dự thi nói "take / sit an exam" (tránh dịch từng chữ *"make/do an exam"* như giáo viên ra đề).', 'col-mst-take-an-exam', {
    options: ['to sit', 'to make', 'to fabricate', 'to deliver'],
    difficulty: 2,
  }),
  exBank('exp-col-14', BANK_ID, 'multiple_choice', 'Select the only grammatical structure using COMPRISE cleanly:', 'Each graded CEFR reading stage smoothly ___ eight progressive thematic units cleanly!', 'comprises', 'Active rule: "A comprises B" takes NO *"of"* ("Consist OF" requires OF; passive "is composed OF" requires OF; COMPRISE alone omits OF).', 'Động từ chủ động "comprise" đi thẳng tân ngữ không có OF (phân biệt với "consist of" và "be composed of").', 'col-mst-comprise-of-trap', {
    options: ['comprises', 'comprises of', 'is comprised to', 'consists for'],
    difficulty: 3,
  }),
  exBank('exp-col-15', BANK_ID, 'multiple_choice', 'Check Latin comparative adjective preposition ("superior ___"):', 'Context-rich conversational flashcards prove demonstrably ___ isolated dull bare alphabetical word lists.', 'vastly superior to', 'Latin comparatives (superior, inferior, junior, senior, prior) reject *"more"* and *"than"*: always SUPERIOR TO.', 'Các tính từ Latin như "superior / inferior / prior" luôn đi với TO (không dùng *more* hay *than*).', 'col-mst-superior-to', {
    options: ['vastly superior to', 'more superior than', 'vastly superior than', 'much more superior to'],
    difficulty: 2,
  }),
  exBank('exp-col-16', BANK_ID, 'fill_blank', 'Supply the preposition always required past "accustomed/committed/opposed":', 'Careful bilingual trainees gradually grow comfortably accustomed ___ checking subtle L1 interference traps nightly.', 'to', 'In "accustomed TO", "committed TO", "object TO", TO acts as a preposition demanding noun/-ing!', 'Trong "accustomed to / committed to", chữ "to" là giới từ nên đi kèm V-ing hoặc danh từ.', 'col-mst-accustomed-to', {
    acceptableAnswers: ['to'],
    difficulty: 2,
  }),
  exBank('exp-col-17', BANK_ID, 'multiple_choice', 'Match the correct verb direction for SUBSTITUTE vs REPLACE:', 'Dairy-free orchard bakery cakes happily cleanly ___ rich toasted almond paste ___ salted butter.', 'substitute ... for', 'Order trap cleanly: SUBSTITUTE [NEW item] FOR [OLD item] vs REPLACE [OLD item] WITH [NEW item].', 'Cấu trúc ngược chiều rất hay nhầm: "substitute [mới] FOR [cũ]" vs "replace [cũ] WITH [mới]".', 'col-mst-substitute-for', {
    options: ['substitute ... for', 'substitute ... with', 'replace ... for', 'swap ... to'],
    difficulty: 3,
  }),
  exBank('exp-col-18', BANK_ID, 'multiple_choice', 'Pick exact natural directional causation ("result IN" vs "result FROM"):', 'Steep careless river logging frequently ___ sudden downstream hillside mudslides after heavy rain.', 'results in', 'Cause RESULTS IN Effect; Effect RESULTS FROM Cause! Never flip IN vs FROM.', 'Nguyên nhân + "result IN" + Hậu quả; ngược lại Hậu quả + "result FROM" + Nguyên nhân.', 'col-acd-result-in', {
    options: ['results in', 'results from', 'results to', 'results for'],
    difficulty: 2,
  }),
  exBank('exp-col-19', BANK_ID, 'multiple_choice', 'Check accurate verb preposition ("depend/rely"):', 'Tiny island weather schools still calmly safely ___ compact offline spaced dictionaries when typhoons dim cables.', 'rely on', 'Both DEPEND and RELY require ON or UPON cleanly (never *"rely with"* or *"depend from"*).', 'Hai động từ DEPEND và RELY luôn đi với giới từ ON / UPON (tránh viết nhầm *with/from*).', 'col-day-rely-on', {
    options: ['rely on', 'rely with', 'depend from', 'count by'],
    difficulty: 1,
  }),
  exBank('exp-col-20', BANK_ID, 'error_correction', 'Fix uncountable ADVICE + DO/MAKE FAVOR slip:', 'Erroneous slip: "Could you make me an advice fixing this tricky cover paragraph?"', 'do me a favour', 'Note TWO clean rules cleanly: FAVOUR takes DO ("do a favour"), whereas ADVICE is uncountable ("give some advice")!', 'Nhờ vả luôn dùng "DO someone a favour"; còn "advice" không đếm được nên không dùng "an advice".', 'col-day-do-someone-a-favour', {
    options: ['do me a favour', 'make me an advice', 'do an advices', 'make a favour'],
    difficulty: 1,
  }),
  exMatch('exp-col-21', BANK_ID, 'Match each L1 Vietnamese trap cleanly to authentic English collocation:', [
    ['do a research (x)', 'conduct empirical research'],
    ['expensive price (x)', 'steep / high price'],
    ['near friend (x)', 'close friend'],
    ['heavy wind (x)', 'strong / high wind'],
  ], 'Natural idiomatic pairing cuts rigid literal translating cleanly right from week one!', 'Nhận diện nhanh 4 lỗi dịch thẳng phổ biến từ tiếng Việt sang tiếng Anh.', 'col-acd-conduct-research', 2),
  exMatch('exp-col-22', BANK_ID, 'Match exact academic noun + preposition collocations:', [
    ['antidote ___', 'stress (TO)'],
    ['incentive ___', 'learners to grow (FOR)'],
    ['barrier ___', 'access (TO)'],
    ['compliance ___', 'licensing rules (WITH)'],
  ], 'Master exact pairings: ANTIDOTE TO, INCENTIVE FOR, BARRIER TO, and COMPLIANCE WITH.', 'Ghi nhớ chuẩn xác 4 cặp danh từ + giới từ học thuật thường gặp trong IELTS.', 'col-acd-compliance-with', 3),
  exBank('exp-col-23', BANK_ID, 'multiple_choice', 'Select natural ungradable extreme adverb pairing ("very exhausted" fix!):', 'After hiking sixteen steep misty forest switchbacks carrying rice sacks, cheerful scouts felt ___!', 'utterly exhausted', 'Strong ungradable adjectives (exhausted, identical, impossible, thrilled) reject *"very"*—pair UTTERLY / ABSOLUTELY / COMPLETELY!', 'Tính từ cực độ như "exhausted / thrilled" không đi với "very", mà dùng UTTERLY / ABSOLUTELY / COMPLETELY.', 'col-day-utterly-exhausted', {
    options: ['utterly exhausted', 'very exhausted', 'greatly exhausted', 'strongly exhausted'],
    difficulty: 2,
  }),
  exBank('exp-col-24', BANK_ID, 'multiple_choice', 'Identify exact food/taste/cooking contrast pair:', 'Before placing golden spiced honey sesame loaves inside hot ovens, bakers always remember cleanly ___ baking chambers ahead.', 'to preheat', 'Culinary precision pairs PREHEAT ovens, SIMMER broths gently, and KNEAD dough!', 'Làm nóng lò trước khi nướng luôn dùng động từ PREHEAT.', 'col-mst-preheat-oven', {
    options: ['to preheat', 'to overboil', 'to knead', 'to dice'],
    difficulty: 1,
  }),
  exBank('exp-col-25', BANK_ID, 'fill_blank', 'Type the missing noun forming authentic IELTS essay cliché fix ("lack OF" vs verb "lack"):', 'Villages rarely fail cleanly from low talent; setbacks stem more often from chronic ___ of steady accessible guides.', 'lack', 'Noun frame cleanly takes "A LACK OF + noun" (whereas verb says directly "Towns lack funding", NO "of").', 'Danh từ dùng "a lack OF + danh từ", còn động từ "lack" đi thẳng danh từ không có "of".', 'col-day-lack-of', {
    acceptableAnswers: ['lack'],
    difficulty: 2,
  }),
  exBank('exp-col-26', BANK_ID, 'multiple_choice', 'Verify singular/plural rule in fixed time cadence phrases:', 'Patient rural bridge builders inspected rotting spruce logs faithfully ___ protecting coastal commuters steadily!', 'day after day', 'Paired time progressions stay strictly SINGULAR: DAY AFTER DAY / STEP BY STEP / WEEK BY WEEK.', 'Các cụm diễn tả sự lặp đều đặn như "day after day", "step by step" luôn ở dạng SỐ ÍT.', 'col-day-day-after-day', {
    options: ['day after day', 'days after days', 'day by days', 'days to day'],
    difficulty: 1,
  }),
  exBank('exp-col-27', BANK_ID, 'multiple_choice', 'Check contrast between HEAR FROM vs HEAR OF vs HEAR ABOUT:', 'How thrilling when travelers overseas finally ___ childhood elementary pen pals after four quiet winters!', 'hear from', 'Split cleanly: HEAR FROM [receive message from friend] vs HEAR ABOUT [topic details] vs HEAR OF [know something exists].', 'Phân biệt: HEAR FROM [nhận tin nhắn/thư từ ai]; HEAR ABOUT [nghe tin về chuyện gì]; HEAR OF [biết có tồn tại].', 'col-spa-hear-from', {
    options: ['hear from', 'hear of', 'hear with', 'hear onto'],
    difficulty: 2,
  }),
  exBank('exp-col-28', BANK_ID, 'multiple_choice', 'Check Task 1 noun variation ("surge IN" vs "ban ON"):', 'Welcoming clean downtown ___ foam takeaway containers happily produced a dramatic ___ recycled glass use!', 'ban on ... surge in', 'Notice crisp dual IELTS pairing: BAN ON [harmful item] + SURGE / RISE IN [outcome]!', 'Kết hợp mượt mà trong IELTS Writing: "a ban ON [thứ bị cấm]" và "a surge IN [xu hướng tăng]".', 'col-spb-ban-on', {
    options: ['ban on ... surge in', 'ban of ... surge on', 'ban to ... surge of', 'ban against ... surge by'],
    difficulty: 3,
  }),
  exBank('exp-col-29', BANK_ID, 'sentence_reconstruction', 'Assemble natural IELTS sentence pairing "stark contrast" cleanly:', 'Arrange all word cards smoothly:', 'Quiet shady parks stand in stark contrast to noisy roads', 'Fixed frame: IN STARK / SHARP CONTRAST TO + contrasting noun!', 'Cụm chuẩn là "stand in stark contrast to" (tương phản rõ nét với).', 'col-bst-sharp-contrast-b', {
    wordBank: ['noisy', 'to', 'parks', 'in', 'contrast', 'Quiet', 'stand', 'roads', 'stark', 'shady'],
    difficulty: 2,
  }),
  exBank('exp-col-30', BANK_ID, 'multiple_choice', 'Pick natural engineering antonym opposite "tightly coupled" fragility:', 'Lazy modular route code-splitting maintains ___ files cleanly upgrading vocabulary modules smoothly zero disruption.', 'loosely coupled', 'Modular resilient code relies upon LOOSELY COUPLED modules rather than brittle tightly coupled monoliths.', 'Kiến trúc phần mềm linh hoạt đề cao các mô-đun LOOSELY COUPLED (gắn kết lỏng dễ bảo trì).', 'col-biz-loosely-coupled', {
    options: ['loosely coupled', 'heavily welded', 'closely glued', 'thickly bound'],
    difficulty: 2,
  }),

  // === SECTION 4: IDIOM MEANINGS, TRAPS & REGISTER AWARENESS (24 drills) ===
  exBank('exp-idm-01', BANK_ID, 'multiple_choice', 'Spot the risky register mistake inside a formal IELTS Academic Task 2 conclusion:', 'Which sentence uses an appropriate academic idiom rather than jarring informal slang?', 'Public transit hubs remain a mixed blessing unless accessible sidewalks link safely.', '"A mixed blessing" suits neutral/formal IELTS prose nicely; "break a leg", "spill the beans", and "raining cats and dogs" feel jarring or too informal.', '"Mixed blessing" phù hợp văn phong IELTS học thuật, còn "break a leg / raining cats and dogs" quá suồng sã.', 'idm-nua-mixed-blessing', {
    options: [
      'Public transit hubs remain a mixed blessing unless accessible sidewalks link safely.',
      'Government transit reforms should pull everyone’s leg over the moon!',
      'Wait—coastal storms rain cats and dogs like nobody’s business across charts!',
      'Cities spending tax coins pay through the teeth hitting the sack late!',
    ],
    difficulty: 2,
  }),
  exBank('exp-idm-02', BANK_ID, 'multiple_choice', 'Avoid the humorous ESL trap on "pop the question":', 'When shy intern Minh politely says, "Can I pop a quick question about shipping?", why did teammates smile gently?', '"Pop the question" specifically means proposing marriage—everyday questions just "ask quickly"!', 'Use "ask a quick question" for ordinary workplace inquiries because "pop the question" is reserved strictly for marriage proposals.', 'Thành ngữ "pop the question" chỉ dùng riêng cho việc NGỎ LỜI CẦU HÔN—hỏi việc bình thường nói "ask a quick question".', 'idm-day-pop-the-question', {
    options: [
      '"Pop the question" specifically means proposing marriage—everyday questions just "ask quickly"!',
      'It is strictly a British maritime term meaning launching lifeboats early.',
      'It sounds overly formal like speaking to court magistrates.',
      'Teammates meant he should use "pop out the question" instead.',
    ],
    difficulty: 2,
  }),
  exBank('exp-idm-03', BANK_ID, 'multiple_choice', 'Correctly distinguish PIECE OF MIND vs PEACE OF MIND:', 'Checking clean offline backups before storm outages grants writers wonderful ___, whereas loud scolding gives someone ___.', 'peace of mind ... a piece of your mind', 'Sound-alike trap! PEACE = calm serenity ("peace of mind"); PIECE = angry frank lecture ("give someone a piece of your mind")!', 'Phân biệt cặp dễ nhầm: PEACE of mind (sự bình yên an tâm) khác hẳn A PIECE of your mind (mắng thẳng một trận).', 'idm-day-piece-of-mind', {
    options: [
      'peace of mind ... a piece of your mind',
      'a piece of mind ... peace of your mind',
      'peace of brain ... slice of your mind',
      'cake of peace ... piece of quiet',
    ],
    difficulty: 2,
  }),
  exBank('exp-idm-04', BANK_ID, 'multiple_choice', 'Spot the dangerous spelling slip inside "a moot point":', 'Now that sturdy new bridges span the estuary all year, night ferry debates remain ___.', 'a moot point', 'Always spelled M-O-O-T (debatable or no longer practically relevant) — never *"a mute point"*!', 'Chính tả chuẩn là "a moot point" (vấn đề còn tranh luận / không còn ý nghĩa thực tế), KHÔNG viết *mute point*.', 'idm-nua-moot-point', {
    options: ['a moot point', 'a mute point', 'a mood point', 'a moat point'],
    difficulty: 3,
  }),
  exBank('exp-idm-05', BANK_ID, 'multiple_choice', 'Check accurate natural spelling of "toe the line":', 'Strict competition umpires politely reminded eager relay runners cleanly ___ behind red tape before whistles blew.', 'to toe the line', 'Track sprint toes touch chalk start marks: TOE THE LINE — never *"tow the line"* like tugboats!', 'Chính tả chuẩn là "TOE the line" (mũi chân đúng vạch quy định), không phải *tow the line*.', 'idm-nua-toe-the-line', {
    options: ['to toe the line', 'to tow the line', 'to toss the line', 'to touch a strand'],
    difficulty: 3,
  }),
  exBank('exp-idm-06', BANK_ID, 'multiple_choice', 'Choose exact positive opposite beside "a vicious circle":', 'Early listening joy sparks genuine curiosity multiplying steady fluent reading habits neatly into ___.', 'a virtuous circle', 'Notice crisp symmetry: downward self-worsening "vicious circle" vs upward thriving "virtuous circle"!', 'Phân biệt cặp đối lập: "vicious circle" (vòng luẩn quẩn xấu) vs "virtuous circle" (vòng tuần hoàn tích cực).', 'idm-nua-virtuous-circle', {
    options: ['a virtuous circle', 'a vicious cycle', 'a square wheel', 'a closed track'],
    difficulty: 2,
  }),
  exBank('exp-idm-07', BANK_ID, 'multiple_choice', 'Verify exact modern nuance on "you can’t teach an old dog new tricks":', 'When grandfather joyfully mastered podcast speed settings at seventy-five, neighbors laughed seeing how completely he overturned ___.', '"you can’t teach an old dog new tricks"', 'Wait—note modern usage honors lifelong growth challenging ageist stereotypes warmly rather than dismissing seniors!', 'Thành ngữ "tre già khó uốn" thường được nhắc vui để ca ngợi những người lớn tuổi học hỏi đầy hứng khởi phá vỡ định kiến.', 'idm-day-teach-an-old-dog-new-tricks', {
    options: [
      '"you can’t teach an old dog new tricks"',
      '"birds of a feather wash their hands"',
      '"crying over spilt milk breaks the bank"',
      '"stealing thunder catches wild geese"',
    ],
    difficulty: 2,
  }),
  exBank('exp-idm-08', BANK_ID, 'multiple_choice', 'Distinguish polite idiomatic refusal in IELTS Speaking Part 1:', 'Examiner asks softly if you enjoy chaotic noisy horror films; pick your warmest natural graceful reply:', 'Honestly, they aren’t really my cup of tea—I lean toward gentle cozy travel stories.', '"Not my cup of tea" declines gracefully in conversational British & global English without sounding harsh!', '"Not my cup of tea" là cách từ chối sở thích khéo léo lịch sự rất ghi điểm trong Speaking.', 'idm-day-not-my-cup-of-tea', {
    options: [
      'Honestly, they aren’t really my cup of tea—I lean toward gentle cozy travel stories.',
      'They are below the belt and drive me scot-free off my rails!',
      'To be cutting corners candidly, I pass the buck away immediately.',
      'I never bite that ghost because silence is in limbo everywhere.',
    ],
    difficulty: 1,
  }),
  exBank('exp-idm-09', BANK_ID, 'multiple_choice', 'Check accurate distinction between "feather your nest" vs savings habits:', 'Investigative civic ledgers protect neighborhood park donations preventing dishonest brokers quietly managing ___.', 'to feather their own nests', 'Notice ethics contrast: greedy self-enrichment ("feather one’s own nest") vs honest family "nest egg" savings!', 'Phân biệt: "feather one’s own nest" (vun vén tư lợi bất chính) khác hẳn "nest egg" (tiền tiết kiệm lương thiện).', 'idm-day-feather-your-nest', {
    options: [
      'to feather their own nests',
      'to turn over green leaves',
      'to sleep on empty hats',
      'to bake rosy nest eggs',
    ],
    difficulty: 3,
  }),
  exBank('exp-idm-10', BANK_ID, 'multiple_choice', 'Select accurate positive meaning behind "play devil’s advocate":', 'During calm workshop reviews, when friend Lan gently announces, "May I play devil’s advocate one moment?", she aims:', 'to stress-test fragile weak assumptions constructively', 'Friendly devil’s advocacy proactively hunts weak hidden risks helping the whole team build sturdier boats cleanly!', '"Play devil’s advocate" là chủ động tạm đóng vai phản biện để giúp cả nhóm tìm ra lỗ hổng sớm sửa kịp.', 'idm-day-play-devil-s-advocate', {
    options: [
      'to stress-test fragile weak assumptions constructively',
      'to break group peace picking nasty angry fights',
      'to secretly quit club duties right before launches',
      'to refuse listening patiently during tea circles',
    ],
    difficulty: 2,
  }),
  exMatch('exp-idm-11', BANK_ID, 'Match colorful everyday idioms to accurate concise glosses:', [
    ['bite the bullet', 'bravely tackle an overdue tough chore cleanly'],
    ['spill the beans', 'let secret celebration news slip early'],
    ['hit the nail on the head', 'pinpoint exact root truth in one crisp line'],
    ['sit on the fence', 'delay picking either side in an argument'],
  ], 'Pairing clear action glosses embeds authentic idiomatic intuition vastly deeper than isolated trivia!', 'Ghi nhớ nhanh 4 thành ngữ đời sống kinh điển qua nghĩa hành động cụ thể.', 'idm-day-bite-the-bullet', 2),
  exMatch('exp-idm-12', BANK_ID, 'Match sophisticated C1–C2 formal/academic idioms to concise glosses:', [
    ['the acid test', 'decisive real-world performance proof under strain'],
    ['pay lip service to', 'voice polite hollow praise lacking real follow-through'],
    ['a straw-man argument', 'distorted exaggerated caricature of an opponent’s point'],
    ['burn your bridges', 'destroy cordial future return routes recklessly'],
  ], 'These four formal expressions elevate IELTS Writing Task 2 and executive summaries cleanly without slang.', 'Cụm thành ngữ trang trọng giúp nâng tầm luận điểm phân tích C1–C2.', 'idm-nua-acid-test', 3),

  // === SECTION 5: COMMUNICATIVE FUNCTIONS & PRAGMATIC TIER UPGRADES (24 drills) ===
  exBank('exp-fn-01', BANK_ID, 'multiple_choice', 'Select the warmest most constructive disagreement upgrade for workplace meetings:', 'Rather than barking "Your schedule idea fails!", choose calm intermediate/C1 diplomacy:', 'While speeding delivery helps in theory, in practice rainy curing times pose a bottleneck.', 'Balancing positive recognition beside concrete operational reality protects teammate dignity while resolving real constraints!', 'Ghi nhận mặt tích cực trước khi nêu rào cản thực tế giúp bảo vệ thiện chí đồng nghiệp mà vẫn giải quyết đúng nút thắt.', 'func-disagreeing-politely', {
    options: [
      'While speeding delivery helps in theory, in practice rainy curing times pose a bottleneck.',
      'Your whole idea sits totally wrong—skip thinking fast next time!',
      'Mind your own business about carpentry glue curing speeds!',
      'No chance that flies cleanly—when pigs sprout brass wings!',
    ],
    difficulty: 2,
  }),
  exBank('exp-fn-02', BANK_ID, 'multiple_choice', 'Select the most considerate way to verify instructions landed cleanly without sounding condescending:', 'Right after showing an elderly volunteer how QR library stamps work smoothly, ask gently:', '"Did I walk through those steps clearly enough, or shall we test one practice scan together?"', 'Placing responsibility kindly onto our own clarity rather than *"Did you understand?"* protects shy dignity effortlessly!', 'Tự nhận phần diễn giải về mình ("Did I explain clearly enough?") lịch sự tinh tế hơn nhiều so với "Did you understand?".', 'func-checking-understanding', {
    options: [
      '"Did I walk through those steps clearly enough, or shall we test one practice scan together?"',
      '"Did you finally get what simple QR scanners mean right now?"',
      '"Understand everything? Obviously it’s not rocket science today!"',
      '"Wait till next week and sink or swim testing stamps solo!"',
    ],
    difficulty: 2,
  }),
  exBank('exp-fn-03', BANK_ID, 'multiple_choice', 'Select an idiomatic IELTS Speaking Part 3 buying-time opener avoiding robotic *"Umm"* gaps:', 'Examiner asks sharply how acoustic architecture shapes elderly neighborhood centers—open fluidly smoothly:', 'That’s a fascinating angle I haven’t examined closely before; off the cuff, two factors stand out.', 'Buying calm organizational seconds transparently sounds poised, reflective, and naturally idiomatic!', 'Mở đầu khéo léo bằng cách thừa nhận góc nhìn mới lạ giúp có thêm vài giây sắp xếp ý cực tự nhiên.', 'func-stalling-buying-time', {
    options: [
      'That’s a fascinating angle I haven’t examined closely before; off the cuff, two factors stand out.',
      'Hold your silent horses twenty minutes letting me write full paragraphs!',
      'Wait—I draw a dead blank completely; ask simpler fruit preference questions!',
      'In a brief nutshell, all things considered, every cloud turns silvery daily.',
    ],
    difficulty: 2,
  }),
  exBank('exp-fn-04', BANK_ID, 'multiple_choice', 'Upgrade basic apology into responsible institutional ownership + preventive fix:', 'Following a minor Tuesday bus schedule misprint on community flyers, pick the gold-standard closing assurance:', 'We take full responsibility for the Tuesday flyer misprint and added pre-print timestamp audits preventing recurrence.', 'Pairing honest direct apology directly beside concrete permanent safety checks rebuilds immediate public confidence.', 'Xin lỗi chuẩn mực kết hợp nhận trách nhiệm minh bạch và nêu giải pháp phòng ngừa lặp lại.', 'func-apologizing-making-amends', {
    options: [
      'We take full responsibility for the Tuesday flyer misprint and added pre-print timestamp audits preventing recurrence.',
      'We feel mildly sorry if anybody maybe read old times by mistake.',
      'Blame stormy weather delays; better late than never checking buses!',
      'Oops, that print shop jumped the gun—water cleanly under bridges anyway!',
    ],
    difficulty: 3,
  }),
  exBank('exp-fn-05', BANK_ID, 'multiple_choice', 'Choose polite high-register hedging matching scientific humility:', 'Before generalizing 40 rural workshop surveys nationally, add calm scholarly balance:', 'While early readings point encouragingly upward, causality remains contingent upon broader regional sampling.', 'Distinguishing modest supportive correlation past reckless blanket proof honors true academic integrity!', 'Diễn đạt thận trọng học thuật tách bạch xu hướng tích cực ban đầu với kiểm chứng nhân quả rộng hơn.', 'func-hedging-claims', {
    options: [
      'While early readings point encouragingly upward, causality remains contingent upon broader regional sampling.',
      'These forty smiling postcards prove beyond every shred of doubt 100% magic results!',
      'Everyone across all provinces always learns infinitely faster automatically daily.',
      'Wait—no questions allowed because numbers speak totally loudly anyway!',
    ],
    difficulty: 3,
  }),
  exBank('exp-fn-06', BANK_ID, 'multiple_choice', 'Select the most helpful actionable peer editing feedback line:', 'Tutoring a shy classmate whose insightful essay drifts slightly wordy across Paragraph Two:', '"Your core argument holds wonderfully clear; tightening two extra clauses here sharpens focus sharply!"', 'Specific honest praise alongside one small bright actionable craft tweak keeps timid learners inspired rewriting proudly!', 'Phản hồi xây dựng hiệu quả luôn khen đúng trọng tâm ý tốt trước rồi gợi ý một bước chỉnh cụ thể dễ làm.', 'func-constructive-feedback', {
    options: [
      '"Your core argument holds wonderfully clear; tightening two extra clauses here sharpens focus sharply!"',
      '"Paragraph Two sits horribly boring—trash everything back onto square one!"',
      '"Fine enough guess, totally nothing worth shouting home regarding anyway."',
      '"Maybe check every English dictionary starting A past Z calmly overnight."',
    ],
    difficulty: 2,
  }),
  exBank('exp-fn-07', BANK_ID, 'fill_blank', 'Supply the polite classic modal opener framing formal senior requests:', '"___ committee scheduling capacity permit tomorrow, might we review two appended coastal safety sketches?"', 'Should', 'Formal inverted conditional ("Should capacity permit…") radiates serene courteous poise in board communications.', 'Cấu trúc đảo ngữ "Should + S + V" giúp lời đề nghị gửi hội đồng cực kỳ trang nhã lịch thiệp.', 'func-polite-requests', {
    acceptableAnswers: ['Should', 'should'],
    difficulty: 3,
  }),
  exBank('exp-fn-08', BANK_ID, 'multiple_choice', 'Rescue a neglected shy quieter speaker warmly amidst fast bustling group discussions:', 'Lively banter drifted sideways leaving soft-spoken Mai unfinished mid-sentence; restore welcoming room warmly:', '"Sorry jumping back smoothly—earlier Mai started sharing a thoughtful lantern point; may we hear the rest?"', 'Generously restoring conversational microphones toward quieter members distinguishes extraordinary collaborative facilitators!', 'Khéo léo mời lại người vừa bị ngắt mạch phát biểu thể hiện bản lĩnh điều phối công bằng đầy tinh tế.', 'func-interrupting-returning', {
    options: [
      '"Sorry jumping back smoothly—earlier Mai started sharing a thoughtful lantern point; may we hear the rest?"',
      '"Stop talking shop fast everyone—who orders crispy mango smoothies now?"',
      '"Too slow stepping uphill Mai—wait till sunny November next year!"',
      '"Anyway let sleeping dogs lie silently forever onward!"',
    ],
    difficulty: 2,
  }),
  exBank('exp-fn-09', BANK_ID, 'multiple_choice', 'Select constructive de-escalation lowering defensive friction in neighborhood disputes:', 'Two market booths clash impatiently over wooden cart alley space; pick calming neutral bridging words:', '"Both teams depend proudly upon warm festive customer traffic—let’s carve smooth alternating loading bays gently."', 'Reconnecting warring parties gently back to mutual shared flourishing goals dissolves defensive gridlock fast.', 'Hạ nhiệt căng thẳng bằng cách nhấn mạnh lợi ích chung của hai phía trước khi đề xuất phân luồng công bằng.', 'func-de-escalating-conflict', {
    options: [
      '"Both teams depend proudly upon warm festive customer traffic—let’s carve smooth alternating loading bays gently."',
      '"Why don’t everyone argue till sunrise showing who holds louder trucks!"',
      '"Clearly one vendor sits lazily biting hands throwing dirt around carts!"',
      '"Leave noisy fences cleanly alone and pass bucks downtown quickly."',
    ],
    difficulty: 2,
  }),
  exMatch('exp-fn-10', BANK_ID, 'Match basic everyday spoken functions cleanly to elevated C1 formal upgrades:', [
    ['I totally agree!', 'Your framing aligns closely with empirical consensus.'],
    ['Wait—what do you mean?', 'Could you briefly unpack the precise scope of that metric?'],
    ['So overall, short wins help.', 'Synthesizing telemetry alongside learner voices confirms concise clarity leads.'],
    ['Can we go half-and-half?', 'We can extend cost stability in exchange for predictable fortnightly returns.'],
  ], 'Switching registers gracefully between street cafés and university boardrooms anchors genuine confident fluency!', 'Chuyển đổi mượt mà từ câu giao tiếp cơ bản sang sắc thái học thuật C1.', 'func-agreeing-tactfully', 3),
  exBank('exp-fn-11', BANK_ID, 'sentence_reconstruction', 'Order words crafting polished diplomatic IELTS evaluation framing:', 'Build a balanced concessive contrast sentence cleanly:', 'Granted noise rises initially yet long-term cleanliness outweighs costs', 'Concessive pair GRANTED ... YET cleanly weaves opposing facts smoothly into cohesive C1 synthesis prose!', 'Cặp nhượng bộ "Granted ... yet" tạo mạch lập luận cân bằng chuẩn mực cao.', 'func-evaluating-pros-cons', {
    wordBank: ['outweighs', 'initially', 'Granted', 'yet', 'cleanliness', 'noise', 'costs', 'long-term', 'rises'],
    difficulty: 3,
  }),
  exBank('exp-fn-12', BANK_ID, 'multiple_choice', 'Pick empathetic scientifically encouraging support avoiding dismissive slogans:', 'Friend feels deflated staring at plateaued weekly mock test numbers; encourage calmly wisely:', '"Temporary plateau weeks often disguise silent memory consolidation clicking steadily underneath—celebrate patient consistency!"', 'Honoring honest struggle softly using grounded cognitive insight uplifts nervous learners ten times brighter than cliché hype.', 'Động viên bằng kiến thức khoa học não bộ thực tế hiệu quả và ấm áp hơn những khẩu hiệu suông.', 'func-empathy-condolence', {
    options: [
      '"Temporary plateau weeks often disguise silent memory consolidation clicking steadily underneath—celebrate patient consistency!"',
      '"Get a grip right now—reading vocabulary isn’t rocket science anyway!"',
      '"Well maybe cramming three hundred random nouns nightly solves plateaus overnight."',
      '"Don’t cry over spilt milk sitting passively watching ferries endlessly."',
    ],
    difficulty: 2,
  }),

  // === SECTION 6: COMPREHENSIVE MIXED CUMULATIVE REVIEW (44 rapid-fire integration drills -> summing 120 drills!) ===
  exBank('exp-mix-01', BANK_ID, 'multiple_choice', 'Check phrasal separability + pronoun rule:', 'Those wrinkled wet linen tablecloths look dusty—let’s gently ___ before guests arrive.', 'smooth them down', 'Separable "smooth down" + pronoun "them" requires middle position.', 'Với cụm tách được, đại từ "them" đứng kẹp giữa: "smooth them down".', 'pv-c-smooth-down', {
    options: ['smooth them down', 'smooth down them', 'smooth around them', 'smooth on them'],
    difficulty: 1,
  }),
  exBank('exp-mix-02', BANK_ID, 'multiple_choice', 'Spot exact correct cooking preposition + collocation:', 'Traditional bakers gently ___ fresh steaming bowls with fragrant crisp toasted crushed peanuts.', 'garnish bowls with', 'Culinary finishing takes strictly GARNISH [dish] WITH [herbs/toppings].', 'Trang trí thêm hương liệu lên món ăn dùng "garnish [món] WITH [nguyên liệu]".', 'col-mst-garnish-with', {
    options: ['garnish bowls with', 'garnish bowls for', 'decorate bowls into', 'spice bowls over'],
    difficulty: 2,
  }),
  exBank('exp-mix-03', BANK_ID, 'multiple_choice', 'Select natural weather forecast pairing avoiding odd translations:', 'Bright sunlit weekend beaches promise tranquil breezy afternoons beneath blessedly ___.', 'clear blue skies', 'Weather transparency prefers CLEAR skies (never *"clean sky"* unless discussing low air pollution specifically!).', 'Bầu trời quang đãng dùng "clear skies", tránh nhầm thành "clean skies".', 'col-day-clear-sky', {
    options: ['clear blue skies', 'clean white skies', 'washed open skies', 'empty airy skies'],
    difficulty: 1,
  }),
  exBank('exp-mix-04', BANK_ID, 'fill_blank', 'Type the missing noun forming authentic IELTS essay cliché fix ("answer ___ a puzzle / key ___ success"):', 'Consistent five-minute evening reading aloud remains honestly the brightest practical key ___ steady natural rhythm.', 'to', 'Always THE KEY TO + noun / -ing (matching ANSWER TO / SOLUTION TO).', 'Cụm "the key TO + thành công/V-ing" luôn đi với giới từ TO.', 'col-day-key-to', {
    acceptableAnswers: ['to'],
    difficulty: 1,
  }),
  exBank('exp-mix-05', BANK_ID, 'multiple_choice', 'Identify valid formal C2 synonym alongside "stay strictly true to craft":', 'Trusted documentary filmmakers pledge respectfully ___ verifiable regional folk chronology throughout editing.', 'to hew to', 'Formal C2 phrasal verb HEW TO = adhere steadily steadfastly to principles cleanly.', '"Hew to" (C2 trang trọng) = bám sát kiên định theo chuẩn mực/nguyên tắc.', 'pv-advhew-to', {
    options: ['to hew to', 'to coast away', 'to play off', 'to skim round'],
    difficulty: 3,
  }),
  exBank('exp-mix-06', BANK_ID, 'error_correction', 'Spot subtle preposition error inside "different ___":', 'Erroneous student line: "Calm valley dialects sound slightly different with northern coastal intonations."', 'different from', 'Standard international English pairs DIFFERENT FROM (or colloquial US "different than"), never *"different with"*!', 'Tính từ "different" đi với FROM (tránh lỗi dùng nhầm *different with*).', 'col-day-different-from', {
    options: ['different from', 'different with', 'different for', 'different of'],
    difficulty: 1,
  }),
  exBank('exp-mix-07', BANK_ID, 'multiple_choice', 'Distinguish SLEEP adjectives & adverbs accurately:', 'After gentle soothing rainwater pattered rooftops softly past bedtime, tired cousins soon fell ___.', 'fast asleep', 'Sleep idioms pair FAST asleep / SOUND asleep (and verb SLEEP soundly), never *"quickly asleep"* or *"heavy sleeping"*!', 'Ngủ say dùng tính từ ghép "fast asleep" hoặc động từ + trạng từ "sleep soundly".', 'col-day-fast-asleep', {
    options: ['fast asleep', 'quickly asleep', 'strongly sleepy', 'heavy asleep'],
    difficulty: 1,
  }),
  exBank('exp-mix-08', BANK_ID, 'multiple_choice', 'Spot ethical meaning behind "let sleeping dogs lie":', 'Wise peacemaking elders counsel cousins kindly never reviving tiny settled childhood grudges—better smoothly ___.', 'to let sleeping dogs lie', 'Leave resolved harmless old disagreements peacefully undisturbed rather than stirring fresh tension needlessly.', '"Let sleeping dogs lie" khuyên đừng khơi lại chuyện cũ đã êm thấm tránh rắc rối mới.', 'idm-day-let-sleeping-dogs-lie', {
    options: ['to let sleeping dogs lie', 'to poke muddy river reeds', 'to cry wolf daily', 'to move bridge goalposts'],
    difficulty: 2,
  }),
  exBank('exp-mix-09', BANK_ID, 'multiple_choice', 'Identify exact gerund-taking verb phrase after preposition:', 'Careful cautious residents kindly politely ___ making distracting loud phone calls indoors inside reading lounges.', 'refrain from', 'Polite formal signs strictly use REFRAIN FROM + noun / -ing.', 'Biển báo lịch sự thường dùng "refrain from + V-ing" (tránh làm điều gây phiền).', 'pv-advrefrain-from', {
    options: ['refrain from', 'abstain to', 'prevent of', 'hesitate against'],
    difficulty: 2,
  }),
  exBank('exp-mix-10', BANK_ID, 'fill_blank', 'Type the single noun finishing the fixed English weather/hospitality phrase:', 'Rain soaked umbrellas outside yet warm steaming lotus lanterns immediately made shy travelers feel right at ___.', 'home', 'Universal warmth idiom: FEEL AT HOME (relaxed and genuinely welcomed cleanly).', 'Thành ngữ diễn tả cảm giác thoải mái tự nhiên như ở nhà là "feel at home".', 'idm-day-feel-at-home', {
    acceptableAnswers: ['home'],
    difficulty: 1,
  }),
  exBank('exp-mix-11', BANK_ID, 'multiple_choice', 'Pick exact statistical noun-preposition frame for clean research abstracts:', 'Comprehensive reading trials traced an encouraging clean upward ___ between daily audio review and fluent comfort.', 'correlation between', 'Statistical pairing always uses CORRELATION / CONNECTION / LINK BETWEEN A AND B.', 'Liên kết giữa hai đại lượng luôn dùng "correlation / connection BETWEEN A and B".', 'col-acd-correlation-between', {
    options: ['correlation between', 'correlation among two', 'correlation beside', 'correlation of with'],
    difficulty: 2,
  }),
  exBank('exp-mix-12', BANK_ID, 'multiple_choice', 'Verify accurate distinction comparing two-part phrasals:', 'What accurately differentiates "look after" apart from "look out for"?', '"Look after" protects/tends directly ("look after babies"); "look out for" stays watchfully alert spotting dangers/missed bags.', '"Look after" handles direct caregiving whereas "look out for" watches attentively for risks or lost items.', 'Phân biệt nhanh: "look after" = chăm sóc trông nom trực tiếp; "look out for" = để ý cảnh giác bảo vệ hoặc tìm giúp.', 'pv-c-look-out-for', {
    options: [
      '"Look after" protects/tends directly ("look after babies"); "look out for" stays watchfully alert spotting dangers/missed bags.',
      '"Look after" always separates around pronouns whereas "look out for" means disrespecting elders.',
      'Both phrases strictly translate into physical eye blinking exercises.',
      '"Look out for" exclusively warns ship captains leaving sunny ports.',
    ],
    difficulty: 2,
  }),
  exBank('exp-mix-13', BANK_ID, 'multiple_choice', 'Choose exact C1 formal idiom meaning "serving as lasting proof/example right now":', 'Vibrant regional youth night folk radio streams remain ___ demonstrating peaceful community digital creativity.', 'a compelling case in point', 'CASE IN POINT smoothly spotlights one standout concrete example proving an earlier broad thesis.', '"A case in point" giới thiệu ví dụ điển hình minh họa chuẩn xác cho luận điểm vừa nêu.', 'idm-nua-case-in-point', {
    options: [
      'a compelling case in point',
      'a red herring completely',
      'a wet blanket indoors',
      'a wild goose chase',
    ],
    difficulty: 2,
  }),
  exBank('exp-mix-14', BANK_ID, 'multiple_choice', 'Fix confusing countable vs uncountable household noun traps:', 'After evening tea snacks, kindly clear dusty platters sharing light twenty-minute ___.', 'household chores', 'HOUSEWORK is uncountable; individual errands take countable plural HOUSEHOLD CHORES cleanly!', 'HOUSEWORK không đếm được, còn từng việc nhà lặt vặt cụ thể dùng số nhiều "household CHORES".', 'col-day-household-chore', {
    options: ['household chores', 'houseworks', 'house jobs only', 'home working'],
    difficulty: 2,
  }),
  exMatch('exp-mix-15', BANK_ID, 'Final cumulative sprint—pair four tricky idioms cleanly to true definitions:', [
    ['read the room', 'sense subtle tired group mood before joking loudly'],
    ['cut corners', 'skip important safety steps merely saving quick cash'],
    ['hold one’s horses', 'calmly slow down checking facts before rushing off'],
    ['save face', 'protect another’s dignity gently past honest slips'],
  ], 'Clean situational fluency lets natural English spring effortlessly whenever real conversations shine!', 'Tổng hợp 4 thành ngữ ứng xử thông minh và cẩn trọng trong giao tiếp thực tế.', 'idm-day-read-the-room', 2),
  exBank('exp-mix-16', BANK_ID, 'multiple_choice', 'Pick crisp clean IELTS Task 2 adverbial-adjective strengthening equity arguments:', 'Expanding reliable subsidized clean rail lines shrinks travel costs facing families previously forced onto ___.', 'prohibitively expensive', 'Cost barriers preventing equitable ordinary access strictly upgrade via PROHIBITIVELY EXPENSIVE.', 'Chi phí đắt đỏ khiến đa số không thể tiếp cận dùng cụm C1 "prohibitively expensive".', 'col-acd-prohibitively-expensive', {
    options: ['prohibitively expensive', 'forbiddingly tall priced', 'richly costed heavily', 'deeply pricey high'],
    difficulty: 3,
  }),
  exBank('exp-mix-17', BANK_ID, 'multiple_choice', 'Pick correct subtle phrasal distinction ("bring about" vs "bring out" vs "bear witness to"):', 'Hand-carved mossy canal stone markers still ___ nineteenth-century cooperative village spice boat guilds.', 'bear witness to', '"Bear witness to" = stand serenely as authentic historical living testimony confirming past heritage.', '"Bear witness to" mang nghĩa làm minh chứng sống động cho lịch sử/sự thật.', 'pv-advbear-witness-to', {
    options: ['bear witness to', 'brush off against', 'double back into', 'gloss out on'],
    difficulty: 3,
  }),
  exBank('exp-mix-18', BANK_ID, 'sentence_reconstruction', 'Assemble natural everyday polite invitation phrase smoothly:', 'Order tiles building gentle warm curiosity check:', 'A penny for your smiling thoughts', 'Affectionate everyday idiom gently inviting quiet smiling companions sharing cheerful daydreams.', 'Thành ngữ ấm áp hỏi thăm nhẹ nhàng khi thấy bạn mải suy nghĩ.', 'idm-day-a-penny-for-your-thoughts', {
    wordBank: ['thoughts', 'for', 'A', 'smiling', 'your', 'penny'],
    difficulty: 2,
  }),
  exBank('exp-mix-19', BANK_ID, 'fill_blank', 'Type the exact preposition required cleanly behind EQUIVALENT:', 'Consistent twenty-minute evening story reading proves practically equivalent ___ finishing twelve full novels across three calm years!', 'to', 'Both adjective and noun EQUIVALENT strictly require TO — never *"equivalent with"*!', 'EQUIVALENT luôn đi với giới từ TO (không dùng *with*).', 'col-fin-equivalent-to', {
    acceptableAnswers: ['to'],
    difficulty: 2,
  }),
  exBank('exp-mix-20', BANK_ID, 'multiple_choice', 'Choose exact positive constructive communicative step finishing meetings productively cleanly:', 'Wait—before laptops fold shut Friday four o’clock, smart captains cleanly assign owners avoiding future ___.', 'falling through the cracks', 'Assigning explicit clean owners ensures subtle maintenance steps never silently fall through the cracks afterward!', 'Phân công người phụ trách rõ ràng bảo đảm đầu việc nhỏ không bị bỏ sót ("fall through the cracks").', 'idm-day-fall-between-two-stools', {
    options: [
      'falling through the cracks',
      'raining cats inside houses',
      'painting towns yellow',
      'pushing goats over bridges',
    ],
    difficulty: 2,
  }),
  exBank('exp-mix-21', BANK_ID, 'multiple_choice', 'Identify exact polite preposition splitting GRATEFUL:', 'Regional flood relief villagers remain forever deeply grateful ___ generous distant volunteers ___ rebuilding wooden clinic ramps cleanly.', 'to ... for', 'Precise split pattern: GRATEFUL TO [person] FOR [kind action].', 'Cấu trúc chuẩn: GRATEFUL TO [ai] FOR [điều gì tốt đẹp].', 'col-day-grateful-for', {
    options: ['to ... for', 'for ... to', 'with ... of', 'about ... by'],
    difficulty: 2,
  }),
  exBank('exp-mix-22', BANK_ID, 'multiple_choice', 'Select natural idiomatic noun pairing replacing blunt *"bad habit"*: ', 'Turning bright smartphone notifications quietly silent past ten nightly helps exhausted night owls ___ early.', 'kick an unhelpful scrolling habit', 'Breaking stubborn routines takes KICK / BREAK AN OLD HABIT cleanly.', 'Bỏ thói quen xấu dùng động từ BREAK hoặc KICK ("break/kick a habit").', 'col-day-break-a-habit', {
    options: [
      'kick an unhelpful scrolling habit',
      'delete a boring sleeping custom',
      'wash out late eyes nicely',
      'stop off blue schedules',
    ],
    difficulty: 2,
  }),
  exBank('exp-mix-23', BANK_ID, 'multiple_choice', 'Verify idiomatic register contrast inside daily praise:', 'What cleanly distinguishes telling teammates "Keep up the good work!" rather than *"Keep up the good works!"*?', 'Collective everyday praise keeps WORK uncountable ("good work"), whereas "good works" sounds like charitable/religious philanthropy!', 'Normal encouraging praise uses uncountable "work", whereas plural "works" sounds like antique formal charity deeds.', 'Lời khen hàng ngày dùng danh từ không đếm được "good WORK"; dạng số nhiều "good works" mang nghĩa việc thiện nguyện cổ điển.', 'col-day-keep-up-the-good-work', {
    options: [
      'Collective everyday praise keeps WORK uncountable ("good work"), whereas "good works" sounds like charitable/religious philanthropy!',
      'British English uses "good works" for carpentry only.',
      'Adding -S always boosts enthusiasm two notches upward.',
      'Both phrases exclusively precede apology notes.',
    ],
    difficulty: 3,
  }),
  exBank('exp-mix-24', BANK_ID, 'multiple_choice', 'Pick exact formal C1 phrasal verb matching "withstand scrutiny cleanly":', 'Transparent public trial methodologies reliably ___ rigorous independent blind peer scrutiny without flinching cleanly.', 'stand up to', 'Formal C1 three-word verb "stand up to" means enduring harsh examination or tough wear strongly cleanly.', 'Cụm "stand up to" mang nghĩa chịu đựng vững vàng trước sự soi xét khắt khe.', 'pv-c-stand-up-to', {
    options: ['stand up to', 'pan out past', 'branch out over', 'slip away beside'],
    difficulty: 3,
  }),
  exBank('exp-mix-25', BANK_ID, 'error_correction', 'Spot classic Vietnamese interference inside CAUSE/PREVENT verb syntax:', 'Faulty draft: "Sturdy porch bamboo awnings prevent hot noon sun to shine right across nursery beds."', 'sun from shining', 'PREVENT [target] FROM [-ing] — NEVER *"prevent [target] to [verb]"*!', 'Cấu trúc bắt buộc: PREVENT [ai/cái gì] FROM [V-ing], không bao giờ dùng "prevent ... to V".', 'col-day-prevent-from', {
    options: ['sun from shining', 'sun to shine', 'sun shining for', 'sun against to shine'],
    difficulty: 2,
  }),
  exBank('exp-mix-26', BANK_ID, 'multiple_choice', 'Select natural adverb tuning IELTS Task 1 downward decline smoothly past tautologies:', 'Clean electric neighborhood trams helped noisy downtown diesel traffic emissions safely cleanly ___ over four tidy years.', 'decline steadily', 'Keep Task 1 precise without cartoonish clashes—STEADILY DECLINE / DROP SHARPLY reads poised and accurate.', 'Diễn tả xu hướng giảm ổn định bền vững dùng "decline steadily".', 'col-bst-shrink-steadily', {
    options: ['decline steadily', 'plummet mildly slightly', 'drop bigly down', 'fall soft small'],
    difficulty: 2,
  }),
  exBank('exp-mix-27', BANK_ID, 'fill_blank', 'Complete the classic fixed encouraging proverb cleanly (1 word):', 'Whenever complicated grammar rules first feel steep like misty bamboo trails—just remember calm steady habits smoothly win the ___!', 'race', 'Universal encouraging proverb: "Slow and steady wins the race!"', 'Câu tục ngữ "Chậm mà chắc" trong tiếng Anh là "Slow and steady wins the race".', 'idm-day-take-with-calm-pace', {
    acceptableAnswers: ['race'],
    difficulty: 1,
  }),
  exMatch('exp-mix-28', BANK_ID, 'Review high-frequency communicative upgrade ladders from A2 to C1:', [
    ['Sorry, repeat slowly?', 'Just to confirm I follow cleanly, did you mean…?'],
    ['Wait—let me think…', 'At first glance it looks simple, yet two nuances emerge.'],
    ['Here’s the bad news…', 'After testing every feasible workaround, let’s shield impacted guests first.'],
    ['Maybe try plan B.', 'Suppose we pilot small Friday adjustments before full seasonal shifts?'],
  ], 'Natural register flexibility equips you gracefully everywhere—from cozy tea tables up to academic conferences!', 'Tổng kết nhanh 4 nấc nâng cấp giao tiếp tinh tế từ cơ bản tới nâng cao.', 'func-clarification', 3),
  exBank('exp-mix-29', BANK_ID, 'multiple_choice', 'Choose natural verb + noun pairing for household chore clarity:', 'Every sunny morning after airing quilts outdoors, tidy dormitory roommates remember ___ nicely.', 'to make their beds', 'Morning blankets neatly tucked onto mattresses use strictly MAKE the bed (never *do/tidy the bed*).', 'Dọn chăn gối ngay ngắn buổi sáng luôn dùng "make the bed".', 'col-day-make-the-bed', {
    options: ['to make their beds', 'to do their beds', 'to build their beds', 'to arrange beds only'],
    difficulty: 1,
  }),
  exBank('exp-mix-30', BANK_ID, 'multiple_choice', 'Verify natural transitive verb vs noun preposition ("demand FOR" vs "demand + object"):', 'Shaded outdoor weekend farm plazas sparked booming warm-weather ___ crisp ceramic lotus tumblers.', 'demand for', 'Consumer need/appetite takes DEMAND FOR (+ noun), whereas stresses placed upon busy teams take demands ON staff.', 'Nhu cầu thị trường dùng "demand FOR [sản phẩm]".', 'col-day-demand-for', {
    options: ['demand for', 'demand of', 'demand on', 'demand to'],
    difficulty: 2,
  }),
  exBank('exp-mix-31', BANK_ID, 'fill_blank', 'Type the exact one-word adverb intensifying ungradable "identical" accurately:', 'Restored heritage timber bridge railings stood ___ identical to original 1910 workshop carvings!', 'virtually', 'Ungradable absolutes ("identical / impossible") avoid *"very"* and pair smoothly with VIRTUALLY or PRACTICALLY.', 'Với tính từ tuyệt đối như "identical", không dùng "very" mà dùng VIRTUALLY hoặc PRACTICALLY.', 'col-mst-virtually-identical', {
    acceptableAnswers: ['virtually', 'practically', 'nearly'],
    difficulty: 3,
  }),
  exBank('exp-mix-32', BANK_ID, 'multiple_choice', 'Choose exact C1 formal idiom contrasting insincere hollow rhetoric ("ring hollow" vs "ring true"):', 'Green recycling banners wrapped inside thick wasteful single-use glossy plastic films immediately ___ to caring youth.', 'ring hollow', '"Ring hollow" describes loud appealing claims sounding insincere alongside contradictory actions; sincere testimony "rings true".', '"Ring hollow" nghĩa là nghe sáo rỗng thiếu chân thành do hành động trái ngược lời nói.', 'idm-day-ring-hollow', {
    options: ['ring hollow', 'ring aloud', 'chime wide', 'sound heavy'],
    difficulty: 3,
  }),
  exBank('exp-mix-33', BANK_ID, 'multiple_choice', 'Verify idiomatic collocation pairing "bitter" feelings & seasons:', 'Packing woolly lined mittens keeps warm toes smiling calmly outside during ___ January mountain winds.', 'bitterly cold', 'Cold winter weather and harsh letdowns take BITTER / BITTERLY ("bitterly cold / bitterly disappointed").', 'Gió lạnh cắt da hoặc thất vọng nặng nề đi với trạng từ BITTERLY.', 'col-day-bitterly-cold', {
    options: ['bitterly cold', 'heavily chilly', 'strongly freezing only', 'sourly cold'],
    difficulty: 2,
  }),
  exBank('exp-mix-34', BANK_ID, 'multiple_choice', 'Select natural medical symptom relief verb (vs "repair"):', 'Two serene warm peppermint compresses resting across foreheads calmly help ___ tired eyestrain symptoms.', 'relieve', 'Symptoms and tension pair cleanly with RELIEVE / SOOTHE / EASE (never *"repair headache"*).', 'Giảm nhẹ triệu chứng dùng RELIEVE / SOOTHE / EASE, không dùng *repair*.', 'col-day-cure-a-headache', {
    options: ['relieve', 'repair', 'cure off', 'mend out'],
    difficulty: 2,
  }),
  exBank('exp-mix-35', BANK_ID, 'sentence_reconstruction', 'Order words reconstructing natural idiomatic C1 advice on gradual proof:', 'Build calm empirical patience phrasing:', 'The jury is still out on short tests', 'Classic balanced idiom: "The jury is still out ON [unresolved topic]".', 'Thành ngữ "The jury is still out on..." dùng khi vấn đề vẫn chưa ngã ngũ cần thêm kiểm chứng.', 'idm-day-the-drop-of-a-coin-alt', {
    wordBank: ['out', 'is', 'on', 'The', 'still', 'jury', 'short', 'tests'],
    difficulty: 3,
  }),
  exBank('exp-mix-36', BANK_ID, 'multiple_choice', 'Pick exact formal academic verb + preposition pair meaning "originate cleanly from":', 'Quiet natural listening confidence almost always ___ joyful steady fifteen-minute bedtime audio exposure.', 'stems from', 'Origin and causal provenance smoothly prefer STEM FROM or DERIVE FROM.', 'Nguồn gốc phát sinh sâu xa dùng "stem from" hoặc "derive from".', 'col-acd-stem-from', {
    options: ['stems from', 'results into', 'leads from', 'brings out to'],
    difficulty: 2,
  }),
  exBank('exp-mix-37', BANK_ID, 'multiple_choice', 'Distinguish natural everyday hospitality request phrasing:', 'Leaving auntie’s fragrant peach garden party politely early, choose gentle gracious phrasing without sounding blunt:', '"I’m afraid I must slip quietly homeward before evening mist settles—thank you deeply for lovely company!"', 'Using soft "I’m afraid I must…" paired alongside heartfelt gratitude preserves joyful gracious warmth departing smoothly!', 'Mở đầu khéo bằng "I’m afraid..." kèm lời cảm ơn chân thành giúp chào về sớm thật tinh tế.', 'func-delivering-bad-news', {
    options: [
      '"I’m afraid I must slip quietly homeward before evening mist settles—thank you deeply for lovely company!"',
      '"Outstaying welcome hurts everyone cleanly—goodbye fast right now!"',
      '"Save your breath persuading me sitting longer indoors!"',
      '"I call it quits drinking ginger cups tonight immediately!"',
    ],
    difficulty: 2,
  }),
  exBank('exp-mix-38', BANK_ID, 'multiple_choice', 'Identify exact engineering QA collocation pairing subtle edge testing cleanly:', 'Checking zero-character empty strings alongside odd diacritics safeguards login forms against subtle ___.', 'edge cases', 'Rare boundary conditions in software and rules strictly map to EDGE CASES cleanly.', 'Các trường hợp biên ít gặp nhưng quan trọng gọi là "edge cases".', 'col-biz-edge-case', {
    options: ['edge cases', 'corner matters', 'end scenes', 'border stories'],
    difficulty: 2,
  }),
  exBank('exp-mix-39', BANK_ID, 'fill_blank', 'Type the missing verb finishing crisp idiom "set fair baseline example forward" (3 letters):', 'Transparent accessibility audits proudly ___ an inspiring regional precedent copied across community websites.', 'set', 'Fixed collocation: SET A PRECEDENT ("tạo tiền lệ").', 'Cụm chuẩn là "set a precedent" (đặt ra tiền lệ mẫu).', 'idm-nua-set-a-precedent', {
    acceptableAnswers: ['set'],
    difficulty: 2,
  }),
  exBank('exp-mix-40', BANK_ID, 'multiple_choice', 'Check accurate verb + preposition pattern protecting listeners during public halls:', 'Attentive polite moviegoers switch silent chimes ahead keeping phones from ___ gentle acoustic violin whispers.', 'interfering with', 'Signal/concentration disruption takes INTERFERE WITH [activity/equipment] (whereas busybodies "interfere IN" private affairs).', 'Gây nhiễu làm gián đoạn dùng "interfere WITH"; xen vào chuyện riêng người khác dùng "interfere IN".', 'col-spa-interfere-with', {
    options: ['interfering with', 'interfering to', 'interfering against', 'interfering inside'],
    difficulty: 2,
  }),
];

export const EXPRESSION_DRILLS_COUNT = EXPRESSION_DRILLS.length;
