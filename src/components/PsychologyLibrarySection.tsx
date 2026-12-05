import { useState } from 'react';
import { BookOpen, CheckCircle2, Plus, XCircle } from 'lucide-react';
import { PSYCHOLOGY_TOPICS, PsychologyTopic } from '../data/studyContent';
import { ResilientImage } from './ResilientImage';

interface PsychologyLibrarySectionProps {
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
}

export function PsychologyLibrarySection({
  onAddFlashcard,
  existingFronts
}: PsychologyLibrarySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(PSYCHOLOGY_TOPICS[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const activeTopic: PsychologyTopic =
    PSYCHOLOGY_TOPICS.find((t) => t.id === selectedId) ?? PSYCHOLOGY_TOPICS[0];

  const chosenOption = selectedAnswers[activeTopic.id];
  const hasAnswered = chosenOption !== undefined;
  const isCorrect = chosenOption === activeTopic.correctIndex;
  const alreadySavedToDeck = existingFronts.includes(activeTopic.flashcardFront);

  return (
    <section id="psychology" className="py-16 sm:py-20 border-t border-slate-200 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
              Inside the Mind · Evidence-Based Psychology
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Six Core Concepts Behind Memory, Habits &amp; Exam Calm
            </h2>
            <p className="text-base text-slate-600 mt-3 max-w-2xl leading-relaxed">
              Separate well-supported psychological findings from popular online myths—with practical ways to apply each idea to your schoolwork today.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <ResilientImage
                src="/src/assets/images/psychology_mind_notebook_1796476087457.jpg"
                alt="Overhead editorial view of psychology revision index cards and a hand-drawn memory retention graph"
                fallbackTitle="Psychology Revision Notes"
                className="w-full h-44 object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Topic Index Column */}
          <div className="lg:col-span-4 space-y-2" role="listbox" aria-label="Psychology topics">
            {PSYCHOLOGY_TOPICS.map((topic, index) => {
              const isSelected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(topic.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#1E3A8A] shadow-xs'
                      : 'bg-white/60 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>
                      0{index + 1} · {topic.domain}
                    </span>
                    <span className="font-mono tabular-nums">{topic.readMinutes} min</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{topic.title}</h3>
                </button>
              );
            })}
          </div>

          {/* Reading & Self-Check Column */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs text-slate-500 mb-1">
                  {activeTopic.domain} · {activeTopic.readMinutes} min read
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                  {activeTopic.title}
                </h3>
              </div>

              <button
                type="button"
                disabled={alreadySavedToDeck}
                onClick={() =>
                  onAddFlashcard(
                    'Psychology',
                    activeTopic.flashcardFront,
                    activeTopic.flashcardBack
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  alreadySavedToDeck
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-default'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50 cursor-pointer'
                }`}
              >
                {alreadySavedToDeck ? (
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

            <div className="space-y-4">
              <p className="text-base text-slate-800 leading-relaxed font-medium">
                {activeTopic.summary}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeTopic.howItWorks}
              </p>
            </div>

            {/* Myth vs Evidence Comparison (Clean 2-Column Hairline Split, No border-l-4) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Common Myth
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeTopic.mythClaim}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                  What Research Shows
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeTopic.evidenceReality}
                </p>
              </div>
            </div>

            {/* School Application */}
            <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3.5">
              <BookOpen className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Apply This in School
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {activeTopic.schoolTip}
                </p>
              </div>
            </div>

            {/* Quick Retrieval Check */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick Retrieval Check
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {activeTopic.quizQuestion}
              </p>
              <div className="space-y-2">
                {activeTopic.quizOptions.map((option, idx) => {
                  const isPicked = chosenOption === idx;
                  const isRightOption = idx === activeTopic.correctIndex;
                  let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                  if (hasAnswered) {
                    if (isRightOption) {
                      btnStyle = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                    } else if (isPicked && !isRightOption) {
                      btnStyle = 'bg-rose-50 border-rose-300 text-rose-950';
                    }
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({ ...prev, [activeTopic.id]: idx }))
                      }
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer flex items-start gap-3 ${btnStyle}`}
                    >
                      <span className="font-mono text-xs text-slate-400 mt-0.5">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50/70 border-amber-200 text-amber-900'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <strong className="font-semibold">
                      {isCorrect ? 'Correct — ' : 'Review concept — '}
                    </strong>
                    {activeTopic.quizExplanation}
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
