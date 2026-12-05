export interface BodyModule {
  id: string;
  title: string;
  system: string;
  readMinutes: number;
  summary: string;
  physiology: string;
  everydayTakeaway: string;
  mythClaim: string;
  scienceReality: string;
  quizQuestion: string;
  quizOptions: string[];
  correctIndex: number;
  quizExplanation: string;
  flashcardFront: string;
  flashcardBack: string;
}

export interface IntentionalHabit {
  id: string;
  category: string;
  title: string;
  whyItWorks: string;
  howToApply: string;
}

export const BODY_MODULES: BodyModule[] = [
  {
    id: 'nervous-system-stress',
    title: 'Your Nervous System, Exam Nerves & The Vagus Brake',
    system: 'Autonomic Nervous System',
    readMinutes: 4,
    summary:
      'Racing heartbeats and tight shoulders before a presentation are not character flaws—they are your sympathetic nervous system preparing your body to mobilise energy.',
    physiology:
      'Your autonomic nervous system balances two branches: the sympathetic ("accelerator", releasing adrenaline and cortisol for alertness) and the parasympathetic ("brake", led by the vagus nerve to restore digestion, calm heart rate, and clear prefrontal thinking).',
    everydayTakeaway:
      'You cannot think your way out of physical adrenaline with willpower alone—use your breath (long exhales) or cold water on your wrists/face to signal safety physically first.',
    mythClaim: 'Feeling nervous before an exam means you did not revise enough or are failing.',
    scienceReality:
      'Moderate sympathetic arousal actually sharpens reaction speed and recall—when framed as energy rather than danger.',
    quizQuestion: 'Which nerve acts as the main calming brake for your heart rate during slow exhales?',
    quizOptions: ['The optic nerve', 'The vagus nerve', 'The sciatic nerve'],
    correctIndex: 1,
    quizExplanation:
      'The vagus nerve carries parasympathetic signals from the brainstem to the heart and gut, gently slowing pulse during extended exhalations.',
    flashcardFront: 'What is the difference between the sympathetic and parasympathetic nervous systems?',
    flashcardBack: 'Sympathetic activates alertness and stress energy ("fight or flight"); parasympathetic restores calm, digestion, and recovery ("rest and digest") via the vagus nerve.'
  },
  {
    id: 'sleep-skin-memory',
    title: 'Sleep Architecture: Why 8 Hours Protects Focus, Mood & Skin',
    system: 'Circadian & Endocrine Rhythm',
    readMinutes: 4,
    summary:
      'Sleep is not idle shutdown time. Overnight cycles repair tissue, balance appetite hormones, regulate skin barrier hydration, and file away everything you learned at school.',
    physiology:
      'Each ~90-minute cycle moves through light sleep, deep slow-wave sleep (when growth hormone peaks for physical repair and memories consolidate), and REM sleep (when emotional memories are processed and softened).',
    everydayTakeaway:
      'Protect your wake-up time within a 60-minute window even on weekends—irregular "social jetlag" confuses hormones and causes Monday brain fog.',
    mythClaim: 'Five hours on weekdays plus sleeping until noon on Saturday balances out fine.',
    scienceReality:
      'Lost deep and REM cycles cannot be fully repaid in one weekend lie-in; consistent sleep timing keeps cortisol, mood, and memory stability balanced.',
    quizQuestion: 'During which sleep phase does physical tissue repair and growth hormone release peak?',
    quizOptions: ['Deep slow-wave sleep', 'Light stage 1 drowsiness', 'Only during afternoon naps'],
    correctIndex: 0,
    quizExplanation:
      'Slow-wave sleep drives growth hormone release, cellular repair, and memory transfer from the hippocampus.',
    flashcardFront: 'Why does waking up at a completely different time on weekends cause Monday tiredness?',
    flashcardBack: 'It creates "social jetlag", shifting your circadian clock so your body expects sleep and cortisol release at mismatched hours on Monday.'
  },
  {
    id: 'energy-glucose-brain',
    title: 'Fuel, Hydration & Why Brain Fog Strikes at 3 pm',
    system: 'Metabolism & Neurochemistry',
    readMinutes: 3,
    summary:
      'Your brain makes up ~2% of body weight yet uses around 20% of your daily energy. Sudden irritability or inability to focus is often blood-sugar volatility or mild dehydration.',
    physiology:
      'Refined sugars eaten alone spike blood glucose and insulin quickly, followed by a dip that triggers stress signals and tiredness. Pairing carbs with protein, fibre, and water keeps fuel delivery steady.',
    everydayTakeaway:
      'Before assuming you are "bad at focusing" after school, drink a full glass of water and have a steady snack like oats, yoghurt, nuts, or fruit with peanut butter.',
    mythClaim: 'Skipping meals helps you stay light and productive during long study days.',
    scienceReality:
      'Running low on steady glucose and hydration increases cortisol and reduces working memory persistence.',
    quizQuestion: 'Roughly what percentage of your body’s daily energy does your brain consume?',
    quizOptions: ['Around 2%', 'Around 20%', 'Around 65%'],
    correctIndex: 1,
    quizExplanation:
      'Even at rest, neural signalling demands roughly 20% of your body’s glucose and oxygen budget.',
    flashcardFront: 'Why does eating sugary snacks alone often worsen afternoon focus 90 minutes later?',
    flashcardBack: 'Fast glucose spikes trigger rapid insulin release and a subsequent dip, causing tiredness and distracted brain fog.'
  },
  {
    id: 'movement-posture-mood',
    title: 'Movement, Posture & Brain-Derived Growth Factor',
    system: 'Musculoskeletal & Neuroplasticity',
    readMinutes: 3,
    summary:
      'You do not need an expensive gym membership to support your body and mind. Walking, stretching, and strength basics improve blood flow, posture, and learning plasticity.',
    physiology:
      'Aerobic movement boosts BDNF (Brain-Derived Neurotrophic Factor) and endorphins while reducing resting tension from hunching over desks and phones.',
    everydayTakeaway:
      'Every 50 minutes at a desk, stand up for 3 minutes, roll shoulders back, and look at something 20 feet away to relax eye-focusing muscles.',
    mythClaim: 'Exercise only counts if it is an exhausting 60-minute workout.',
    scienceReality:
      'Consistent 15–30 minute walks, home bodyweight movement, or dancing deliver measurable improvements in mood, insulin sensitivity, and sleep quality.',
    quizQuestion: 'What does looking at a distant object (20+ feet away) during study breaks relax?',
    quizOptions: [
      'Ciliary eye muscles fatigued by close-up screens and books',
      'Your eardrum bones',
      'Only your shoulder blades'
    ],
    correctIndex: 0,
    quizExplanation:
      'The 20-20-20 visual habit releases sustained lens contraction, preventing desk headaches and eye strain.',
    flashcardFront: 'What is the 20-20-20 rule for desk eye comfort?',
    flashcardBack: 'Every 20 minutes, look at something at least 20 feet away for 20 seconds to relax close-focus eye muscles.'
  },
  {
    id: 'dopamine-screens-calm',
    title: 'Why Short-Form Feeds Drain Real Motivation',
    system: 'Reward & Dopamine Pathways',
    readMinutes: 4,
    summary:
      'Scrolling fast clips gives zero-effort novelty spikes. Afterward, normal life—reading a book, tidying your room, starting homework—temporarily feels unusually boring.',
    physiology:
      'Rapid high-contrast stimulation elevates baseline reward expectation. Stepping back into low-stimulus focus allows dopamine sensitivity to recalibrate within 15–20 minutes.',
    everydayTakeaway:
      'Take screen-free breaks between study blocks (walk, tea, stretching, music) instead of scrolling—your next study block will feel far easier to start.',
    mythClaim: 'Checking social feeds for 5 minutes is the best way to rest your brain between revision.',
    scienceReality:
      'Fast feeds keep visual attention and social comparison firing; quiet physical breaks actually restore executive focus.',
    quizQuestion: 'Why does scrolling short videos between revision blocks make returning to notes feel harder?',
    quizOptions: [
      'High-novelty dopamine spikes make slower reading feel flat by comparison.',
      'It erases long-term memory immediately.',
      'It lowers heart rate too much.'
    ],
    correctIndex: 0,
    quizExplanation:
      'When your brain expects rapid novelty every 5 seconds, a quiet textbook page temporarily feels unrewarding.',
    flashcardFront: 'Why are screen-free study breaks better than scrolling feeds?',
    flashcardBack: 'Quiet breaks let attention residue clear and keep dopamine sensitivity balanced so returning to focus feels easier.'
  }
];

