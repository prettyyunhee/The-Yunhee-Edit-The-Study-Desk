import { Course, CourseCategory, CourseLesson } from './courseTypes';
import { COURSES_PART_1 } from './coursesPart1';
import { COURSES_PART_2 } from './coursesPart2';
import { COURSES_PART_3 } from './coursesPart3';
import { COURSES_PART_4 } from './coursesPart4';

export type { Course, CourseCategory, CourseLesson };

export const ALL_COURSES: Course[] = [
  ...COURSES_PART_1,
  ...COURSES_PART_2,
  ...COURSES_PART_3,
  ...COURSES_PART_4
];

export const COURSE_CATEGORIES: CourseCategory[] = [
  'Mind & Behaviour',
  'Ambition & Brand',
  'Body & Health',
  'School Mastery',
  'Digital & Earth',
  'Culture & Life'
];

export interface PsychologyTopic {
  id: string;
  title: string;
  domain: string;
  readMinutes: number;
  summary: string;
  howItWorks: string;
  mythTitle: string;
  mythClaim: string;
  evidenceReality: string;
  schoolTip: string;
  quizQuestion: string;
  quizOptions: string[];
  correctIndex: number;
  quizExplanation: string;
  flashcardFront: string;
  flashcardBack: string;
}

export interface Flashcard {
  id: string;
  subject: string;
  front: string;
  back: string;
  status: 'new' | 'review' | 'mastered';
  lastReviewed?: string;
}

