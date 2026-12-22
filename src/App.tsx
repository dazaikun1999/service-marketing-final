import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Moon,
  Sun,
  Search,
  X,
  Star,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Trash2,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  Home,
  Compass,
  LayoutGrid,
  GraduationCap,
  Printer,
  Settings,
} from 'lucide-react';
import { chapters, getAllTables } from './data';
import type {
  BookmarkItem,
  ChapterData,
  ContentTag,
  StudyPreferences,
  StudySection,
  StudyTable,
  ViewMode,
} from './types/study';
import { SidebarRail } from './components/SidebarRail';
import { ChaptersMenuView } from './components/ChaptersMenuView';
import { SectionCard } from './components/SectionCard';
import { StudyTableView } from './components/StudyTableView';
import { InteractiveFrameworks } from './components/InteractiveFrameworks';
import { ExamPrepHub } from './components/ExamPrepHub';
import { PrintExportModal } from './components/PrintExportModal';
import { ChapterIcon } from './components/ChapterIcon';
import { runWavyThemeTransition } from './components/WavyThemeTransition';

const STORAGE_KEYS = {
  theme: 'sm_study_theme',
  mastered: 'sm_study_mastered',
  bookmarks: 'sm_study_bookmarks',
  quizStats: 'sm_study_quiz_stats',
  prefs: 'sm_study_prefs',
};

