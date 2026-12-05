import { Course } from './courseTypes';

export const COURSES_PART_3: Course[] = [
  {
    number: '09',
    id: 'media-literacy',
    title: 'Media Literacy & Critical Thinking',
    category: 'Digital & Earth',
    starterQuestion: 'How do fact-checkers verify a dramatic post, headline, or photo in under 60 seconds?',
    overview:
      'Build sharper everyday judgement online: master lateral reading, framing analysis, correlation vs. causation, visual verification, and spotting persuasive fallacies.',
    whyItMatters:
      'Protects your attention, mood, and decisions from outrage bait, misleading screenshots, and disguised ads.',
    lessons: [
      {
        id: 'med-1',
        title: 'Lesson 1: Lateral Reading Over Staring at One Page',
        durationMinutes: 5,
        hook: 'Polished website design can make unreliable sources look prestigious at first glance.',
        coreExplanation:
          'Amateur readers evaluate a webpage vertically (reading down its About page). Professional fact-checkers read *laterally*: they immediately open a new search tab to see who funds the site, what independent experts say, and where the original data came from.',
        howItWorks:
          'Tracing claims back to primary reports exposes cherry-picked numbers and missing context fast.',
        dailyLifeUse:
          'Before sharing a shocking statistic from a screenshot, search the original study or two reputable outlets covering it.',
        checkQuestion: 'What is "lateral reading" when checking an unfamiliar online claim?',
        checkOptions: [
          'Leaving the page to check what independent external sources say about the author and evidence',
          'Reading the website’s own About page carefully',
          'Checking how sleek the website logo looks'
        ],
        correctIndex: 0,
        checkFeedback:
          'External verification stops unreliable sites from grading their own trustworthiness.',
        flashcardFront: 'Why does "lateral reading" outperform reading a single website vertically?',
        flashcardBack:
          'Because any site can write a flattering About page; checking independent external sources reveals true credibility and funding.'
      },
      {
        id: 'med-2',
        title: 'Lesson 2: Outrage Bait, Framing & Sunk Attention',
        durationMinutes: 5,
        hook: 'Posts that spark moral outrage or panic spread far faster than calm explanations.',
        coreExplanation:
          'Social platforms reward high engagement. Headlines often frame nuanced events as simple villains-vs-victims stories or crop quotes out of context to trigger instant emotional reactions.',
        howItWorks:
          'Comparing two different news headlines on the exact same day reveals how word choice steers reader emotion.',
        dailyLifeUse:
          'Whenever a post makes you feel sudden fury or urgency, wait 15 seconds and ask: "What is missing outside this screenshot?"',
        checkQuestion: 'Why do dramatic, polarising posts appear disproportionately in social feeds?',
        checkOptions: [
          'High-arousal emotions drive rapid comments and shares, which ranking algorithms reward',
          'Calm stories are illegal online',
          'Short headlines always contain complete context'
        ],
        correctIndex: 0,
        checkFeedback:
          'Engagement algorithms amplify strong emotional reactions regardless of nuance or accuracy.',
        flashcardFront: 'What is "framing" in media literacy?',
        flashcardBack:
          'Choosing which details, adjectives, or camera angles to highlight—shaping how audiences interpret an event without necessarily inventing facts.'
      },
      {
        id: 'med-3',
        title: 'Lesson 3: Correlation vs. Causation in Headlines',
        durationMinutes: 5,
        hook: '"People who drink X live longer" rarely means X caused the extra years.',
        coreExplanation:
          'Observational studies often find two things moving together (correlation). Hidden confounding factors—like income, sleep, or exercise—frequently explain both.',
        howItWorks:
          'Only well-controlled experiments isolate true causation from everyday lifestyle overlap.',
        dailyLifeUse:
          'Spot the jump whenever an article turns "associated with" in a research paper into "causes" in the headline.',
        checkQuestion: 'A survey finds students who own more books score higher on reading tests. What is the hidden confounder?',
        checkOptions: [
          'Family educational habits, quiet study support, and reading time at home',
          'Paper ink improving eyesight directly',
          'Book weight strengthening arm muscles'
        ],
        correctIndex: 0,
        checkFeedback:
          'Confounding variables explain many dramatic lifestyle headlines—correlation alone does not prove causation.',
        flashcardFront: 'What is a "confounding variable" in a study?',
        flashcardBack:
          'An unmeasured third factor that influences both variables being studied, creating a misleading appearance of cause and effect.'
      },
      {
        id: 'med-4',
        title: 'Lesson 4: Recontextualised Photos, AI Clips & Visual Verification',
        durationMinutes: 5,
        hook: 'Most fake viral images are not Photoshopped—they are real photos from a different year or country.',
        coreExplanation:
          'Misleading posts frequently recycle dramatic weather, crowd, or protest photos from years ago with a brand-new caption. Checking lighting shadows, background signs, weather, and original photographers catches visual misdirection quickly.',
        howItWorks:
          'Wait for established visual verification desks to trace the earliest upload date of a shocking viral clip.',
        dailyLifeUse:
          'Never trust an uncredited dramatic clip on a repost account until at least two verified reports confirm when and where it happened.',
        checkQuestion: 'What is the most common form of visual misinformation online?',
        checkOptions: [
          'Taking a real older photograph out of its original time, place, and caption context',
          'Black-and-white filters',
          'Square aspect ratios'
        ],
        correctIndex: 0,
        checkFeedback:
          'Context stripping tricks people precisely because the photo itself looks completely real.',
        flashcardFront: 'What does "recontextualised media" mean?',
        flashcardBack:
          'Sharing a real image or video clip with a false date, location, or backstory to mislead viewers.'
      },
      {
        id: 'med-5',
        title: 'Lesson 5: Spotting Logical Fallacies & Disguised Ads',
        durationMinutes: 5,
        hook: 'Attacking a person’s appearance instead of their argument is an instant sign of weak reasoning.',
        coreExplanation:
          'Common reasoning traps include Strawman (distorting an opponent’s point into a silly caricature), Ad Hominem (insulting the speaker instead of answering the claim), and False Dilemma ("Either agree with X or you hate Y"). Meanwhile, undisclosed sponsorships blend ads seamlessly into casual advice.',
        howItWorks:
          'Spotting the structure of a fallacy neutralises manipulation in debates and comment sections.',
        dailyLifeUse:
          'Look for subtle promotional framing—ask whether a creator actually uses something daily or was paid for a 30-second read.',
        checkQuestion: 'What is a "Strawman" fallacy?',
        checkOptions: [
          'Misrepresenting someone’s argument as an extreme caricature so it is easier to attack',
          'Providing three peer-reviewed citations',
          'Admitting when you changed your mind'
        ],
        correctIndex: 0,
        checkFeedback:
          'Calling out strawman distortions keeps discussions honest and grounded.',
        flashcardFront: 'How do Ad Hominem and Strawman fallacies differ?',
        flashcardBack:
          'Ad Hominem attacks the person instead of their idea; Strawman distorts their idea into an easier-to-attack caricature.'
      }
    ]
  },
  {
    number: '10',
    id: 'coding',
    title: 'Coding, Algorithms & Digital Logic',
    category: 'Digital & Earth',
    starterQuestion: 'How do apps turn lines of text into interactive tools—and how do recommendation feeds decide what comes next?',
    overview:
      'Demystify programming logic, state, loops, spreadsheets, digital privacy, and recommendation algorithms so you understand the digital world from the inside out.',
    whyItMatters:
      'Gives you real problem-solving skills for school computing, science data analysis, online safety, and launching your own web projects.',
    lessons: [
      {
        id: 'code-1',
        title: 'Lesson 1: State, Inputs & Step-by-Step Logic',
        durationMinutes: 5,
        hook: 'Every complex app boils down to stored data (state), clear rules, and visual updates.',
        coreExplanation:
          'Programming rests on simple building blocks: variables (storing values), conditionals (`if / else` decisions), loops (repeating cleanly), and functions (reusable steps). Bugs happen when assumptions about inputs break.',
        howItWorks:
          'Breaking a big problem into tiny predictable steps (decomposition) is the core superpower of computational thinking.',
        dailyLifeUse:
          'Apply decomposition to daunting school projects—break "Finish coursework" into 6 concrete, checkable sub-tasks.',
        checkQuestion: 'What does "decomposition" mean in computational problem-solving?',
        checkOptions: [
          'Breaking one large complex problem into smaller, manageable sub-problems',
          'Deleting all code and starting over',
          'Memorising keyboard shortcuts'
        ],
        correctIndex: 0,
        checkFeedback:
          'Decomposition turns overwhelming projects into small, testable steps—useful in both coding and schoolwork.',
        flashcardFront: 'What are the four core building blocks of basic programming logic?',
        flashcardBack: 'Variables (state), conditionals (if/else branching), loops (repetition), and functions (reusable steps).'
      },
      {
        id: 'code-2',
        title: 'Lesson 2: How Recommendation Algorithms Shape Attention',
        durationMinutes: 5,
        hook: 'Your feed is not random—it is an ongoing prediction engine testing what holds your eyes longest.',
        coreExplanation:
          'Modern feeds combine collaborative filtering ("people who lingered on A also lingered on B") with real-time dwell signals—tracking how many milliseconds you pause before scrolling past.',
        howItWorks:
          'Because algorithms optimise for watch time rather than your goals, lingering on anxiety-inducing or pointless content teaches the system to serve more of it.',
        dailyLifeUse:
          'Curate deliberately: unfollow draining accounts, mute autoplay, and actively search topics you actually want to learn.',
        checkQuestion: 'What signal do short-video algorithms weigh heavily besides likes?',
        checkOptions: [
          'Watch time, replays, and how quickly you scroll away',
          'Your school timetable',
          'Your battery percentage'
        ],
        correctIndex: 0,
        checkFeedback:
          'Implicit dwell time and replays tell recommendation models what holds attention even when you never tap Like.',
        flashcardFront: 'What is "collaborative filtering" in recommendation systems?',
        flashcardBack:
          'Predicting what you will watch or buy by finding patterns among users who interacted with similar items.'
      },
      {
        id: 'code-3',
        title: 'Lesson 3: Spreadsheets & Data Hygiene',
        durationMinutes: 5,
        hook: 'Knowing 5 spreadsheet formulas puts you ahead in science labs, group projects, and personal budgeting.',
        coreExplanation:
          'Tidy tables use one column per variable and consistent units. Formulas like `SUM`, `AVERAGE`, `MEDIAN`, `COUNTIF`, and percentage-change rules let you audit any dataset cleanly.',
        howItWorks:
          'Always separate raw collected data from summary calculations so mistakes never overwrite original measurements.',
        dailyLifeUse:
          'Use a simple spreadsheet to track revision mock scores by topic—spotting weak chapters objectively.',
        checkQuestion: 'Why should raw data stay separate from calculated totals in a spreadsheet?',
        checkOptions: [
          'So formulas never accidentally corrupt or overwrite your original measurements',
          'Because spreadsheets only allow 10 rows',
          'To hide errors'
        ],
        correctIndex: 0,
        checkFeedback:
          'Preserving raw input data makes every calculation auditable and reversible.',
        flashcardFront: 'What makes a data table "tidy" for analysis?',
        flashcardBack: 'One variable per column, one observation per row, and consistent units throughout.'
      },
      {
        id: 'code-4',
        title: 'Lesson 4: How the Web Works (HTML, CSS, JS & Requests)',
        durationMinutes: 5,
        hook: 'Every website you open is just structured content, visual styling, and interactive scripts travelling in milliseconds.',
        coreExplanation:
          'When you visit a site, your browser sends an HTTP request to a server, which returns HTML (page structure), CSS (colours, spacing, typography), and JavaScript (buttons, timers, animations, live updates).',
        howItWorks:
          'Understanding these three layers lets you build personal portfolios, small business landing pages, or study tools yourself.',
        dailyLifeUse:
          'Knowing how URLs, forms, and HTTPS locks work keeps you safer and more independent online.',
        checkQuestion: 'What are the three core roles of HTML, CSS, and JavaScript on a web page?',
        checkOptions: [
          'HTML = structure, CSS = visual style, JavaScript = interactive behaviour',
          'HTML = speed, CSS = passwords, JavaScript = electricity',
          'All three do the exact same thing'
        ],
        correctIndex: 0,
        checkFeedback:
          'Every modern web app builds on that clean three-layer separation.',
        flashcardFront: 'What does HTTPS protect when you browse a site?',
        flashcardBack:
          'It encrypts data moving between your browser and the server so third parties on the network cannot read or tamper with it.'
      },
      {
        id: 'code-5',
        title: 'Lesson 5: Digital Security, Passphrases & Phishing Defence',
        durationMinutes: 4,
        hook: 'Most account breaches happen through reused passwords or hasty clicks—not movie-style hacking.',
        coreExplanation:
          'Reusing one password across sites means a single leak unlocks everything. Unique long passphrases (4 unrelated words) stored in a password manager paired with 2-Factor Authentication (2FA) block nearly all common attacks.',
        howItWorks:
          'Phishing messages manufacture urgent panic ("Your account closes in 2 hours—click here!") to stop you checking the real sender domain.',
        dailyLifeUse:
          'Turn on app-based 2FA on your email and main accounts today—your email is the master key to everything else.',
        checkQuestion: 'What protects online accounts strongest against credential leaks?',
        checkOptions: [
          'Unique passphrases per site paired with Two-Factor Authentication (2FA)',
          'Using the same clever password everywhere',
          'Changing one number at the end each year'
        ],
        correctIndex: 0,
        checkFeedback:
          'Unique passphrases stop one breach spreading, while 2FA stops attackers even if a password leaks.',
        flashcardFront: 'What is the easiest way to spot a phishing email or DM?',
        flashcardBack:
          'Artificial urgency ("act immediately!"), mismatched sender domain addresses, and requests to log in through an unexpected link.'
      }
    ]
  },
  {
    number: '11',
    id: 'earth-geography',
    title: 'Earth, Climate & Human Geography',
    category: 'Digital & Earth',
    starterQuestion: 'How do street trees, ocean currents, and city planning shape both local weather and global climate?',
    overview:
      'Connect physical landscapes with human choices—exploring feedback loops, urban heat islands, ecosystems, water cycles, and evidence-based sustainability.',
    whyItMatters:
      'Brings school geography to life and helps you distinguish genuine climate solutions from empty greenwashing.',
    lessons: [
      {
        id: 'geo-1',
        title: 'Lesson 1: Urban Heat Islands & City Design',
        durationMinutes: 5,
        hook: 'Two streets in the same city can feel 5°C apart on a sunny afternoon.',
        coreExplanation:
          'Dark tarmac and dense concrete absorb solar radiation all day and release heat slowly at night—creating an Urban Heat Island. Tree canopy shade, parks, pale roofs, and water features cool streets through shading and evapotranspiration.',
        howItWorks:
          'Geography is strongest when physical processes (albedo, heat capacity) meet human decisions (housing, transit, green equity).',
        dailyLifeUse:
          'Notice how shade, breeze corridors, and materials shape comfort in your own town or school grounds.',
        checkQuestion: 'Why do dark asphalt roads make city centres warmer at night than nearby parks?',
        checkOptions: [
          'Low albedo surfaces absorb more daytime solar energy and re-radiate it slowly after sunset',
          'Cars absorb sunlight into their tyres',
          'Parks block the wind completely'
        ],
        correctIndex: 0,
        checkFeedback:
          'Dark low-albedo tarmac absorbs heat strongly, whereas vegetation shades ground and cools air via transpiration.',
        flashcardFront: 'What is "albedo" in Earth science?',
        flashcardBack:
          'The fraction of incoming sunlight reflected by a surface—bright snow and pale roofs have high albedo; dark oceans and tarmac have low albedo.'
      },
      {
        id: 'geo-2',
        title: 'Lesson 2: Climate Feedback Loops',
        durationMinutes: 5,
        hook: 'Earth systems do not respond in straight lines—feedback loops can amplify or steady change.',
        coreExplanation:
          'Positive (amplifying) feedback accelerates a shift: warming melts bright sea ice, exposing dark ocean that absorbs even more heat. Negative (stabilising) feedback dampens shifts.',
        howItWorks:
          'Oceans act as massive heat and carbon buffers, absorbing over 90% of excess trapped heat—slowing air warming while warming marine ecosystems.',
        dailyLifeUse:
          'Understand why small global temperature averages (1.5°C vs 2°C) shift extreme rainfall and heatwaves dramatically.',
        checkQuestion: 'Why is ice-albedo loss an amplifying (positive) climate feedback loop?',
        checkOptions: [
          'Melting bright ice reveals dark ocean water, which absorbs more heat and melts more ice',
          'Melting ice reflects more sunlight into space',
          'Positive means desirable for penguins'
        ],
        correctIndex: 0,
        checkFeedback:
          'In systems science, "positive feedback" means self-reinforcing change, not "good".',
        flashcardFront: 'Why is the ice-albedo effect an amplifying feedback loop?',
        flashcardBack:
          'Warming melts reflective ice, exposing darker land or ocean that absorbs more solar heat, driving further warming.'
      },
      {
        id: 'geo-3',
        title: 'Lesson 3: Real Sustainability Beyond Greenwashing',
        durationMinutes: 5,
        hook: 'Reusing what you already own almost always beats buying a brand-new "eco" version.',
        coreExplanation:
          'Lifecycle thinking measures impact across raw extraction, manufacturing energy, shipping, use, and disposal. Greenwashing uses earthy packaging or vague words ("planet-friendly") while hiding the main impact.',
        howItWorks:
          'Extending the lifespan of clothes, phones, and laptops cuts manufacturing emissions immediately.',
        dailyLifeUse:
          'Shop your own wardrobe first, mend small tears, and buy durable second-hand basics when replacing worn items.',
        checkQuestion: 'Which clothing habit generally saves the largest environmental footprint?',
        checkOptions: [
          'Wearing and caring for clothes you already own for years longer',
          'Buying new fast-fashion haul items labelled "conscious"',
          'Throwing away cotton items after two wears'
        ],
        correctIndex: 0,
        checkFeedback:
          'Manufacturing fabric and dyeing textiles account for most garment emissions; longevity beats new "green" labels.',
        flashcardFront: 'What is "greenwashing"?',
        flashcardBack:
          'Marketing that exaggerates or implies environmental care through vague claims or imagery without meaningful impact reductions.'
      },
      {
        id: 'geo-4',
        title: 'Lesson 4: Water Cycles, Flooding & Sponge Cities',
        durationMinutes: 5,
        hook: 'Paving over soil turns gentle rain into flash floods.',
        coreExplanation:
          'Healthy soil, wetlands, and tree roots absorb rainwater slowly (infiltration), recharging groundwater. Impermeable concrete forces water across streets instantly into overwhelmed drains—"sponge cities" restore permeable paving and rain gardens.',
        howItWorks:
          'Managing flood risk upstream with wetlands often beats pouring taller concrete walls downstream.',
        dailyLifeUse:
          'Observe how permeable soil vs. sealed tarmac behaves after heavy rain in your neighbourhood.',
        checkQuestion: 'Why do concrete-heavy towns flood faster during heavy storms than wooded valleys?',
        checkOptions: [
          'Impermeable surfaces block soil infiltration, speeding surface runoff directly into drains and rivers',
          'Concrete creates extra rain clouds',
          'Trees push water back up into the sky instantly'
        ],
        correctIndex: 0,
        checkFeedback:
          'Permeable ground slows peak discharge dramatically—the core idea behind sponge-city planning.',
        flashcardFront: 'What is a "sponge city" in urban geography?',
        flashcardBack:
          'Urban design using parks, wetlands, permeable pavements, and green roofs to absorb rainwater naturally and prevent flash flooding.'
      },
      {
        id: 'geo-5',
        title: 'Lesson 5: Renewable Grids, Storage & Energy Transitions',
        durationMinutes: 5,
        hook: 'Wind and solar are now the cheapest electricity sources in many regions—the challenge is storing and moving power.',
        coreExplanation:
          'Clean grids combine diverse generation (solar, wind, hydro, nuclear) with batteries, pumped hydro storage, smart demand shifting, and high-voltage interconnectors linking sunny and windy regions.',
        howItWorks:
          'Energy density and transmission losses explain why electrifying heating and transport cuts wasted heat enormously.',
        dailyLifeUse:
          'Follow local energy headlines with clarity—distinguishing total energy use (transport + heat + industry) from electricity alone.',
        checkQuestion: 'Why do modern renewable grids pair wind and solar with battery storage and interconnectors?',
        checkOptions: [
          'To balance supply smoothly when clouds pass or wind drops in one region',
          'Because batteries generate sunlight at night',
          'To increase fossil fuel burn'
        ],
        correctIndex: 0,
        checkFeedback:
          'Geographic diversity plus storage turns variable weather into reliable 24/7 power.',
        flashcardFront: 'Why are high-voltage interconnectors useful for clean electricity grids?',
        flashcardBack:
          'They transfer surplus wind or solar power across regions so calm weather in one area is balanced by windy/sunny areas elsewhere.'
      }
    ]
  },
  {
    number: '12',
    id: 'languages',
    title: 'Languages & Cultural Fluency',
    category: 'Culture & Life',
    starterQuestion: 'Why can someone study vocabulary lists for years yet freeze in a 30-second real conversation?',
    overview:
      'Learn how brains actually acquire languages—combining comprehensible input, phrase chunking, pronunciation shadowing, cultural nuance, and active speaking recall.',
    whyItMatters:
      'Makes school language exams feel natural and opens doors to music, travel, films, and connecting with people across cultures.',
    lessons: [
      {
        id: 'lang-1',
        title: 'Lesson 1: Comprehensible Input & Listening First',
        durationMinutes: 5,
        hook: 'You acquire grammar instinctively when you understand 80–90% of a real story.',
        coreExplanation:
          'Linguist Stephen Krashen showed brains absorb sentence structure through understandable messages slightly above current level ("i+1"), rather than solely grinding grammar tables in silence.',
        howItWorks:
          'Pairing audio with transcripts or familiar stories trains ear segmentation—hearing where one word ends and the next begins.',
        dailyLifeUse:
          'Listen to 10 minutes of beginner stories, slow podcasts, or songs in your target language while walking.',
        checkQuestion: 'What makes reading or listening "comprehensible input"?',
        checkOptions: [
          'Understanding most of the meaning from context while encountering a few new words naturally',
          'Listening to ultra-fast native news with 0% comprehension',
          'Only reading isolated dictionary entries'
        ],
        correctIndex: 0,
        checkFeedback:
          'Context bridges the ~10–20% unfamiliar words so vocabulary and grammar stick naturally.',
        flashcardFront: 'What is "comprehensible input" in language learning?',
        flashcardBack:
          'Exposure to spoken or written language you mostly understand from context, containing just enough new structure to stretch ability.'
      },
      {
        id: 'lang-2',
        title: 'Lesson 2: Chunking Full Phrases Over Isolated Words',
        durationMinutes: 5,
        hook: 'Remembering "Could I have..." as one unit beats assembling four grammar rules mid-sentence.',
        coreExplanation:
          'Fluent speakers rely on pre-built conversational chunks (connectors, opinion starters, verb-preposition pairs). Chunking bypasses working-memory bottlenecks during speaking exams.',
        howItWorks:
          'Test flashcards in the *active* direction: see the English prompt and speak the target-language sentence aloud.',
        dailyLifeUse:
          'Build a deck of 15 versatile opinion and transition phrases ("On the other hand...", "What surprised me was...") for essays and speaking tests.',
        checkQuestion: 'Why does testing English → Target Language help speaking more than Target → English?',
        checkOptions: [
          'It trains active recall and sentence production rather than passive recognition',
          'It requires less memory effort',
          'It avoids pronunciation'
        ],
        correctIndex: 0,
        checkFeedback:
          'Speaking and writing require producing the foreign phrase from meaning, not merely recognising it on sight.',
        flashcardFront: 'Why learn high-frequency phrase chunks instead of single isolated nouns?',
        flashcardBack:
          'Chunks embed natural grammar, prepositions, and word order together, freeing working memory during real conversation.'
      },
      {
        id: 'lang-3',
        title: 'Lesson 3: Shadowing & Taming Speaking Nerves',
        durationMinutes: 4,
        hook: 'Speaking is a physical muscle habit as much as a mental puzzle.',
        coreExplanation:
          'Shadowing—repeating a short native audio clip aloud immediately after hearing it—trains mouth shape, rhythm, and intonation safely before real conversations.',
        howItWorks:
          'Combining friendly curiosity with gentle self-correction prevents perfectionism from silencing you.',
        dailyLifeUse:
          'Record a 60-second voice note describing your day in your target language—you will notice dramatic fluency gains in two weeks.',
        checkQuestion: 'What skill does audio "shadowing" improve most directly?',
        checkOptions: [
          'Natural pronunciation, speech rhythm, and mouth muscle familiarity',
          'Silent handwriting speed',
          'Dictionary alphabetising'
        ],
        correctIndex: 0,
        checkFeedback:
          'Echoing native cadence aloud builds motor confidence and natural intonation.',
        flashcardFront: 'What is the "shadowing" technique in language study?',
        flashcardBack:
          'Listening to a short native recording and repeating it aloud immediately to match rhythm, intonation, and pronunciation.'
      },
      {
        id: 'lang-4',
        title: 'Lesson 4: High-Frequency 1,000 Words (Zipf’s Law)',
        durationMinutes: 4,
        hook: 'Just 1,000 common words cover roughly 75–80% of everyday spoken conversations.',
        coreExplanation:
          'Language usage follows Zipf’s Law: a small core of verbs, connectors, and everyday nouns appear constantly while rare textbook nouns appear once a year. Mastering the core 500–1,000 words unlocks real comprehension rapidly.',
        howItWorks:
          'Spending energy on connectors ("because", "even though", "actually") upgrades fluency faster than memorising obscure animal names.',
        dailyLifeUse:
          'Learn the top 20 verbs in your target language in present, past, and future frames first.',
        checkQuestion: 'Why does prioritising high-frequency verbs and connectors speed up real conversation?',
        checkOptions: [
          'They form the backbone of almost every everyday sentence regardless of topic',
          'They never change form',
          'Nouns are never used in speech'
        ],
        correctIndex: 0,
        checkFeedback:
          'High-frequency glue words let you express nuanced ideas even with a modest vocabulary.',
        flashcardFront: 'What does Zipf’s Law reveal for language learners?',
        flashcardBack:
          'Word frequency drops steeply—a tiny core of common words accounts for the vast majority of daily speech and reading.'
      },
      {
        id: 'lang-5',
        title: 'Lesson 5: Register, Politeness & Cultural Context',
        durationMinutes: 5,
        hook: 'Word-for-word translation misses warmth, formality, and humour.',
        coreExplanation:
          'Every language carries social register—distinctions between casual peer speech, polite respect (like tu/vous in French or honorifics in Korean), and idiomatic expressions shaped by culture.',
        howItWorks:
          'Observing *who* speaks to *whom* in films or dialogues teaches register far more smoothly than dry rules.',
        dailyLifeUse:
          'Always learn the polite greeting and warm thank-you in any country you visit—people light up when you try respectfully.',
        checkQuestion: 'What does "linguistic register" refer to?',
        checkOptions: [
          'Adjusting word choice and formality to suit the social relationship and context',
          'Counting syllables per minute',
          'Speaking louder on holiday'
        ],
        correctIndex: 0,
        checkFeedback:
          'Matching formality to context shows cultural sensitivity and genuine fluency.',
        flashcardFront: 'Why is cultural register important when learning a new language?',
        flashcardBack:
          'Direct dictionary translations ignore formality, warmth, and social norms that shape how phrases actually land.'
      }
    ]
  },
  {
    number: '13',
    id: 'art-fashion',
    title: 'Art, Architecture & Fashion History',
    category: 'Culture & Life',
    starterQuestion: 'How do silhouettes, proportions, and materials quietly communicate taste and history?',
    overview:
      'Explore visual composition, negative space, colour theory, fashion history, and museum observation so you develop unmistakable visual taste.',
    whyItMatters:
      'Sharpens your visual eye for outfits, photography, notebooks, and brand aesthetics—helping you curate style intentionally without chasing endless trends.',
    lessons: [
      {
        id: 'art-1',
        title: 'Lesson 1: Composition, Proportion & Negative Space',
        durationMinutes: 5,
        hook: 'Why does a simple outfit or minimalist page look polished while a crowded one feels chaotic?',
        coreExplanation:
          'Visual harmony rests on proportion (like the Rule of Thirds in balance), focal hierarchy (one clear hero element), and negative space (quiet breathing room around forms).',
        howItWorks:
          'When everything competes for attention with equal contrast, the eye fatigues; restraint lets key details shine.',
        dailyLifeUse:
          'Apply the "Rule of One Focal Point" to outfits, room desks, and presentation slides—leave intentional whitespace.',
        checkQuestion: 'What role does "negative space" play in art, typography, and outfit proportion?',
        checkOptions: [
          'It provides breathing room that clarifies focal points and creates visual calm',
          'It wastes canvas unnecessarily',
          'It removes all contrast'
        ],
        correctIndex: 0,
        checkFeedback:
          'Intentional empty space frames the subject and signals deliberate visual poise.',
        flashcardFront: 'What is "visual hierarchy" in design?',
        flashcardBack:
          'Arranging size, contrast, and spacing so the viewer’s eye naturally lands on the most important element first.'
      },
      {
        id: 'art-2',
        title: 'Lesson 2: How Technology & Society Reshape Fashion',
        durationMinutes: 5,
        hook: 'Hemlines, fabrics, and tailoring always reflect shifts in daily work, mobility, and freedom.',
        coreExplanation:
          'When bicycles, railways, and office work expanded in the late 19th and early 20th centuries, rigid corsets and trailing skirts gave way to tailored jackets, jersey knits, and practical trousers. New synthetic dyes and photography transformed how trends spread.',
        howItWorks:
          'Reading clothing history reveals how practicality, youth culture, and economics interact.',
        dailyLifeUse:
          'Look at fabric labels before buying: natural fibres (cotton, wool, linen) breathe and age gracefully when cared for.',
        checkQuestion: 'Why did jersey knit fabric and looser silhouettes rise sharply in the early 20th century?',
        checkOptions: [
          'Women’s expanding mobility, sport, and public work demanded comfortable movement',
          'Thread disappeared in 1920',
          'Tailors banned buttons'
        ],
        correctIndex: 0,
        checkFeedback:
          'Style follows lived reality—greater mobility and changing social roles transformed silhouettes permanently.',
        flashcardFront: 'Why check fibre composition tags when building a long-lasting wardrobe?',
        flashcardBack:
          'Fibre content determines breathability, drape, durability, and care needs far more reliably than brand logos.'
      },
      {
        id: 'art-3',
        title: 'Lesson 3: Reading Any Artwork or Photograph in 3 Steps',
        durationMinutes: 4,
        hook: 'You never need pretentious jargon to talk thoughtfully about art.',
        coreExplanation:
          'Use a 3-step lens: 1) Observation (What shapes, colours, and light direction are literally visible?), 2) Technique (How do texture and framing direct mood?), 3) Context (When was it made and what conversation was it joining?).',
        howItWorks:
          'Slowing down for 60 seconds with one piece teaches more than rushing past 50 works.',
        dailyLifeUse:
          'Keep a digital or paper "visual library" folder collecting architecture, typography, and palettes that genuinely inspire you.',
        checkQuestion: 'What is the best first step when analysing an unfamiliar painting or film frame?',
        checkOptions: [
          'Describe concrete visual choices—light, framing, colour, and gesture—before guessing meaning',
          'Memorise auction prices first',
          'Only read the title'
        ],
        correctIndex: 0,
        checkFeedback:
          'Grounding interpretation in visible details makes analysis specific and convincing.',
        flashcardFront: 'What are the 3 steps for reading any artwork or photograph?',
        flashcardBack: '1) Concrete visual observation, 2) Technique/composition effect, and 3) Historical/cultural context.'
      },
      {
        id: 'art-4',
        title: 'Lesson 4: Colour Psychology & The 60-30-10 Palette Rule',
        durationMinutes: 5,
        hook: 'Great interiors, outfits, and websites rarely use five loud colours at once.',
        coreExplanation:
          'Designers use the 60-30-10 ratio: 60% calm dominant neutral, 30% supporting tonal texture, and 10% deliberate accent colour. Matching undertones (strictly warm or cool neutrals) makes inexpensive pieces look cohesive.',
        howItWorks:
          'Contrast in value (light vs. dark) matters even more than colour saturation for readability and sharp silhouettes.',
        dailyLifeUse:
          'When assembling an outfit or slide deck, let neutrals do 90% of the work and place one intentional accent near the face or headline.',
        checkQuestion: 'What is the 60-30-10 rule in colour design?',
        checkOptions: [
          '60% dominant base, 30% secondary supporting tone, 10% focal accent',
          '60 bright neon colours per room',
          'Mixing equal parts of 10 random shades'
        ],
        correctIndex: 0,
        checkFeedback:
          'Restrained proportion lets accent details feel intentional rather than busy.',
        flashcardFront: 'Why does "value contrast" (light vs. dark) matter in visual design?',
        flashcardBack:
          'Clear light-dark contrast guarantees readability, sharp silhouettes, and focal clarity even in black and white.'
      },
      {
        id: 'art-5',
        title: 'Lesson 5: Architecture & How Spaces Shape Your Mood',
        durationMinutes: 4,
        hook: 'Ceiling height, window light, and natural materials alter stress and focus before you notice.',
        coreExplanation:
          'Environmental psychology shows natural daylight, wood/stone textures, greenery views, and tidy sightlines lower cortisol and raise cognitive stamina—whereas harsh flicker and visual clutter raise low-grade tension.',
        howItWorks:
          'Warm task lamps at eye level create calm evening wind-down, while bright daylight supports morning focus.',
        dailyLifeUse:
          'Upgrade your study corner simply with clear desk surface, natural window orientation, and warm evening lamp lighting.',
        checkQuestion: 'Which spatial adjustment reliably improves study comfort and calm?',
        checkOptions: [
          'Natural daylight by day, clear desk sightlines, and warm task lighting in the evening',
          'Piling clutter around your keyboard',
          'Bright cold glare right before sleep'
        ],
        correctIndex: 0,
        checkFeedback:
          'Thoughtful light and uncluttered visual space support nervous-system ease.',
        flashcardFront: 'What does "environmental psychology" study?',
        flashcardBack:
          'How physical surroundings—light, layout, acoustics, greenery, and architecture—shape human emotion, focus, and behaviour.'
      }
    ]
  },
  {
    number: '14',
    id: 'money-adulting',
    title: 'Money, Decisions & Adulting Basics',
    category: 'Culture & Life',
    starterQuestion: 'How do compound interest, scarcity marketing, and simple money habits create lifelong freedom?',
    overview:
      'Practical life literacy often skipped in school: budgeting without feeling deprived, compound growth vs. debt, spotting marketing tricks, emergency cushions, and smart decision-making.',
    whyItMatters:
      'Equips you for university, part-time jobs, bank accounts, and everyday spending with zero anxiety.',
    lessons: [
      {
        id: 'fin-1',
        title: 'Lesson 1: Compound Interest—Your Ally or Enemy',
        durationMinutes: 5,
        hook: 'Time matters more than starting huge when interest compounds on itself.',
        coreExplanation:
          'Simple interest pays only on your original deposit. Compound interest pays on your deposit *plus* all previous interest earned—growing exponentially over years. Unfortunately, high-APR credit card or "buy now, pay later" late fees compound *against* you just as quickly.',
        howItWorks:
          'The Rule of 72 estimates doubling time: divide 72 by your annual percentage rate (e.g., 6% doubles roughly every 12 years).',
        dailyLifeUse:
          'Always check APR and automatic subscription renewals before clicking "free trial".',
        checkQuestion: 'Using the Rule of 72, roughly how many years does money take to double at 8% annual compound return?',
        checkOptions: ['Around 9 years (72 ÷ 8)', 'Around 72 years', 'Around 2 years'],
        correctIndex: 0,
        checkFeedback:
          '72 ÷ 8 = 9 years—a quick mental shortcut for comparing saving and borrowing rates.',
        flashcardFront: 'What is the "Rule of 72" in personal finance?',
        flashcardBack:
          'A mental estimate for doubling time under compound interest: divide 72 by the annual interest rate percentage.'
      },
      {
        id: 'fin-2',
        title: 'Lesson 2: Scarcity Marketing & The 48-Hour Pause',
        durationMinutes: 5,
        hook: 'Countdown timers and "Only 2 left!" banners are engineered to bypass thoughtful evaluation.',
        coreExplanation:
          'Retailers use urgency, social proof, and tiny monthly "split-pay" framing to trigger fear of missing out. Separating browsing from buying breaks emotional spending loops.',
        howItWorks:
          'Dopamine anticipation peaks while imagining owning something; waiting 48 hours lets novelty settle so you see clearly whether you actually want it.',
        dailyLifeUse:
          'Keep a clean "Waitlist" note on your phone—anything still wanted after 48 hours or 7 days is a considered choice.',
        checkQuestion: 'Why does "Buy Now, Pay in 4" framing increase impulse purchases?',
        checkOptions: [
          'It shrinks the immediate psychological pain of paying by highlighting a small initial slice',
          'It lowers the actual total price of the item',
          'It increases your savings interest'
        ],
        correctIndex: 0,
        checkFeedback:
          'Splitting payments softens price sensitivity upfront while leaving full cost (and late-fee risk) intact.',
        flashcardFront: 'How does the 48-hour wishlist rule reduce impulse buying?',
        flashcardBack:
          'It lets short-term novelty dopamine fade so you only buy items that align with genuine needs or values.'
      },
      {
        id: 'fin-3',
        title: 'Lesson 3: Values-Based Budgeting Without Guilt',
        durationMinutes: 4,
        hook: 'A good budget is not punishment—it is deciding upfront what brings real joy.',
        coreExplanation:
          'The classic 50 / 30 / 20 framework splits take-home income into ~50% essentials, ~30% intentional wants/experiences, and ~20% savings/buffer. On a student allowance or part-time wage, even saving 10% first ("pay yourself first") builds an emergency cushion.',
        howItWorks:
          'Cutting small forgotten subscriptions frees money for things you genuinely love (books, cafés with friends, hobbies).',
        dailyLifeUse:
          'Review bank or spending notes once on Sunday evening for 5 minutes—treat it as neutral data, never self-judgement.',
        checkQuestion: 'What does "paying yourself first" mean in a simple budget?',
        checkOptions: [
          'Moving a set savings amount aside as soon as income arrives before spending on wants',
          'Spending all your allowance on Day 1',
          'Never buying coffee with friends'
        ],
        correctIndex: 0,
        checkFeedback:
          'Automating savings upfront ensures progress happens without relying on leftover willpower at month-end.',
        flashcardFront: 'What is the 50 / 30 / 20 budgeting guideline?',
        flashcardBack:
          'Allocating roughly 50% of after-tax income to essentials, 30% to intentional lifestyle wants, and 20% to savings or debt payoff.'
      },
      {
        id: 'fin-4',
        title: 'Lesson 4: Opportunity Cost & Choosing What Matters',
        durationMinutes: 4,
        hook: 'Every "yes" to one purchase or plan quietly spends the time or money for something else.',
        coreExplanation:
          'Economists call the hidden price of any choice its Opportunity Cost—the next best alternative you gave up. Buying three forgettable £15 impulse tops costs the train ticket to a concert or weekend trip you actually wanted.',
        howItWorks:
          'Translating price tags into hours of work ("How many hours at a part-time job does this coat cost?") brings instant clarity.',
        dailyLifeUse:
          'Ask before buying: "Would I rather have this object or put this £30 toward my travel/experience fund?"',
        checkQuestion: 'What is "opportunity cost"?',
        checkOptions: [
          'The value of the next best alternative you give up whenever making a choice',
          'A hidden sales tax at checkout',
          'Only the sticker price on a tag'
        ],
        correctIndex: 0,
        checkFeedback:
          'Seeing trade-offs clearly helps you spend boldly on unforgettable experiences rather than forgettable clutter.',
        flashcardFront: 'Why translate price tags into "hours of work" or "alternative experiences"?',
        flashcardBack:
          'It makes opportunity cost concrete so you choose things that genuinely enrich your life.'
      },
      {
        id: 'fin-5',
        title: 'Lesson 5: Emergency Buffers, Contracts & Adulting Calm',
        durationMinutes: 5,
        hook: 'An emergency savings buffer turns a broken laptop or flat tyre into an inconvenience instead of a crisis.',
        coreExplanation:
          'Financial peace starts with a small dedicated rainy-day buffer kept untouched for genuine surprises—plus reading three lines before signing any phone, gym, or flat contract: cancellation notice period, auto-renewal, and total annual cost.',
        howItWorks:
          'Calm habits—backing up important files, setting calendar reminders before free trials end, and keeping copies of IDs—eliminate most adulting stress.',
        dailyLifeUse:
          'Whenever starting a free trial today, immediately set a calendar alert for two days before it renews.',
        checkQuestion: 'What three clauses should you always check before signing a subscription or gym contract?',
        checkOptions: [
          'Minimum commitment length, cancellation notice rules, and auto-renewal fees',
          'Font colour, paper size, and logo shape',
          'Only the Day 1 promotional discount'
        ],
        correctIndex: 0,
        checkFeedback:
          'Reading exit rules upfront saves hundreds of pounds in unwanted renewals.',
        flashcardFront: 'Why is an emergency buffer the foundation of personal finance?',
        flashcardBack:
          'It absorbs unexpected expenses without forcing you into high-interest debt or panicking.'
      }
    ]
  }
];
