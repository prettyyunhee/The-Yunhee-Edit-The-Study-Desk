import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/TopNav';
import { ResilientImage } from '../components/ResilientImage';
import { HourlyDeskFeature } from '../components/HourlyDeskFeature';
import { ALL_COURSES, COURSE_CATEGORIES } from '../data/studyContent';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  exploredLabsCount: number;
  cardsReviewed: number;
  studyMinutes: number;
  completedLessonsCount: number;
  onAddFlashcard: (subject: string, front: string, back: string) => void;
  existingFronts: string[];
  onHourlyCompleted: (hour: number) => void;
}

export function HomePage({
  onNavigate,
  exploredLabsCount,
  cardsReviewed,
  studyMinutes,
  completedLessonsCount,
  onAddFlashcard,
  existingFronts,
  onHourlyCompleted
}: HomePageProps) {
  const totalLessons = ALL_COURSES.reduce((acc, c) => acc + c.lessons.length, 0);

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Hero Section */}
      <section className="pt-10 sm:pt-14 lg:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
                {ALL_COURSES.length} Free Courses · {totalLessons} Lessons · Mind, Body &amp; Ambition
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1]">
                Curiosity, Charisma, and How Everything Works
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Learn everything right here without leaving the desk—free 5-lesson courses on psychology, charisma, personality, starting and promoting a business, building an iconic brand, body science, and school mastery.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'subjects' })}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  Browse All {ALL_COURSES.length} Free Courses
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'mind' })}
                  className="text-sm font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 decoration-slate-300 whitespace-nowrap py-2 cursor-pointer"
                >
                  Try Mind Experiments
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-white">
                <ResilientImage
                  src="/src/assets/images/hero_study_desk_1796476084421.jpg"
                  alt="A bright minimal study desk with a laptop, open linen notebook, brass pen, and tortoiseshell glasses in morning light"
                  fallbackTitle="The Study Desk"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Clean 4-Column Progress Row */}
          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">Course Lessons Completed</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {completedLessonsCount} / {totalLessons}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Mind Labs Explored</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {exploredLabsCount} / 3
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Recall Cards Reviewed</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {cardsReviewed}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Focused Study Logged</p>
              <p className="text-2xl font-semibold font-mono tabular-nums text-slate-900 mt-1">
                {studyMinutes} min
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hourly Refreshing Desk Capsule */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <HourlyDeskFeature
          onAddFlashcard={onAddFlashcard}
          existingFronts={existingFronts}
          onHourlyCompleted={onHourlyCompleted}
        />
      </section>

      {/* Four Clean Doorways Into Separate Pages */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-2">
            Explore by Room
          </p>
          <h2 className="font-serif text-3xl font-semibold text-slate-900 tracking-tight">
            Where Would You Like to Spend Time Today?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'mind' })}
            className="text-left bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl p-6 sm:p-7 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-500">01 · Cognitive Psychology</span>
              <h3 className="font-serif text-2xl font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                How the Mind Works &amp; Why We Do Things
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Run live memory, chunking, and attention experiments, and uncover why we procrastinate, conform, or overthink.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
              Enter Mind Page <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'body' })}
            className="text-left bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl p-6 sm:p-7 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-500">02 · Body Science &amp; Daily Habits</span>
              <h3 className="font-serif text-2xl font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                Body, Nervous System &amp; Intentional Living
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Learn how sleep repairs skin and memory, how breathing calms exam adrenaline, and simple daily habits grounded in science.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
              Enter Body &amp; Life Page <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'recall' })}
            className="text-left bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl p-6 sm:p-7 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-500">03 · School &amp; Exam Prep</span>
              <h3 className="font-serif text-2xl font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                Psychology &amp; School Revision Recall Studio
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Practise closed-book blurting flashcards, add your own exam notes, run 25-minute focus blocks, and tick off your mini study plan.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
              Open Recall Studio <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'subjects' })}
            className="text-left bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl p-6 sm:p-7 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-500">
                04 · {COURSE_CATEGORIES.length} Categories · {ALL_COURSES.length} Full Courses
              </span>
              <h3 className="font-serif text-2xl font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                Free In-App Courses on Everything
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Study Charisma, Personality, Business Promotion, Branding, Psychology, Skincare, Writing, History, Maths, Media Literacy, and Money right here.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A]">
              Explore Course Catalogue <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Direct Course Jump Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 border-t border-slate-200">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-slate-500 mb-1">
              Full Course Library
            </p>
            <h2 className="font-serif text-2xl font-semibold text-slate-900">
              Jump Straight Into Any of the {ALL_COURSES.length} Free Courses
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'subjects' })}
            className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
          >
            Filter by category →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALL_COURSES.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onNavigate({ page: 'subject-detail', subjectId: course.id })}
              className="text-left p-4 bg-white border border-slate-200 rounded-xl hover:border-[#1E3A8A] transition-colors cursor-pointer group"
            >
              <span className="text-xs font-mono text-slate-400">{course.number}</span>
              <p className="text-sm font-semibold text-slate-900 group-hover:text-[#1E3A8A] mt-1">
                {course.title}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{course.category}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
