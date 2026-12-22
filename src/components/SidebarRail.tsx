import {
  BookOpen,
  Printer,
  Home,
  Compass,
  LayoutGrid,
  GraduationCap,
  Bookmark,
  Moon,
  Sun,
  Settings,
} from 'lucide-react';
import type { ViewMode } from '../types/study';

interface SidebarRailProps {
  activeView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenPrintModal: () => void;
  onOpenSettings: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  bookmarkCount: number;
  printOpen: boolean;
  settingsOpen: boolean;
}

interface RailButtonProps {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
  badge?: number;
}

function RailButton({ label, active = false, onClick, children, badge }: RailButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={[
        'group relative w-11 h-11 rounded-full flex items-center justify-center shrink-0 cursor-pointer',
        'transition-all duration-200 hover:-translate-y-1 hover:shadow-md active:scale-95',
        active
          ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] shadow-sm'
          : 'text-[#5C5852] dark:text-[#B0AAA2] hover:bg-white dark:hover:bg-[#232833] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
      ].join(' ')}
    >
      {children}
      {typeof badge === 'number' && badge > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C45B5E] text-white text-[10px] font-semibold tabular-nums flex items-center justify-center leading-none shadow-sm">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </button>
  );
}

export function SidebarRail({
  activeView,
  onSelectView,
  onOpenPrintModal,
  onOpenSettings,
  isDark,
  onToggleTheme,
  bookmarkCount,
  printOpen,
  settingsOpen,
}: SidebarRailProps) {
  // Mutually exclusive active state: if a modal is open, highlight that button only
  const modalActive = printOpen || settingsOpen;

  return (
    <aside
      aria-label="Primary navigation"
      className="no-print sticky top-0 h-screen w-[68px] shrink-0 bg-[#F2EDE6] dark:bg-[#181B22] border-r border-black/[0.06] dark:border-white/[0.08] hidden lg:flex flex-col items-center justify-between py-5 z-30"
    >
      {/* Top Group: Study Reader & Printer */}
      <div className="flex flex-col items-center gap-3">
        <RailButton
          label="Study Reader"
          active={!modalActive && activeView === 'reader'}
          onClick={() => onSelectView('reader')}
        >
          <BookOpen className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>

        <RailButton
          label="Print & Export Study Sheet"
          active={printOpen}
          onClick={onOpenPrintModal}
        >
          <Printer className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>
      </div>

      {/* Middle Group: Core Study Modes */}
      <div className="flex flex-col items-center gap-2.5">
        <RailButton
          label="Chapters Homepage"
          active={!modalActive && activeView === 'home'}
          onClick={() => onSelectView('home')}
        >
          <Home className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>

        <RailButton
          label="Interactive Frameworks Studio"
          active={!modalActive && activeView === 'frameworks'}
          onClick={() => onSelectView('frameworks')}
        >
          <Compass className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>

        <RailButton
          label="Exam Tables Hub"
          active={!modalActive && activeView === 'tables'}
          onClick={() => onSelectView('tables')}
        >
          <LayoutGrid className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>

        <RailButton
          label="Flashcards & Graded Quiz"
          active={!modalActive && activeView === 'exam'}
          onClick={() => onSelectView('exam')}
        >
          <GraduationCap className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>

        <RailButton
          label="Saved Bookmarks"
          active={!modalActive && activeView === 'bookmarks'}
          onClick={() => onSelectView('bookmarks')}
          badge={bookmarkCount}
        >
          <Bookmark className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>
      </div>

      {/* Bottom Group: Theme Toggle & Settings */}
      <div className="flex flex-col items-center gap-2.5">
        <RailButton
          label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          onClick={onToggleTheme}
        >
          {isDark ? (
            <Sun className="w-[19px] h-[19px]" strokeWidth={1.9} />
          ) : (
            <Moon className="w-[19px] h-[19px]" strokeWidth={1.9} />
          )}
        </RailButton>

        <RailButton
          label="Settings & Reset Progress"
          active={settingsOpen}
          onClick={onOpenSettings}
        >
          <Settings className="w-[19px] h-[19px]" strokeWidth={1.9} />
        </RailButton>
      </div>
    </aside>
  );
}