export const INTENTIONAL_LIFE_HABITS: IntentionalHabit[] = [
  {
    id: 'morning-anchoring',
    category: 'Calm Mornings',
    title: 'Light, Water & One Priority Before Feeds',
    whyItWorks:
      'Protect your first 20 waking minutes from other people’s urgent notifications so your cortisol awakening curve supports *your* day.',
    howToApply: 'Open curtains, drink water, and write 1–3 realistic goals before checking messages.'
  },
  {
    id: 'critical-consumer',
    category: 'Smart Shopping & Media',
    title: 'Read Skincare, Health & Trend Claims Like a Scientist',
    whyItWorks:
      'Marketing thrives on scarcity and vague buzzwords. Checking active ingredients and actual evidence saves money and builds confidence.',
    howToApply: 'Ask whether a product solves a real need you have or is just riding a 48-hour trend.'
  },
  {
    id: 'friction-design',
    category: 'Effortless Organisation',
    title: 'Design Your Desk for Tomorrow’s Tired Self',
    whyItWorks:
      'Environment beats willpower. Visible notebooks and hidden chargers make good choices the easiest default.',
    howToApply: 'Leave tomorrow’s textbook open and pen ready at night; charge your phone away from your bed.'
  },
  {
    id: 'romanticise-learning',
    category: 'Curious Living',
    title: 'Follow Curiosity Without Needing a Grade',
    whyItWorks:
      'Intrinsic curiosity releases steady motivation without exam anxiety—making everyday life feel richer.',
    howToApply: 'Keep one notebook page for random questions you want to research just because they fascinate you.'
  }
];