const TAG_FILTERS: ('All' | ContentTag)[] = [
  'All',
  'Definitions',
  'Tables',
  'Examples',
  'Case Studies',
  'Frameworks',
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function sectionMatchesQuery(section: StudySection, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (section.title.toLowerCase().includes(q)) return true;
  if (section.summary.toLowerCase().includes(q)) return true;
  if (section.code.toLowerCase().includes(q)) return true;

  for (const b of section.blocks) {
    if (b.text?.toLowerCase().includes(q)) return true;
    if (b.label?.toLowerCase().includes(q)) return true;
    if (b.items) {
      for (const item of b.items) {
        if (typeof item === 'string' && item.toLowerCase().includes(q)) return true;
        if (typeof item === 'object') {
          if (item.lead?.toLowerCase().includes(q)) return true;
          if (item.text.toLowerCase().includes(q)) return true;
          if (item.subItems?.some((s) => s.toLowerCase().includes(q))) return true;
        }
      }
    }
    if (b.table) {
      if (b.table.title.toLowerCase().includes(q)) return true;
      if (b.table.subtitle?.toLowerCase().includes(q)) return true;
      if (b.table.headers.some((h) => h.toLowerCase().includes(q))) return true;
      if (b.table.rows.some((r) => r.some((c) => c.toLowerCase().includes(q)))) return true;
    }
  }
  return false;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'dark';
    } catch {
      return false;
    }
  });

  const [activeView, setActiveView] = useState<ViewMode>('home');
  const [menuFilter, setMenuFilter] = useState<number | 'all'>('all');
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [readerShowAll, setReaderShowAll] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<'All' | ContentTag>('All');
  const [tablesQuery, setTablesQuery] = useState('');
  const [examPriorityOnly, setExamPriorityOnly] = useState(false);

  const [printOpen, setPrintOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [masteredIds, setMasteredIds] = useState<string[]>(() =>
    safeReadJson<string[]>(STORAGE_KEYS.mastered, [])
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    safeReadJson<BookmarkItem[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [quizStats, setQuizStats] = useState<{ correct: number; total: number }>(() =>
    safeReadJson<{ correct: number; total: number }>(STORAGE_KEYS.quizStats, {
      correct: 0,
      total: 0,
    })
  );
  const [prefs, setPrefs] = useState<StudyPreferences>(() =>
    safeReadJson<StudyPreferences>(STORAGE_KEYS.prefs, {
      fontScale: 'normal',
      showExamplesHighlighted: true,
    })
  );

  // Sync dark class on initial load
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Persist states to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredIds));
    } catch {}
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.quizStats, JSON.stringify(quizStats));
    } catch {}
  }, [quizStats]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    } catch {}
  }, [prefs]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3400);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const next = !isDark;
    runWavyThemeTransition(next, (dark) => {
      setIsDark(dark);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, dark ? 'dark' : 'light');
      } catch {}
    });
  }, [isDark]);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const bookmarkedSectionIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === 'section').map((b) => b.id)),
    [bookmarks]
  );
  const bookmarkedTableIds = useMemo(
    () => new Set(bookmarks.filter((b) => b.kind === 'table').map((b) => b.id)),
    [bookmarks]
  );

  const toggleMastered = useCallback((sectionId: string) => {
    setMasteredIds((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    );
  }, []);

  const toggleSectionBookmark = useCallback((section: StudySection, chapter: ChapterData) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.kind === 'section' && b.id === section.id);
      if (exists) return prev.filter((b) => !(b.kind === 'section' && b.id === section.id));
      return [
        {
          id: section.id,
          kind: 'section',
          chapterId: chapter.id,
          sectionId: section.id,
          title: section.title,
          subtitle: `${chapter.numberLabel} · ${section.code}`,
        },
        ...prev,
      ];
    });
  }, []);

  const toggleTableBookmark = useCallback(
    (table: StudyTable, chapter: ChapterData, section?: StudySection) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.kind === 'table' && b.id === table.id);
        if (exists) return prev.filter((b) => !(b.kind === 'table' && b.id === table.id));
        return [
          {
            id: table.id,
            kind: 'table',
            chapterId: chapter.id,
            sectionId: table.sectionId,
            title: table.title,
            subtitle: `${chapter.numberLabel}${section ? ` · ${section.code}` : ''} · Table`,
          },
          ...prev,
        ];
      });
    },
    []
  );

  const handleOpenChapter = (chapterId: number, scrollToSectionId?: string) => {
    setActiveChapterId(chapterId);
    setReaderShowAll(false);
    setActiveView('reader');
    setPrintOpen(false);
    setSettingsOpen(false);
    if (scrollToSectionId) {
      setTimeout(() => {
        document.getElementById(scrollToSectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectView = (view: ViewMode) => {
    setActiveView(view);
    setPrintOpen(false);
    setSettingsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordQuizResult = useCallback((_qId: string, isCorrect: boolean) => {
    setQuizStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  }, []);

  const handleResetProgress = () => {
    setMasteredIds([]);
    setBookmarks([]);
    setQuizStats({ correct: 0, total: 0 });
    setSettingsOpen(false);
    showToast('Study progress, bookmarks, and quiz stats have been reset.');
  };

  const activeChapter = chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  // Filtered chapters/sections for Study Reader
  const readerChapters = useMemo(() => {
    const scope = readerShowAll || searchQuery.trim().length > 0 ? chapters : [activeChapter];
    return scope
      .map((ch) => {
        const filteredSections = ch.sections.filter((sec) => {
          const matchesTag = tagFilter === 'All' || sec.tags.includes(tagFilter);
          const matchesQuery = sectionMatchesQuery(sec, searchQuery);
          return matchesTag && matchesQuery;
        });
        return { chapter: ch, sections: filteredSections };
      })
      .filter((entry) => entry.sections.length > 0);
  }, [activeChapter, readerShowAll, searchQuery, tagFilter]);

  const totalMatches = readerChapters.reduce((sum, e) => sum + e.sections.length, 0);

  // Tables hub filtered
  const allTables = useMemo(() => getAllTables(), []);
  const filteredTables = useMemo(() => {
    const q = tablesQuery.trim().toLowerCase();
    return allTables.filter((t) => {
      if (examPriorityOnly && !t.examPriority) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.chapterTitle.toLowerCase().includes(q) ||
        t.chapterTabLabel.toLowerCase().includes(q) ||
        t.headers.some((h) => h.toLowerCase().includes(q)) ||
        t.rows.some((r) => r.some((c) => c.toLowerCase().includes(q)))
      );
    });
  }, [allTables, tablesQuery, examPriorityOnly]);

  return (
    <div className="min-h-screen flex bg-[#FAF8F5] dark:bg-[#101216] text-[#141413] dark:text-[#F3EFE9]">
      {/* Pinned Left Sidebar Rail */}
      <SidebarRail
        activeView={activeView}
        onSelectView={handleSelectView}
        onOpenPrintModal={() => {
          setSettingsOpen(false);
          setPrintOpen(true);
        }}
        onOpenSettings={() => {
          setPrintOpen(false);
          setSettingsOpen(true);
        }}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        bookmarkCount={bookmarks.length}
        printOpen={printOpen}
        settingsOpen={settingsOpen}
      />

      {/* Main Content Area (No Right Sidebar — Full Centered Reading Width) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Minimal Top Header: Top-Left bold "Study Guide", Top-Right ONLY Theme Circle Button */}
        <header className="no-print sticky top-0 z-20 flex items-center justify-between px-5 sm:px-8 lg:px-12 h-16 bg-[#FAF8F5]/90 dark:bg-[#101216]/90 backdrop-blur-md border-b border-black/[0.04] dark:border-white/[0.06]">
          <button
            type="button"
            onClick={() => handleSelectView('home')}
            className="font-display font-bold text-base tracking-tight text-[#141413] dark:text-[#F3EFE9] cursor-pointer whitespace-nowrap shrink-0"
          >
            Study Guide
          </button>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setPrintOpen(false);
                setSettingsOpen(true);
              }}
              title="Settings & Reset Progress"
              aria-label="Settings & Reset Progress"
              aria-pressed={settingsOpen}
              className={[
                'lg:hidden w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-95 shrink-0',
                settingsOpen
                  ? 'bg-[#141413] text-white border-[#141413] dark:bg-[#F3EFE9] dark:text-[#141413] dark:border-[#F3EFE9] shadow-sm'
                  : 'bg-white dark:bg-[#1B1F27] border-black/[0.08] dark:border-white/[0.12] text-[#141413] dark:text-[#F3EFE9] hover:shadow-md',
              ].join(' ')}
            >
              <Settings className="w-[18px] h-[18px]" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white dark:bg-[#1B1F27] border border-black/[0.08] dark:border-white/[0.12] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-95 shrink-0"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" strokeWidth={2} />
              ) : (
                <Moon className="w-[18px] h-[18px]" strokeWidth={2} />
              )}
            </button>
          </div>
        </header>

        {/* Centered Workspace Container */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 pb-24 lg:pb-8">
          {/* VIEW 1: HOMEPAGE 4x2 PASTEL CHAPTER MENU */}
          {activeView === 'home' && (
            <ChaptersMenuView
              chapters={chapters}
              selectedFilter={menuFilter}
              onSelectFilter={setMenuFilter}
              onOpenChapter={(id) => handleOpenChapter(id)}
              masteredSectionIds={masteredSet}
              isDark={isDark}
            />
          )}

          {/* VIEW 2: STUDY READER */}
          {activeView === 'reader' && (
            <div className="space-y-6">
              {/* Reader Controls Bar: Chapter switcher + Search + Tag chips */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectView('home')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9] cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    All Chapters Menu
                  </button>

                  <div className="inline-flex items-center p-1 rounded-full bg-[#F2EDE6] dark:bg-[#1B1F27] border border-black/[0.06] dark:border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => setReaderShowAll(false)}
                      className={[
                        'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap',
                        !readerShowAll
                          ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                          : 'text-[#5C5852] dark:text-[#B0AAA2]',
                      ].join(' ')}
                    >
                      Active Chapter
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderShowAll(true)}
                      className={[
                        'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap',
                        readerShowAll
                          ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                          : 'text-[#5C5852] dark:text-[#B0AAA2]',
                      ].join(' ')}
                    >
                      All Chapters Stream
                    </button>
                  </div>
                </div>

                {/* Horizontal Chapter Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-subtle">
                  {chapters.map((ch) => {
                    const isActive = !readerShowAll && ch.id === activeChapterId;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setActiveChapterId(ch.id);
                          setReaderShowAll(false);
                        }}
                        className={[
                          'inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all',
                          isActive
                            ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                            : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E7E0D6] dark:hover:bg-[#252A35]',
                        ].join(' ')}
                      >
                        <span className="w-6 h-6 rounded-full bg-white dark:bg-[#14161C] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center shrink-0">
                          <ChapterIcon name={ch.iconName} className="w-3.5 h-3.5" />
                        </span>
                        {ch.id}. {ch.tabLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Global Search + Tag Filter Chips */}
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-[#5C5852] dark:text-[#B0AAA2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search all 8 chapters (e.g., Priceline, Ginger, RevPAR, queue)..."
                      className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] text-sm text-[#141413] dark:text-[#F3EFE9] placeholder:text-[#7B756D] dark:placeholder:text-[#8E8880]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C5852] hover:text-[#141413] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-subtle">
                    {TAG_FILTERS.map((tag) => {
                      const active = tagFilter === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setTagFilter(tag)}
                          className={[
                            'px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-all',
                            active
                              ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                              : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
                          ].join(' ')}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {searchQuery.trim() && (
                  <p className="text-xs text-[#5C5852] dark:text-[#B0AAA2] tabular-nums">
                    Showing <strong>{totalMatches}</strong> matching section{totalMatches === 1 ? '' : 's'} across all 8 chapters for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>

              {/* Rendered Chapters */}
              {readerChapters.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-12 text-center">
                  <p className="font-display font-bold text-lg mb-2">No matching sections found</p>
                  <p className="text-sm text-[#5C5852] dark:text-[#B0AAA2] mb-5">
                    Try clearing your search term or switching the tag filter back to All.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setTagFilter('All');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                readerChapters.map(({ chapter: ch, sections }) => {
                  const chMastered = ch.sections.filter((s) => masteredSet.has(s.id)).length;
                  const chPct = ch.sections.length > 0 ? Math.round((chMastered / ch.sections.length) * 100) : 0;

                  return (
                    <section key={ch.id} className="space-y-5">
                      {/* Pastel Chapter Banner */}
                      <div
                        className="rounded-3xl p-6 sm:p-8 border border-black/[0.05] dark:border-white/[0.08]"
                        style={{ backgroundColor: isDark ? ch.palette.dark : ch.palette.card }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-white/85 dark:bg-[#14161C]/70 text-[#141413] dark:text-[#F3EFE9]">
                            <ChapterIcon name={ch.iconName} className="w-3.5 h-3.5" />
                            {ch.numberLabel}
                          </span>
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/85 dark:bg-[#14161C]/70 text-[#141413] dark:text-[#F3EFE9] tabular-nums">
                            {chMastered} / {ch.sections.length} mastered ({chPct}%)
                          </span>
                        </div>

                        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#141413] dark:text-[#F3EFE9] mb-1.5 text-balance">
                          {ch.title}
                        </h1>
                        <p className="text-[15px] font-medium text-[#2C2A27] dark:text-[#E5E0D8] mb-2">
                          {ch.subtitle}
                        </p>
                        <p className="text-xs italic text-[#4A4641] dark:text-[#CFC8BE]">
                          {ch.sourceCitation}
                        </p>

                        {/* Quick Jump Section Links */}
                        {ch.sections.length > 1 && (
                          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-black/[0.08] dark:border-white/[0.12]">
                            {ch.sections.map((sec) => (
                              <a
                                key={sec.id}
                                href={`#${sec.id}`}
                                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/75 dark:bg-[#14161C]/60 text-[#141413] dark:text-[#F3EFE9] hover:bg-white dark:hover:bg-[#14161C] transition-colors whitespace-nowrap"
                              >
                                {sec.code}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Section Cards */}
                      {sections.map((sec) => (
                        <SectionCard
                          key={sec.id}
                          section={sec}
                          chapter={ch}
                          isDark={isDark}
                          isMastered={masteredSet.has(sec.id)}
                          isBookmarked={bookmarkedSectionIds.has(sec.id)}
                          bookmarkedTableIds={bookmarkedTableIds}
                          onToggleMastered={toggleMastered}
                          onToggleSectionBookmark={toggleSectionBookmark}
                          onToggleTableBookmark={toggleTableBookmark}
                          searchQuery={searchQuery}
                          fontScale={prefs.fontScale}
                          highlightExamples={prefs.showExamplesHighlighted}
                        />
                      ))}

                      {/* Key Takeaways Card */}
                      {ch.keyTakeaways.length > 0 && !searchQuery.trim() && (
                        <div
                          className="rounded-3xl p-6 sm:p-8 border border-black/[0.07] dark:border-white/[0.10]"
                          style={{ backgroundColor: isDark ? ch.palette.darkSoft : ch.palette.soft }}
                        >
                          <h2 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] mb-3">
                            Summary & Key Takeaways
                          </h2>
                          <ul className="list-disc pl-5 space-y-2 text-[14.5px] leading-relaxed text-[#2C2A27] dark:text-[#E5E0D8]">
                            {ch.keyTakeaways.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>
                  );
                })
              )}

              {/* Prev / Next Chapter Nav (single-chapter reader) */}
              {!readerShowAll && !searchQuery.trim() && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.07] dark:border-white/[0.09]">
                  {activeChapterId > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleOpenChapter(activeChapterId - 1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold cursor-pointer hover:bg-[#E7E0D6] dark:hover:bg-[#252A35] transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous: Ch {activeChapterId - 1}
                    </button>
                  ) : (
                    <div />
                  )}

                  {activeChapterId < chapters.length ? (
                    <button
                      type="button"
                      onClick={() => handleOpenChapter(activeChapterId + 1)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      Next: Ch {activeChapterId + 1}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div />
                  )}
                </div>
              )}
            </div>
          )}

          {/* VIEW 3: INTERACTIVE FRAMEWORKS STUDIO */}
          {activeView === 'frameworks' && <InteractiveFrameworks />}

          {/* VIEW 4: EXAM TABLES HUB */}
          {activeView === 'tables' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
                  Consolidated Reference · {filteredTables.length} tables across syllabus
                </p>
                <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9]">
                  Exam Tables Hub
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[240px] max-w-md">
                  <Search className="w-4 h-4 text-[#5C5852] dark:text-[#B0AAA2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={tablesQuery}
                    onChange={(e) => setTablesQuery(e.target.value)}
                    placeholder="Filter tables by keyword or chapter..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] text-sm"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setExamPriorityOnly((v) => !v)}
                  className={[
                    'inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-all whitespace-nowrap',
                    examPriorityOnly
                      ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9]',
                  ].join(' ')}
                >
                  <Star className={`w-3.5 h-3.5 ${examPriorityOnly ? 'fill-current' : ''}`} />
                  Exam Priority Only
                </button>
              </div>

              <div className="space-y-5">
                {filteredTables.map((t) => {
                  const ch = chapters.find((c) => c.id === t.chapterId)!;
                  return (
                    <StudyTableView
                      key={t.id}
                      table={t}
                      headerBadge={`Chapter ${t.chapterId} · ${t.chapterTabLabel}`}
                      accentColor={isDark ? ch.palette.card : ch.palette.accent}
                      isBookmarked={bookmarkedTableIds.has(t.id)}
                      onToggleBookmark={() => toggleTableBookmark(t, ch)}
                      searchQuery={tablesQuery}
                      onJumpToSection={() => handleOpenChapter(t.chapterId, t.sectionId)}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW 5: EXAM PREP HUB */}
          {activeView === 'exam' && (
            <ExamPrepHub chapters={chapters} onRecordQuizResult={handleRecordQuizResult} />
          )}

          {/* VIEW 6: BOOKMARKS */}
          {activeView === 'bookmarks' && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
                  Saved Locally · {bookmarks.length} item{bookmarks.length === 1 ? '' : 's'}
                </p>
                <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9]">
                  Saved Bookmarks
                </h1>
              </div>

              {bookmarks.length === 0 ? (
                <div className="rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-12 text-center">
                  <Bookmark className="w-7 h-7 mx-auto mb-3 text-[#5C5852] dark:text-[#B0AAA2]" />
                  <p className="font-display font-bold text-lg mb-1.5">No bookmarks saved yet</p>
                  <p className="text-sm text-[#5C5852] dark:text-[#B0AAA2] mb-5">
                    Click the bookmark icon on any section or table while studying to pin it here for quick revision.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectView('home')}
                    className="px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer"
                  >
                    Browse Chapters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookmarks.map((bm) => (
                    <div
                      key={`${bm.kind}-${bm.id}`}
                      className="rounded-2xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-5 flex items-start justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenChapter(bm.chapterId, bm.sectionId)}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#5C5852] dark:text-[#B0AAA2] mb-1">
                          {bm.subtitle}
                        </div>
                        <div className="font-display font-bold text-[15px] text-[#141413] dark:text-[#F3EFE9] hover:underline">
                          {bm.title}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setBookmarks((prev) =>
                            prev.filter((item) => !(item.kind === bm.kind && item.id === bm.id))
                          )
                        }
                        aria-label="Remove bookmark"
                        className="w-8 h-8 rounded-full bg-[#F2EDE6] dark:bg-[#232833] text-[#5C5852] hover:text-[#C45B5E] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Print & Export Modal */}
      <PrintExportModal
        isOpen={printOpen}
        onClose={() => setPrintOpen(false)}
        chapters={chapters}
        activeChapterId={activeChapterId}
        onNotify={showToast}
      />

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Study preferences and progress reset"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#FAF8F5] dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9]">
                Settings & Preferences
              </h2>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="w-8 h-8 rounded-full bg-[#F2EDE6] dark:bg-[#232833] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">Reading Text Size</div>
                  <div className="text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                    Adjust prose size across chapter cards
                  </div>
                </div>
                <div className="inline-flex p-1 rounded-full bg-[#F2EDE6] dark:bg-[#232833]">
                  <button
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, fontScale: 'normal' }))}
                    className={[
                      'px-3 py-1 rounded-full text-xs font-semibold cursor-pointer',
                      prefs.fontScale === 'normal'
                        ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                        : 'text-[#5C5852] dark:text-[#B0AAA2]',
                    ].join(' ')}
                  >
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, fontScale: 'large' }))}
                    className={[
                      'px-3 py-1 rounded-full text-xs font-semibold cursor-pointer',
                      prefs.fontScale === 'large'
                        ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                        : 'text-[#5C5852] dark:text-[#B0AAA2]',
                    ].join(' ')}
                  >
                    Large
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">Tint Example Boxes</div>
                  <div className="text-xs text-[#5C5852] dark:text-[#B0AAA2]">
                    Highlight examples with each chapter's pastel tone
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setPrefs((p) => ({ ...p, showExamplesHighlighted: !p.showExamplesHighlighted }))
                  }
                  className={[
                    'px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer',
                    prefs.showExamplesHighlighted
                      ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                      : 'bg-[#F2EDE6] dark:bg-[#232833] text-[#5C5852] dark:text-[#B0AAA2]',
                  ].join(' ')}
                >
                  {prefs.showExamplesHighlighted ? 'On' : 'Off'}
                </button>
              </div>

              <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.09] space-y-2 text-xs text-[#5C5852] dark:text-[#B0AAA2] tabular-nums">
                <div className="flex justify-between">
                  <span>Sections Mastered</span>
                  <strong className="text-[#141413] dark:text-[#F3EFE9]">{masteredIds.length}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Saved Bookmarks</span>
                  <strong className="text-[#141413] dark:text-[#F3EFE9]">{bookmarks.length}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Quiz Accuracy</span>
                  <strong className="text-[#141413] dark:text-[#F3EFE9]">
                    {quizStats.total > 0
                      ? `${quizStats.correct}/${quizStats.total} (${Math.round((quizStats.correct / quizStats.total) * 100)}%)`
                      : 'No attempts yet'}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetProgress}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FDECEC] dark:bg-[#3A2327] text-[#A8383B] dark:text-[#F5A8AA] text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Mastery, Bookmarks & Quiz Stats
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Navigation Dock (< lg) */}
      <nav
        aria-label="Mobile navigation"
        className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F2EDE6]/95 dark:bg-[#181B22]/95 backdrop-blur-md border-t border-black/[0.06] dark:border-white/[0.08] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center justify-around gap-1 max-w-lg mx-auto overflow-x-auto scrollbar-subtle">
          {[
            {
              key: 'reader',
              label: 'Study Reader',
              active: !printOpen && !settingsOpen && activeView === 'reader',
              onClick: () => handleSelectView('reader'),
              icon: <BookOpen className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
            {
              key: 'home',
              label: 'Chapters Homepage',
              active: !printOpen && !settingsOpen && activeView === 'home',
              onClick: () => handleSelectView('home'),
              icon: <Home className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
            {
              key: 'frameworks',
              label: 'Interactive Frameworks Studio',
              active: !printOpen && !settingsOpen && activeView === 'frameworks',
              onClick: () => handleSelectView('frameworks'),
              icon: <Compass className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
            {
              key: 'tables',
              label: 'Exam Tables Hub',
              active: !printOpen && !settingsOpen && activeView === 'tables',
              onClick: () => handleSelectView('tables'),
              icon: <LayoutGrid className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
            {
              key: 'exam',
              label: 'Flashcards & Graded Quiz',
              active: !printOpen && !settingsOpen && activeView === 'exam',
              onClick: () => handleSelectView('exam'),
              icon: <GraduationCap className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
            {
              key: 'bookmarks',
              label: 'Saved Bookmarks',
              active: !printOpen && !settingsOpen && activeView === 'bookmarks',
              onClick: () => handleSelectView('bookmarks'),
              icon: <Bookmark className="w-[19px] h-[19px]" strokeWidth={1.9} />,
              badge: bookmarks.length,
            },
            {
              key: 'print',
              label: 'Print & Export Study Sheet',
              active: printOpen,
              onClick: () => {
                setSettingsOpen(false);
                setPrintOpen(true);
              },
              icon: <Printer className="w-[19px] h-[19px]" strokeWidth={1.9} />,
            },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              title={item.label}
              aria-label={item.label}
              aria-pressed={item.active}
              className={[
                'relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all duration-150 active:scale-95',
                item.active
                  ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] shadow-sm'
                  : 'text-[#5C5852] dark:text-[#B0AAA2] hover:bg-white/70 dark:hover:bg-[#232833]',
              ].join(' ')}
            >
              {item.icon}
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C45B5E] text-white text-[9.5px] font-semibold tabular-nums flex items-center justify-center leading-none shadow-sm">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] max-w-md px-5 py-3 rounded-full bg-[#141413] dark:bg-[#F3EFE9] text-white dark:text-[#141413] text-xs font-semibold shadow-xl flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
