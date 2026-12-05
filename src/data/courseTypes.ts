export type CourseCategory =
  | 'Mind & Behaviour'
  | 'Body & Health'
  | 'School Mastery'
  | 'Digital & Earth'
  | 'Culture & Life'
  | 'Ambition & Brand';

export interface CourseLesson {
  id: string;
  title: string;
  durationMinutes: number;
  hook: string;
  coreExplanation: string;
  howItWorks: string;
  dailyLifeUse: string;
  checkQuestion: string;
  checkOptions: string[];
  correctIndex: number;
  checkFeedback: string;
  flashcardFront: string;
  flashcardBack: string;
}

export interface Course {
  number: string;
  id: string;
  title: string;
  category: CourseCategory;
  starterQuestion: string;
  overview: string;
  whyItMatters: string;
  lessons: CourseLesson[];
}
