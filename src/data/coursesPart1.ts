import { Course } from './courseTypes';

export const COURSES_PART_1: Course[] = [
  {
    number: '01',
    id: 'psychology',
    title: 'Psychology & How the Mind Works',
    category: 'Mind & Behaviour',
    starterQuestion: 'Why do we remember song lyrics effortlessly yet forget a definition we read yesterday?',
    overview:
      'A complete foundational course on human memory, cognitive biases, conditioning, social influence, and empathy—built to help you understand yourself and ace psychology exams.',
    whyItMatters:
      'Explains why habits stick, how memory encodes revision, why social anxiety feels louder than reality, and how to read people thoughtfully.',
    lessons: [
      {
        id: 'psych-1',
        title: 'Lesson 1: How Memory Actually Encodes & Retrieves',
        durationMinutes: 6,
        hook: 'Your brain is not a camera; it reconstructs memories from cues every time you recall them.',
        coreExplanation:
          'Psychologists divide memory into three stages: encoding (taking information in), storage (maintaining it over time), and retrieval (pulling it back out). Most students spend 90% of revision on encoding—reading notes again—when exam marks depend on retrieval.',
        howItWorks:
          'Repeating words verbatim (maintenance rehearsal) leaves shallow traces. Connecting new ideas to meaning, mental images, or existing stories (elaborative rehearsal) builds rich retrieval paths across the hippocampus and cortex.',
        dailyLifeUse:
          'Close your notebook after 20 minutes and write everything you remember on scrap paper. The slight mental struggle is what signals your brain to strengthen the memory.',
        checkQuestion: 'Which revision habit strengthens long-term exam retrieval most reliably?',
        checkOptions: [
          'Highlighting key sentences in three colours while rereading',
          'Closing the book and writing key points from memory before checking',
          'Copying textbook definitions word-for-word twice'
        ],
        correctIndex: 1,
        checkFeedback:
          'Closed-book retrieval forces reconstructive effort, producing far stronger recall pathways than passive familiarity.',
        flashcardFront: 'What distinguishes maintenance rehearsal from elaborative rehearsal?',
        flashcardBack:
          'Maintenance rehearsal repeats words passively (weak long-term storage); elaborative rehearsal links new concepts to meaning and existing knowledge (strong long-term recall).'
      },
      {
        id: 'psych-2',
        title: 'Lesson 2: Cognitive Biases & Mental Shortcuts',
        durationMinutes: 6,
        hook: 'Even smart brains rely on fast mental shortcuts—heuristics—that can quietly skew judgement.',
        coreExplanation:
          'Dual-process models distinguish fast, automatic intuition from slower, deliberate analytical reasoning. Biases like confirmation bias (noticing evidence that fits our existing view) and availability heuristic (judging probability by how easily dramatic examples come to mind) happen automatically unless we pause to check.',
        howItWorks:
          'Confirmation bias filters search queries, friendships, and essay research. Meanwhile, the spotlight effect inflates how closely peers notice our mistakes because we sit at the centre of our own perception.',
        dailyLifeUse:
          'When researching an essay or feeling self-conscious walking into a room, ask: "What evidence am I overlooking?" or "Would I remember someone else doing this next week?"',
        checkQuestion: 'What does the "spotlight effect" explain in everyday social life?',
        checkOptions: [
          'Why bright classroom lights improve test scores',
          'Why we overestimate how closely other people notice our small stumbles or appearance',
          'Why groups always make slower decisions'
        ],
        correctIndex: 1,
        checkFeedback:
          'Studies by Thomas Gilovich showed onlookers notice roughly half as many awkward details as we assume.',
        flashcardFront: 'What is confirmation bias?',
        flashcardBack:
          'The tendency to search for, interpret, and remember information in ways that support existing beliefs while overlooking contradictory evidence.'
      },
      {
        id: 'psych-3',
        title: 'Lesson 3: Social Influence & Conformity',
        durationMinutes: 5,
        hook: 'Humans evolved to belong to groups, which makes disagreeing politely feel physically uncomfortable.',
        coreExplanation:
          'Solomon Asch’s famous line experiments showed many participants knowingly gave an incorrect answer just to match a unanimous group. Social influence operates through normative influence (wanting to fit in) and informational influence (assuming the group knows better when uncertain).',
        howItWorks:
          'Having even one independent ally in a room drops conformity dramatically. Naming social pressure in your own mind shifts control back to deliberate values.',
        dailyLifeUse:
          'Before buying a trending item or joining an opinion online, pause to ask whether you genuinely value it or are reacting to social proof.',
        checkQuestion: 'What is "normative social influence"?',
        checkOptions: [
          'Conforming to a group to be liked, accepted, or avoid standing out awkwardly',
          'Updating your view because an expert presented stronger data',
          'Memorising flashcards alone at a desk'
        ],
        correctIndex: 0,
        checkFeedback:
          'Normative influence is driven by belonging and social approval, whereas informational influence is driven by wanting to be factually right.',
        flashcardFront: 'What is the difference between normative and informational social influence?',
        flashcardBack:
          'Normative influence is conforming to fit in and be accepted; informational influence is conforming because you assume others possess better knowledge.'
      },
      {
        id: 'psych-4',
        title: 'Lesson 4: Conditioning, Triggers & Learned Associations',
        durationMinutes: 5,
        hook: 'Your phone chime makes your shoulders twitch before you even unlock the screen—that is classical conditioning.',
        coreExplanation:
          'Ivan Pavlov discovered classical conditioning (pairing a neutral cue like a bell or notification tone with a biological response), while B.F. Skinner mapped operant conditioning (behaviours followed by rewards repeat; behaviours followed by friction fade).',
        howItWorks:
          'If you always study in bed while tired and scrolling, your brain associates your mattress with stress instead of sleep. Separating your desk (focus cue) from your bed (rest cue) rewires both habits.',
        dailyLifeUse:
          'Light a specific candle or play one instrumental study playlist *only* during revision—within two weeks it becomes an instant focus trigger.',
        checkQuestion: 'Why is revising for hours on your bed often counterproductive for both grades and sleep?',
        checkOptions: [
          'Classical conditioning weakens your bed as a clean cue for sleep and makes focus harder',
          'Pillows absorb working memory capacity',
          'Memory only works upright'
        ],
        correctIndex: 0,
        checkFeedback:
          'Consistent spatial cues teach your nervous system when to focus vs. when to power down.',
        flashcardFront: 'How does classical conditioning differ from operant conditioning?',
        flashcardBack:
          'Classical conditioning pairs two stimuli so a neutral cue triggers an automatic response; operant conditioning shapes voluntary behaviour through rewards or consequences.'
      },
      {
        id: 'psych-5',
        title: 'Lesson 5: Empathy, Theory of Mind & Perspective-Taking',
        durationMinutes: 5,
        hook: 'Understanding *why* someone reacted defensively turns unnecessary drama into calm clarity.',
        coreExplanation:
          'Theory of Mind is the ability to recognise that other people hold different beliefs, stresses, and blind spots from yours. Combined with the Fundamental Attribution Error (blaming others’ character while excusing our own mistakes by context), remembering people’s hidden pressures builds deeper empathy.',
        howItWorks:
          'When someone gives a short reply, our anxious brain guesses "They hate me." Considering situational explanations ("They might be exhausted or stressed") keeps relationships steady.',
        dailyLifeUse:
          'Notice the Fundamental Attribution Error in action: extend to others the same contextual grace you naturally give yourself on busy days.',
        checkQuestion: 'What is the Fundamental Attribution Error?',
        checkOptions: [
          'Over-crediting someone’s fixed personality for a mistake while overlooking situational pressures',
          'Forgetting someone’s birthday',
          'Always blaming yourself first'
        ],
        correctIndex: 0,
        checkFeedback:
          'We see our own bad days as situational ("I was exhausted") yet often label strangers’ bad moments as character flaws.',
        flashcardFront: 'What is the "Fundamental Attribution Error"?',
        flashcardBack:
          'The tendency to attribute other people’s behaviour to personality traits while attributing our own similar behaviour to external situations.'
      }
    ]
  },
  {
    number: '02',
    id: 'neuroscience-habits',
    title: 'Neuroscience, Habits & Deep Focus',
    category: 'Mind & Behaviour',
    starterQuestion: 'Why is starting homework the hardest part—and why can your brain keep rewiring itself at any age?',
    overview:
      'Learn how dopamine, executive attention, neuroplasticity, ultradian rhythms, and environmental cues govern motivation, focus, and effortless daily routines.',
    whyItMatters:
      'Replaces guilt over procrastination with practical neuroscience: lower starting friction, protect working memory, and build habits that stick calmly.',
    lessons: [
      {
        id: 'neuro-1',
        title: 'Lesson 1: Dopamine Is About Craving & Cues, Not Just Pleasure',
        durationMinutes: 5,
        hook: 'Dopamine spikes highest *before* you check a notification, not while reading it.',
        coreExplanation:
          'Neuroscience shows dopamine drives anticipation, curiosity, and habit reinforcement. Variable rewards (never knowing if the next video or message will be exciting) produce stronger dopamine anticipation than predictable tasks like reading a textbook.',
        howItWorks:
          'Fast-scroll feeds raise your short-term stimulation baseline, making slower, meaningful tasks temporarily feel dull right afterward.',
        dailyLifeUse:
          'Keep study breaks screen-free—walk, make tea, stretch—so your dopamine baseline settles calmly before the next revision block.',
        checkQuestion: 'When does dopamine release peak during a habit loop?',
        checkOptions: [
          'During anticipation of an uncertain cue or reward',
          'Only after finishing a 2-hour exam',
          'Only during deep sleep'
        ],
        correctIndex: 0,
        checkFeedback:
          'Dopamine signals prediction and anticipation, which is why unpredictable feeds feel sticky even when they leave you tired.',
        flashcardFront: 'Why do screen-free study breaks protect focus better than scrolling social feeds?',
        flashcardBack:
          'Rapid-novelty feeds spike anticipation dopamine and leave attention residue, making slower textbook focus feel flat afterward.'
      },
      {
        id: 'neuro-2',
        title: 'Lesson 2: Attention Residue & The Myth of Multitasking',
        durationMinutes: 5,
        hook: 'Checking a 10-second message costs minutes of cognitive speed afterward.',
        coreExplanation:
          'Working memory only holds roughly 4 meaningful chunks at a time. When you switch from an essay to a chat thread and back, part of your executive attention remains stuck on the chat—known as attention residue.',
        howItWorks:
          'Even having a face-down phone visible on the desk subtly competes for monitoring resources compared to keeping it in another room or bag.',
        dailyLifeUse:
          'Work in clean 25-minute single-task blocks with unrelated browser tabs closed and your phone out of arm’s reach.',
        checkQuestion: 'What is "attention residue"?',
        checkOptions: [
          'Leftover thoughts from a previous task lingering and reducing focus on your current task',
          'Improved creativity from watching TV while revising',
          'The boost you get after sleeping 8 hours'
        ],
        correctIndex: 0,
        checkFeedback:
          'Sophie Leroy’s research proved rapid task-switching leaves cognitive residue that slows complex problem-solving.',
        flashcardFront: 'How many unchunked items can human working memory typically hold at once?',
        flashcardBack:
          'Around 4 meaningful chunks (Cowan), which is why grouping facts into structured categories frees up mental bandwidth.'
      },
      {
        id: 'neuro-3',
        title: 'Lesson 3: Procrastination Is Emotional Regulation',
        durationMinutes: 5,
        hook: 'You rarely avoid a task because you are lazy—you avoid the uncomfortable feeling attached to it.',
        coreExplanation:
          'Vague, huge assignments ("Revise Biology") trigger mild amygdala threat: uncertainty, fear of doing badly, or boredom. Distraction offers instant mood repair. Motivation does not create action; tiny action creates momentum.',
        howItWorks:
          'Shrinking the first step to something concrete and tiny ("Open page 42 and write 3 bullet headings") lowers activation energy and calms threat avoidance.',
        dailyLifeUse:
          'Every evening, set out tomorrow’s notebook open to the exact starting question so morning or afternoon revision begins effortlessly.',
        checkQuestion: 'What reliably breaks procrastination on a large school essay?',
        checkOptions: [
          'Waiting until a wave of inspiration arrives',
          'Defining a concrete 5-minute starter action and removing physical start friction',
          'Making a 30-day colour-coded calendar first'
        ],
        correctIndex: 1,
        checkFeedback:
          'Action triggers momentum—shrinking start friction bypasses emotional avoidance.',
        flashcardFront: 'Why do psychologists call procrastination an emotional regulation issue?',
        flashcardBack:
          'People delay tasks to escape feelings of overwhelm, boredom, or fear of imperfection, seeking temporary mood relief in distraction.'
      },
      {
        id: 'neuro-4',
        title: 'Lesson 4: Neuroplasticity & Myelination (Rewiring Through Practice)',
        durationMinutes: 5,
        hook: '"Neurons that fire together, wire together"—feeling awkward at a skill is literally the rewiring signal.',
        coreExplanation:
          'Neuroplasticity means your brain physically adapts to repeated demand. Repeatedly firing a pathway wraps axons in myelin—insulation that speeds electrical signals up to 100×—turning shaky beginners into fluid thinkers.',
        howItWorks:
          'Struggle and mild errors release neurochemicals (acetylcholine + noradrenaline) that flag those exact synapses for overnight strengthening during sleep.',
        dailyLifeUse:
          'When maths or coding feels clunky, remind yourself: mild frustration is not incompetence—it is the biological signal that triggers rewiring.',
        checkQuestion: 'What biological role does myelination play when you practise a skill repeatedly?',
        checkOptions: [
          'It insulates active neural pathways so signals travel much faster and smoother',
          'It stops all new learning after age 18',
          'It erases older habits overnight'
        ],
        correctIndex: 0,
        checkFeedback:
          'Myelin insulation makes practised cognitive and motor circuits dramatically faster and more automatic.',
        flashcardFront: 'What is "myelination" in learning neuroscience?',
        flashcardBack:
          'The wrapping of frequently used neural pathways in myelin sheaths, increasing signal speed and reliability through practice.'
      },
      {
        id: 'neuro-5',
        title: 'Lesson 5: Ultradian Rhythms & Designing Effortless Spaces',
        durationMinutes: 5,
        hook: 'Human brains work naturally in ~90-minute focus waves rather than 8 flat hours.',
        coreExplanation:
          'Ultradian rhythms govern daytime alertness cycles: peak concentration lasts roughly 60–90 minutes before requiring a 15–20 minute genuine rest. Meanwhile, environment design—making good habits obvious and distracting habits 20 seconds harder to reach—beats pure willpower.',
        howItWorks:
          'Adding just 20 seconds of friction (putting games in a folder, phone in another room) drops impulsive checking dramatically.',
        dailyLifeUse:
          'Work in one or two crisp 25–90 minute waves, then genuinely step away for tea, daylight, or movement.',
        checkQuestion: 'What is the "20-second rule" in habit design?',
        checkOptions: [
          'Making helpful habits 20 seconds easier to start and distractions 20 seconds harder to reach',
          'Studying every subject for only 20 seconds',
          'Running around the room before revising'
        ],
        correctIndex: 0,
        checkFeedback:
          'Tiny shifts in physical friction steer daily behaviour effortlessly without exhausting willpower.',
        flashcardFront: 'How long does a natural daytime ultradian focus cycle typically last?',
        flashcardBack:
          'Roughly 60–90 minutes of high alertness followed by a ~15–20 minute natural dip requiring genuine rest.'
      }
    ]
  },
  {
    number: '03',
    id: 'human-body',
    title: 'Human Body, Sleep & Nervous System',
    category: 'Body & Health',
    starterQuestion: 'Why does your heart race before speaking in class—and how do sleep, hormones, and your gut communicate?',
    overview:
      'Explore how your autonomic nervous system, circadian hormones, sleep stages, blood glucose, and gut-brain axis quietly govern mood, skin, focus, and physical resilience.',
    whyItMatters:
      'Gives you biological literacy about your own body so you can calm exam adrenaline, protect energy, and treat sleep as a genuine superpower.',
    lessons: [
      {
        id: 'body-1',
        title: 'Lesson 1: Sympathetic Drive & The Vagus Nerve Brake',
        durationMinutes: 6,
        hook: 'A fast pulse before an exam means your body is mobilising energy, not failing you.',
        coreExplanation:
          'Your autonomic nervous system runs two complementary modes: the sympathetic branch (adrenaline, faster heartbeat, alert muscles) and the parasympathetic branch (vagus nerve, slower pulse, digestion, and steady prefrontal thought).',
        howItWorks:
          'Slow exhalations physically stimulate the vagus nerve to release acetylcholine at the heart’s pacemaker, slowing pulse rate within seconds.',
        dailyLifeUse:
          'Do 3 physiological sighs (two quick nasal inhales + one long slow mouth exhale) before walking into an exam or difficult conversation.',
        checkQuestion: 'Which nerve delivers the calming parasympathetic signal that slows heart rate during long exhales?',
        checkOptions: ['The vagus nerve', 'The optic nerve', 'The femoral nerve'],
        correctIndex: 0,
        checkFeedback:
          'The vagus nerve connects brainstem calming centres directly to the heart, lungs, and digestive tract.',
        flashcardFront: 'How do you trigger the parasympathetic "vagus brake" physically in under 30 seconds?',
        flashcardBack:
          'Practise the physiological sigh: two quick inhales through the nose followed by one long, unhurried exhale through the mouth.'
      },
      {
        id: 'body-2',
        title: 'Lesson 2: Sleep Cycles, Growth Hormone & Overnight Repair',
        durationMinutes: 6,
        hook: 'Skimping on sleep cuts daytime memory encoding before the exam even starts.',
        coreExplanation:
          'Every ~90-minute sleep cycle alternates through light sleep, deep slow-wave sleep, and REM dreaming. Deep sleep releases growth hormone for cellular/skin repair and transfers fragile hippocampal memories to long-term cortex storage; REM processes emotional tension.',
        howItWorks:
          'The glymphatic system widens fluid channels between brain cells during deep sleep to rinse out daytime metabolic waste.',
        dailyLifeUse:
          'Keep wake-up times steady within an hour on weekends, get natural daylight in the morning, and keep bedrooms cool and dim at night.',
        checkQuestion: 'What happens to daytime memories during deep slow-wave sleep?',
        checkOptions: [
          'They are cleared out completely to make space',
          'They are replayed and consolidated from the hippocampus toward long-term cortex networks',
          'Only muscle memories are stored'
        ],
        correctIndex: 1,
        checkFeedback:
          'Slow-wave sleep drives systems consolidation alongside physical repair and glymphatic waste clearance.',
        flashcardFront: 'What are the two distinct learning jobs of slow-wave sleep vs. REM sleep?',
        flashcardBack:
          'Slow-wave sleep consolidates facts and drives physical repair; REM sleep integrates associations, creativity, and emotional regulation.'
      },
      {
        id: 'body-3',
        title: 'Lesson 3: Blood Glucose, Hydration & Afternoon Fog',
        durationMinutes: 5,
        hook: 'Sudden 3 pm tiredness and irritability is often physiology, not lack of discipline.',
        coreExplanation:
          'Although the brain is ~2% of body mass, it consumes roughly 20% of daily glucose and oxygen. Even 1–2% mild dehydration raises perceived fatigue, while pure refined sugar spikes blood glucose sharply before dropping it below baseline.',
        howItWorks:
          'Pairing carbohydrates with protein, fibre, and healthy fats slows digestion so glucose enters the bloodstream evenly.',
        dailyLifeUse:
          'Keep water on your desk and anchor lunches/snacks with protein and fibre (oats, eggs, yoghurt, nuts, beans, whole grains).',
        checkQuestion: 'Why does pairing fibre and protein with lunch prevent afternoon brain fog?',
        checkOptions: [
          'It slows glucose absorption so energy stays steady for hours',
          'It stops your brain from using oxygen',
          'It eliminates the circadian rhythm'
        ],
        correctIndex: 0,
        checkFeedback:
          'Balanced meals prevent steep blood-sugar spikes and crashes that mimic tiredness or anxiety.',
        flashcardFront: 'What percentage of your body’s daily energy does your brain roughly use?',
        flashcardBack: 'Around 20%, despite accounting for only ~2% of total body weight.'
      },
      {
        id: 'body-4',
        title: 'Lesson 4: Circadian Hormones — Cortisol, Melatonin & Light',
        durationMinutes: 5,
        hook: 'Morning sunlight is literally the timer switch that sets tonight’s melatonin.',
        coreExplanation:
          'Your master circadian clock (suprachiasmatic nucleus) reads blue-spectrum sky light in the morning to trigger a healthy Cortisol Awakening Response—boosting daytime alertness and starting a ~14–16 hour countdown toward evening melatonin release.',
        howItWorks:
          'Bright overhead bulbs and phone screens late at night confuse that light sensor, pushing sleep onset later and making mornings groggy.',
        dailyLifeUse:
          'Step outside or open a window for 5–10 minutes of real daylight soon after waking, and dim room lamps an hour before bed.',
        checkQuestion: 'Why does viewing bright outdoor daylight shortly after waking improve sleep *that night*?',
        checkOptions: [
          'It anchors the circadian clock so melatonin rises predictably later in the evening',
          'It drains all cortisol immediately',
          'It replaces REM sleep'
        ],
        correctIndex: 0,
        checkFeedback:
          'Morning light sets the phase of your 24-hour hormone curve.',
        flashcardFront: 'What does the Suprachiasmatic Nucleus (SCN) do?',
        flashcardBack:
          'It is the brain’s master circadian pacemaker in the hypothalamus, using light signals from the eyes to time cortisol, temperature, and melatonin.'
      },
      {
        id: 'body-5',
        title: 'Lesson 5: The Gut-Brain Axis & Why Stress Hits Your Stomach',
        durationMinutes: 5,
        hook: '"Butterflies in your stomach" is not a metaphor—your gut holds millions of neurons wired straight to your brain.',
        coreExplanation:
          'Your enteric nervous system lines your digestive tract and communicates bidirectionally with the brain along the vagus nerve, alongside chemical signals from gut microbes feeding on plant fibre. Stress diverts blood away from digestion, causing cramps or nausea.',
        howItWorks:
          'Diverse fibre-rich foods (beans, berries, oats, greens, fermented foods) nourish gut microbes that produce calming short-chain fatty acids and neurotransmitter precursors.',
        dailyLifeUse:
          'Before stressful exams, eat calm, familiar foods rather than skipping meals or chugging energy drinks on an empty stomach.',
        checkQuestion: 'Why does sudden nervousness often cause stomach butterflies or loss of appetite?',
        checkOptions: [
          'Sympathetic stress signals pause digestion via the gut-brain axis to send blood toward muscles and alertness',
          'The brain stops using glucose',
          'Water leaves the stomach immediately'
        ],
        correctIndex: 0,
        checkFeedback:
          'Digestion slows down under fight-or-flight signalling—which is why calming your breath helps settle your stomach too.',
        flashcardFront: 'What is the "gut-brain axis"?',
        flashcardBack:
          'The two-way communication network linking the enteric nervous system and gut microbiome with the central brain via the vagus nerve and hormones.'
      }
    ]
  },
  {
    number: '04',
    id: 'skincare-movement',
    title: 'Skincare, Movement & Everyday Body Science',
    category: 'Body & Health',
    starterQuestion: 'What actually strengthens the skin barrier—and why does a 20-minute walk transform mood and posture?',
    overview:
      'Cut through viral wellness hype with grounded science on skin barrier biology, reading cosmetic ingredients, movement-driven BDNF, posture, and sustainable routines.',
    whyItMatters:
      'Saves you money on unnecessary multi-step products, protects long-term skin and joint health, and shows how gentle movement transforms mood.',
    lessons: [
      {
        id: 'skin-1',
        title: 'Lesson 1: Skin Barrier Biology Over 10-Step Routines',
        durationMinutes: 5,
        hook: 'Over-exfoliating with five trending acids damages the exact protective layer that keeps skin calm.',
        coreExplanation:
          'Your outermost skin layer (stratum corneum) works like a brick-and-mortar wall: skin cells held together by lipids (ceramides, cholesterol, fatty acids). Cleansing gently, moisturising to support that lipid mortar, and wearing broad-spectrum SPF protect skin better than aggressive layering.',
        howItWorks:
          'UV rays break down collagen fibres silently even on cloudy days; meanwhile, stacking multiple strong exfoliating acids disrupts pH and triggers redness.',
        dailyLifeUse:
          'Stick to a calm core routine (gentle cleanser, simple moisturiser, daily SPF) and introduce only one new active ingredient at a time.',
        checkQuestion: 'Which three functional pillars form an evidence-backed daily skincare routine?',
        checkOptions: [
          'Gentle cleanser, barrier-supporting moisturiser, and daily broad-spectrum sunscreen',
          'Three exfoliating scrubs, alcohol toner, and essential oils',
          'Changing products every single week'
        ],
        correctIndex: 0,
        checkFeedback:
          'Dermatology consensus centres on gentle cleansing, barrier hydration, and UV protection—simple beats overcrowded.',
        flashcardFront: 'What forms the "mortar" in the skin barrier’s brick-and-mortar structure?',
        flashcardBack:
          'Natural lipids—ceramides, cholesterol, and free fatty acids—that hold corneocyte cells together and prevent water loss.'
      },
      {
        id: 'skin-2',
        title: 'Lesson 2: Movement, BDNF & Mood Without a Gym',
        durationMinutes: 5,
        hook: 'You do not need exhausting workouts for your brain and body to thrive.',
        coreExplanation:
          'Brisk walking, stretching, dancing, or bodyweight strength releases Brain-Derived Neurotrophic Factor (BDNF)—a protein that supports new synaptic growth in the hippocampus—while loosening neck and hip tightness from sitting at school desks.',
        howItWorks:
          'Rhythmic movement boosts blood flow to the prefrontal cortex and metabolises excess daytime stress hormones.',
        dailyLifeUse:
          'Try a 15-minute walk after school before starting revision, and use the 20-20-20 eye rule (look 20 feet away for 20 seconds every 20 minutes).',
        checkQuestion: 'What does BDNF do when released after moderate physical movement?',
        checkOptions: [
          'Supports growth and plasticity of synapses involved in memory and mood',
          'Prevents deep sleep',
          'Only builds calf muscle'
        ],
        correctIndex: 0,
        checkFeedback:
          'BDNF acts like fertiliser for neural connections, priming your brain for evening study.',
        flashcardFront: 'What is the 20-20-20 rule for desk eye fatigue?',
        flashcardBack:
          'Every 20 minutes, look at something at least 20 feet away for 20 seconds to relax close-focusing eye muscles.'
      },
      {
        id: 'skin-3',
        title: 'Lesson 3: Evaluating Wellness & Nutrition Claims Critically',
        durationMinutes: 5,
        hook: 'Words like "detox", "clean", and "miracle" are marketing terms, not medical definitions.',
        coreExplanation:
          'Your liver and kidneys already detoxify your body continuously. Meanwhile, genuine nutrition science looks at overall dietary patterns (fibre, micronutrients, protein, hydration) rather than expensive single superfood powders.',
        howItWorks:
          'When evaluating any health or beauty claim, ask: Who funded the test? Was there a control group? How many people participated?',
        dailyLifeUse:
          'Invest in whole foods, steady water, and sleep before spending pocket money on viral supplements.',
        checkQuestion: 'Which organs naturally handle metabolic detoxification in the human body?',
        checkOptions: ['Liver and kidneys', 'Hair follicles and fingernails', 'Only sweat glands'],
        correctIndex: 0,
        checkFeedback:
          'Your liver chemically processes compounds and your kidneys filter waste naturally when you stay hydrated and nourished.',
        flashcardFront: 'Why are "detox" teas or cleanses generally unnecessary for healthy people?',
        flashcardBack:
          'The liver and kidneys continuously filter and metabolise waste naturally; hydration, fibre, and balanced nutrition support them best.'
      },
      {
        id: 'skin-4',
        title: 'Lesson 4: Reading Skincare Ingredient Lists Like a Chemist',
        durationMinutes: 5,
        hook: 'Expensive packaging often holds the exact same proven molecules as affordable pharmacy staples.',
        coreExplanation:
          'Cosmetic ingredient lists run from highest concentration to lowest (down to ~1%). Humectants (glycerin, hyaluronic acid) pull water in; emollients (squalane, ceramides) smooth; occlusives (petrolatum, shea) seal moisture in.',
        howItWorks:
          'Understanding ingredient roles stops you paying £60 for fragrance-heavy water when a £6 glycerin moisturiser outperforms it.',
        dailyLifeUse:
          'Patch-test new active products on a small jawline area for 3 days before applying across your whole face.',
        checkQuestion: 'How are ingredients ordered on a skincare or food label?',
        checkOptions: [
          'From highest concentration to lowest (for ingredients above ~1%)',
          'Alphabetically',
          'From most expensive to cheapest'
        ],
        correctIndex: 0,
        checkFeedback:
          'Looking at the first 5 ingredients tells you 80% of what a formula actually consists of.',
        flashcardFront: 'What are the 3 hydration roles in moisturisers: humectant, emollient, occlusive?',
        flashcardBack:
          'Humectants draw water in (glycerin), emollients soften skin cells (squalane/ceramides), and occlusives lock hydration in.'
      },
      {
        id: 'skin-5',
        title: 'Lesson 5: Posture, Tech-Neck & Study Ergonomics',
        durationMinutes: 4,
        hook: 'Tilting your head down 45 degrees at a phone multiplies neck load several times over.',
        coreExplanation:
          'Your head weighs ~5 kg balanced directly over your spine; leaning forward over a low desk forces upper-back and neck muscles to strain constantly, triggering tension headaches and shallow breathing.',
        howItWorks:
          'Raising your laptop slightly on two books and keeping feet flat lets ribcage breathing stay deep and unhurried.',
        dailyLifeUse:
          'Hold phones closer to eye height rather than dropping your chin to your chest, and do 5 slow shoulder-blade squeezes each study break.',
        checkQuestion: 'What simple desk tweak eases neck strain and deeper breathing during long study sessions?',
        checkOptions: [
          'Raising screen height toward eye level and taking brief standing stretch breaks every 45 minutes',
          'Curving closer toward the keyboard',
          'Holding your breath while typing'
        ],
        correctIndex: 0,
        checkFeedback:
          'Neutral spine alignment prevents afternoon neck tension headaches.',
        flashcardFront: 'Why does raising a laptop screen toward eye level improve stamina?',
        flashcardBack:
          'It keeps head weight balanced over the spine instead of straining neck extensors and compressing ribcage breathing.'
      }
    ]
  }
];
