import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark } from 'lucide-react';
import { ALL_COURSES, COURSE_CATEGORIES, CourseCategory } from '../data/studyContent';
import { AppRoute } from '../components/TopNav';
import { ResilientImage } from '../components/ResilientImage';

interface SubjectsIndexPageProps {
  bookmarkedSubjects: string[];
  completedLessons: string[];
  onToggleBookmark: (subjectId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

type FilterOption = 'All' | CourseCategory | 'Saved';

export function SubjectsIndexPage({
  bookmarkedSubjects,
  completedLessons,
  onToggleBookmark,
  onNavigate
}: SubjectsIndexPageProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const visibleCourses = useMemo(() => {
    if (filter === 'All') return ALL_COURSES;
    if (filter === 'Saved') {
      return ALL_COURSES.filter((c) => bookmarkedSubjects.includes(c.id));
    }
    return ALL_COURSES.filter((c) => c.category === filter);
  }, [filter, bookmarkedSubjects]);

  const filterTabs: FilterOption[] = ['All', ...COURSE_CATEGORIES, 'Saved'];
  const totalLessonsCount = ALL_COURSES.reduce((acc, c) => acc + c.lessons.length, 0);

  return (
    <div className="space-y-12 pb-20">
      <section className="pt-10 sm:pt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-slate-500">
                {ALL_COURSES.length} Free In-App Courses · {totalLessonsCount} Interactive Lessons
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1]">
                Complete Courses Built Right Into Your Desk
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                No external links or clutter—every course below opens its own 5-lesson syllabus covering charisma, personality, starting &amp; promoting a business, recognisable branding, psychology, body science, school mastery, and independent life skills.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <ResilientImage
                  src="/src/assets/images/creative_research_collage_1796476087451.jpg"
                  alt="Minimalist student research desk with museum postcards, grid notebook, and matte pen"
                  fallbackTitle="In-App Free Course Library"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-8">
        <div
          className="flex flex-wrap items-center gap-1.5 mb-8"
          role="tablist"
          aria-label="Filter courses by category"
        >
          {filterTabs.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === cat
                  ? 'bg-[#1E3A8A] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
              }`}
            >
              {cat === 'Saved' ? `Saved (${bookmarkedSubjects.length})` : cat}
            </button>
          ))}
        </div>

        {visibleCourses.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No courses saved yet. Bookmark any course you want to return to.
            </p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-lg cursor-pointer"
            >
              Show All {ALL_COURSES.length} Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleCourses.map((course) => {
              const isSaved = bookmarkedSubjects.includes(course.id);
              const doneCount = course.lessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              return (
                <div
                  key={course.id}
                  className="bg-white border border-slate-200 hover:border-[#1E3A8A] rounded-xl p-6 transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        <span className="font-mono">{course.number}</span> · {course.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(course.id)}
                        className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A]'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                        }`}
                        aria-label={isSaved ? `Remove ${course.title} bookmark` : `Save ${course.title}`}
                        aria-pressed={isSaved}
                      >
                        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'subject-detail', subjectId: course.id })}
                      className="text-left group cursor-pointer block w-full"
                    >
                      <h2 className="font-serif text-2xl font-semibold text-slate-900 group-hover:text-[#1E3A8A]">
                        {course.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                        {course.overview}
                      </p>
                    </button>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 font-mono tabular-nums">
                      {doneCount} / {course.lessons.length} lessons completed
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'subject-detail', subjectId: course.id })}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Start Course <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
