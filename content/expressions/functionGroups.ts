import type { ExpressionFunctionGroup } from '@english-quest/shared';

/**
 * 24 Communicative Function Expression Groups spanning A2–C2 across
 * progressive Basic -> Intermediate -> Advanced registers with realistic mini-dialogues.
 */
export const EXPRESSION_FUNCTION_GROUPS: ExpressionFunctionGroup[] = [
  {
    id: 'func-agreeing-tactfully',
    communicativeFunction: 'Agreeing & Validating Ideas',
    cefrRange: ['A2', 'C2'],
    overview: 'Move cleanly from warm basic nods to nuanced selective academic agreement without sounding flat or robotic.',
    tiers: {
      basic: [
        { phrase: 'I completely agree with you.', register: 'neutral (Clear direct warm agreement safe in everyday classrooms.)', example: 'I completely agree with you about starting earlier tomorrow.' },
        { phrase: 'That makes total sense.', register: 'spoken (Friendly everyday confirmation validating logical clarity.)', example: 'Packing rain ponchos ahead of river ferries makes total sense.' },
        { phrase: 'You’re totally right about that.', register: 'informal (Warm spoken solidarity among classmates or teammates.)', example: 'You’re totally right about practicing word endings aloud!' },
      ],
      intermediate: [
        { phrase: 'I couldn’t agree more on that point.', register: 'neutral (Strong emphatic agreement highlighting one specific merit.)', example: 'On keeping interface buttons clutter-free, I couldn’t agree more.' },
        { phrase: 'You took the words right out of my mouth.', register: 'spoken (Warm delight noting someone voiced your exact unspoken thought.)', example: 'Tea breaks beside open trees? You took the words right out of my mouth!' },
        { phrase: 'I see exactly where you’re coming from.', register: 'neutral (Empathetic validation useful even before adding a small nuance.)', example: 'I see exactly where you’re coming from regarding tight rural Wi-Fi limits.' },
      ],
      advanced: [
        { phrase: 'Your reasoning aligns closely with empirical findings.', register: 'formal (Scholarly agreement rooting validation directly in shared evidence.)', example: 'Your spacing proposal aligns closely with long-term memory findings.' },
        { phrase: 'That captures the heart of the dilemma succinctly.', register: 'formal (High-polish seminar praise elevating a teammate’s core insight.)', example: 'Distinguishing cost versus value captures the heart of the dilemma succinctly.' },
        { phrase: 'I would broadly endorse that framing, with one small caveat.', register: 'formal (Diplomatic C1 agreement introducing subtle constructive precision.)', example: 'I would broadly endorse that schedule, with one minor weather caveat.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Linh', line: 'Breaking vocabulary into shorter daily groups makes total sense for tired workers.' },
      { speaker: 'Minh', line: 'I couldn’t agree more—you took the words right out of my mouth!' },
      { speaker: 'Dr. An', line: 'Your observation aligns closely with empirical recall data; I’d broadly endorse that pacing.' },
    ],
  },
  {
    id: 'func-disagreeing-politely',
    communicativeFunction: 'Disagreeing Tactfully & Countering',
    cefrRange: ['A2', 'C2'],
    overview: 'Challenge weak premises respectfully preserving warm team trust instead of blurting blunt *"You are wrong!"*.',
    tiers: {
      basic: [
        { phrase: 'I see it slightly differently.', register: 'neutral (Gentle calm opener avoiding harsh abrupt contradiction.)', example: 'I see it slightly differently—mornings actually stay quieter here.' },
        { phrase: 'I’m not completely sure about that.', register: 'neutral (Polite soft doubt inviting calmer double-checking together.)', example: 'I’m not completely sure about rushing Friday’s paint dry time.' },
        { phrase: 'Maybe we should also consider…', register: 'neutral (Collaborative addition reframing overlooked angles smoothly.)', example: 'Maybe we should also consider non-caffeinated jasmine tea!' },
      ],
      intermediate: [
        { phrase: 'I understand your goal, though I worry about…', register: 'neutral (Acknowledge positive intent first, then surface one concrete obstacle.)', example: 'I appreciate quick shipping, though I worry about skipping link checks.' },
        { phrase: 'Wait—would that hold true if…?', register: 'spoken (Curious gentle test question uncovering edge gaps non-confrontationally.)', example: 'Wait—would that rule still hold true during rainy flood months?' },
        { phrase: 'Speaking candidly, I have mild reservations here.', register: 'neutral (Courteous workplace honesty signaling thoughtful caution.)', example: 'Speaking candidly, I have mild reservations about cutting review steps.' },
      ],
      advanced: [
        { phrase: 'While that holds merit in theory, in practice it tends to…', register: 'formal (Balanced IELTS/boardroom contrast distinguishing elegance vs friction.)', example: 'While uniform deadlines sound neat in theory, in practice seasonal storms demand flexibility.' },
        { phrase: 'With respect, the evidence suggests a more nuanced picture.', register: 'formal (Dignified authoritative diplomatic counter citing empirical complexity.)', example: 'With respect, regional library logs suggest a more nuanced picture.' },
        { phrase: 'I’m inclined to take issue with that underlying assumption.', register: 'formal (Crisp C2 analytical dissent targeting premises rather than personalities.)', example: 'I’m inclined to take issue with equating word volume with true fluency.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Huy', line: 'Let’s double evening card goals to sixty daily—it’ll feel faster!' },
      { speaker: 'Mai', line: 'I appreciate your ambition, though I worry learners might burn out past week two.' },
      { speaker: 'Tutor Lan', line: 'While intensive sprints hold appeal in theory, the evidence suggests steady ten-card habits endure longer.' },
    ],
  },
  {
    id: 'func-hedging-claims',
    communicativeFunction: 'Hedging & Qualifying Claims',
    cefrRange: ['B1', 'C2'],
    overview: 'Avoid fragile sweeping overgeneralizations (*"Everyone always…"*) using natural calibrated certainty markers.',
    tiers: {
      basic: [
        { phrase: 'It often helps to…', register: 'neutral (Modest realistic frequency qualifier replacing absolute "always".)', example: 'It often helps to whisper tough syllables slowly twice.' },
        { phrase: 'In most ordinary cases…', register: 'neutral (Everyday common-sense guardrail leaving clean room for exceptions.)', example: 'In most cases, morning boats cross smoothly on time.' },
        { phrase: 'It seems likely that…', register: 'neutral (Calm natural tentativeness when facts remain unconfirmed.)', example: 'It seems likely that afternoon coastal wind will ease shortly.' },
      ],
      intermediate: [
        { phrase: 'Up to a certain point, that tends to apply.', register: 'neutral (Shows discriminating balance spotting where benefits plateau.)', example: 'Flashcards boost recall fast, up to a certain point beyond which reading takes over.' },
        { phrase: 'Evidence broadly points toward…', register: 'neutral (Measured intermediate synthesis avoiding exaggerated boastful certainty.)', example: 'Classroom surveys broadly point toward higher engagement with audio.' },
        { phrase: 'As a general rule, there’s a tendency for…', register: 'neutral (Natural academic pattern moderation ideal for IELTS Writing.)', example: 'As a general rule, noisy background cafes make fine accent nuance harder.' },
      ],
      advanced: [
        { phrase: 'One must resist the temptation to overstate…', register: 'formal (Sophisticated C2 critical disclaimer signaling calm scholarly integrity.)', example: 'One must resist overstating short-term gains past modest six-week pilots.' },
        { phrase: 'This remains largely contingent upon contextual variables.', register: 'formal (Precise analytical qualification accounting for real-world variety.)', example: 'Retention outcomes remain largely contingent upon consistent sleepy-free morning timing.' },
        { phrase: 'While causality cannot yet be conclusively inferred…', register: 'formal (Gold-standard academic restraint avoiding mistaking correlation for proof.)', example: 'While causality cannot yet be inferred, calm gardens correlate closely with recovery.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Bình', line: 'It often helps to check example sentences before guessing prepositions.' },
      { speaker: 'Khoa', line: 'Up to a point, yes—evidence broadly points toward needing spoken output too.' },
      { speaker: 'Prof. Hoa', line: 'Precisely; one must resist overstating passive drills, since fluency remains contingent upon varied retrieval.' },
    ],
  },
  {
    id: 'func-clarification',
    communicativeFunction: 'Asking for & Offering Clarification',
    cefrRange: ['A1', 'C1'],
    overview: 'Never nod silently when confused—keep natural calm tools ready politely confirming exact intent.',
    tiers: {
      basic: [
        { phrase: 'Sorry, could you say that slightly more slowly?', register: 'neutral (Polite clear speed request leaving zero awkward shame.)', example: 'Sorry, could you say the ferry gate number slightly more slowly?' },
        { phrase: 'Do you mean [A] or [B]?', register: 'neutral (Fast practical binary check rescuing ambiguous directions cleanly.)', example: 'Do you mean turning left before the pagoda or right after it?' },
        { phrase: 'Let me put that another way.', register: 'neutral (Kind speaker self-repair simplifying dense wording calmly.)', example: 'Let me put that another way—bring shoes safe for mud.' },
      ],
      intermediate: [
        { phrase: 'Just to check I’ve understood you clearly…', register: 'neutral (Reflective paraphrase confirming mutual alignment smoothly.)', example: 'Just to check I’ve understood cleanly, we deliver both trays Friday noon?' },
        { phrase: 'Could you unpack what you meant by…?', register: 'neutral (Graceful curiosity inviting helpful concrete examples calmly.)', example: 'Could you unpack what you meant by "flexible milestone pacing"?' },
        { phrase: 'If I follow correctly, you’re suggesting…', register: 'neutral (Polite active listening check ensuring teammates stay on one page.)', example: 'If I follow correctly, you’re suggesting adding audio tags ahead.' },
      ],
      advanced: [
        { phrase: 'To clarify for the avoidance of any ambiguity…', register: 'formal (Crisp legal/administrative precision resolving subtle edge terms cleanly.)', example: 'To clarify for the avoidance of ambiguity, offline licenses require no account.' },
        { phrase: 'Perhaps I phrased that slightly imprecisely earlier.', register: 'formal (Dignified speaker accountability owning blurry wording gracefully.)', example: 'Perhaps I phrased that imprecisely—I meant median rather than total cost.' },
        { phrase: 'Are we defining that criterion narrowly or broadly?', register: 'formal (Sharp seminar calibration probing scope before long debates wander.)', example: 'Are we defining rural accessibility purely by bus distance or signal speed too?' },
      ],
    },
    miniDialogue: [
      { speaker: 'Tuấn', line: 'Sorry—could you explain "separable" slightly more simply? Do you mean words split?' },
      { speaker: 'Châu', line: 'Yes! Just to confirm clearly: pronouncing "pick it up" puts "it" smoothly between both parts.' },
      { speaker: 'Tuấn', line: 'To verify without ambiguity: nouns like "the cup" sit happily either side, whereas pronouns sit strictly mid-phrase!' },
    ],
  },
  {
    id: 'func-signposting-presentations',
    communicativeFunction: 'Signposting Presentations & Structuring Flow',
    cefrRange: ['B1', 'C2'],
    overview: 'Guide listeners effortlessly smoothly across slides without clunky monotonous lists.',
    tiers: {
      basic: [
        { phrase: 'First, let’s look quickly at…', register: 'neutral (Clean welcoming starting anchor guiding eye focus calmly.)', example: 'First, let’s look quickly at why everyday collocations beat lone nouns.' },
        { phrase: 'Next, I’d like to highlight…', register: 'neutral (Steady clear visual step moving cleanly onto slide two.)', example: 'Next, I’d like to highlight three real Vietnamese learner traps.' },
        { phrase: 'Finally, let’s wrap up with…', register: 'neutral (Signaling cozy tidy clear final wrap-up calmly.)', example: 'Finally, let’s wrap up with a cheerful two-minute cafe roleplay.' },
      ],
      intermediate: [
        { phrase: 'Turning now to the practical trade-offs…', register: 'neutral (Polished smooth hinge gliding naturally into balanced evaluation.)', example: 'Turning now to rural signal limits, offline bundles save mobile plans.' },
        { phrase: 'Let’s pause briefly here to examine…', register: 'neutral (Intentional pacing signal drawing calm deep attention to charts.)', example: 'Let’s pause briefly here to compare pre-and-post retention scores.' },
        { phrase: 'This brings me straight to my central observation.', register: 'neutral (Bridges concrete examples crisply straight to core takeaway!)', example: 'That cooking mix-up brings me straight to my central point on tone.' },
      ],
      advanced: [
        { phrase: 'Having established the context, let us scrutinize…', register: 'formal (Clean elevated keynote transition advancing smoothly to analysis.)', example: 'Having established demographic pressures, let us scrutinize coastal rail costs.' },
        { phrase: 'Before proceeding, one structural caveat warrants emphasis.', register: 'formal (Demonstrates intellectual command protecting careful thesis nuance.)', example: 'Before proceeding, one sampling caveat warrants brief explicit emphasis.' },
        { phrase: 'By way of synthesis, three durable insights endure.', register: 'formal (Memorable poised executive conclusion uniting loose threads cleanly.)', example: 'By way of synthesis, clarity, spacing, and real audio consistently win.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Presenter', line: 'First, let’s look quickly at why "open the light" confuses English hosts.' },
      { speaker: 'Presenter', line: 'Turning now to the fix: pairing light verbs beside visual switches sticks instantaneously.' },
      { speaker: 'Presenter', line: 'By way of synthesis, contextual contrastive warnings consistently cut transfer slips in half.' },
    ],
  },
  {
    id: 'func-stalling-buying-time',
    communicativeFunction: 'Stalling Naturally & Buying Thinking Time',
    cefrRange: ['A2', 'C1'],
    overview: 'Replace tense frozen *"errr… umm…"* dead silences with warm natural English thinking fillers!',
    tiers: {
      basic: [
        { phrase: 'Let me think for just a second…', register: 'spoken (Honest calm pause keeping listener patience happily warm.)', example: 'Let me think for just a second—the ceramic street sits past the bridge.' },
        { phrase: 'That’s a lovely interesting question.', register: 'neutral (Warm appreciative breathing beat gaining two thoughtful seconds smoothly.)', example: 'That’s a lovely interesting question regarding hometown autumn festivals!' },
        { phrase: 'How can I say this clearly…', register: 'spoken (Normal natural native-like self-editing signal while framing thoughts.)', example: 'How can I say this clearly—our village river flows gentler past June.' },
      ],
      intermediate: [
        { phrase: 'I haven’t looked at it from that angle before, actually.', register: 'neutral (High-scoring IELTS Speaking Part 3 candor buying calm thinking room!)', example: 'I haven’t examined urban libraries from an acoustic angle before—let me reflect.' },
        { phrase: 'Well, it really depends on what context you mean.', register: 'neutral (Smart nuanced opener splitting broad tough questions comfortably cleanly.)', example: 'Well, whether automation helps crafts really depends on tool stewardship.' },
        { phrase: 'Let me gather my thoughts briefly on that.', register: 'neutral (Poised confident executive pause free of flustered rushing.)', example: 'Let me gather my thoughts briefly comparing winter and spring harvest tides.' },
      ],
      advanced: [
        { phrase: 'At first glance it appears simple, yet several layers emerge.', register: 'formal (Instant fluent IELTS Part 3 / panel opener framing rich multi-part answers!)', example: 'At first glance bus fares seem simple, yet equity and emission trade-offs emerge.' },
        { phrase: 'Off the cuff, two distinct considerations stand out immediately.', register: 'formal (Buys structural poise numbering crisp organized spoken paragraphs!)', example: 'Off the cuff, durability and easy local bicycle repair stand out first.' },
        { phrase: 'While nuanced evidence remains mixed, one pattern strikes me.', register: 'formal (Seamless scholarly balancing bridge letting clear arguments unfold evenly.)', example: 'While survey findings vary subtly, steady habit simplicity consistently strikes me.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Examiner', line: 'Why do regional craft dialects carry enduring community warmth?' },
      { speaker: 'Candidate', line: 'That’s an intriguing question—I haven’t considered vocal cadence from that perspective before.' },
      { speaker: 'Candidate', line: 'At first glance accent seems aesthetic, yet two deeper cultural anchors stand out right away.' },
    ],
  },
  {
    id: 'func-apologizing-making-amends',
    communicativeFunction: 'Apologizing & Making Sincere Amends',
    cefrRange: ['A1', 'C1'],
    overview: 'Move gracefully past defensive excuses onto dignified kind apologies paired straightaway with concrete fixes.',
    tiers: {
      basic: [
        { phrase: 'I’m terribly sorry about the mix-up.', register: 'neutral (Clear genuine regret appropriate immediately around shops or homes.)', example: 'I’m terribly sorry about handing the salty tart bag twice!' },
        { phrase: 'Wait—that slip sits entirely on me.', register: 'spoken (Honest straightforward accountability removing blame friction instantly.)', example: 'Wait—forgetting extra chopsticks sits completely on me; grabbing spares now!' },
        { phrase: 'Let me fix that smoothly right away.', register: 'neutral (Immediate solution pivot reassuring frustrated waiting guests kindly.)', example: 'Let me swap cool lukewarm soup bowls smoothly right away!' },
      ],
      intermediate: [
        { phrase: 'Please accept my sincere apologies for holding everyone up.', register: 'neutral (Warm courteous apology honoring teammates’ valuable morning time.)', example: 'Please accept my sincere apologies for delaying our dawn ferry sync.' },
        { phrase: 'I completely overlooked checking that detail—my fault entirely.', register: 'neutral (Dignified transparent honesty earning swift partner forgiveness.)', example: 'I completely overlooked checking coastal wind gusts yesterday—my fault.' },
        { phrase: 'To make up for the wait, please let me cover…', register: 'neutral (Tangible thoughtful restorative gesture rebuilding warm hospitality fast.)', example: 'To make up for Friday’s late printout, let me bring warm scones tomorrow.' },
      ],
      advanced: [
        { phrase: 'We take full responsibility for any inconvenience caused unintentionally.', register: 'formal (Professional institutional accountability zero dodgy *"if anyone felt upset"* phrasing!)', example: 'Our guild takes full responsibility for Tuesday’s misprinted market map times.' },
        { phrase: 'We’ve already implemented safeguard checks preventing any recurrence.', register: 'formal (Gold-standard engineering/management close turning errors straight into structural improvement.)', example: 'Beyond replacing damp parcels, we’ve implemented dual seal checks preventing recurrence.' },
        { phrase: 'Your patience while we rectify this oversight is genuinely appreciated.', register: 'formal (Gracious respectful dignity honoring loyal users past temporary errors.)', example: 'Your patience while we verify fresh index links today is deeply appreciated.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Customer', line: 'Excuse me, our iced lotus tea tray missed extra sesame crackers!' },
      { speaker: 'Host', line: 'I completely overlooked packing the crisp tray—my fault entirely! To make up for that wait, fresh mango tarts are on us.' },
      { speaker: 'Manager', line: 'We take full responsibility and have already added calm tray double-checks preventing any recurrence.' },
    ],
  },
  {
    id: 'func-polite-requests',
    communicativeFunction: 'Making Polite & Graduated Requests',
    cefrRange: ['A1', 'C1'],
    overview: 'Adjust indirectness gracefully upward respecting busy strangers vs cozy close kitchen siblings calmly.',
    tiers: {
      basic: [
        { phrase: 'Could you please pass the ginger jar?', register: 'neutral (Essential warm baseline table request beating blunt *"Give me!"*.)', example: 'Could you please pass the warm honey ginger jar across?' },
        { phrase: 'Would you mind repeating that name cleanly?', register: 'neutral (Polite gentle question softening stranger inquiries comfortably.)', example: 'Would you mind repeating the museum street name calmly once?' },
        { phrase: 'Could I possibly borrow a spare pen?', register: 'neutral (Adding *"possibly"* wraps tiny classroom favors warmly in courtesy.)', example: 'Could I possibly borrow one blue ink pen filling transit passes?' },
      ],
      intermediate: [
        { phrase: 'I was wondering if you’d have five spare minutes to…', register: 'neutral (Past-tense softening signaling low pressure honoring busy hosts’ clocks.)', example: 'I was wondering if you’d have five spare minutes checking my cover draft.' },
        { phrase: 'Whenever convenient, could you kindly glance over…', register: 'neutral (Respects async partner bandwidth removing false frantic panic.)', example: 'Whenever convenient Thursday afternoon, could you kindly glance over Section Two?' },
        { phrase: 'Would it be too much trouble to swap seats?', register: 'spoken (Thoughtful warm considerate request aboard noisy trains or flights.)', example: 'Would it be too much trouble swapping sunny aisle seats beside grandmother?' },
      ],
      advanced: [
        { phrase: 'I’d be immensely grateful if you could spare insight regarding…', register: 'formal (Dignified respectful outreach messaging senior mentors or curators cleanly.)', example: 'I’d be immensely grateful if you could clarify archival permission guidelines.' },
        { phrase: 'Might I ask a brief favor concerning schedule flexibility?', register: 'formal (Elevated courteous modal *MIGHT* framing sensitive delicate exceptions softly.)', example: 'Might I gently ask whether late monsoon ferries allow brief check-in grace?' },
        { phrase: 'Should capacity permit, would you consider reviewing…', register: 'formal (High-polish formal deference respecting busy independent committee chairs.)', example: 'Should committee capacity permit, would you consider reviewing two appended appendices?' },
      ],
    },
    miniDialogue: [
      { speaker: 'Student', line: 'Excuse me, could you please check whether this bus stops near West Lake?' },
      { speaker: 'Tourist', line: 'I was wondering if you’d have a quick second pointing the walking exit on this folded map.' },
      { speaker: 'Scholar', line: 'Should your afternoon capacity permit, I’d be immensely grateful for guidance on historic kiln records.' },
    ],
  },
  {
    id: 'func-delivering-bad-news',
    communicativeFunction: 'Delivering Difficult Updates Softly',
    cefrRange: ['B1', 'C2'],
    overview: 'Combine honest directness alongside kind buffer empathy protecting dignity when plans shift.',
    tiers: {
      basic: [
        { phrase: 'I’m afraid we ran smoothly out of cinnamon rolls today.', register: 'neutral (Soft phrase *"I’m afraid"* cushions small shop disappointments kindly.)', example: 'I’m afraid morning sesame rolls sold out ten minutes ago!' },
        { phrase: 'Unfortunately, stormy swells pushed Thursday’s boat trip back.', register: 'neutral (Sets external uncontrollable facts upfront reducing blame friction.)', example: 'Unfortunately, high surf postponed afternoon harbor kayaking till calm Sunday.' },
        { phrase: 'The tricky news is… yet the hopeful news is…', register: 'spoken (Immediately balances letdowns warmly alongside realistic backup options!)', example: 'The tricky news is rain closed roof terraces, yet sunlit indoor teas await!' },
      ],
      intermediate: [
        { phrase: 'I wish I brought better holiday weather news, yet…', register: 'neutral (Genuine empathetic sharing standing shoulder-to-shoulder beside guests.)', example: 'I wish I brought clear sky forecasts—let’s pack cozy lanterns indoors instead.' },
        { phrase: 'Regrettably, current safety rules prevent accommodating that request.', register: 'formal (Firm yet serene boundary pointing neutrally to shared safety criteria.)', example: 'Regrettably, fragile wooden floor load restrictions cap balcony groups at twelve.' },
        { phrase: 'Though this delay feels disappointing right now…', register: 'neutral (Validates natural emotional sting first cleanly ahead of solutions.)', example: 'Though pushing fair dates hurts short-term sales, crisp sunny sunbeams Sunday boost crowds.' },
      ],
      advanced: [
        { phrase: 'It falls softly upon me to convey a challenging scheduling shift.', register: 'formal (Measured composed poise opening serious organizational briefings respectfully.)', example: 'It falls to me calmly to convey an unavoidable winter workshop reschedule.' },
        { phrase: 'After exhausting every realistic workaround, we must conclude…', register: 'formal (Demonstrates visible exhaustive genuine care ahead before closing options.)', example: 'After testing three coastal routes, we must suspend wet cliff trails cleanly.' },
        { phrase: 'Let us focus constructively upon insulating everyone most impacted.', register: 'formal (Immediate humane ethical pivot turning hard news swiftly toward protection!)', example: 'Rather than dwelling endlessly on lost timber boats, let’s protect crew wages first.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Staff', line: 'I’m afraid heavy bay rain paused morning kayak crossings safely till noon.' },
      { speaker: 'Guide', line: 'Though this wait feels frustrating right now, warm spiced pancakes and folklore films await upstairs!' },
      { speaker: 'Lead', line: 'After checking coastal buoys continuously, let’s focus cleanly on keeping every morning rider cozy and safe.' },
    ],
  },
  {
    id: 'func-negotiating-compromising',
    communicativeFunction: 'Negotiating & Reaching Win-Win Compromises',
    cefrRange: ['B1', 'C2'],
    overview: 'Move past zero-sum stubborn tugs into curious collaborative trades uncovering mutual gains.',
    tiers: {
      basic: [
        { phrase: 'What if we try splitting it evenly fifty-fifty?', register: 'neutral (Simple clean intuitive fairness dividing duties or café bills amicably.)', example: 'What if we handle cooking mornings cleanly and clean bowls evenings fifty-fifty?' },
        { phrase: 'Suppose we test option A first for one quiet week?', register: 'neutral (Reversible low-stakes mini-trial unlocking frozen stalled arguments effortlessly!)', example: 'Suppose we keep gentle six-o’clock open hours one week checking real turnout?' },
        { phrase: 'If I handle cleaning shelves, could you handle invoices?', register: 'neutral (Practical natural specialization play honoring distinct personal strengths cleanly!)', example: 'If you tune guitar mics calmly, I’ll sort warm welcome tea cups cheerfully.' },
      ],
      intermediate: [
        { phrase: 'Could we meet calmly halfway prioritizing both needs?', register: 'neutral (Balanced mutual concession respecting legitimate priorities cleanly across sides.)', example: 'Could we meet halfway: open quiet silent desks till noon, chat hubs afterward?' },
        { phrase: 'What matters most non-negotiably on your end here?', register: 'neutral (Intelligent diagnostic question exposing hidden easy flexible trades!)', example: 'Between faster Tuesday arrival and sturdy wooden boxes, what matters most on your end?' },
        { phrase: 'Assuming cost fairness holds, we’re delighted accommodating Monday delivery.', register: 'business (Constructive conditional framing linking clear clear wins smoothly together!)', example: 'Provided cardboard returns recycle cleanly, we gladly absorb local truck fuel.' },
      ],
      advanced: [
        { phrase: 'How might we expand value collaboratively rather than slicing scarce pies?', register: 'formal (C1 principled win-win negotiation elevating talks from scarcity onto invention!)', example: 'Joint evening festival markets draw shared crowds benefiting adjacent bookstores and bakeries.' },
        { phrase: 'We’re willing to concede pricing flexibility in exchange for predictable lead times.', register: 'formal (Sharp crystal-clear balanced trade anchoring transparent partnership reciprocity cleanly.)', example: 'Co-op growers offer seasonal wholesale stability in exchange for quarterly forecast commitments.' },
        { phrase: 'Let’s bracket the sticking clause provisionally so wider momentum clears cleanly.', register: 'formal (Executive deadlock breaker keeping multi-item progress advancing harmoniously onward!)', example: 'Let’s provisionally bracket lighting fixtures cleanly clearing safety carpentry permits today.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Seller', line: 'What if we bundle fresh lemongrass soap beside large tea bags peacefully?' },
      { speaker: 'Buyer', line: 'Meeting halfway around steady monthly pickups would genuinely help family budgets cleanly!' },
      { speaker: 'Co-op', line: 'We gladly extend multi-month price stability in exchange for predictable fortnightly tin returns.' },
    ],
  },
  {
    id: 'func-evaluating-pros-cons',
    communicativeFunction: 'Weighing Pros, Cons & Nuance (IELTS / Essay Focus)',
    cefrRange: ['B1', 'C2'],
    overview: 'Deliver cohesive mature multi-sided evaluations avoiding choppy *"First advantage… Second disadvantage…"* crutches.',
    tiers: {
      basic: [
        { phrase: 'On the positive side… yet on the downside…', register: 'neutral (Clear balanced friendly A2–B1 weigh-up organizing oral comparisons simply.)', example: 'Biking saves taxi pennies; on the downside, sticky rain demands dry capes.' },
        { phrase: 'One major bright upside involves…', register: 'neutral (Highlights main core strength cleanly right upfront.)', example: 'One clear upside of modular lessons lies inside relaxed five-minute daily wins.' },
        { phrase: 'Still, a noticeable drawback persists.', register: 'neutral (Smooth gentle transition acknowledging honest minor costs fairly.)', example: 'Still, overly brief summaries risk omitting subtle cultural register nuance.' },
      ],
      intermediate: [
        { phrase: 'Weighing immediate savings against long-term durability…', register: 'neutral (Comparative balancing act central to Band 7+ essays and product picks.)', example: 'Weighing fast cheap plastic bins against sturdy bamboo baskets favors lasting craft.' },
        { phrase: 'That benefit cuts two distinct ways depending upon habits.', register: 'neutral (Smart dynamic nuance proving thoughtful awareness beyond rigid stereotypes.)', example: 'Smartphone translations cut two ways depending whether learners verify context afterward.' },
        { phrase: 'Granted, fast growth creates noise; nevertheless, civic gains outweigh costs.', register: 'neutral (Concessive *"Granted… nevertheless…"* elevates writing immediately upward!)', example: 'Granted, solar roadworks pause narrow mornings; nevertheless cleaner quiet years justify wait.' },
      ],
      advanced: [
        { phrase: 'Upon closer scrutiny, the short-term convenience proves offset by…', register: 'formal (Sophisticated C1 critical rebuttal exposing hidden deferred environmental costs!)', example: 'Upon closer scrutiny, cheap disposable cups prove offset by rising landfill burdens.' },
        { phrase: 'The undeniable appeal must be balanced carefully against systemic risks.', register: 'formal (Academic C2 synthesis prose ideal for technology, urbanism, and policy essays.)', example: 'Instant automated scoring appeal must balance calmly against subtle human creativity checks.' },
        { phrase: 'Ultimately, net long-term social welfare tilts decisively in favor of…', register: 'formal (Authoritative poised conclusion weighting competing factors crisply cleanly!)', example: 'Ultimately, net regional wellbeing tilts decisively favoring quiet green neighborhood transit.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Student A', line: 'Online dictionaries prove wonderfully fast; on the downside, bright screens tire sleepy eyes.' },
      { speaker: 'Student B', line: 'Granted screen glow strains evenings, nevertheless offline calm audio outweighs small compromises!' },
      { speaker: 'Reviewer', line: 'Upon balanced scrutiny, thoughtful low-contrast reading typography tilts welfare firmly toward digital access.' },
    ],
  },
  {
    id: 'func-introducing-evidence',
    communicativeFunction: 'Introducing Evidence, Data & Concrete Illustrations',
    cefrRange: ['B1', 'C2'],
    overview: 'Anchor abstract claims vividly in clean trustworthy observations rather than floating vague generalities.',
    tiers: {
      basic: [
        { phrase: 'For instance, look right at how…', register: 'neutral (Warm engaging conversational bridge turning claims vivid immediately.)', example: 'Simple tweaks boost scores—for instance, checking preposition charts weekly.' },
        { phrase: 'According to neighborhood survey logs…', register: 'neutral (Honest clean source attribution separating guesses smoothly past real data.)', example: 'According to Tuesday attendance slips, early breakfast reading doubled!' },
        { phrase: 'A vivid example shows…', register: 'neutral (Everyday concrete grounding keeping listeners engaged happily.)', example: 'A vivid neighborhood example shows lantern parks lifting quiet evening commerce.' },
      ],
      intermediate: [
        { phrase: 'This tendency is clearly reflected in regional numbers showing…', register: 'formal (Seamless Task 1 & 2 bridge weaving crisp graph trends straight inside prose.)', example: 'Growing outdoor enthusiasm stands reflected nicely in double trail bike rentals.' },
        { phrase: 'Coastal observatory buoys illustrate this pattern strikingly cleanly.', register: 'neutral (Grounded authoritative evidence verb elevating beyond endless *"shows that"*!)', example: 'Five-year mangrove nurseries illustrate coastal flood resilience strikingly well.' },
        { phrase: 'Case studies from similar farming provinces reinforce that observation.', register: 'formal (Comparative generalization grounding arguments calmly across broader territory.)', example: 'Seed-sharing guilds in neighboring valleys warmly reinforce that hopeful observation.' },
      ],
      advanced: [
        { phrase: 'Empirically, longitudinal tracking lends compelling weight to…', register: 'formal (Scholarly evidence lead-in celebrating sustained multi-year data carefully.)', example: 'Empirically, five-year reading cohorts lend compelling weight to daily aloud habit efficacy.' },
        { phrase: 'Crucially, disaggregated figures unmask a hidden divergence beneath averages.', register: 'formal (High-band analytical precision catching subtle subgroup trends disguised by rough averages!)', example: 'Disaggregated rural school statistics unmask sharp signal splits hidden behind capital averages.' },
        { phrase: 'Corroborating testimony from practitioners on the ground underscores…', register: 'formal (Synthesizing both quantitative gauges AND real lived human fieldwork cleanly!)', example: 'Corroborating insights from rural midwives underscore simple warm waterproof clinic boots.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Analyst', line: 'Tiny timing nudges shift habits—for instance, Tuesday morning emails lifted reading check-ins.' },
      { speaker: 'Lead', line: 'That helpful tendency stands reflected cleanly in twenty percent higher six-week streaks.' },
      { speaker: 'Author', line: 'Crucially, disaggregated commuter breakdowns demonstrate rural evening buses drove nearly every gain.' },
    ],
  },
  {
    id: 'func-offering-help',
    communicativeFunction: 'Offering Help & Stepping In Gracefully',
    cefrRange: ['A1', 'C1'],
    overview: 'Volunteer helpful warmth tactfully making tired teammates comfortable accepting light support cleanly zero guilt.',
    tiers: {
      basic: [
        { phrase: 'Can I give you a hand with those crates?', register: 'spoken (Instant warm natural street/porch neighborliness!)', example: 'Can I give you a hand lugging fresh pomelo crates upstairs?' },
        { phrase: 'Let me grab that heavy door open cleanly for you.', register: 'spoken (Active cheerful kindness requiring zero lengthy debating!)', example: 'Hold tight—let me push that wide timber gate comfortably open right here.' },
        { phrase: 'Feel completely welcome asking anytime anything blurs!', register: 'neutral (Low-pressure reassuring open door empowering quiet timid newcomers.)', example: 'Feel completely free asking anytime weird tricky prepositions pop up!' },
      ],
      intermediate: [
        { phrase: 'Would it take weight off if I double-checked Appendix B?', register: 'neutral (Specific concrete help offer beating vague polite *"Let me know if you need anything"*!)', example: 'Would it lighten Friday’s load nicely if I audited spelling in Batch Two?' },
        { phrase: 'Happily spare two minutes pairing eyes over your sound check?', register: 'spoken (Warm peer generosity building cozy rehearsal confidence calmly.)', example: 'Happy to listen two quick test minutes smoothing microphone volume cleanly ahead!' },
        { phrase: 'Please don’t hesitate taking me cleanly up on coffee backup.', register: 'neutral (Gracious persistence helping proud polite pals accept sincere kindness warmly.)', example: 'Seriously please don’t hesitate letting me cover morning bus check-ins once.' },
      ],
      advanced: [
        { phrase: 'Should your workload crest unexpectedly, feel completely entitled to delegate cleanly.', register: 'formal (Structural leadership safety net honoring wellbeing smoothly over heroics!)', example: 'Should grading volume crest during finals, please freely redistribute writing drafts to fellows.' },
        { phrase: 'Consider those verification scans quietly off your desk cleanly right now.', register: 'neutral (Reassuring decisive calm support relieving anxious stressed partners instantaneously.)', example: 'Consider all bibliography formatting safely handled—focus purely smoothly onward writing!' },
        { phrase: 'I’d feel genuinely honored helping steward this neighborhood transition forward.', register: 'formal (Warm dignified community citizenship volunteering deep sustained stewardship.)', example: 'I’d feel deeply honored assisting library digitization smoothly across autumn.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Minh', line: 'Can I give you a quick warm hand stacking those heavy dictionary cartons upstairs?' },
      { speaker: 'Hòa', line: 'Oh thank you! Honestly, would it lighten work cleanly if you proofread file IDs tomorrow?' },
      { speaker: 'Minh', line: 'Consider every ID verification scan safely off your desk completely—focus smoothly onward writing guides!' },
    ],
  },
  {
    id: 'func-empathy-condolence',
    communicativeFunction: 'Expressing Sincere Empathy & Encouragement',
    cefrRange: ['A2', 'C2'],
    overview: 'Validate human tiredness or setbacks tenderly gently skipping shallow fake silver-lining clichés!',
    tiers: {
      basic: [
        { phrase: 'I’m so sorry hearing you’re feeling worn out today.', register: 'neutral (Gentle pure compassionate presence welcoming weary friends warmly.)', example: 'I’m really sorry hearing fever kept you awake most of stormy Tuesday.' },
        { phrase: 'That must feel genuinely frustrating right now.', register: 'neutral (Validates natural emotional tiredness instead of minimizing calmly.)', example: 'Missing the final return train by two minutes sounds genuinely exhausting.' },
        { phrase: 'Take gentle restful hours—we’ve cleanly got your bench covered!', register: 'spoken (Compassionate solidarity removing anxious guilty rush immediately.)', example: 'Please rest calmly tonight sipping warm ginger tea—we smoothly handled shifts!' },
      ],
      intermediate: [
        { phrase: 'Anyone stepping into that tough spot would naturally feel rattled.', register: 'neutral (Normalizes understandable wobble lifting isolating self-blame smoothly away.)', example: 'Anyone reading rapid regional news live would naturally blink once!' },
        { phrase: 'Please be gentle with yourself celebrating small quiet strides today.', register: 'neutral (Kind coaching counterpoint calming harsh anxious perfectionist inner chatter.)', example: 'Celebrate reading three brave pages smoothly today—please be patient with steady growth!' },
        { phrase: 'Wishing calm peaceful breathing comfort reaching your family softly.', register: 'neutral (Respectful tender warmth suitable carefully across heavy family illnesses.)', example: 'Sending quiet supportive warmth toward grandfather comfortably recovering smoothly downtown.' },
      ],
      advanced: [
        { phrase: 'Words seldom capture moments like these, yet please know you stand warmly supported.', register: 'formal (Deep dignified tenderness honoring sincere quiet human sorrow gracefully without trite platitudes.)', example: 'Though clumsy phrases barely match losing an elder teacher, our whole town honors her gracefully.' },
        { phrase: 'Temporary plateaus frequently disguise quiet foundational neural consolidation happening unseen.', register: 'formal (Warm scientifically grounded encouragement turning frustrating flat study weeks hopeful cleanly.)', example: 'Quiet temporary plateau phases often disguise deep foundational memory reorganization below.' },
        { phrase: 'We stand completely shoulder-to-shoulder beside you through however long smooth healing needs.', register: 'formal (Unwavering steadfast ethical solidarity offering patient unhurried loyalty calmly.)', example: 'Your guild stands quietly shoulder-to-shoulder backing calm unhurried neighborhood flood recovery cleanly.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Hưng', line: 'I tripped over two simple prepositions mid-mock exam today—feeling quite flattened.' },
      { speaker: 'Lan', line: 'That feels totally discouraging right now, and honestly anyone under clock tension would wobble once! Be patient celebrating fluent stretches too.' },
      { speaker: 'Mentor', line: 'Temporary testing blips rarely reflect deep calm neural consolidation unfolding steadily beneath—we stand beside your steady growth.' },
    ],
  },
  {
    id: 'func-predicting-forecasting',
    communicativeFunction: 'Predicting Consequences & Projecting Scenarios',
    cefrRange: ['B1', 'C2'],
    overview: 'Project calm reasoned "what if" pathways smoothly past shaky guesses matching IELTS Task 1 & 2 accuracy.',
    tiers: {
      basic: [
        { phrase: 'Looking ahead, it’s very likely that…', register: 'neutral (Clean everyday future outlook framing grounded forecasts plainly.)', example: 'Looking ahead, crisp solar reading booths will draw sunny weekend crowds.' },
        { phrase: 'If habits continue smoothly, expect steady gains.', register: 'neutral (Simple conditional forecast tying tiny daily practices nicely onward.)', example: 'If gentle bedtime listening keeps smiling onward, comfort climbs noticeably by autumn.' },
        { phrase: 'Chances look bright that…', register: 'spoken (Warm optimistic prediction pairing well with sunny upcoming weekends.)', example: 'Checking mild breeze clouds tonight, chances look bright for clear morning kite flying!' },
      ],
      intermediate: [
        { phrase: 'Over the coming decade, adoption looks projected steadily upward.', register: 'formal (Exact clean IELTS Task 1 Future Projection graph language!)', example: 'Over the coming decade, electric urban ferry boarding appears projected steadily upward.' },
        { phrase: 'Without preventative drainage work now, flood vulnerability risks widening.', register: 'formal (Responsible constructive warning tracing clear if-not causal chains safely.)', example: 'Unless narrow brick culverts clear early, autumn storm puddles risk expanding across lanes.' },
        { phrase: 'All early pilot indicators point briskly toward resilient long-term growth.', register: 'neutral (Bridges modest early wins calmly toward confident optimistic horizon views cleanly.)', example: 'Healthy student streak logs smoothly point warmly toward durable fluent reading culture.' },
      ],
      advanced: [
        { phrase: 'Should present compounding momentum hold, it stands entirely plausible that…', register: 'formal (Elevated conditional forecast phrasing (*inverted SHOULD*) elevating C1 prose effortlessly!)', example: 'Should coastal conservation rebates persist cleanly, seagrass meadows stand plausibly to rebound briskly.' },
        { phrase: 'Barring unforeseen climatic disruptions, baseline equilibrium should stabilize cleanly.', register: 'formal (Precision cautious forecasting phrase honoring real-world weather uncertainty.)', example: 'Barring severe early typhoons, local rice market supplies look set steadily to stabilize cleanly.' },
        { phrase: 'Longer-term structural knock-on ripples will likely extend substantially past initial estimates.', register: 'formal (Forward systems thinking framing secondary societal shifts clearly calmly.)', example: 'Upgraded quiet community broadband will ripple outward substantially elevating rural entrepreneurship long past schools.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Planner A', line: 'If families keep using bamboo refill jars weekly, alley plastic piles will drop!' },
      { speaker: 'Planner B', line: 'Indeed—early pilot figures point strongly toward sixty percent cleaner sorting by June.' },
      { speaker: 'Analyst', line: 'Should present municipal momentum hold, structural knock-on ripples will likely lower drainage clogs for years onward.' },
    ],
  },
  {
    id: 'func-summarizing-synthesizing',
    communicativeFunction: 'Summarizing & Synthesizing Complex Threads',
    cefrRange: ['B1', 'C2'],
    overview: 'Distill sprawling forty-minute team conversations smoothly down into clear crisp unforgettable three-bullet essence cleanly!',
    tiers: {
      basic: [
        { phrase: 'To sum up our main afternoon takeaways…', register: 'neutral (Friendly approachable closing phrase setting neat bullet points clearly ahead.)', example: 'To sum up cleanly: Tuesday checks files, Friday brings celebratory warm tea!' },
        { phrase: 'Put simply, three bright priorities lead onward.', register: 'neutral (Cuts dizzy technical buzzwords cleanly back down onto simple memorable steps.)', example: 'Put simply, clear voice speed plus tidy examples unlock fluent comprehension!' },
        { phrase: 'So overall, everything comes smoothly down to…', register: 'spoken (Natural warm concluding umbrella tying stray points cleanly homeward.)', example: 'Overall, joyful consistent fluency comes gently down to tiny steady daily steps.' },
      ],
      intermediate: [
        { phrase: 'Drawing these overlapping threads smoothly together…', register: 'neutral (Graceful collaborative wrap uniting diverse quiet classmates’ contributions equitably cleanly.)', example: 'Drawing everyone’s brilliant festival notes together, lantern walks open bright at six!' },
        { phrase: 'If I could distill forty minutes cleanly into two essential rules…', register: 'spoken (Crisp high-impact wrap preserving busy listeners’ fresh recall immediately cleanly.)', example: 'Distilling our safety workshop into two crisp rules: buckle dry straps and check wind vanes!' },
        { phrase: 'The overarching takeaway emerging today underscores…', register: 'formal (Elevated academic clarity linking concrete chats onward smoothly cleanly.)', example: 'The overarching takeaway today unmistakably underscores regular low-pressure aloud reading.' },
      ],
      advanced: [
        { phrase: 'Synthesizing quantitative metrics alongside qualitative feedback yields clear conviction.', register: 'formal (Polished executive & academic conclusion merging stats smoothly with real user stories cleanly.)', example: 'Synthesizing sharp quiz gains alongside beaming audio feedback proves bilingual contrasts excel.' },
        { phrase: 'Stripping away peripheral administrative friction leaves one core imperative intact.', register: 'formal (Masterful strategic focus cleanly slicing away distracting minor noise nicely upfront.)', example: 'Stripping aside decorative clutter leaves learners craving effortless instant spoken clarity cleanly.' },
        { phrase: 'Taken holistically, these developments reinforce an unambiguous durable principle.', register: 'formal (Poised scholarly closing cadence linking broad evidence smoothly permanently ahead.)', example: 'Taken holistically, every regional archive reinforces patience above hurried shortcuts cleanly.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Notetaker', line: 'So overall, we agree on shorter clean flashcards plus cheerful audio hints!' },
      { speaker: 'Lead', line: 'Drawing those helpful thoughts together, clear L1 contrast traps top our priority board.' },
      { speaker: 'Director', line: 'Taken holistically, user feedback and retention telemetry confirm concise contextual clarity wins effortlessly.' },
    ],
  },
  {
    id: 'func-constructive-feedback',
    communicativeFunction: 'Giving Constructive & Growth-Oriented Feedback',
    cefrRange: ['B1', 'C2'],
    overview: 'Sharpen teammate essays and pronunciation gracefully protecting fragile confidence inspiring excited proud revisions cleanly!',
    tiers: {
      basic: [
        { phrase: 'I really loved how smoothly you started… next time try…', register: 'neutral (Warm reassuring balance pairing honest specific praise first beside one clear step!)', example: 'I loved your clear sunny café opening—next round try smiling slightly slower on endings!' },
        { phrase: 'One small tweak could make line three sparkle brighter.', register: 'spoken (Kind playful framing treating editing warmly like gentle woodworking polish!)', example: 'One small verb upgrade could make sentence three sparkle immediately crisper.' },
        { phrase: 'Watch carefully on tricky tiny word pairs like…', register: 'neutral (Neutral kind spotlight guarding tiny common mistakes minus sharp scolding.)', example: 'Watch gently checking common prepositions like "interested IN" alongside clear examples!' },
      ],
      intermediate: [
        { phrase: 'Your overall structure flows nicely; refining cohesion here lifts it upward.', register: 'neutral (Professional clear tutoring note pinpointing exact actionable high-leverage edits.)', example: 'Paragraph arguments shine clear; smoothing transition links makes logic effortless!' },
        { phrase: 'Have you considered tightening these two phrases cleanly into one?', register: 'neutral (Collaborative inviting question empowering writers owning proud crisp polish smoothly.)', example: 'Have you considered pairing both statistics crisply inside one dynamic comparison sentence?' },
        { phrase: 'Right where readers crave deeper clarity, one concrete example works wonders.', register: 'neutral (Emphasizes friendly reader delight guiding edits empathetically smoothly cleanly.)', example: 'Right after introducing collocations, adding one relatable Vietnamese contrast illuminates instantly.' },
      ],
      advanced: [
        { phrase: 'While the underlying analytical thesis holds firm, tighter lexical precision will sharpen impact.', register: 'formal (High-band editorial mentorship distinguishing strong thinking past tiny surface phrasing bumps.)', example: 'Your climate policy thesis holds firm; swapping vague adjectives for exact verbs elevates authority.' },
        { phrase: 'A slight recalibration of formal register in Paragraph Two strengthens persuasion notably.', register: 'formal (Constructive nuanced register coaching ideal preparing IELTS Academic Task 2 cleanly!)', example: 'Shifting colloquial "tons of money" neatly into "substantial municipal investment" anchors tone cleanly.' },
        { phrase: 'I’d encourage amplifying your vivid authentic voice right inside concluding synthesis lines.', register: 'formal (Affirming inspiring scholarly mentoring unlocking brave confident writing voice freely!)', example: 'Amplify your original coastal perspective boldly across final paragraphs rather than reciting clichés.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Peer', line: 'Loved how lively your countryside market story felt! Watch checking past tenses in line two softly.' },
      { speaker: 'Coach', line: 'Your arc flows brilliantly cleanly; adding one sensory lemon aroma detail lifts imagery right off pages.' },
      { speaker: 'Editor', line: 'While conceptual clarity stands spotless, one subtle register refinement in the closing note maximizes persuasiveness cleanly.' },
    ],
  },
  {
    id: 'func-checking-understanding',
    communicativeFunction: 'Checking Shared Understanding Without Condescension',
    cefrRange: ['A2', 'C1'],
    overview: 'Verify instructions landed safely clearly replacing clumsy patronizing *"Did you understand?"* with collaborative ownership.',
    tiers: {
      basic: [
        { phrase: 'Did I explain that route cleanly enough?', register: 'neutral (Golden polite switch putting explanation clarity nicely on YOURSELF rather than quizzing listeners!)', example: 'Did I sketch those ferry tram steps clearly enough—or draw small landmarks fast?' },
        { phrase: 'Feel welcome pausing anytime anything feels fuzzy.', register: 'spoken (Encourages gentle interruptions warmly preventing silent snowballed confusion later.)', example: 'Shout warmly anytime odd IPA symbols glance confusingly mid-slide!' },
        { phrase: 'Which step still looks slightly tangled right now?', register: 'neutral (Specific helpful diagnostic question uncovering sticky points directly.)', example: 'Which prepositional verb rule still feels mildly hazy right after lunch?' },
      ],
      intermediate: [
        { phrase: 'Does that breakdown match calmly what your team pictured?', register: 'neutral (Equal respectful co-design check spotting unspoken expectation gaps effortlessly.)', example: 'Does Tuesday’s draft layout match nicely cleanly what neighborhood librarians pictured?' },
        { phrase: 'Before advancing forward, let’s align smoothly on next steps together.', register: 'business (Proactive professional huddle sparing hours cleaning silent later misunderstandings.)', example: 'Before dividing writing batches tonight, let’s confirm ID naming cleanly together.' },
        { phrase: 'Would walking through one real example clarify that rhythm better?', register: 'neutral (Practical generous offer shifting abstract jargon rapidly onto clear vivid reality!)', example: 'Would playing one live café order dialogue clarify intonation leaps cleanly right now?' },
      ],
      advanced: [
        { phrase: 'To confirm complete mutual alignment ahead of implementation…', register: 'formal (Crisp high-trust project engineering governance sign-off phrasing neatly upfront.)', example: 'To confirm full mutual alignment ahead of code commits, all checks require zero warnings.' },
        { phrase: 'Let’s double-check whether any edge assumptions diverge quietly across subgroups.', register: 'formal (Sophisticated collaborative QA phrasing teasing hidden blindspots gently into clear daylight.)', example: 'Let’s inspect early whether audio accent settings behave identically across tablet and phone browsers.' },
        { phrase: 'Have I addressed the heart of your concern sufficiently, or shall we probe deeper?', register: 'formal (Respectful attentive Q&A closing checking deep listener satisfaction authentically cleanly.)', example: 'Have I addressed mobile storage worries sufficiently, or would cache metrics reassure further?' },
      ],
    },
    miniDialogue: [
      { speaker: 'Tutor', line: 'Did I explain the "borrow vs lend" direction clearly enough—or let’s act it cleanly with pens?' },
      { speaker: 'Partner', line: 'Crystal clear now! Wait—does Thursday’s review schedule match comfortably what your school group pictured?' },
      { speaker: 'Lead', line: 'Perfect; before shipping checks, let’s verify quietly whether mobile screen widths diverge smoothly anywhere.' },
    ],
  },
  {
    id: 'func-de-escalating-conflict',
    communicativeFunction: 'De-escalating Tension & Cooling Heated Exchanges',
    cefrRange: ['B2', 'C2'],
    overview: 'Turn rising impatient friction gracefully smoothly downward restoring curious listening and calm respectful solutions cleanly.',
    tiers: {
      basic: [
        { phrase: 'Let’s pause take three deep breaths before settling details.', register: 'neutral (Instant calm physical temperature drop calming racing agitated tongues smoothly.)', example: 'Everyone worked late today—let’s take five gentle tea breaths first calmly.' },
        { phrase: 'Wait—we’re genuinely aiming toward the exact same good harvest!', register: 'spoken (Warm unifying reminder uniting quarreling partners instantly onto common ground.)', example: 'Hold on—both bakery stalls clearly want happy delighted festival guests first cleanly!' },
        { phrase: 'Help me clearly hear your genuine top worry right here.', register: 'neutral (Turns defensive arguing straight into gentle curious attentive listening cleanly.)', example: 'Pause—help me truly understand which timing delay hurts delivery trucks worst.' },
      ],
      intermediate: [
        { phrase: 'I can clearly hear how frustrating those three delays must have felt.', register: 'neutral (Empathy disarms defensive shields effortlessly zero empty surrender needed.)', example: 'Standing soaked outside locked luggage lockers for an hour sounds genuinely infuriating.' },
        { phrase: 'Can we focus calmly upon solving tomorrow safely skipping past yesterday’s blame?', register: 'neutral (Constructive forward pivot redirecting heated finger-pointing into practical repairs swiftly!)', example: 'Let’s zero in squarely onto mending leaky awnings today rather than rehashing rains.' },
        { phrase: 'I respect your urgent timeline completely—let’s explore safe options together.', register: 'business (Balances firm safety care neatly alongside sincere empathetic recognition cleanly.)', example: 'I value opening Saturday markets promptly cleanly—let’s inspect dry floor tarps together first.' },
      ],
      advanced: [
        { phrase: 'Allowing temperature levels to subside briefly ensures fairer balanced judgement ahead.', register: 'formal (Dignified diplomatic facilitation creating graceful face-saving cooling recesses effortlessly.)', example: 'Taking a brief twenty-minute tea recess ensures clearer calm constructive mediation onward.' },
        { phrase: 'Both valid concerns underscore how intertwined our long-term interests truly remain.', register: 'formal (Reframes heated turf battles elegantly back cleanly into shared mutual civic destiny!)', example: 'Clean market lanes alongside spacious customer bike racks benefit merchants and riders equally.' },
        { phrase: 'Let’s separate objective process defects gently smoothly apart from anyone’s sincere dedication.', register: 'formal (Gold-standard engineering/leadership blameless safety-culture de-escalation pillar!)', example: 'Treating missing labels as checklist design gaps preserves cordial goodwill fixing workflows permanently.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Vendor', line: 'Hey—noise spilled right beside quiet pottery shelves cleanly all morning!' },
      { speaker: 'Steward', line: 'I completely hear how distracting clanging carts felt; let’s redirect unloading pallets smoothly behind western gates today.' },
      { speaker: 'Chair', line: 'Indeed—separating alley logistics cleanly preserves both bustling harvests beside tranquil studio craft.' },
    ],
  },
  {
    id: 'func-framing-recommendations',
    communicativeFunction: 'Framing Actionable Recommendations',
    cefrRange: ['B1', 'C2'],
    overview: 'Turn observations swiftly crisply onward proposing doable helpful steps matching appropriate persuasive force cleanly.',
    tiers: {
      basic: [
        { phrase: 'Why don’t we start gently with…? ', register: 'spoken (Light warm low-pressure collaborative idea welcoming reluctant teammates gladly.)', example: 'Why don’t we test fifteen colorful winter phrases calmly Monday evening?' },
        { phrase: 'One practical smart next step would be…', register: 'neutral (Clear calm immediate direction eliminating vague endless planning circles.)', example: 'One smart immediate step involves hanging clear multilingual pier maps today.' },
        { phrase: 'It’s well worth carefully considering…', register: 'neutral (Respectful supportive endorsement spotlighting helpful alternatives smoothly.)', example: 'It’s genuinely worth quietly checking solar backup battery capacity ahead cleanly.' },
      ],
      intermediate: [
        { phrase: 'I’d strongly advocate adopting a phased gradual rollout here.', register: 'business (Clear experienced operational recommendation minimizing sudden messy chaos nicely.)', example: 'I’d advocate running small Friday classroom pilots safely ahead of wider launches.' },
        { phrase: 'Rather than rushing full overhauls, targeted low-cost tweaks unlock immediate wins.', register: 'business (Pragmatic shrewd focus winning skeptical cautious budgets cleanly quickly.)', example: 'Clearing clogged side drainage grates immediately eases soggy road puddles cheaply fast.' },
        { phrase: 'Long-term durability calls decisively for steady community maintenance stipends.', register: 'ielts (Balanced civic IELTS recommendation framing sustainable system ownership clearly!)', example: 'Clean park footpaths call cleanly for small regular seasonal volunteer steward budgets.' },
      ],
      advanced: [
        { phrase: 'Policy interventions should prioritize structural preventative investment over costly late remediation.', register: 'formal (Polished C1 IELTS Writing conclusion powerhouse anchoring policy arguments seamlessly.)', example: 'Municipalities should prioritize early green floodplains over reactive emergency levee patchwork.' },
        { phrase: 'To maximize educational equity, we recommend pairing open tools with local mentorship.', register: 'formal (Holistic realistic synthesis uniting digital efficiency gracefully alongside humane coaching cleanly.)', example: 'Pairing lightweight web flashcards warmly beside weekend tutoring libraries multiplies real equity.' },
        { phrase: 'A calibrated multi-stakeholder governance charter warrants swift deliberate implementation.', register: 'formal (High-polish institutional blueprint closing executive commission reports cleanly.)', example: 'Equitable watershed sharing clearly warrants a binding multi-town cooperative maintenance charter.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Intern', line: 'Why don’t we place audio replay icons larger right under bold headwords?' },
      { speaker: 'Designer', line: 'Great catch—I’d strongly advocate testing larger touch padding with older phone readers Friday.' },
      { speaker: 'Lead', line: 'Rather than heavy redesigns, prioritizing crisp accessible button contrast delivers huge equity impact cleanly.' },
    ],
  },
  {
    id: 'func-interrupting-returning',
    communicativeFunction: 'Interrupting Courteously & Returning Smoothly',
    cefrRange: ['B1', 'C1'],
    overview: 'Jump politely inside spirited group chatter correcting critical clock facts without stepping rudely across voices cleanly!',
    tiers: {
      basic: [
        { phrase: 'Excuse me quickly—may I chime in one brief second?', register: 'neutral (Gentle friendly raise signaling short critical helpful clarification cleanly.)', example: 'Pardon me briefly—our afternoon bus departs early Friday at four sharp!' },
        { phrase: 'Sorry cutting across warmly, yet just checking…', register: 'spoken (Acknowledges interruption kindly keeping smiles intact quickly.)', example: 'Sorry jumping in quickly, yet shouldn’t tea kettles boil calmly now?' },
        { phrase: 'Anyway, bouncing neatly straight back to what Mai started…', register: 'spoken (Thoughtful social heroism restoring spotlight kindly back toward earlier shy speaker!)', example: 'Anyway, circling right back to Mai’s brilliant outdoor lantern suggestion earlier…' },
      ],
      intermediate: [
        { phrase: 'If I could just jump gently in alongside Minh’s thoughtful point…', register: 'neutral (Piggybacks warmly cooperatively rather than hijacking microphones loudly.)', example: 'Could I briefly echo Minh’s observation before slides advance onward calmly?' },
        { phrase: 'Pardon this swift detour—please carry smoothly right on afterward!', register: 'spoken (Promises brevity reassuring fluent speakers they regain microphones promptly.)', example: 'Excuse one tiny safety reminder quickly—please continue telling your ferry tale!' },
        { phrase: 'Picking cleanly back up right where Hạnh left off…', register: 'neutral (Polished facilitator grace repairing side tangents effortlessly smoothly.)', example: 'Picking gracefully right back up where Hạnh outlined Tuesday prep steps…' },
      ],
      advanced: [
        { phrase: 'Forgive the momentary interjection—one critical time constraint merits immediate note.', register: 'formal (Dignified high-stakes formal intervention preserving strict parliamentary dignity.)', example: 'Forgive one urgent interjection—harbor locks close strictly inside eight calm minutes.' },
        { phrase: 'To safeguard our remaining agenda minutes, might we park tangential details gently?', register: 'formal (Diplomatic chair tact nudging verbose side chats safely without humiliation!)', example: 'To honor closing speakers kindly, might we hold detailed paint pricing till tea afterward?' },
        { phrase: 'Returning calmly to our overarching thread following that helpful tangent…', register: 'formal (Graceful high-level synthesis thanking off-script thoughts cleanly steering onward.)', example: 'Returning seamlessly cleanly onward now to curriculum continuity beyond audio widgets…' },
      ],
    },
    miniDialogue: [
      { speaker: 'An', line: 'Sorry jumping quickly in—the last train ticket booth shuts right at eight tonight!' },
      { speaker: 'Bình', line: 'Thank goodness for catching clocks! Picking softly back up right where Cúc left off…' },
      { speaker: 'Chair', line: 'To safeguard speakers’ closing minutes smoothly, let’s return cleanly onto agenda priority three.' },
    ],
  },
  {
    id: 'func-mild-skepticism',
    communicativeFunction: 'Expressing Polite Skepticism & Fact-Checking',
    cefrRange: ['B1', 'C2'],
    overview: 'Question dubious wild viral rumors gently calmly asking clean clarifying evidence zero cynical hostility.',
    tiers: {
      basic: [
        { phrase: 'Wait—does that glowing promise truly work reliably?', register: 'spoken (Honest naive curious check spotlighting wild claims sensibly gently.)', example: 'Wait—can anyone really master five thousand idioms calmly overnight cleanly?' },
        { phrase: 'That sounds mildly surprising—let’s check real samples first!', register: 'neutral (Upbeat non-confrontational curiosity avoiding hasty gullible gullibility.)', example: 'Double mango size inside dry sands? Let’s quietly check honest soil records first!' },
        { phrase: 'Where did those sunny figures originally come from?', register: 'neutral (Essential clean source literacy question keeping friendly smiles relaxed.)', example: 'Wait—who verified eighty-percent rain probability on that random blog?' },
      ],
      intermediate: [
        { phrase: 'I’d feel slightly cautious accepting that headline cleanly at face value.', register: 'neutral (Idiomatic calm discernment shielding conversations past shallow sensational hype.)', example: 'Checking zero sponsor footnotes leaves me cautious accepting miracle juice flyers cleanly.' },
        { phrase: 'Unless sample groups reflect ordinary workers, outcomes look mildly skewed.', register: 'academic (Polite informed critical inquiry probing silent selection bias gracefully.)', example: 'Surveying purely weekday afternoon shoppers risks quietly overstating leisure hours cleanly.' },
        { phrase: 'It’s worth pausing verifying primary timestamps before repeating aloud.', register: 'neutral (Responsible ethical digital citizenship preventing rumor cascades calmly.)', example: 'Let’s verify town council storm alerts first calmly ahead before warning neighbor chats.' },
      ],
      advanced: [
        { phrase: 'At risk of mild skepticism, the cited methodology leaves crucial controls unaddressed.', register: 'formal (Courteous devastating peer-review phrasing flagging methodological holes respectfully calmly!)', example: 'At risk of mild skepticism, comparing self-selected volunteers misses fair baseline equivalence.' },
        { phrase: 'The correlation remains intriguing, yet falls discernibly short of proving causality.', register: 'formal (Crisp C2 scientific distinction catching snappy news headlines leaping past actual proof.)', example: 'Higher umbrella sales accompany wet streets yet plainly fail proving rain causality!' },
        { phrase: 'Absent transparent independent replication, grandiose breakthrough claims warrant prudent reserve.', register: 'formal (Balanced dignified scientific prudence resisting flashy commercial exaggeration calmly.)', example: 'Until third-party labs verify longevity seals, dramatic battery hype warrants sober reserve.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Tâm', line: 'Wait—did this advert really guarantee fluent C2 speeches across seven sleepy mornings?' },
      { speaker: 'Huy', line: 'I’d stay calmly hesitant swallowing bold slogans completely at face value without real evidence!' },
      { speaker: 'Dr. Lan', line: 'Indeed—absent longitudinal transparent empirical validation, grandiose instant mastery claims merit prudent reserve.' },
    ],
  },
  {
    id: 'func-cross-examining-assumptions',
    communicativeFunction: 'Uncovering Hidden Assumptions & Logic Blindspots',
    cefrRange: ['B2', 'C2'],
    overview: 'Dig calmly courteously beneath smooth surface conclusions spotting quiet implicit presuppositions effortlessly cleanly.',
    tiers: {
      basic: [
        { phrase: 'Are we quietly assuming everyone holds fast Wi-Fi at bedtime?', register: 'neutral (Practical concrete human question catching privileged blindspots kindly fast!)', example: 'Wait—are workshop slides assuming every village reader holds crisp modern home fiber?' },
        { phrase: 'What happens quietly if weekend schedules flip unexpectedly?', register: 'neutral (Healthy stress-test check protecting real life beyond rosy paper plans cleanly.)', example: 'What happens smoothly if heavy monsoon rain keeps farmers busy past seven?' },
        { phrase: 'Could older neighbors read tiny gray fonts comfortably indoors?', register: 'neutral (Inclusive empathetic eye-check making interfaces kindly human immediately cleanly.)', example: 'Wait—can grandparents read subtle light pastel footnotes peacefully minus bright spotlights?' },
      ],
      intermediate: [
        { phrase: 'Notice how that recommendation silently presupposes zero upfront setup friction.', register: 'academic (Polished analytical clarity isolating silent fragile prerequisites cleanly!)', example: 'Advocating pricey tablets quietly presupposes stable household income across rural valleys.' },
        { phrase: 'By treating fluency solely as speed, we risk overlooking warm listener empathy.', register: 'academic (Challenges narrow metric fixation safeguarding richer whole-person craft wisely.)', example: 'Chasing sterile flashcards endlessly quietly overlooks joyful human storytelling charm cleanly!' },
        { phrase: 'Let’s stress-test the reverse scenario before locking concrete blueprints cleanly.', register: 'business (Constructive engineering Socratic practice preventing costly late U-turns seamlessly.)', example: 'Let’s test zero-internet airport load gracefully first ahead of shipping dictionary bundles!' },
      ],
      advanced: [
        { phrase: 'That argument implicitly rests upon a contested historical premise requiring examination.', register: 'formal (Elevated C2 seminar inquiry gracefully unpacking implicit ideological roots cleanly.)', example: 'Assuming rural dialects erode clarity implicitly elevates narrow capital norms needlessly.' },
        { phrase: 'Crucially, binary framing obscures viable middle architectural compromises entirely.', register: 'formal (Sophisticated C2 critical deconstruction shattering false "either-or" traps smoothly!)', example: 'Posing speed against strict quality as rigid opposites hides modular progressive caching neatly.' },
        { phrase: 'If we invert our baseline assumption gently, fresh equitable solutions surface swiftly.', register: 'formal (Creative intellectual mastery unlocking genuine breakthrough invention serenely!)', example: 'Inverting assumptions assuming patchy 3G networks immediately sparked lightweight modular design!' },
      ],
    },
    miniDialogue: [
      { speaker: 'An', line: 'Are we assuming rural learners all browse happily from wide desktop monitors evenings?' },
      { speaker: 'Bình', line: 'Important catch—mobile budgets silently presuppose tiny sharded downloads cleanly ahead of launching!' },
      { speaker: 'Architect', line: 'Crucially, inverting baseline connectivity assumptions immediately unlocked calm effortless offline fluency everywhere.' },
    ],
  },
  {
    id: 'func-narrating-stories',
    communicativeFunction: 'Narrating Anecdotes & Storytelling Craft (IELTS Part 2)',
    cefrRange: ['A2', 'C1'],
    overview: 'Bring cozy personal stories vividly alive using scene settings, suspense twists, and heartfelt reflective endings cleanly!',
    tiers: {
      basic: [
        { phrase: 'It all began one drizzly Sunday autumn morning when…', register: 'neutral (Cozy immersive storybook opener fixing clear atmospheric weather instantly.)', example: 'It all began one misty late October sunrise biking past golden rice terraces.' },
        { phrase: 'All of a sudden, to everyone’s quiet surprise…', register: 'spoken (Engaging rhythmic turning point capturing wandering classroom ears neatly back.)', example: 'All of a sudden, bamboo tea kettle whistled cheerfully startling sleepy backyard ducks!' },
        { phrase: 'Looking calmly back now, that tiny adventure taught me…', register: 'neutral (Heartwarming neat IELTS Part 2 reflective coda locking genuine personal resonance.)', example: 'Looking happily back now, getting rain-soaked turned fearful cyclists bold cheerfully forever.' },
      ],
      intermediate: [
        { phrase: 'Little did anyone suspect right then what unfolded next…', register: 'neutral (Classic literary storytelling anticipation elevating dramatic everyday hooks smoothly!)', example: 'Little did sleepy apprentices imagine finding 1954 village band notebooks inside old chests!' },
        { phrase: 'What struck me most vividly wasn’t scenery—it was human warmth.', register: 'neutral (Sensory heartfelt highlight uplifting ordinary tourist stories straight into moving essays!)', example: 'What struck travelers deepest along winding muddy passes wasn’t cliffs—it was smiling hot ginger mugs!' },
        { phrase: 'Just when patience threatened dipping empty, fate tossed kindness softly forward.', register: 'neutral (Dynamic emotional arc pacing keeping speaking examiners captivated gladly cleanly.)', example: 'Just as ferry tickets vanished sold out, kind fishermen waved spare cedar bench oars!' },
      ],
      advanced: [
        { phrase: 'In retrospect, that fleeting unscripted encounter quietly reshaped how I navigate uncertainty.', register: 'formal (Reflective mature autobiographical synthesis elevating Part 2 to effortless C1 poise!)', example: 'In retrospect, stammering kindly amidst patient market grandmothers cured perfectionist silence permanently.' },
        { phrase: 'Noticeable echoes of that modest Saturday afternoon continue reverberating cleanly years onward.', register: 'formal (Poetic resonant closure tying brief childhood kindness deeply into adult lifelong values!)', example: 'Quiet generosity gifting lost bicycle tools still echoes across every mentoring chat today.' },
        { phrase: 'What initially masqueraded smoothly as a clumsy inconvenience ultimately bloomed brilliantly.', register: 'formal (Artful rhetorical turnaround upgrading plain "blessing in disguise" cleanly gracefully!)', example: 'What masqueraded briskly as delayed mountain trains unexpectedly gifted lifetime riverside friendships.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Storyteller', line: 'It started one windy spring dusk when ferry ramps stalled cleanly beside wet lantern posts.' },
      { speaker: 'Listener', line: 'Whoa—what happened next? Little did you expect kindly locals pouring steaming broth right there!' },
      { speaker: 'Storyteller', line: 'In retrospect, what initially masqueraded cleanly as an awkward delay gifted warmest community trust imaginable.' },
    ],
  },
  {
    id: 'func-concluding-decisions',
    communicativeFunction: 'Locking Decisions & Assigning Clear Next Actions',
    cefrRange: ['B1', 'C1'],
    overview: 'Finish brisk cooperative meetings productively avoiding drifting polite chatter lacking crystal clear next owners & timestamps!',
    tiers: {
      basic: [
        { phrase: 'So let’s make our clear plan checking Monday morning…', register: 'neutral (Friendly brisk wrap converting warm smiles directly into shared action cleanly.)', example: 'So let’s lock clear steps checking library shelves neatly Friday at ten.' },
        { phrase: 'Bình owns audio files cleanly while Hoa wraps tests safely.', register: 'neutral (Crisp single-owner clarity ensuring vital details never fall quietly between seats!)', example: 'Minh prepares printed maps cleanly while Lan confirms hot kettle supplies calmly.' },
        { phrase: 'Let’s reconnect briefly Friday noon checking green checks cleanly.', register: 'spoken (Constructive tight closing loop sealing accountability lightly cheerfully.)', example: 'Let’s touch base briskly Thursday past lunch celebrating passed test scans together!' },
      ],
      intermediate: [
        { phrase: 'Just confirming exact clear deliverables and timing upfront before dispersing…', register: 'business (Professional tidy recap confirming zero quiet unspoken assumptions linger indoors.)', example: 'Just confirming clean PNG chart exports drop inside shared folders before four Friday!' },
        { phrase: 'Does anyone foresee unexpected blockers holding Thursday’s target quietly back?', register: 'business (Thoughtful psychological safety check surfacing hidden timing bottlenecks kindly early!)', example: 'Any unexpected exam exams shadowing Wednesday prep—shout openly swapping shifts nicely?' },
        { phrase: 'Let’s document today’s agreed baseline cleanly avoiding fuzzy memory drift later.', register: 'business (Smart engineering & co-op discipline honoring collective future sanity seamlessly cleanly.)', example: 'Jotting agreed fair timber rates inside shared binders saves guesswork come November!' },
      ],
      advanced: [
        { phrase: 'With broad alignment ratified cleanly, ownership stands unambiguously delegated forward.', register: 'formal (Executive decisive closing confirming empowered clarity seamlessly onward.)', example: 'With winter safety milestones ratified unanimously, committee captains proceed briskly forward cleanly.' },
        { phrase: 'Pending verified automated validation clearing green, release approvals stand conditionally greenlit.', register: 'formal (Crisp safety-first gate criteria celebrating steady rigor seamlessly.)', example: 'Pending spotless Playwright verification across desktop tabs, Version Four merges tonight.' },
        { phrase: 'Should unforeseen variables surface mid-sprint, calm early escalation remains explicitly encouraged.', register: 'formal (Combines crisp clear accountability beautifully beside psychologically safe honest openness cleanly!)', example: 'Should unexpected signal drops alter field schedules, swift calm pings keep crews supported.' },
      ],
    },
    miniDialogue: [
      { speaker: 'Coordinator', line: 'Awesome teamwork! Minh handles collage audio cleanly while Lan validates crisp JSON links!' },
      { speaker: 'Engineer', line: 'Confirming Friday deliverables cleanly—does anyone spot tricky blockers slowing Wednesday’s build check?' },
      { speaker: 'Lead', line: 'All crystal clear; pending spotless CI typecheck confirmation, Batch 4C steps smoothly forward tonight.' },
    ],
  },
];

export const EXPRESSION_FUNCTION_GROUPS_COUNT = EXPRESSION_FUNCTION_GROUPS.length;
