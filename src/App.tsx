import { useCallback, useEffect, useState } from 'react';
import { ALL_COURSES, INITIAL_FLASHCARDS, Flashcard } from './data/studyContent';
import { AppRoute, TopNav } from './components/TopNav';
import { HomePage } from './pages/HomePage';
import { MindPage } from './pages/MindPage';
import { BodyPage } from './pages/BodyPage';
import { SubjectsIndexPage } from './pages/SubjectsIndexPage';
import { SubjectDetailPage } from './pages/SubjectDetailPage';
import { RecallPage } from './pages/RecallPage';

const STORAGE_KEY = 'study_desk_state_v3';

interface StoredState {
  flashcards: Flashcard[];
  exploredLabs: string[];
  cardsReviewed: number;
  studyMinutes: number;
  bookmarkedSubjects: string[];
  completedLessons: string[];
  planStepsDone: boolean[];
  completedHours: number[];
}

function loadInitialState(): StoredState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem('study_desk_state_v2');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      return {
        flashcards:
          Array.isArray(parsed.flashcards) && parsed.flashcards.length > 0
            ? parsed.flashcards
            : INITIAL_FLASHCARDS,
        exploredLabs: Array.isArray(parsed.exploredLabs)
          ? parsed.exploredLabs
          : ['forgetting-curve'],
        cardsReviewed: typeof parsed.cardsReviewed === 'number' ? parsed.cardsReviewed : 0,
        studyMinutes: typeof parsed.studyMinutes === 'number' ? parsed.studyMinutes : 0,
        bookmarkedSubjects: Array.isArray(parsed.bookmarkedSubjects)
          ? parsed.bookmarkedSubjects
          : ['psychology', 'human-body'],
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        planStepsDone:
          Array.isArray(parsed.planStepsDone) && parsed.planStepsDone.length === 4
            ? parsed.planStepsDone
            : [false, false, false, false],
        completedHours: Array.isArray(parsed.completedHours) ? parsed.completedHours : []
      };
    }
  } catch {
    // Ignore malformed localStorage
  }
  return {
    flashcards: INITIAL_FLASHCARDS,
    exploredLabs: ['forgetting-curve'],
    cardsReviewed: 0,
    studyMinutes: 0,
    bookmarkedSubjects: ['psychology', 'human-body'],
    completedLessons: [],
    planStepsDone: [false, false, false, false],
    completedHours: []
  };
}

function parseHashToRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home') return { page: 'home' };
  if (clean === 'mind') return { page: 'mind' };
  if (clean === 'body') return { page: 'body' };
  if (clean === 'recall') return { page: 'recall' };
  if (clean === 'subjects' || clean === 'courses') return { page: 'subjects' };
  if (clean.startsWith('courses/') || clean.startsWith('subjects/')) {
    const id = clean.replace(/^(courses|subjects)\//, '');
    if (ALL_COURSES.some((c) => c.id === id)) {
      return { page: 'subject-detail', subjectId: id };
    }
    return { page: 'subjects' };
  }
  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/home';
    case 'mind':
      return '#/mind';
    case 'body':
      return '#/body';
    case 'subjects':
      return '#/courses';
    case 'subject-detail':
      return `#/courses/${route.subjectId}`;
    case 'recall':
      return '#/recall';
  }
}

