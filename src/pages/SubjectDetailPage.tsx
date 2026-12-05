import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Eye,
  Plus,
  XCircle
} from 'lucide-react';
import { ALL_COURSES } from '../data/studyContent';
import { AppRoute } from '../components/TopNav';

interface SubjectDetailPageProps {
  subjectId: string;
  bookmarkedSubjects: string[];
  completedLessons: string[];
  onToggleBookmark: (subjectId: string) => void;
  onCompleteLesson: (lessonId: string) => void;
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
  onNavigate: (route: AppRoute) => void;
}

export function SubjectDetailPage({
  subjectId,
  bookmarkedSubjects,
  completedLessons,
  onToggleBookmark,
  onCompleteLesson,
  onAddFlashcard,
  existingFronts,
  onNavigate
}: SubjectDetailPageProps) {
  const currentIdx = Math.max(
    0,
    ALL_COURSES.findIndex((c) => c.id === subjectId)
  );
  const course = ALL_COURSES[currentIdx] ?? ALL_COURSES[0];
  const nextCourse = ALL_COURSES[(currentIdx + 1) % ALL_COURSES.length];

  const [activeLessonIdx, setActiveLessonIdx] = useState<number>(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [cardRevealed, setCardRevealed] = useState<boolean>(false);

  useEffect(() => {
    setActiveLessonIdx(0);
    setPickedOption(null);
    setCardRevealed(false);
  }, [subjectId]);

  const activeLesson = course.lessons[activeLessonIdx] ?? course.lessons[0];
  const isSaved = bookmarkedSubjects.includes(course.id);
  const completedInCourse = course.lessons.filter((l) =>
    completedLessons.includes(l.id)
  ).length;
  const isCurrentLessonDone = completedLessons.includes(activeLesson.id);
  const isFlashcardSaved = existingFronts.includes(activeLesson.flashcardFront);

  const selectLesson = (idx: number) => {
    setActiveLessonIdx(idx);
    setPickedOption(null);
    setCardRevealed(false);
  };

  const handleCheckAnswer = (idx: number) => {
    setPickedOption(idx);
    if (idx === activeLesson.correctIndex) {
      onCompleteLesson(activeLesson.id);
    }
  };

  return (
    <div className="pb-20">
      {/* Course Header */}
      <section className="pt-8 sm:pt-12 pb-10 border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'subjects' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              All {ALL_COURSES.length} Free Courses
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {completedInCourse} / {course.lessons.length} lessons completed
              </span>
              <button
                type="button"
                onClick={() => onToggleBookmark(course.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  isSaved
                    ? 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A]'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved Course' : 'Save Course'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
              Course {course.number} · {course.category} · Free In-App Course
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight">
              {course.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              {course.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Driving Question
              </p>
              <p className="font-serif italic text-base sm:text-lg text-slate-900 leading-relaxed">
                &ldquo;{course.starterQuestion}&rdquo;
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1">
                Why This Matters in School &amp; Daily Life
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{course.whyItMatters}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Course Syllabus & Lesson Player */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Syllabus Navigation */}
          <aside className="lg:col-span-4 space-y-2.5" aria-label="Course lessons">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Course Syllabus
            </p>
            {course.lessons.map((lesson, idx) => {
              const isSelected = idx === activeLessonIdx;
              const done = completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => selectLesson(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-white border-[#1E3A8A] shadow-xs'
                      : 'bg-white/70 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <span className="text-xs font-mono tabular-nums text-slate-500 block">
                      {lesson.durationMinutes} min · {done ? 'Completed' : 'Lesson'}
                    </span>
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {lesson.title}
                    </p>
                  </div>
                  <span
                    className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      done
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : isSelected
                        ? 'border-[#1E3A8A] text-[#1E3A8A]'
                        : 'border-slate-300 text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3" />
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Active Lesson Workspace */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7">
            <div className="border-b border-slate-200 pb-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {course.title} · {activeLesson.durationMinutes} min lesson
                </span>
                {isCurrentLessonDone && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Lesson Completed
                  </span>
                )}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
                {activeLesson.title}
              </h2>
              <p className="font-serif italic text-lg text-[#1E3A8A] leading-relaxed">
                {activeLesson.hook}
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeLesson.coreExplanation}
              </p>
              <div className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  How It Works Under the Surface
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">{activeLesson.howItWorks}</p>
              </div>
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
                  Apply This in Daily Life or School
                </p>
                <p className="text-sm text-slate-800 leading-relaxed">{activeLesson.dailyLifeUse}</p>
              </div>
            </div>

            {/* Interactive Lesson Check */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Lesson Check (Answer to Mark Complete)
              </p>
              <p className="text-sm sm:text-base font-semibold text-slate-900">
                {activeLesson.checkQuestion}
              </p>

              <div className="space-y-2">
                {activeLesson.checkOptions.map((opt, idx) => {
                  const hasAnswered = pickedOption !== null;
                  const isRight = idx === activeLesson.correctIndex;
                  let style = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
                  if (hasAnswered) {
                    if (isRight) {
                      style = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                    } else if (idx === pickedOption) {
                      style = 'bg-rose-50 border-rose-300 text-rose-950';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleCheckAnswer(idx)}
                      className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {pickedOption !== null && (
                <div
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed flex items-start gap-2.5 ${
                    pickedOption === activeLesson.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  {pickedOption === activeLesson.correctIndex ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <strong className="font-semibold">
                      {pickedOption === activeLesson.correctIndex
                        ? 'Correct — Lesson marked complete. '
                        : 'Try again — '}
                    </strong>
                    {activeLesson.checkFeedback}
                  </div>
                </div>
              )}
            </div>

            {/* Lesson Flashcard */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Lesson Recall Card
                </p>
                <button
                  type="button"
                  disabled={isFlashcardSaved}
                  onClick={() =>
                    onAddFlashcard(
                      course.title,
                      activeLesson.flashcardFront,
                      activeLesson.flashcardBack
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border ${
                    isFlashcardSaved
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 cursor-default'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  {isFlashcardSaved ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      In Recall Deck
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Save to Recall Deck
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-3">
                <p className="font-serif text-base sm:text-lg font-medium text-slate-900">
                  {activeLesson.flashcardFront}
                </p>
                {cardRevealed && (
                  <p className="text-sm text-slate-700 pt-2 border-t border-slate-200 leading-relaxed">
                    {activeLesson.flashcardBack}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setCardRevealed((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  {cardRevealed ? 'Hide Answer' : 'Test Yourself & Reveal Answer'}
                </button>
              </div>
            </div>

            {/* Next / Prev Lesson Footer */}
            <div className="pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
              {activeLessonIdx > 0 ? (
                <button
                  type="button"
                  onClick={() => selectLesson(activeLessonIdx - 1)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Previous Lesson
                </button>
              ) : (
                <span />
              )}

              {activeLessonIdx < course.lessons.length - 1 ? (
                <button
                  type="button"
                  onClick={() => selectLesson(activeLessonIdx + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                >
                  Next Lesson
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'subject-detail', subjectId: nextCourse.id })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] cursor-pointer"
                >
                  Next Course: {nextCourse.title}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
