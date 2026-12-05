import { MindLabsSection } from '../components/MindLabsSection';
import { PsychologyLibrarySection } from '../components/PsychologyLibrarySection';

interface MindPageProps {
  exploredLabs: string[];
  onLabExplored: (labId: string) => void;
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
}

export function MindPage({
  exploredLabs,
  onLabExplored,
  onAddFlashcard,
  existingFronts
}: MindPageProps) {
  return (
    <div className="pb-16">
      <section className="pt-10 sm:pt-14 pb-8 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-3">
          <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
            Mind &amp; Behaviour · Cognitive Psychology
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1]">
            How the Mind Thinks, Remembers &amp; Decides
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Test your own memory and attention with three interactive experiments, then explore the psychology behind habits, procrastination, sleep, and social confidence.
          </p>
        </div>
      </section>

      <MindLabsSection exploredLabs={exploredLabs} onLabExplored={onLabExplored} />

      <PsychologyLibrarySection
        onAddFlashcard={onAddFlashcard}
        existingFronts={existingFronts}
      />
    </div>
  );
}
