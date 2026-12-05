import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { HOURLY_LESSONS } from '../data/hourlyLessons';

interface HourlyDeskFeatureProps {
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
  onHourlyCompleted: (hour: number) => void;
}

export function HourlyDeskFeature({
  onAddFlashcard,
  existingFronts,
  onHourlyCompleted
}: HourlyDeskFeatureProps) {
  const [currentHour, setCurrentHour] = useState<number>(() => new Date().getHours());
  const [viewedHour, setViewedHour] = useState<number>(() => new Date().getHours());
  const [countdownText, setCountdownText] = useState<string>('');
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  // Tick every second to keep hourly refresh & countdown accurate
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hourNow = now.getHours();
      setCurrentHour((prev) => {
        if (prev !== hourNow) {
          setViewedHour(hourNow);
          setPickedOption(null);
        }
        return hourNow;
      });
      const minsRemaining = 59 - now.getMinutes();
      const secsRemaining = 59 - now.getSeconds();
      setCountdownText(
        `${String(minsRemaining).padStart(2, '0')}m ${String(secsRemaining).padStart(2, '0')}s`
      );
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const lesson = HOURLY_LESSONS[viewedHour % HOURLY_LESSONS.length];
  const isLiveHour = viewedHour === currentHour;
  const alreadySaved = existingFronts.includes(lesson.flashcardFront);

  const formattedHour = `${String(lesson.hour).padStart(2, '0')}:00`;

  const stepHour = (delta: number) => {
    setViewedHour((prev) => (prev + delta + 24) % 24);
    setPickedOption(null);
  };

  const handleAnswer = (idx: number) => {
    setPickedOption(idx);
    if (idx === lesson.correctIndex) {
      onHourlyCompleted(lesson.hour);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-3">
          <Clock className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
            {isLiveHour ? 'This Hour on the Desk' : `Previewing ${formattedHour} Capsule`}
          </span>
          <span className="text-xs text-slate-400" aria-hidden="true">·</span>
          <span className="text-xs text-slate-600">{lesson.theme}</span>
          <span className="text-xs text-slate-400" aria-hidden="true">·</span>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            Refreshes in {countdownText}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {!isLiveHour && (
            <button
              type="button"
              onClick={() => {
                setViewedHour(currentHour);
                setPickedOption(null);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1E3A8A] bg-slate-50 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Live Hour
            </button>
          )}
          <button
            type="button"
            onClick={() => stepHour(-1)}
            className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
            aria-label="Previous hour lesson"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepHour(1)}
            className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
            aria-label="Next hour lesson"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug">
              {lesson.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {lesson.fact}
          </p>

          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Use This Today
            </p>
            <p className="text-sm text-slate-800 leading-relaxed">{lesson.dailyAction}</p>
          </div>

          <button
            type="button"
            disabled={alreadySaved}
            onClick={() =>
              onAddFlashcard(lesson.theme, lesson.flashcardFront, lesson.flashcardBack)
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              alreadySaved
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-default'
                : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50 cursor-pointer'
            }`}
          >
            {alreadySaved ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Saved to Recall Deck
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Save Hourly Note to Recall Deck
              </>
            )}
          </button>
        </div>

        {/* Interactive Hourly Quick Check */}
        <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            1-Minute Check
          </p>
          <p className="text-sm font-semibold text-slate-900 leading-snug">
            {lesson.quickQuestion}
          </p>

          <div className="space-y-2">
            {lesson.options.map((opt, idx) => {
              const hasAnswered = pickedOption !== null;
              const isRight = idx === lesson.correctIndex;
              const isPicked = idx === pickedOption;
              let style = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
              if (hasAnswered) {
                if (isRight) style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                else if (isPicked) style = 'bg-rose-50 border-rose-300 text-rose-950';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {pickedOption !== null && (
            <div
              className={`p-3 rounded-lg border text-xs leading-relaxed flex items-start gap-2 ${
                pickedOption === lesson.correctIndex
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {pickedOption === lesson.correctIndex ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{lesson.explanation}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
