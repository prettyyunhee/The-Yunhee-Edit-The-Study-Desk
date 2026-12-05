export interface HourlyLesson {
  hour: number;
  theme: 'Mind' | 'Body' | 'Daily Life' | 'School';
  title: string;
  fact: string;
  dailyAction: string;
  quickQuestion: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  flashcardFront: string;
  flashcardBack: string;
}

export const HOURLY_LESSONS: HourlyLesson[] = [
  {
    hour: 0,
    theme: 'Body',
    title: 'Why Late-Night Scrolling Delays Melatonin',
    fact: 'Specialised retinal cells detect cool blue wavelengths and signal your brain’s master clock (the suprachiasmatic nucleus) that it is still daytime, delaying melatonin release by 30–90 minutes.',
    dailyAction: 'Switch devices to warm night mode an hour before bed and leave your charger across the room.',
    quickQuestion: 'Which brain region acts as your master circadian clock responding to evening light?',
    options: ['Suprachiasmatic nucleus (SCN)', 'Cerebellum', 'Broca’s area'],
    correctIndex: 0,
    explanation: 'The SCN sits in the hypothalamus and uses light signals from the eyes to time melatonin secretion.',
    flashcardFront: 'How does late-night bright screen light affect melatonin?',
    flashcardBack: 'Retinal light sensors signal the suprachiasmatic nucleus (SCN) that it is daytime, suppressing and delaying melatonin release.'
  },
  {
    hour: 1,
    theme: 'Body',
    title: 'What Your Brain Cleans During Deep Sleep',
    fact: 'During deep slow-wave sleep, spaces between brain cells widen slightly so cerebrospinal fluid can wash away metabolic waste proteins built up during waking thought—a system called the glymphatic system.',
    dailyAction: 'Protect a consistent bedtime window rather than catching up only on weekends.',
    quickQuestion: 'When is the brain’s glymphatic waste-clearance system most active?',
    options: ['During deep slow-wave sleep', 'While drinking caffeine', 'During rapid task-switching'],
    correctIndex: 0,
    explanation: 'Slow-wave sleep triggers synchronized pulses that clear metabolic byproducts from neural tissue.',
    flashcardFront: 'What is the glymphatic system in neuroscience?',
    flashcardBack: 'The brain’s overnight clearance network that flushes out metabolic waste proteins primarily during deep slow-wave sleep.'
  },
  {
    hour: 2,
    theme: 'Mind',
    title: 'Why Dreams Mix Yesterday’s Notes with Strange Places',
    fact: 'During REM sleep, the hippocampus replays fragments of recent memories while your logical prefrontal cortex powers down—creating emotional, unexpected combinations that help integrate new learning.',
    dailyAction: 'Review tough flashcards lightly before sleep; let overnight REM consolidation connect the dots.',
    quickQuestion: 'Why do dreams feel emotionally vivid yet logically bizarre?',
    options: [
      'The prefrontal cortex is quiet while emotional and memory centres stay active.',
      'The brain stops using glucose overnight.',
      'Motor neurons fire faster than during sprinting.'
    ],
    correctIndex: 0,
    explanation: 'Lower prefrontal filtering lets memory networks form unusual associations without strict reality-checking.',
    flashcardFront: 'Why are dreams logically unusual during REM sleep?',
    flashcardBack: 'Emotional (amygdala) and memory regions stay active while the logical prefrontal cortex reduces activity.'
  },
  {
    hour: 3,
    theme: 'Body',
    title: 'Why Body Temperature Drops to Keep You Asleep',
    fact: 'Your core body temperature naturally falls by about 1°C overnight to support deep sleep. A cool bedroom or warm shower an hour before bed (which draws heat out afterward) speeds up sleep onset.',
    dailyAction: 'Keep your room slightly cool and cosy rather than overheated at night.',
    quickQuestion: 'Why can a warm shower before bed actually help cool your core temperature?',
    options: [
      'Warm water dilates skin blood vessels so heat escapes rapidly once you step out.',
      'It stops your heart rate from changing.',
      'It blocks REM sleep completely.'
    ],
    correctIndex: 0,
    explanation: 'Bringing blood to the skin lets core heat radiate away afterward, triggering the temperature drop your brain expects for sleep.',
    flashcardFront: 'How does a warm shower before bed help sleep onset?',
    flashcardBack: 'It increases blood flow to the hands, feet, and skin, accelerating core body cooling once you get out.'
  },
  {
    hour: 4,
    theme: 'Mind',
    title: 'The Zeigarnik Effect: Why Unfinished Tasks Nag You',
    fact: 'Psychologist Bluma Zeigarnik noticed that the brain keeps interrupted or unfinished tasks active in working memory until there is a concrete plan to finish them.',
    dailyAction: 'If your mind races with things to do, write a 3-bullet plan on paper so your brain lets go.',
    quickQuestion: 'What reliably quiets the Zeigarnik Effect when you have unfinished homework?',
    options: [
      'Writing down the exact next step and when you will do it.',
      'Trying not to think about school at all.',
      'Opening 10 browser tabs at once.'
    ],
    correctIndex: 0,
    explanation: 'Research shows making a specific written plan satisfies the brain’s reminder loop without needing to finish immediately.',
    flashcardFront: 'What is the Zeigarnik Effect?',
    flashcardBack: 'The psychological tendency for unfinished or interrupted tasks to stay more active in memory than completed ones.'
  },
  {
    hour: 5,
    theme: 'Body',
    title: 'The Morning Cortisol Awakening Response',
    fact: 'Within 30–45 minutes of waking, healthy cortisol rises naturally by 50%+ to gently boost alertness and blood sugar—even before you touch caffeine.',
    dailyAction: 'Drink water and get natural daylight near a window in your first 15 minutes awake.',
    quickQuestion: 'What helps anchor your morning alertness rhythm most reliably?',
    options: [
      'Natural outdoor daylight reaching your eyes shortly after waking.',
      'Checking social feeds in the dark for 30 minutes.',
      'Skipping water until lunchtime.'
    ],
    correctIndex: 0,
    explanation: 'Morning daylight resets your circadian phase and aligns daytime focus with evening sleepiness.',
    flashcardFront: 'What is the Cortisol Awakening Response (CAR)?',
    flashcardBack: 'A natural, healthy rise in cortisol 30–45 minutes after waking that promotes morning alertness and energy.'
  },
  {
    hour: 6,
    theme: 'Daily Life',
    title: 'Habit Stacking for Calm Mornings',
    fact: 'Behavioural science shows attaching a new small habit onto an existing daily cue ("After I pour my tea, I will check my 3 priorities") works far better than relying on motivation.',
    dailyAction: 'Pick one steady morning habit and attach a 2-minute desk reset right after it.',
    quickQuestion: 'Why does habit stacking outperform vague resolutions?',
    options: [
      'It borrows a reliable brain cue that is already automatic.',
      'It requires double the willpower.',
      'It eliminates the need for sleep.'
    ],
    correctIndex: 0,
    explanation: 'Existing routines already have strong neural triggers, making the next small action much easier to start.',
    flashcardFront: 'What is "implementation intention" / habit stacking?',
    flashcardBack: 'Linking a desired behaviour to a specific existing cue ("After X, I will do Y") so starting requires less willpower.'
  },
  {
    hour: 7,
    theme: 'Body',
    title: 'Why Hydration Shapes Focus Before You Feel Thirsty',
    fact: 'Even mild dehydration (1–2% fluid loss) can measurably increase perceived tiredness, tension, and difficulty concentrating during morning classes.',
    dailyAction: 'Keep a filled water bottle on your desk during study blocks rather than waiting for afternoon headaches.',
    quickQuestion: 'How does mild dehydration affect school performance?',
    options: [
      'It lowers working memory alertness and raises perceived mental fatigue.',
      'It only affects marathon runners.',
      'It increases reading speed.'
    ],
    correctIndex: 0,
    explanation: 'Your brain is ~75% water; subtle fluid dips force executive networks to work harder for the same concentration.',
    flashcardFront: 'How much dehydration is needed to affect concentration and mood?',
    flashcardBack: 'Even 1–2% mild fluid loss can increase fatigue, headaches, and mental effort during focus tasks.'
  },
  {
    hour: 8,
    theme: 'School',
    title: 'Why First-Period Recall Beats Passive Listening',
    fact: 'When you jot 2 prediction questions before a teacher starts explaining a topic, your brain searches actively for answers—raising retention compared to copying every word verbatim.',
    dailyAction: 'Write one curiosity question at the top of today’s notebook page before class starts.',
    quickQuestion: 'Which note-taking habit builds stronger comprehension in class?',
    options: [
      'Summarising ideas in your own words and noting open questions.',
      'Typing every word the teacher says without pausing.',
      'Highlighting every sentence in bright yellow.'
    ],
    correctIndex: 0,
    explanation: 'Paraphrasing forces generative processing, connecting new facts to concepts you already understand.',
    flashcardFront: 'Why does paraphrasing notes beat verbatim transcription?',
    flashcardBack: 'Putting ideas into your own words requires active mental processing rather than shallow copying.'
  },
  {
    hour: 9,
    theme: 'Mind',
    title: 'The Spotlight Effect in Classrooms & Corridors',
    fact: 'Thomas Gilovich’s psychology studies proved we dramatically overestimate how much people notice our hair, outfit, or small stumbles—most peers are busy worrying about themselves.',
    dailyAction: 'Ask that question in class anyway; others notice far less awkwardly than your anxious brain predicts.',
    quickQuestion: 'In Gilovich’s famous t-shirt experiment, how many people actually noticed an embarrassing shirt?',
    options: [
      'Roughly half as many as the wearer predicted.',
      'Almost 95% of the room.',
      'Everyone who looked for one second.'
    ],
    correctIndex: 0,
    explanation: 'Wearers guessed ~50% noticed, while only ~23% actually did—revealing how inflated self-focused anxiety is.',
    flashcardFront: 'What is the "spotlight effect" in social psychology?',
    flashcardBack: 'Our tendency to overestimate how closely other people observe and remember our appearance or small mistakes.'
  },
  {
    hour: 10,
    theme: 'Daily Life',
    title: 'Decision Fatigue & Why Simple Routines Feel Good',
    fact: 'Every trivial choice—what to wear, what to eat, which tab to open—uses a slice of executive control. Clear routines free mental energy for creative and academic thinking.',
    dailyAction: 'Prep your school bag and outfit layout the night before so mornings feel effortless.',
    quickQuestion: 'Why do consistent routines make "that girl" mornings feel calmer?',
    options: [
      'They reduce unnecessary micro-decisions before important mental work.',
      'They remove the need to eat breakfast.',
      'They freeze your circadian rhythm.'
    ],
    correctIndex: 0,
    explanation: 'Automating low-stakes choices preserves attention for schoolwork, hobbies, and real priorities.',
    flashcardFront: 'How do simple daily routines protect mental energy?',
    flashcardBack: 'They reduce low-stakes decision fatigue, leaving more executive focus for learning and creative tasks.'
  },
  {
    hour: 11,
    theme: 'School',
    title: 'Interleaving: Mix Problem Types Instead of Blocking',
    fact: 'Practising 20 identical maths questions in a row feels smooth, but mixing 3 topic types (interleaving) teaches your brain *which* strategy to pick—just like real exam papers.',
    dailyAction: 'Shuffle flashcards across two or three chapters rather than studying one tidy stack at a time.',
    quickQuestion: 'Why does interleaved practice feel harder yet produce higher exam scores?',
    options: [
      'It forces your brain to distinguish between problem types and choose strategies actively.',
      'It shortens total study time to 2 minutes.',
      'It lets you skip reading the question.'
    ],
    correctIndex: 0,
    explanation: 'Exams never label which chapter a question came from; interleaving trains strategy selection.',
    flashcardFront: 'What is "interleaving" in study science?',
    flashcardBack: 'Mixing different topics or problem types within one study session so your brain practises selecting the right method.'
  },
  {
    hour: 12,
    theme: 'Body',
    title: 'Blood Sugar Swings & The Afternoon Brain Fog',
    fact: 'High-sugar lunches without fibre or protein spike blood glucose fast and trigger a sharp dip 90 minutes later—feeling like sudden laziness when it is actually physiology.',
    dailyAction: 'Pair carbohydrates with protein, healthy fats, or fibre at lunch to keep afternoon focus steady.',
    quickQuestion: 'Why does combining protein and fibre with lunch support afternoon study?',
    options: [
      'It slows glucose absorption so energy reaches the brain steadily.',
      'It turns off the parasympathetic nervous system.',
      'It doubles caffeine half-life.'
    ],
    correctIndex: 0,
    explanation: 'Steadier blood glucose prevents the sharp energy crash that makes afternoon classes feel foggy.',
    flashcardFront: 'Why do balanced meals with fibre and protein prevent afternoon brain fog?',
    flashcardBack: 'They slow carbohydrate digestion, avoiding steep blood-sugar spikes and crashes.'
  },
  {
    hour: 13,
    theme: 'Body',
    title: 'The Post-Lunch Circadian Dip Is Biological',
    fact: 'Around early afternoon (1–3 pm), humans experience a natural dip in alertness built into our circadian rhythm—even without a heavy meal.',
    dailyAction: 'Use early afternoon for light admin, walks, or tidy notes rather than judging yourself for slower speed.',
    quickQuestion: 'What is a smart way to handle the natural early-afternoon alertness dip?',
    options: [
      'Take a brisk 10-minute walk outdoors or tackle structured review tasks.',
      'Drink three coffees at 4 pm.',
      'Assume you have lost motivation permanently.'
    ],
    correctIndex: 0,
    explanation: 'Bright daylight and light movement restore alertness without wrecking tonight’s sleep.',
    flashcardFront: 'What causes the early-afternoon alertness dip?',
    flashcardBack: 'A built-in circadian rhythm dip around 1–3 pm, amplified if lunch was heavy or sleep was short.'
  },
  {
    hour: 14,
    theme: 'Mind',
    title: 'Why Dopamine Is About Anticipation, Not Just Pleasure',
    fact: 'Dopamine spikes strongest in *anticipation* of a reward (like checking if a message arrived) rather than the reward itself—explaining why endless feeds feel compelling yet unsatisfying.',
    dailyAction: 'Make studying rewarding through visible progress ticks and clear end times rather than scroll breaks.',
    quickQuestion: 'When does dopamine release peak during habit loops?',
    options: [
      'During anticipation and uncertain cues before the reward arrives.',
      'Only after finishing a 3-hour textbook.',
      'Only while sleeping.'
    ],
    correctIndex: 0,
    explanation: 'Unpredictable cues keep dopamine firing in anticipation, which is why variable social feeds hook attention.',
    flashcardFront: 'What is dopamine’s primary role in motivation?',
    flashcardBack: 'Signalling anticipation, craving, and prediction error—driving us to seek or repeat cues rather than simply feeling pleasure.'
  },
  {
    hour: 15,
    theme: 'School',
    title: 'The Protégé Effect: Teach an Imaginary Friend',
    fact: 'When students prepare to explain a concept aloud to someone else, they organise ideas better and spot gaps immediately—known as the Protégé Effect.',
    dailyAction: 'After reading a page, explain the main idea aloud in 60 seconds as if teaching a younger sibling.',
    quickQuestion: 'What happens when you try to teach a topic in plain English?',
    options: [
      'You instantly expose any fuzzy areas you thought you understood.',
      'You forget the vocabulary faster.',
      'You need a real classroom to benefit.'
    ],
    correctIndex: 0,
    explanation: 'Explaining simply strips away jargon and tests whether you grasp the true cause-and-effect.',
    flashcardFront: 'What is the "Protégé Effect" in learning?',
    flashcardBack: 'The boost in understanding and recall gained when you learn material with the goal of teaching or explaining it simply to someone else.'
  },
  {
    hour: 16,
    theme: 'Body',
    title: 'The Physiological Sigh: Instant Nervous System Reset',
    fact: 'Two quick inhales through the nose followed by one long slow exhale through the mouth reinflates tiny lung air sacs and triggers the vagus nerve to slow heart rate within seconds.',
    dailyAction: 'Try 3 cycles of double-inhale, long-exhale before starting homework or walking into an exam.',
    quickQuestion: 'Why does making your exhale longer than your inhale calm your heart rate?',
    options: [
      'Long exhales activate vagus nerve parasympathetic braking on the heart.',
      'It raises adrenaline immediately.',
      'It stops oxygen from reaching the muscles.'
    ],
    correctIndex: 0,
    explanation: 'Heart rate naturally slows slightly during exhalation via vagal tone, calming physical stress.',
    flashcardFront: 'How does the "physiological sigh" reduce physical stress quickly?',
    flashcardBack: 'A double nasal inhale followed by a long slow exhale expands alveoli and stimulates vagus-nerve heart-rate slowing.'
  },
  {
    hour: 17,
    theme: 'Body',
    title: 'How Movement Releases BDNF ("Brain Fertiliser")',
    fact: 'Moderate movement—even a brisk 20-minute walk—increases Brain-Derived Neurotrophic Factor (BDNF), a protein that supports new synaptic connections and mood resilience.',
    dailyAction: 'Take a short walk or stretch between school and evening revision to clear mental static.',
    quickQuestion: 'What does BDNF do in the brain after aerobic movement?',
    options: [
      'Supports growth and plasticity of synapses involved in memory and mood.',
      'Blocks all cortisol permanently.',
      'Replaces the need for retrieval practice.'
    ],
    correctIndex: 0,
    explanation: 'BDNF strengthens synaptic plasticity, priming the brain to encode new study material afterward.',
    flashcardFront: 'What is BDNF and how does movement affect it?',
    flashcardBack: 'Brain-Derived Neurotrophic Factor is a protein boosted by physical movement that supports synaptic plasticity, learning, and mood.'
  },
  {
    hour: 18,
    theme: 'Daily Life',
    title: 'Spotting Misleading Claims in Beauty & Wellness Media',
    fact: 'Words like "clinically proven" or dramatic before-and-after photos often rely on tiny sample sizes, no control group, or lighting tricks rather than solid science.',
    dailyAction: 'Ask: "How many people were tested, was there a comparison group, and who funded this?"',
    quickQuestion: 'What makes a skincare or wellness study much more trustworthy?',
    options: [
      'A randomised control group, clear sample size, and independent replication.',
      'A viral 15-second video with glowing studio lighting.',
      'Using the word "detox" three times.'
    ],
    correctIndex: 0,
    explanation: 'Media literacy applies scientific thinking to everyday shopping—protecting both your skin and your wallet.',
    flashcardFront: 'What 3 questions check a wellness or beauty claim critically?',
    flashcardBack: '1) What was the sample size? 2) Was there a control group? 3) Who funded or stands to profit from the claim?'
  },
  {
    hour: 19,
    theme: 'Mind',
    title: 'Cognitive Reappraisal: Naming Stress Changes Your Body',
    fact: 'Reinterpreting exam butterflies ("My body is giving me energy to focus") shifts cardiovascular response toward a healthier challenge state instead of panic.',
    dailyAction: 'When nervous before a test, say: "My heart is beating fast because my brain is gearing up to perform."',
    quickQuestion: 'Why does reframing nervousness as "readiness" work better than saying "Calm down"?',
    options: [
      'Both excitement and anxiety share high arousal, so shifting the label is easier than suppressing the feeling.',
      'It drops heart rate to 30 bpm.',
      'It erases the need to revise.'
    ],
    correctIndex: 0,
    explanation: 'Alison Wood Brooks’ research showed "I am excited" outperforms "Calm down" under performance pressure.',
    flashcardFront: 'What is "cognitive reappraisal" for exam nerves?',
    flashcardBack: 'Reinterpreting physical arousal (fast heart rate) as helpful readiness and energy rather than danger.'
  },
  {
    hour: 20,
    theme: 'School',
    title: 'Why Studying Right Before Bed Protects Memory',
    fact: 'Memory interference studies show reviewing key definitions shortly before sleeping protects them from competing daytime distractions until slow-wave consolidation begins.',
    dailyAction: 'Spend 10 calm minutes reviewing 5 flashcards an hour before lights-out, then put books away.',
    quickQuestion: 'Why can light evening flashcard review outperform cramming at midday?',
    options: [
      'Fewer new distractions interfere before overnight sleep consolidation starts.',
      'Eyes read twice as fast at 8 pm.',
      'Short-term memory becomes infinite at night.'
    ],
    correctIndex: 0,
    explanation: 'Retroactive interference is lower when quiet rest and sleep follow shortly after encoding.',
    flashcardFront: 'Why does quiet pre-sleep review aid retention?',
    flashcardBack: 'It minimises retroactive interference from new daytime inputs right before sleep consolidates the memories.'
  },
  {
    hour: 21,
    theme: 'Mind',
    title: 'Self-Compassion Beats Harsh Self-Criticism After Mistakes',
    fact: 'Psychologist Kristin Neff’s research shows students who treat a poor test mark with realistic kindness ("What went wrong and how do I adjust?") recover motivation faster than harsh self-blame.',
    dailyAction: 'When a mock paper disappoints you, log the fix in one practical line instead of spiralling.',
    quickQuestion: 'How does harsh self-criticism affect future study effort?',
    options: [
      'It triggers threat avoidance and procrastination on the next study session.',
      'It doubles memory stability.',
      'It guarantees an A* next week.'
    ],
    correctIndex: 0,
    explanation: 'Shame activates avoidance; calm curiosity keeps you engaged enough to fix weak topics.',
    flashcardFront: 'Why does self-compassion improve resilience after a bad grade?',
    flashcardBack: 'It lowers threat-driven procrastination so you can inspect mistakes objectively and try better strategies.'
  },
  {
    hour: 22,
    theme: 'Daily Life',
    title: 'Closing the Desk Ritual Signals Safety to Rest',
    fact: 'Physical boundary cues—tidying pens, closing the laptop, writing tomorrow’s #1 starter task—tell your nervous system the workday is officially complete.',
    dailyAction: 'Leave tomorrow’s open page ready on your desk so starting tomorrow takes zero friction.',
    quickQuestion: 'Why does laying out tomorrow’s first page reduce next-day procrastination?',
    options: [
      'It removes start-up friction and ambiguity before you sit down.',
      'It finishes the homework automatically.',
      'It prevents dreaming.'
    ],
    correctIndex: 0,
    explanation: 'Clear visual cues shrink activation energy when you return to the desk.',
    flashcardFront: 'How does an evening "desk reset" help tomorrow’s focus?',
    flashcardBack: 'It lowers activation energy by removing clutter and visualising the exact starting step for tomorrow.'
  },
  {
    hour: 23,
    theme: 'Mind',
    title: 'Why 2 am Thoughts Feel Heavy (Prefrontal Fatigue)',
    fact: 'Late at night, your rational prefrontal cortex is tired while the emotional amygdala stays sensitive—making small worries feel huge until morning daylight restores perspective.',
    dailyAction: 'Treat late-night spirals with a simple rule: "Important decisions wait until 9 am after sleep."',
    quickQuestion: 'Why do minor problems often feel overwhelming late at night?',
    options: [
      'Executive prefrontal regulation fatigues across the day while emotional reactivity remains high.',
      'Gravity increases at midnight.',
      'Long-term memory shuts off.'
    ],
    correctIndex: 0,
    explanation: 'Sleep restores prefrontal top-down calm over emotional circuits.',
    flashcardFront: 'Why do worries feel worse late at night?',
    flashcardBack: 'Prefrontal emotion-regulation resources are depleted by bedtime while amygdala reactivity persists.'
  }
];
