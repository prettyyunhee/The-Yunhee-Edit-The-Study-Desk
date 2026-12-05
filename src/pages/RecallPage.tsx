import { Flashcard } from '../data/studyContent';
import { RecallAndTimerSection } from '../components/RecallAndTimerSection';

interface RecallPageProps {
  flashcards: Flashcard[];
  onRateCard: (id: string, status: 'review' | 'mastered') => void;
  onAddCard: (subject: string, front: string, back: string) => void;
  onDeleteCard: (id: string) => void;
  onLogStudyMinutes: (minutes: number) => void;
  planStepsDone: boolean[];
  onTogglePlanStep: (index: number) => void;
  onResetPlanSteps: () => void;
}

export function RecallPage(props: RecallPageProps) {
  return (
    <div className="pb-16">
      <section className="pt-10 sm:pt-14 pb-8 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-3">
          <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
            School Revision · Active Recall &amp; Time Boxing
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1]">
            Closed-Book Revision &amp; Study Focus Studio
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Test yourself before checking notes, add your own psychology or school revision cards, and log calm 25-minute focus sessions.
          </p>
        </div>
      </section>

      <RecallAndTimerSection {...props} />
    </div>
  );
}
