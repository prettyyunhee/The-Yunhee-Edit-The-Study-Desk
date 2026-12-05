import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppRoute =
  | { page: 'home' }
  | { page: 'mind' }
  | { page: 'body' }
  | { page: 'subjects' }
  | { page: 'subject-detail'; subjectId: string }
  | { page: 'recall' };

interface TopNavProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { label: string; page: 'home' | 'mind' | 'body' | 'subjects' | 'recall' }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Mind', page: 'mind' },
  { label: 'Body', page: 'body' },
  { label: 'Courses', page: 'subjects' },
  { label: 'Recall', page: 'recall' }
];

export function TopNav({ route, onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (itemPage: string) => {
    if (itemPage === 'subjects' && route.page === 'subject-detail') return true;
    return route.page === itemPage;
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="font-serif text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          The Study Desk
        </button>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate({ page: item.page })}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                  active
                    ? 'text-[#1E3A8A] underline underline-offset-4 decoration-2 decoration-[#1E3A8A]'
                    : 'text-slate-600 hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'recall' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-[#172E6E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Start Recall
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate({ page: item.page });
                }}
                className={`w-full text-left py-2.5 px-3 text-sm font-medium rounded-md cursor-pointer ${
                  active ? 'bg-[#1E3A8A]/10 text-[#1E3A8A]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
