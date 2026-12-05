import { useState } from 'react';
import { CheckCircle2, HeartPulse, Plus, Sparkles, XCircle } from 'lucide-react';
import { BODY_MODULES, INTENTIONAL_LIFE_HABITS } from '../data/bodyAndLifeContent';
import { NervousSystemLab } from '../components/NervousSystemLab';
import { ResilientImage } from '../components/ResilientImage';

interface BodyPageProps {
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
}

export function BodyPage({ onAddFlashcard, existingFronts }: BodyPageProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(BODY_MODULES[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const activeModule =
    BODY_MODULES.find((m) => m.id === selectedModuleId) ?? BODY_MODULES[0];
  const chosen = answers[activeModule.id];
  const hasAnswered = chosen !== undefined;
  const isCorrect = chosen === activeModule.correctIndex;
  const alreadySaved = existingFronts.includes(activeModule.flashcardFront);

  return (
    <div className="space-y-16 pb-20">
      {/* Page Header */}
      <section className="pt-10 sm:pt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
                Body Science · Nervous System · Everyday Wellbeing
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1]">
                How Your Body Fuels Focus, Calm &amp; Daily Energy
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Understanding what happens inside your nervous system, sleep cycles, and metabolism takes the guilt out of tired afternoons—and gives you practical habits that genuinely feel good.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <ResilientImage
                  src="/src/assets/images/curated_books_library_1796476086259.jpg"
                  alt="Quiet sunlit desk corner with books and open textbook in calm morning light"
                  fallbackTitle="Wellbeing & Physiology Study"
                  className="w-full h-52 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Nervous System Simulator */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <NervousSystemLab />
      </section>

      {/* Body Science Modules */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
            Body &amp; Health Guides
          </p>
          <h2 className="font-serif text-3xl font-semibold text-slate-900 tracking-tight">
            Five Systems Behind Energy, Sleep &amp; Clear Thinking
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2" role="listbox" aria-label="Body science modules">
            {BODY_MODULES.map((mod, idx) => {
              const selected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white border-[#1E3A8A] shadow-xs'
                      : 'bg-white/60 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>
                      0{idx + 1} · {mod.system}
                    </span>
                    <span className="font-mono tabular-nums">{mod.readMinutes} min</span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-slate-900">{mod.title}</p>
                </button>
              );
            })}
          </div>

          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs text-slate-500 mb-1">
                  {activeModule.system} · {activeModule.readMinutes} min read
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                  {activeModule.title}
                </h3>
              </div>

              <button
                type="button"
                disabled={alreadySaved}
                onClick={() =>
                  onAddFlashcard(
                    'Body & Biology',
                    activeModule.flashcardFront,
                    activeModule.flashcardBack
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  alreadySaved
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-default'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50 cursor-pointer'
                }`}
              >
                {alreadySaved ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    In Recall Deck
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    Save Key Card
                  </>
                )}
              </button>
            </div>

            <p className="text-base text-slate-800 font-medium leading-relaxed">
              {activeModule.summary}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeModule.physiology}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Common Myth
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">{activeModule.mythClaim}</p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                  What Biology Shows
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeModule.scienceReality}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
              <HeartPulse className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Use This in Daily Life
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {activeModule.everydayTakeaway}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick Check
              </p>
              <p className="text-sm font-semibold text-slate-900">{activeModule.quizQuestion}</p>
              <div className="space-y-2">
                {activeModule.quizOptions.map((opt, idx) => {
                  let style = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                  if (hasAnswered) {
                    if (idx === activeModule.correctIndex) {
                      style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                    } else if (idx === chosen) {
                      style = 'bg-rose-50 border-rose-300 text-rose-950';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [activeModule.id]: idx }))
                      }
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{activeModule.quizExplanation}</span>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Intentional Everyday Living */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-10 border-t border-slate-200">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
            <span>Grounded Everyday Routines</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-slate-900 tracking-tight">
            Quietly Put-Together Habits Backed by Science
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INTENTIONAL_LIFE_HABITS.map((habit) => (
            <div
              key={habit.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <span className="text-xs font-medium text-[#1E3A8A]">{habit.category}</span>
              <h3 className="font-serif text-xl font-semibold text-slate-900">{habit.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{habit.whyItWorks}</p>
              <p className="text-xs text-slate-700 pt-2 border-t border-slate-100">
                <strong className="font-semibold">Try today:</strong> {habit.howToApply}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