export default function App() {
  const [state, setState] = useState<StoredState>(() => loadInitialState());
  const [route, setRoute] = useState<AppRoute>(() => parseHashToRoute(window.location.hash));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleLabExplored = useCallback((labId: string) => {
    setState((prev) => {
      if (prev.exploredLabs.includes(labId)) return prev;
      return { ...prev, exploredLabs: [...prev.exploredLabs, labId] };
    });
  }, []);

  const handleCompleteLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  }, []);

  const handleAddFlashcard = useCallback((subject: string, front: string, back: string) => {
    setState((prev) => {
      if (prev.flashcards.some((c) => c.front === front)) return prev;
      const newCard: Flashcard = {
        id: `fc-${Date.now()}`,
        subject,
        front,
        back,
        status: 'new'
      };
      return { ...prev, flashcards: [newCard, ...prev.flashcards] };
    });
  }, []);

  const handleRateCard = useCallback((id: string, status: 'review' | 'mastered') => {
    setState((prev) => ({
      ...prev,
      cardsReviewed: prev.cardsReviewed + 1,
      flashcards: prev.flashcards.map((c) =>
        c.id === id ? { ...c, status, lastReviewed: new Date().toISOString() } : c
      )
    }));
  }, []);

  const handleDeleteCard = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      flashcards: prev.flashcards.filter((c) => c.id !== id)
    }));
  }, []);

  const handleLogStudyMinutes = useCallback((minutes: number) => {
    setState((prev) => ({
      ...prev,
      studyMinutes: prev.studyMinutes + minutes
    }));
  }, []);

  const handleToggleBookmark = useCallback((subjectId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedSubjects.includes(subjectId);
      return {
        ...prev,
        bookmarkedSubjects: exists
          ? prev.bookmarkedSubjects.filter((id) => id !== subjectId)
          : [...prev.bookmarkedSubjects, subjectId]
      };
    });
  }, []);

  const handleTogglePlanStep = useCallback((index: number) => {
    setState((prev) => ({
      ...prev,
      planStepsDone: prev.planStepsDone.map((done, i) => (i === index ? !done : done))
    }));
  }, []);

  const handleResetPlanSteps = useCallback(() => {
    setState((prev) => ({
      ...prev,
      planStepsDone: [false, false, false, false]
    }));
  }, []);

  const handleHourlyCompleted = useCallback((hour: number) => {
    setState((prev) => {
      if (prev.completedHours.includes(hour)) return prev;
      return { ...prev, completedHours: [...prev.completedHours, hour] };
    });
  }, []);

  const existingFronts = state.flashcards.map((c) => c.front);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopNav route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            exploredLabsCount={state.exploredLabs.length}
            cardsReviewed={state.cardsReviewed}
            studyMinutes={state.studyMinutes}
            completedLessonsCount={state.completedLessons.length}
            onAddFlashcard={handleAddFlashcard}
            existingFronts={existingFronts}
            onHourlyCompleted={handleHourlyCompleted}
          />
        )}

        {route.page === 'mind' && (
          <MindPage
            exploredLabs={state.exploredLabs}
            onLabExplored={handleLabExplored}
            onAddFlashcard={handleAddFlashcard}
            existingFronts={existingFronts}
          />
        )}

        {route.page === 'body' && (
          <BodyPage
            onAddFlashcard={handleAddFlashcard}
            existingFronts={existingFronts}
          />
        )}

        {route.page === 'subjects' && (
          <SubjectsIndexPage
            bookmarkedSubjects={state.bookmarkedSubjects}
            completedLessons={state.completedLessons}
            onToggleBookmark={handleToggleBookmark}
            onNavigate={navigate}
          />
        )}

        {route.page === 'subject-detail' && (
          <SubjectDetailPage
            subjectId={route.subjectId}
            bookmarkedSubjects={state.bookmarkedSubjects}
            completedLessons={state.completedLessons}
            onToggleBookmark={handleToggleBookmark}
            onCompleteLesson={handleCompleteLesson}
            onAddFlashcard={handleAddFlashcard}
            existingFronts={existingFronts}
            onNavigate={navigate}
          />
        )}

        {route.page === 'recall' && (
          <RecallPage
            flashcards={state.flashcards}
            onRateCard={handleRateCard}
            onAddCard={handleAddFlashcard}
            onDeleteCard={handleDeleteCard}
            onLogStudyMinutes={handleLogStudyMinutes}
            planStepsDone={state.planStepsDone}
            onTogglePlanStep={handleTogglePlanStep}
            onResetPlanSteps={handleResetPlanSteps}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 The Study Desk · Inspired by The Yunhee Edit</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'mind' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Mind
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'body' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Body
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'subjects' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'recall' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Recall
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
