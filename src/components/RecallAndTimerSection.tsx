import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2
} from 'lucide-react';
import { Flashcard } from '../data/studyContent';

interface RecallAndTimerSectionProps {
  flashcards: Flashcard[];
  onRateCard: (id: string, status: 'review' | 'mastered') => void;
  onAddCard: (subject: string, front: string, back: string) => void;
  onDeleteCard: (id: string) => void;
  onLogStudyMinutes: (minutes: number) => void;
  planStepsDone: boolean[];
  onTogglePlanStep: (index: number) => void;
  onResetPlanSteps: () => void;
}

const MINI_PLAN_STEPS = [
  'Pick one subject and write down a single question you want answered.',
  'Spend 20–30 minutes studying one reliable lesson or chapter.',
  'Close the page and write down what you remember without looking.',
  'Return tomorrow, test yourself again, and summarise in your own words.'
];

type TimerPreset = 25 | 20 | 5;

export function RecallAndTimerSection({
  flashcards,
  onRateCard,
  onAddCard,
  onDeleteCard,
  onLogStudyMinutes,
  planStepsDone,
  onTogglePlanStep,
  onResetPlanSteps
}: RecallAndTimerSectionProps) {
  // --- Recall Deck State ---
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [blurtedAnswer, setBlurtedAnswer] = useState<string>('');
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newSubject, setNewSubject] = useState<string>('Psychology');
  const [newFront, setNewFront] = useState<string>('');
  const [newBack, setNewBack] = useState<string>('');

  // --- Study Timer State ---
  const [presetMinutes, setPresetMinutes] = useState<TimerPreset>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [focusTopic, setFocusTopic] = useState<string>('Psychology: Memory & Retrieval');
  const [completedBanner, setCompletedBanner] = useState<string | null>(null);

  const availableSubjects = useMemo(() => {
    const unique = Array.from(new Set(flashcards.map((c) => c.subject)));
    return ['All', ...unique];
  }, [flashcards]);

  const filteredCards = useMemo(() => {
    if (subjectFilter === 'All') return flashcards;
    return flashcards.filter((c) => c.subject === subjectFilter);
  }, [flashcards, subjectFilter]);

  const safeIndex = filteredCards.length > 0 ? Math.min(cardIndex, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIndex];

  useEffect(() => {
    setCardIndex(0);
    setBlurtedAnswer('');
    setIsRevealed(false);
  }, [subjectFilter]);

  // Countdown Interval
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (presetMinutes >= 20) {
            onLogStudyMinutes(presetMinutes);
            setCompletedBanner(`Logged ${presetMinutes} study minutes for "${focusTopic || 'Study Block'}".`);
          } else {
            setCompletedBanner('5-minute rest complete. Ready for your next study block.');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, presetMinutes, focusTopic, onLogStudyMinutes]);

  const handleSelectPreset = (mins: TimerPreset) => {
    setTimerRunning(false);
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
    setCompletedBanner(null);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(presetMinutes * 60);
    setCompletedBanner(null);
  };

  const handleCompleteNow = () => {
    const elapsedSeconds = presetMinutes * 60 - secondsLeft;
    const minsEarned = Math.max(1, Math.round(elapsedSeconds / 60) || presetMinutes);
    setTimerRunning(false);
    setSecondsLeft(presetMinutes * 60);
    onLogStudyMinutes(minsEarned);
    setCompletedBanner(`Logged ${minsEarned} focused minute${minsEarned === 1 ? '' : 's'}.`);
  };

  const formatTime = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleMoveCard = (dir: -1 | 1) => {
    if (filteredCards.length === 0) return;
    setCardIndex((prev) => (prev + dir + filteredCards.length) % filteredCards.length);
    setBlurtedAnswer('');
    setIsRevealed(false);
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    onAddCard(newSubject.trim() || 'General', newFront.trim(), newBack.trim());
    setNewFront('');
    setNewBack('');
    setShowAddForm(false);
  };

  const masteredCount = flashcards.filter((c) => c.status === 'mastered').length;

  return (
    <section id="study-toolkit" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
              School Study Toolkit · Active Recall &amp; Time Boxing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Closed-Book Recall Studio &amp; Focus Timer
            </h2>
          </div>
          <p className="text-sm text-slate-600 font-mono tabular-nums">
            {masteredCount} / {flashcards.length} cards mastered
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Active Recall & Blurting Studio */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter flashcards by subject">
                {availableSubjects.map((subj) => (
                  <button
                    key={subj}
                    type="button"
                    role="tab"
                    aria-selected={subjectFilter === subj}
                    onClick={() => setSubjectFilter(subj)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      subjectFilter === subj
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {subj}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1E3A8A] bg-white border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                {showAddForm ? 'Cancel' : 'New Card'}
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleCreateCard}
                className="p-4 bg-white border border-slate-200 rounded-lg space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="new-card-subj" className="block text-xs font-medium text-slate-700 mb-1">
                      Subject
                    </label>
                    <input
                      id="new-card-subj"
                      type="text"
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      placeholder="e.g. Biology"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="new-card-front" className="block text-xs font-medium text-slate-700 mb-1">
                      Question or Prompt
                    </label>
                    <input
                      id="new-card-front"
                      type="text"
                      required
                      value={newFront}
                      onChange={(e) => setNewFront(e.target.value)}
                      placeholder="e.g. How does synaptic pruning shape teenage learning?"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="new-card-back" className="block text-xs font-medium text-slate-700 mb-1">
                    Model Answer (Key Points)
                  </label>
                  <textarea
                    id="new-card-back"
                    rows={2}
                    required
                    value={newBack}
                    onChange={(e) => setNewBack(e.target.value)}
                    placeholder="Write the concise answer you want to recall from memory..."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-2 focus:outline-[#1E3A8A]"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#172E6E] cursor-pointer"
                  >
                    Save to Recall Deck
                  </button>
                </div>
              </form>
            )}

            {currentCard ? (
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    {currentCard.subject} · Card{' '}
                    <span className="font-mono tabular-nums">
                      {safeIndex + 1}/{filteredCards.length}
                    </span>{' '}
                    ·{' '}
                    <span
                      className={
                        currentCard.status === 'mastered'
                          ? 'text-emerald-700 font-medium'
                          : currentCard.status === 'review'
                          ? 'text-amber-700 font-medium'
                          : 'text-slate-600'
                      }
                    >
                      {currentCard.status === 'mastered'
                        ? 'Mastered'
                        : currentCard.status === 'review'
                        ? 'Needs Review'
                        : 'New Card'}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onDeleteCard(currentCard.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded cursor-pointer"
                    aria-label="Delete flashcard"
                    title="Delete flashcard"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-slate-900 leading-snug">
                  {currentCard.front}
                </h3>

                <div>
                  <label htmlFor="blurt-box" className="block text-xs font-medium text-slate-500 mb-1.5">
                    Write what you remember before looking (closed-book retrieval):
                  </label>
                  <textarea
                    id="blurt-box"
                    rows={3}
                    value={blurtedAnswer}
                    onChange={(e) => setBlurtedAnswer(e.target.value)}
                    placeholder="Type key terms or explain the idea in your own words..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-[#F8FAFC] focus:bg-white focus:outline-2 focus:outline-[#1E3A8A]"
                  />
                </div>

                {!isRevealed ? (
                  <button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Reveal Answer &amp; Compare
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                        Model Answer
                      </p>
                      <p className="text-sm text-slate-800 leading-relaxed">{currentCard.back}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">How did your recall match?</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onRateCard(currentCard.id, 'review');
                            handleMoveCard(1);
                          }}
                          className="px-3.5 py-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 cursor-pointer"
                        >
                          Needs Review Tomorrow
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onRateCard(currentCard.id, 'mastered');
                            handleMoveCard(1);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Got It — Mastered
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleMoveCard(-1)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveCard(1)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Next Card
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
                <p className="text-sm text-slate-600">No flashcards in this subject filter yet.</p>
                <button
                  type="button"
                  onClick={() => setShowAddForm(true)}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-lg cursor-pointer"
                >
                  Create Your First Card
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Study Block Timer + 4-Step Mini Plan */}
          <div className="lg:col-span-5 space-y-6">
            {/* Focus Timer */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-slate-900">Study Block Timer</h3>
                </div>
                <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                  {([25, 20, 5] as TimerPreset[]).map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => handleSelectPreset(mins)}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded cursor-pointer ${
                        presetMinutes === mins
                          ? 'bg-white text-slate-900 font-semibold shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="focus-topic-input" className="block text-xs text-slate-500 mb-1">
                  Current Focus Question / Topic
                </label>
                <input
                  id="focus-topic-input"
                  type="text"
                  value={focusTopic}
                  onChange={(e) => setFocusTopic(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-[#F8FAFC] focus:bg-white focus:outline-2 focus:outline-[#1E3A8A]"
                />
              </div>

              <div className="py-4 text-center bg-[#F8FAFC] border border-slate-200 rounded-lg">
                <p className="font-mono tabular-nums text-5xl font-semibold tracking-tight text-slate-900">
                  {formatTime(secondsLeft)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {presetMinutes === 5
                    ? 'Short Rest — Step away from screens'
                    : `${presetMinutes}-Minute Deep Revision Block`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCompletedBanner(null);
                    setTimerRunning((prev) => !prev);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Start Block
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  className="px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                {presetMinutes >= 20 && (
                  <button
                    type="button"
                    onClick={handleCompleteNow}
                    className="px-3.5 py-2.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 cursor-pointer whitespace-nowrap"
                  >
                    Log Session
                  </button>
                )}
              </div>

              {completedBanner && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                  <span>{completedBanner}</span>
                </div>
              )}
            </div>

            {/* 4-Step Mini Study Plan */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Your Daily Mini Study Plan
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Four-step routine backed by spacing &amp; retrieval research
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onResetPlanSteps}
                  className="text-xs text-slate-500 hover:text-slate-900 underline cursor-pointer"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-2">
                {MINI_PLAN_STEPS.map((stepText, idx) => {
                  const done = planStepsDone[idx] ?? false;
                  return (
                    <button
                      key={stepText}
                      type="button"
                      onClick={() => onTogglePlanStep(idx)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                        done
                          ? 'bg-emerald-50/60 border-emerald-200 text-slate-600'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-emerald-700 border-emerald-700 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {done && <Check className="w-3 h-3" />}
                      </span>
                      <span className={`text-xs leading-relaxed ${done ? 'line-through' : ''}`}>
                        <strong className="font-mono mr-1.5">0{idx + 1}.</strong>
                        {stepText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