export const PSYCHOLOGY_TOPICS: PsychologyTopic[] = [
  {
    id: 'memory-retrieval',
    title: 'Memory & Retrieval Practice',
    domain: 'Cognitive Psychology',
    readMinutes: 4,
    summary:
      'Memory is not a video recorder that plays back what you reread. Pulling an idea out of memory strengthens the neural pathway far more than looking at your notes again.',
    howItWorks:
      'When you encode information, it forms fragile connections in the hippocampus and cortex. Each time you actively retrieve that idea without looking at the answer (the "testing effect"), you signal to your brain that the memory is useful, making it faster to recall under exam pressure.',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'Highlighting textbooks and rereading notes three times locks facts into memory.',
    evidenceReality:
      'Rereading creates a "fluency illusion"—the page looks familiar, so you feel prepared, even though you cannot recall the concept independently. Spacing and retrieval practice produce consistently stronger retention.',
    schoolTip:
      'After 25 minutes of reading a chapter, close the book and write down everything you remember on a blank sheet. Check what you missed in a different pen colour, then test yourself again tomorrow.',
    quizQuestion: 'Why does rereading notes often trick students into feeling overly confident before an exam?',
    quizOptions: [
      'It activates too many working memory chunks at once.',
      'It creates perceptual fluency—familiarity with the page—rather than active recall strength.',
      'It prevents the hippocampus from entering REM sleep.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Seeing the same words again feels easy and fluent, which your brain mistakes for knowing the material. Only closed-book retrieval tests whether you can actually produce the answer.',
    flashcardFront: 'What is the "testing effect" (retrieval practice) in cognitive psychology?',
    flashcardBack:
      'The finding that actively pulling information out of memory strengthens long-term retention significantly more than passively rereading or restudying the same material.'
  },
  {
    id: 'attention-focus',
    title: 'Attention, Multitasking & Cognitive Load',
    domain: 'Executive Function',
    readMinutes: 4,
    summary:
      'Your brain cannot consciously focus on two demanding tasks at once. What feels like multitasking is actually rapid task-switching—and every switch leaves behind "attention residue".',
    howItWorks:
      'Working memory has a strict bottleneck (roughly 4 meaningful chunks at a time). When a phone notification chimes while you solve an equation or write an essay, part of your executive attention remains stuck thinking about the message for minutes afterward.',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'Younger students have grown up with screens and can effectively multitask while revising.',
    evidenceReality:
      'Laboratory studies consistently show heavy media multitaskers perform worse on task-switching and sustained attention tests because they struggle to filter out irrelevant cues.',
    schoolTip:
      'Keep your phone in another room or inside your bag during a 20–30 minute study block. Even having a silent phone face-up on the desk measurably reduces available working memory.',
    quizQuestion: 'What happens cognitively when you check a quick text message halfway through writing an essay paragraph?',
    quizOptions: [
      'Your brain clears working memory and returns refreshed.',
      'Attention residue lingers on the message, slowing down your return to deep focus.',
      'Long-term procedural memory takes over the essay writing.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Sophie Leroy’s research on attention residue shows that part of your focus stays anchored to the previous task even after you physically look back at your schoolwork.',
    flashcardFront: 'What is "attention residue" and why does it hurt revision?',
    flashcardBack:
      'When you switch from Task A (e.g., checking messages) to Task B (studying), thoughts about Task A persist and reduce the cognitive capacity available for Task B.'
  },
  {
    id: 'habits-friction',
    title: 'Habits, Friction & Starting Momentum',
    domain: 'Behavioural Psychology',
    readMinutes: 3,
    summary:
      'Procrastination is rarely laziness—it is usually emotional regulation. When a task feels vague or overwhelming, your brain seeks quick relief through distraction.',
    howItWorks:
      'Every habit follows a loop: cue, craving, response, and reward. You do not need massive willpower to start revising; you need lower activation energy (friction) for the first five minutes and a clear physical cue.',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'High-achieving students just feel motivated before they sit down to study.',
    evidenceReality:
      'Motivation usually follows action rather than preceding it. Starting with a tiny, concrete step ("write 3 bullet points") calms the brain’s threat response to a large assignment.',
    schoolTip:
      'Before leaving your desk at night, leave tomorrow’s notebook open to the exact page and question you will start with. Zero friction the next afternoon.',
    quizQuestion: 'Which adjustment most reliably reduces procrastination on a large school project?',
    quizOptions: [
      'Waiting until you feel a surge of motivation before opening your books.',
      'Shrinking the starting step to a concrete 5-minute action and removing start friction.',
      'Writing a 10-hour colour-coded schedule for the whole month.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Lowering the activation energy and defining a tiny, concrete first action bypasses the emotional resistance that makes big tasks feel intimidating.',
    flashcardFront: 'Why do psychologists describe procrastination as an emotional regulation problem rather than time management?',
    flashcardBack:
      'People delay tasks to avoid negative feelings like boredom, uncertainty, or fear of doing poorly—seeking short-term mood repair through distraction.'
  },
  {
    id: 'sleep-consolidation',
    title: 'Sleep & Overnight Memory Consolidation',
    domain: 'Neuroscience of Learning',
    readMinutes: 4,
    summary:
      'Learning does not finish when you close your textbook. Your sleeping brain replays daytime memories, trims clutter, and connects new concepts to what you already know.',
    howItWorks:
      'During deep slow-wave sleep, the hippocampus replays newly learned facts to the neocortex for long-term storage. During REM sleep, the brain weaves associations across subjects, boosting problem-solving and insight.',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'Pulling an all-nighter before an exam gives you more hours to fit facts in.',
    evidenceReality:
      'Sleep deprivation impairs hippocampal encoding by up to 40% the next day and weakens logical reasoning during the exam itself. Seven to nine hours protects both recall and calm focus.',
    schoolTip:
      'Do a light 15-minute flashcard review an hour before bed, then stop studying. Sleeping right after reviewing helps consolidate the material naturally.',
    quizQuestion: 'What role does deep slow-wave sleep play after a day of studying?',
    quizOptions: [
      'It erases short-term memories so the brain stays empty.',
      'It transfers fragile daytime memories from the hippocampus toward long-term cortical networks.',
      'It only restores muscle glycogen and has no effect on school learning.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Systems consolidation occurs primarily during slow-wave sleep, stabilizing new facts and linking them into existing knowledge schemas.',
    flashcardFront: 'Why is reviewing flashcards shortly before sleep more effective than an all-nighter?',
    flashcardBack:
      'Sleep actively consolidates memories from the hippocampus to the neocortex; sacrificing sleep impairs both memory storage and next-day exam reasoning.'
  },
  {
    id: 'social-influence',
    title: 'Social Influence, Conformity & Cognitive Biases',
    domain: 'Social Psychology',
    readMinutes: 5,
    summary:
      'Humans are wired to read the room. Understanding conformity, confirmation bias, and the spotlight effect helps you think more independently and worry less in class.',
    howItWorks:
      'Solomon Asch’s classic conformity studies showed people often agree with an obviously wrong group answer to avoid standing out. Meanwhile, the "spotlight effect" makes us overestimate how closely peers notice our small mistakes.',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'If you feel awkward speaking up in class, everyone will remember your mistake for weeks.',
    evidenceReality:
      'Research on the spotlight effect demonstrates that other people are mostly focused on themselves and notice far fewer of our slip-ups than our anxious brain predicts.',
    schoolTip:
      'When researching a history essay or evaluating news online, actively ask: "What evidence would change my mind?" This counters confirmation bias.',
    quizQuestion: 'What does the psychological "spotlight effect" explain?',
    quizOptions: [
      'Why stage lighting improves stage fright.',
      'Our tendency to overestimate how much other people notice our appearance or small mistakes.',
      'Why groups make louder decisions than individuals.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Coined by Thomas Gilovich and colleagues, the spotlight effect reveals that because we are at the center of our own experience, we wrongly assume others are watching us just as closely.',
    flashcardFront: 'What is "confirmation bias" when researching a topic?',
    flashcardBack:
      'The tendency to search for, interpret, and remember information in a way that confirms what we already believe while overlooking contradictory evidence.'
  },
  {
    id: 'mindset-metacognition',
    title: 'Metacognition & Calm Exam Confidence',
    domain: 'Educational Psychology',
    readMinutes: 4,
    summary:
      'Metacognition means "thinking about your own thinking"—noticing what you genuinely understand versus what still feels fuzzy, before you walk into an exam hall.',
    howItWorks:
      'Strong learners constantly monitor their comprehension. Instead of asking "Did I study for two hours?", they ask "Could I explain this diagram to a friend without looking?"',
    mythTitle: 'Myth vs. Evidence',
    mythClaim: 'Some people simply have a "maths brain" or a "bad memory" that cannot change.',
    evidenceReality:
      'While starting baselines vary, strategy choice (worked examples, spaced recall, error logs) drives large improvements in school subjects over a single term.',
    schoolTip:
      'Keep a small "Mistake Log" in the back of your notebook. Every time you get a homework or past-paper question wrong, write one line on *why*—not just the right answer.',
    quizQuestion: 'Which habit best demonstrates strong metacognition during revision?',
    quizOptions: [
      'Counting how many hours you spent sitting at your desk.',
      'Testing yourself on weak topics and keeping an error log of why mistakes happened.',
      'Only practising topics you already score 90% on so you stay confident.'
    ],
    correctIndex: 1,
    quizExplanation:
      'Metacognition is accurate self-monitoring—identifying blind spots early and targeting practice where errors actually happen.',
    flashcardFront: 'What is "metacognition" in learning?',
    flashcardBack:
      'Awareness and regulation of your own thinking—accurately judging what you know, what you still confuse, and which study strategy fits the task.'
  }
];

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    subject: 'Psychology',
    front: 'What is the difference between maintenance rehearsal and elaborative rehearsal?',
    back: 'Maintenance rehearsal repeats information word-for-word (weak long-term retention). Elaborative rehearsal links new ideas to meaning, examples, and existing knowledge (strong long-term memory).',
    status: 'new'
  },
  {
    id: 'fc-2',
    subject: 'Charisma & Brand',
    front: 'What are the two core dimensions of social perception behind charisma?',
    back: 'Warmth (trustworthiness and goodwill) and Competence/Power (capability and calm confidence), amplified by full present attention.',
    status: 'new'
  },
  {
    id: 'fc-3',
    subject: 'Body & Health',
    front: 'How do the sympathetic and parasympathetic nervous systems balance stress?',
    back: 'Sympathetic activates alertness and adrenaline ("fight or flight"); parasympathetic restores digestion, calm heart rate, and recovery ("rest and digest") via the vagus nerve.',
    status: 'new'
  },
  {
    id: 'fc-4',
    subject: 'Business & Brand',
    front: 'What is an MVP (Minimum Viable Product) when starting a business?',
    back: 'The simplest version of a product or service that delivers real value and lets you test whether real buyers want it before spending heavily.',
    status: 'new'
  },
  {
    id: 'fc-5',
    subject: 'Media Literacy',
    front: 'What 4 questions should you ask when verifying a dramatic claim or headline online?',
    back: 'Who created this? What primary evidence is offered? Does the article actually support the headline? Is a photo or quote being used in its original context?',
    status: 'new'
  },
  {
    id: 'fc-6',
    subject: 'History',
    front: 'What is the difference between a primary source and a secondary source?',
    back: 'A primary source comes directly from the period being studied (letters, diaries, artefacts, laws). A secondary source analyses or interprets those events afterward (textbooks, essays).',
    status: 'new'
  },
  {
    id: 'fc-7',
    subject: 'Maths & Data',
    front: 'How can a bar chart or line graph visually mislead readers without changing the numbers?',
    back: 'By truncating (cutting off) the vertical y-axis so small differences look huge, or using inconsistent time intervals along the horizontal x-axis.',
    status: 'new'
  }
];
