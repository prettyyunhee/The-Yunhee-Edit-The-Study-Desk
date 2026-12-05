import { Course } from './courseTypes';

export const COURSES_PART_2: Course[] = [
  {
    number: '05',
    id: 'history',
    title: 'History & How Societies Change',
    category: 'School Mastery',
    starterQuestion: 'Whose perspective is missing from the version of a historical event we usually hear first?',
    overview:
      'Go beyond memorising isolated dates: learn how historians read primary sources, weigh competing causes, trace technology shifts, and structure top-band essays.',
    whyItMatters:
      'Makes history stories vivid and memorable while sharpening source-analysis skills essential for school essays and informed citizenship.',
    lessons: [
      {
        id: 'hist-1',
        title: 'Lesson 1: Reading Primary Sources & Provenance',
        durationMinutes: 5,
        hook: 'Even a biased diary or propaganda poster is valuable evidence once you ask *why* it was made.',
        coreExplanation:
          'A primary source comes directly from the time being studied (letters, laws, newspapers, photographs), while a secondary source interprets events afterward. Historians examine provenance: Author, Date, Audience, and Purpose.',
        howItWorks:
          'Instead of dismissing a biased source as "useless", explain *what* the bias reveals about attitudes, fear, or persuasion at the time.',
        dailyLifeUse:
          'Practise provenance checks on modern speeches and news clips: who is speaking, to whom, and what outcome do they want?',
        checkQuestion: 'If a wartime poster exaggerates facts, how should a historian treat it?',
        checkOptions: [
          'Ignore it completely because it is inaccurate',
          'Analyse what its exaggeration reveals about official messaging and public mood at the time',
          'Treat every claim on the poster as literal truth'
        ],
        correctIndex: 1,
        checkFeedback:
          'Biased sources are still powerful primary evidence for understanding beliefs, goals, and persuasion.',
        flashcardFront: 'What four questions test a historical source’s provenance?',
        flashcardBack: 'Who created it, when was it made, who was the intended audience, and for what purpose?'
      },
      {
        id: 'hist-2',
        title: 'Lesson 2: Long-Term Causes vs. Trigger Sparks',
        durationMinutes: 5,
        hook: 'Major historical shifts rarely have a single cause—pressure builds quietly before a spark hits.',
        coreExplanation:
          'Historians separate structural/long-term causes (economic strain, inequality, shifting technology) from short-term triggers (an assassination, a law, a sudden crash). Grouping causes into Political, Economic, and Social themes makes essays coherent.',
        howItWorks:
          'Top-grade arguments explain *how* causes interacted rather than simply listing five separate points.',
        dailyLifeUse:
          'Use cause-and-consequence chains whenever explaining why a community, law, or cultural trend changed.',
        checkQuestion: 'What turns a simple list of historical factors into a top-level argument?',
        checkOptions: [
          'Explaining how long-term pressures and short-term triggers interacted—and weighing which mattered most',
          'Memorising 30 unrelated dates',
          'Writing as fast as possible without paragraphs'
        ],
        correctIndex: 0,
        checkFeedback:
          'Prioritising and linking causes shows genuine historical judgement rather than rote recall.',
        flashcardFront: 'How do structural causes differ from trigger events in history?',
        flashcardBack:
          'Structural causes build underlying tension over years or decades; trigger events are immediate sparks that ignite rapid change.'
      },
      {
        id: 'hist-3',
        title: 'Lesson 3: Ordinary Lives & Missing Perspectives',
        durationMinutes: 5,
        hook: 'History is not only kings, treaties, and generals—daily life reveals how change felt on the ground.',
        coreExplanation:
          'Social history investigates diaries, household accounts, folk songs, migration records, and clothing to recover the lives of women, workers, youth, and minorities often omitted from official chronicles.',
        howItWorks:
          'Comparing an official government report against a worker’s letter from the exact same year exposes gaps in power and lived reality.',
        dailyLifeUse:
          'Whenever reading any story about a city or movement, ask whose perspective is missing from the main narrative.',
        checkQuestion: 'Why do historians study household records, letters, and oral histories alongside treaties?',
        checkOptions: [
          'To understand how policies actually affected ordinary people’s daily lives',
          'Because treaties have no dates on them',
          'To replace chronology completely'
        ],
        correctIndex: 0,
        checkFeedback:
          'Combining official records with everyday voices creates a fuller, fairer picture of the past.',
        flashcardFront: 'What is "social history"?',
        flashcardBack:
          'Historical study focused on the lived experiences, work, culture, and perspectives of everyday people rather than only rulers and wars.'
      },
      {
        id: 'hist-4',
        title: 'Lesson 4: How Technology & Trade Remade Daily Life',
        durationMinutes: 5,
        hook: 'Printing presses, railways, electric light, and antibiotics changed human daily experience faster than most kings.',
        coreExplanation:
          'Every leap in communication or transport—from the printing press spreading literacy to railways standardising national clock time—reshapes work, politics, and family routines.',
        howItWorks:
          'Tracing inventions reveals unintended ripple effects: affordable books enabled widespread science and political debate.',
        dailyLifeUse:
          'Ask how today’s smartphones and AI mirror earlier communication revolutions—what got easier, and what new tensions appeared?',
        checkQuestion: 'Why did the 15th-century printing press accelerate scientific and social change?',
        checkOptions: [
          'Ideas could be copied affordably, checked by distant scholars, and preserved accurately',
          'Paper became heavier',
          'Only monarchs were allowed to read'
        ],
        correctIndex: 0,
        checkFeedback:
          'Cheap, accurate reproduction allowed knowledge to compound across borders.',
        flashcardFront: 'How did railways change everyday timekeeping in the 19th century?',
        flashcardBack:
          'Before railways, towns kept local sun-time; train timetables forced countries to adopt unified standard time zones.'
      },
      {
        id: 'hist-5',
        title: 'Lesson 5: Historiography — Why Interpretations Evolve',
        durationMinutes: 4,
        hook: 'The past stays fixed, yet every generation asks new questions of the evidence.',
        coreExplanation:
          'Historiography is the study of *how historians themselves* interpret events over time as newly declassified archives open or new social lenses (economic, environmental, gender) highlight fresh evidence.',
        howItWorks:
          'Mentioning that historians debate an issue ("Earlier historians emphasised X, whereas recent archival work highlights Y") elevates exam essays.',
        dailyLifeUse:
          'When reading competing accounts of any modern event, look for what new evidence or values shaped each narrator.',
        checkQuestion: 'What is "historiography"?',
        checkOptions: [
          'The study of how historical writing and interpretations change across eras',
          'Drawing maps of old castles',
          'Memorising monarchs in reverse order'
        ],
        correctIndex: 0,
        checkFeedback:
          'Recognising changing historical interpretations shows mature critical thinking.',
        flashcardFront: 'Why can two reputable historians reach different conclusions about the same event?',
        flashcardBack:
          'They may weigh different primary sources, focus on different groups, or ask different analytical questions.'
      }
    ]
  },
  {
    number: '06',
    id: 'maths-data',
    title: 'Maths, Statistics & Data Literacy',
    category: 'School Mastery',
    starterQuestion: 'How can two charts show the exact same numbers yet tell opposite stories?',
    overview:
      'Build real-world mathematical intuition—covering percentages, averages vs. outliers, misleading graphs, ratios, and base-rate probability.',
    whyItMatters:
      'Turns abstract numbers into everyday clarity for school exams, shopping discounts, interest rates, and evaluating headlines.',
    lessons: [
      {
        id: 'math-1',
        title: 'Lesson 1: Percentages & The Baseline Trap',
        durationMinutes: 5,
        hook: 'A "100% increase" can still be tiny if the starting number was tiny.',
        coreExplanation:
          'Relative percentage change compares change to the original value, while absolute percentage points measure raw difference. Also remember percentages are not symmetric: losing 50% of £100 leaves £50, and gaining 50% back only reaches £75!',
        howItWorks:
          'Multiplier decimals make percentage maths fast: +15% = ×1.15; -20% = ×0.80. Always ask "Percent of *what*?"',
        dailyLifeUse:
          'Use multipliers to check sale prices mentally in seconds and verify dramatic health or finance headlines.',
        checkQuestion: 'If an item costs £100, rises by 20%, and then goes "20% off", what is the final price?',
        checkOptions: ['£100', '£96', '£104'],
        correctIndex: 1,
        checkFeedback:
          '£100 × 1.20 = £120. Then 20% off £120 is £120 × 0.80 = £96—because the second 20% applies to a larger base!',
        flashcardFront: 'Why does a 20% rise followed by a 20% drop not return you to the starting value?',
        flashcardBack:
          'The 20% decrease applies to the newly enlarged base (1.20 × 0.80 = 0.96, leaving 96% of the original).'
      },
      {
        id: 'math-2',
        title: 'Lesson 2: Mean vs. Median & Why Outliers Skew Averages',
        durationMinutes: 5,
        hook: 'If one billionaire walks into a café, the "average" wealth jumps—even though nobody else got richer.',
        coreExplanation:
          'The mean adds all values and divides by count, making it sensitive to extreme outliers. The median lines values up and picks the middle person, capturing typical experience cleanly.',
        howItWorks:
          'Whenever data is skewed (incomes, house prices, exam marks with a few zeros), check both median and spread (range/IQR).',
        dailyLifeUse:
          'When comparing salaries, house prices, or product ratings, look at the median and distribution rather than one headline average.',
        checkQuestion: 'Which average best represents typical household income in a city with a few extreme billionaires?',
        checkOptions: ['The median', 'The mean', 'The maximum value'],
        correctIndex: 0,
        checkFeedback:
          'Extreme values inflate the mean, whereas the median remains anchored to the true middle household.',
        flashcardFront: 'When should you prefer the median over the mean?',
        flashcardBack:
          'When data is skewed or contains extreme outliers (like income or property prices) that pull the mean away from typical experience.'
      },
      {
        id: 'math-3',
        title: 'Lesson 3: Spotting Misleading Graphs & Gambler’s Fallacy',
        durationMinutes: 6,
        hook: 'Truncated y-axes make a 1% bump look like a cliff edge.',
        coreExplanation:
          'Graph literacy starts at the axes: does the vertical axis start at zero? Are time intervals on the x-axis evenly spaced? In probability, remember independent events have no memory—five coin heads in a row does not make tails "due" next.',
        howItWorks:
          'Mixing different maths topic types during practice (interleaving) trains your brain to choose the right formula without chapter hints.',
        dailyLifeUse:
          'Always inspect axis scales on news charts and remember the Gambler’s Fallacy when weighing streaks.',
        checkQuestion: 'How can a bar chart visually exaggerate a tiny 2% difference between two groups?',
        checkOptions: [
          'By starting the vertical y-axis at 95% instead of 0%',
          'By labelling every bar clearly',
          'By sorting bars alphabetically'
        ],
        correctIndex: 0,
        checkFeedback:
          'Cutting off the bottom of the y-axis visually magnifies small gaps into towering bar differences.',
        flashcardFront: 'What is the Gambler’s Fallacy in probability?',
        flashcardBack:
          'Mistakenly believing past independent random outcomes (like several coin heads in a row) change the probability of the next flip.'
      },
      {
        id: 'math-4',
        title: 'Lesson 4: Ratios, Proportions & Scaling Everyday Recipes or Budgets',
        durationMinutes: 4,
        hook: 'Proportional thinking is the secret shortcut behind cooking, chemistry moles, map scales, and exchange rates.',
        coreExplanation:
          'A ratio compares parts (2 : 3 means 5 total parts). Reducing any problem to "1 unit" first (the unitary method) solves scaling effortlessly—whether adjusting a 4-person recipe for 6 people or finding best-value supermarket sizes.',
        howItWorks:
          'Price-per-100g comparisons use unitary ratios to spot when "family packs" are actually cheaper—or secretly pricier.',
        dailyLifeUse:
          'Compare unit prices on shelf labels rather than headline sticker prices when shopping.',
        checkQuestion: 'If 300g of granola costs £2.40 and 500g costs £3.50, which has better unit value?',
        checkOptions: ['500g (£0.70 per 100g vs £0.80 per 100g)', '300g', 'Both cost the exact same per gram'],
        correctIndex: 0,
        checkFeedback:
          '£2.40 ÷ 3 = £0.80/100g; £3.50 ÷ 5 = £0.70/100g—unitary scaling shows the winner instantly.',
        flashcardFront: 'What is the "unitary method" for solving ratio problems?',
        flashcardBack:
          'Finding the value of 1 single unit first by dividing, then multiplying up to any desired quantity.'
      },
      {
        id: 'math-5',
        title: 'Lesson 5: Base Rates & Why Rare Events Fool Intuition',
        durationMinutes: 5,
        hook: 'Even a 95%-accurate test produces mostly false alarms if the condition being tested is very rare.',
        coreExplanation:
          'Base-rate neglect happens when people focus on a dramatic symptom or test accuracy while ignoring how rare the underlying group is in the overall population.',
        howItWorks:
          'Drawing a quick 1,000-person frequency tree (splitting healthy vs. affected first) makes conditional probability crystal clear.',
        dailyLifeUse:
          'Before panicking over a vague symptom search online, remember common harmless causes have vastly higher base rates than rare scares.',
        checkQuestion: 'What is "base-rate neglect"?',
        checkOptions: [
          'Ignoring how common or rare something is overall when judging probability from a single clue',
          'Rounding numbers to two decimal places',
          'Adding probabilities over 100%'
        ],
        correctIndex: 0,
        checkFeedback:
          'Always anchor probability estimates in the overall population rate before updating on new clues.',
        flashcardFront: 'How do frequency trees help avoid base-rate errors?',
        flashcardBack:
          'They start with concrete whole numbers (e.g., 1,000 people) split by actual population rate before applying test accuracy.'
      }
    ]
  },
  {
    number: '07',
    id: 'writing-rhetoric',
    title: 'Writing, Rhetoric & Essay Craft',
    category: 'School Mastery',
    starterQuestion: 'What separates a clear, persuasive A-grade essay from a ramble full of long words?',
    overview:
      'Master thesis statements, paragraph architecture (Claim → Evidence → Analysis), counter-arguments, classical rhetoric (Ethos/Pathos/Logos), and calm editing.',
    whyItMatters:
      'Upgrades every humanities essay, personal statement, lab report, speech, and email you write.',
    lessons: [
      {
        id: 'writ-1',
        title: 'Lesson 1: The 5-Minute Plan & Thesis Spine',
        durationMinutes: 5,
        hook: 'Spending 5 minutes planning saves 20 minutes of panicking mid-paragraph.',
        coreExplanation:
          'Strong essays answer the exact question asked—not the topic you hoped would come up. A clear thesis states your central line of argument in one or two direct sentences, giving every body paragraph a destination.',
        howItWorks:
          'Jot your thesis + 3 topic sentences + 1 piece of evidence per paragraph before writing full prose.',
        dailyLifeUse:
          'Start emails, presentations, and essays with your main point upfront instead of burying it at the end.',
        checkQuestion: 'What makes a strong essay thesis statement?',
        checkOptions: [
          'A clear, arguable answer to the prompt that previews your core reasoning',
          'Repeating the dictionary definition of the topic',
          'Saving your actual opinion for the final sentence of the conclusion'
        ],
        correctIndex: 0,
        checkFeedback:
          'An arguable thesis gives your essay direction and helps examiners track your reasoning immediately.',
        flashcardFront: 'What is a thesis statement’s job in an essay?',
        flashcardBack:
          'To state your direct, arguable answer to the prompt upfront and guide the direction of every supporting paragraph.'
      },
      {
        id: 'writ-2',
        title: 'Lesson 2: Claim → Evidence → Why It Matters',
        durationMinutes: 5,
        hook: 'Dropping a quote without analysing it is like handing someone ingredients instead of cooking the meal.',
        coreExplanation:
          'Each paragraph should advance one clear idea: 1) Topic claim, 2) Concise embedded evidence or data, 3) Analysis explaining *how* that evidence proves your claim and links back to the essay question.',
        howItWorks:
          'Replacing vague phrases like "This shows..." with active verbs ("This exposes...", "This complicates...") deepens analysis instantly.',
        dailyLifeUse:
          'Whenever making a point in class discussion, follow an observation immediately with *why* it matters.',
        checkQuestion: 'What is the most common mistake students make right after quoting a text or study?',
        checkOptions: [
          'Moving on without unpacking *how* specific words or numbers support their point',
          'Embedding short quotes smoothly inside their own sentence',
          'Linking back to the prompt'
        ],
        correctIndex: 0,
        checkFeedback:
          'Examiners award top marks for your explanation of the evidence, not merely proving you memorised a quote.',
        flashcardFront: 'What are the three core moves inside a strong analytical paragraph?',
        flashcardBack:
          '1) Clear topic claim, 2) Specific embedded evidence/example, and 3) Analytical commentary linking it back to the thesis.'
      },
      {
        id: 'writ-3',
        title: 'Lesson 3: Editing Out Clutter & Rhythm',
        durationMinutes: 4,
        hook: 'Good writing is usually clear thinking with the extra padding trimmed away.',
        coreExplanation:
          'First drafts are for getting ideas onto paper; editing is for sharpening them. Reading a paragraph aloud (even quietly in your head) instantly reveals run-on sentences, repetitive words, and missing transitions.',
        howItWorks:
          'Vary sentence length deliberately: pair medium explanatory sentences with crisp short punchlines for emphasis.',
        dailyLifeUse:
          'Leave 4 minutes at the end of timed exams strictly to reread your opening, topic sentences, and final line.',
        checkQuestion: 'Why is reading your draft aloud (or subvocalising) so effective for editing?',
        checkOptions: [
          'Your ear catches clunky phrasing, missing words, and monotonous sentence length your eyes gloss over',
          'It doubles the word count',
          'It fixes spelling without reading'
        ],
        correctIndex: 0,
        checkFeedback:
          'Hearing the rhythm forces you to process every word rather than skimming past errors.',
        flashcardFront: 'Why should drafting and editing happen in two separate stages?',
        flashcardBack:
          'Perfectionist editing mid-sentence stalls flow; separating creation from trimming produces clearer ideas and sharper prose.'
      },
      {
        id: 'writ-4',
        title: 'Lesson 4: Counter-Arguments & Nuance',
        durationMinutes: 5,
        hook: 'Fairly addressing the strongest objection to your view makes your argument twice as convincing.',
        coreExplanation:
          'Weak essays pretend opposing evidence does not exist. Nuanced essays acknowledge a strong counter-point ("Critics reasonably note X; however, Y outweighs it because...")—showing mature critical judgement.',
        howItWorks:
          'Using concession phrases ("While...", "Although...") builds intellectual credibility immediately.',
        dailyLifeUse:
          'In friendly debates, summarise the other person’s best point fairly before offering your angle—people actually listen.',
        checkQuestion: 'Why does including a thoughtful counter-argument strengthen an essay?',
        checkOptions: [
          'It proves you evaluated multiple sides before reaching a reasoned conclusion',
          'It cancels your own thesis',
          'It fills space without analysis'
        ],
        correctIndex: 0,
        checkFeedback:
          'Handling objections directly earns top critical-evaluation marks.',
        flashcardFront: 'What is a "steelman" counter-argument?',
        flashcardBack:
          'Representing the strongest, fairest version of an opposing view before explaining why your conclusion still holds.'
      },
      {
        id: 'writ-5',
        title: 'Lesson 5: Ethos, Pathos & Logos in Speeches & Daily Life',
        durationMinutes: 5,
        hook: 'Aristotle’s 2,300-year-old persuasion triangle still powers every great talk and pitch today.',
        coreExplanation:
          'Persuasive communication blends Ethos (credibility and care), Pathos (vivid human story and emotion), and Logos (clear evidence and logic). Relying on dry facts alone bores listeners; relying on pure emotion feels manipulative.',
        howItWorks:
          'Start with one relatable story (Pathos), establish why you care or know (Ethos), and back it with crisp facts (Logos).',
        dailyLifeUse:
          'Use all three when pitching a club idea at school, writing a cover letter, or promoting your own project.',
        checkQuestion: 'What do Ethos, Pathos, and Logos represent in rhetoric?',
        checkOptions: [
          'Credibility/trust, emotional resonance, and logical evidence',
          'Font size, margin width, and paper colour',
          'Grammar, spelling, and punctuation'
        ],
        correctIndex: 0,
        checkFeedback:
          'Balancing trust, human connection, and evidence persuades both hearts and minds.',
        flashcardFront: 'What are Aristotle’s three appeals in persuasive speaking?',
        flashcardBack: 'Ethos (speaker credibility), Pathos (emotional connection), and Logos (logical reasoning and evidence).'
      }
    ]
  },
  {
    number: '08',
    id: 'science-experiments',
    title: 'Science & How Experiments Work',
    category: 'School Mastery',
    starterQuestion: 'How do scientists test whether a medicine, study hack, or law of physics actually works?',
    overview:
      'Master the universal toolkit across biology, chemistry, and physics: variables, control groups, energy conservation, forces, and DNA/evolution.',
    whyItMatters:
      'Boosts science practical marks and gives you a reliable filter for pseudoscience in everyday life.',
    lessons: [
      {
        id: 'sci-1',
        title: 'Lesson 1: Independent, Dependent & Control Variables',
        durationMinutes: 5,
        hook: 'Change two things at once in an experiment and you can never prove which one caused the result.',
        coreExplanation:
          'In a fair scientific test: the Independent Variable (IV) is the *one* factor you deliberately change; the Dependent Variable (DV) is what you measure; Control Variables are everything kept constant so comparisons stay fair.',
        howItWorks:
          'A placebo or untreated control group provides the baseline—showing how much change would happen anyway from time or expectation.',
        dailyLifeUse:
          'When testing a new skincare product or study routine, change just one variable for two weeks so you know what actually helped.',
        checkQuestion: 'If you change both study music *and* study time of day in the same week, what goes wrong scientifically?',
        checkOptions: [
          'Variables are confounded—you cannot tell which change improved your focus',
          'Your sample size doubles automatically',
          'Your dependent variable disappears'
        ],
        correctIndex: 0,
        checkFeedback:
          'Confounded variables prevent isolating cause and effect—change one independent variable at a time.',
        flashcardFront: 'What is the difference between an independent, dependent, and control variable?',
        flashcardBack:
          'Independent = what you deliberately change; Dependent = what you measure; Control = factors kept constant for a fair test.'
      },
      {
        id: 'sci-2',
        title: 'Lesson 2: Sample Size, Blind Tests & Repeatability',
        durationMinutes: 5,
        hook: 'Testing something on 4 friends is an anecdote; testing on 400 randomly assigned people is data.',
        coreExplanation:
          'Tiny groups suffer from random luck. Double-blind trials hide who received the real treatment from both participants and researchers so unconscious expectations cannot skew measurements.',
        howItWorks:
          'Single studies can still get lucky; trustworthy science relies on replication by independent labs.',
        dailyLifeUse:
          'Wait for replicated, controlled human evidence before trusting dramatic one-off "breakthrough" headlines.',
        checkQuestion: 'Why are clinical trials often "double-blind"?',
        checkOptions: [
          'So neither participants’ expectations nor researchers’ unconscious bias skew the results',
          'So researchers do not need a control group',
          'To keep the sample size under 5 people'
        ],
        correctIndex: 0,
        checkFeedback:
          'Blinding removes placebo expectations and observer bias from both sides of the test.',
        flashcardFront: 'Why is replication crucial in science?',
        flashcardBack:
          'Independent labs repeating an experiment confirm that an original finding wasn’t a fluke, error, or coincidence.'
      },
      {
        id: 'sci-3',
        title: 'Lesson 3: Mental Models Across Physics & Chemistry',
        durationMinutes: 5,
        hook: 'At the deepest level, chemistry and physics follow conservation rules and particle interactions.',
        coreExplanation:
          'Matter is built from atoms constantly jiggling with thermal energy; chemical reactions rearrange bonds without creating or destroying atoms (conservation of mass); energy shifts stores without disappearing (conservation of energy).',
        howItWorks:
          'Drawing particles, force arrows, or energy transfer pathways from memory reveals gaps instantly.',
        dailyLifeUse:
          'Notice everyday physics and chemistry everywhere—from why metal spoons feel colder than wooden ones (thermal conductivity) to why baking powder bubbles.',
        checkQuestion: 'Why does a metal spoon feel colder than a wooden spoon at the exact same room temperature?',
        checkOptions: [
          'Metal conducts heat away from your warm hand much faster than wood does',
          'Metal stores negative temperature naturally',
          'Wood generates heat'
        ],
        correctIndex: 0,
        checkFeedback:
          'Both spoons sit at room temperature; metal feels cold because thermal conductivity pulls heat out of your skin rapidly.',
        flashcardFront: 'What does the Law of Conservation of Mass state in chemistry?',
        flashcardBack:
          'Atoms are rearranged—never created or destroyed—during chemical reactions, so total mass of reactants equals total mass of products.'
      },
      {
        id: 'sci-4',
        title: 'Lesson 4: Forces, Momentum & Everyday Physics Intuition',
        durationMinutes: 5,
        hook: 'Seatbelts, crumble zones, and running shoes all cheat impact force by stretching collision time.',
        coreExplanation:
          'Newton’s Laws govern everyday motion: objects keep moving or resting unless an unbalanced force acts; Force = Mass × Acceleration; and stretching stopping time dramatically cuts peak impact force.',
        howItWorks:
          'Bending knees when landing from a jump increases stopping time—protecting joints through impulse physics.',
        dailyLifeUse:
          'Explain why padded packages and bike helmets work: they spread deceleration over milliseconds so peak force stays low.',
        checkQuestion: 'Why do car airbags reduce injury during a collision?',
        checkOptions: [
          'They lengthen the stopping time of your body, lowering the peak force experienced',
          'They eliminate momentum completely before the crash',
          'They make the car heavier'
        ],
        correctIndex: 0,
        checkFeedback:
          'Increasing collision time reduces average force (Impulse = Force × Time).',
        flashcardFront: 'How do crumble zones and airbags reduce impact force using physics?',
        flashcardBack:
          'They extend the time over which momentum changes to zero, reducing the peak force acting on passengers.'
      },
      {
        id: 'sci-5',
        title: 'Lesson 5: DNA, Genes & How Natural Selection Works',
        durationMinutes: 5,
        hook: 'Evolution is not organisms "trying" to adapt—environments filter random variation across generations.',
        coreExplanation:
          'DNA stores biological instructions as sequences of four bases (A, T, C, G) coding for proteins. Random mutations create variation; traits that help organisms survive and reproduce pass on more frequently—driving natural selection.',
        howItWorks:
          'Stopping antibiotics early leaves slightly resistant bacteria alive to multiply—natural selection happening in real time.',
        dailyLifeUse:
          'Always finish prescribed antibiotic courses exactly as directed by a doctor to slow antibiotic resistance.',
        checkQuestion: 'Why is finishing a full prescribed antibiotic course important biologically?',
        checkOptions: [
          'Stopping early can leave the toughest partially resistant bacteria alive to multiply',
          'Antibiotics expire after two days',
          'Bacteria turn into viruses'
        ],
        correctIndex: 0,
        checkFeedback:
          'Incomplete doses select for resistant strains—natural selection in action.',
        flashcardFront: 'What are the four steps of natural selection?',
        flashcardBack:
          'Genetic variation exists, environmental pressures create competition, better-suited traits survive/reproduce more, and advantageous alleles pass to offspring.'
      }
    ]
  }
];
