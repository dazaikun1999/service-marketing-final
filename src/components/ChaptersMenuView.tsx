import { ArrowRight, Star, LayoutGrid } from 'lucide-react';
import type { ChapterData } from '../types/study';
import { ChapterIcon } from './ChapterIcon';

interface ChaptersMenuViewProps {
  chapters: ChapterData[];
  selectedFilter: number | 'all';
  onSelectFilter: (filter: number | 'all') => void;
  onOpenChapter: (chapterId: number) => void;
  masteredSectionIds: Set<string>;
  isDark: boolean;
}

export function ChaptersMenuView({
  chapters,
  selectedFilter,
  onSelectFilter,
  onOpenChapter,
  masteredSectionIds,
  isDark,
}: ChaptersMenuViewProps) {
  const totalSections = chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
  const totalMastered = chapters.reduce(
    (sum, ch) => sum + ch.sections.filter((s) => masteredSectionIds.has(s.id)).length,
    0
  );
  const overallPct = totalSections > 0 ? Math.round((totalMastered / totalSections) * 100) : 0;

  const visibleChapters =
    selectedFilter === 'all'
      ? chapters
      : chapters.filter((ch) => ch.id === selectedFilter);

  return (
    <div className="w-full">
      {/* Hero Title */}
      <div className="mb-7">
        <p className="text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] mb-2">
          Services Marketing · 8-Chapter Syllabus
        </p>
        <h1 className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em] text-[#141413] dark:text-[#F3EFE9] text-balance max-w-3xl">
          Master Services Marketing
        </h1>
      </div>

      {/* Horizontal 8-Chapter Pill Tabs (Matches UI Reference) */}
      <div
        role="tablist"
        aria-label="Filter chapters"
        className="flex items-center gap-2.5 overflow-x-auto pb-2 mb-8 scrollbar-subtle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedFilter === 'all'}
          onClick={() => onSelectFilter('all')}
          className={[
            'inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full text-[13px] font-semibold cursor-pointer whitespace-nowrap shrink-0',
            'transition-all duration-200 hover:-translate-y-0.5 active:scale-95',
            selectedFilter === 'all'
              ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] shadow-sm'
              : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E8E1D7] dark:hover:bg-[#252A35]',
          ].join(' ')}
        >
          <span
            className={[
              'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
              selectedFilter === 'all'
                ? 'bg-white text-[#141413] dark:bg-[#141413] dark:text-[#F3EFE9]'
                : 'bg-white dark:bg-[#14161C] text-[#141413] dark:text-[#F3EFE9]',
            ].join(' ')}
          >
            <LayoutGrid className="w-4 h-4" strokeWidth={1.9} />
          </span>
          All
        </button>

        {chapters.map((ch) => {
          const active = selectedFilter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectFilter(ch.id)}
              className={[
                'inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full text-[13px] font-semibold cursor-pointer whitespace-nowrap shrink-0',
                'transition-all duration-200 hover:-translate-y-0.5 active:scale-95',
                active
                  ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] shadow-sm'
                  : 'bg-[#F2EDE6] dark:bg-[#1B1F27] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E8E1D7] dark:hover:bg-[#252A35]',
              ].join(' ')}
            >
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white dark:bg-[#14161C] text-[#141413] dark:text-[#F3EFE9]"
              >
                <ChapterIcon name={ch.iconName} className="w-4 h-4" />
              </span>
              {ch.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Section Subheader + Mastery Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <h2 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9] tracking-[-0.015em]">
          Choose a Chapter to Study
        </h2>

        <div className="flex items-center gap-3 text-xs font-medium text-[#5C5852] dark:text-[#B0AAA2] tabular-nums">
          <span>
            <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
              {totalMastered} / {totalSections}
            </strong>{' '}
            sections mastered
          </span>
          <div className="w-28 h-2 rounded-full bg-[#E8E1D7] dark:bg-[#252A35] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#141413] dark:bg-[#F3EFE9] transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
          <span className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
            {overallPct}%
          </span>
        </div>
      </div>

      {/* 2x4 Grid of Rounded-3xl Pastel Chapter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleChapters.map((ch, idx) => {
          const tableCount = ch.sections.reduce(
            (sum, sec) => sum + sec.blocks.filter((b) => b.type === 'table').length,
            0
          );
          const masteredCount = ch.sections.filter((s) => masteredSectionIds.has(s.id)).length;
          const pct = ch.sections.length > 0 ? Math.round((masteredCount / ch.sections.length) * 100) : 0;

          return (
            <div
              key={`${selectedFilter}-${ch.id}`}
              className="card-slide-up flex"
              style={{ animationDelay: `${idx * 65}ms` }}
            >
              <button
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                className="group w-full text-left rounded-3xl p-5 flex flex-col justify-between min-h-[258px] cursor-pointer transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg active:scale-[0.985] border border-black/[0.04] dark:border-white/[0.08]"
                style={{ backgroundColor: isDark ? ch.palette.dark : ch.palette.card }}
              >
                <div>
                  {/* Floating white pill tags */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-white dark:bg-[#14161C]/80 flex items-center justify-center text-[#141413] dark:text-[#F3EFE9] shrink-0 shadow-xs">
                        <ChapterIcon name={ch.iconName} className="w-4 h-4" />
                      </span>
                      <span className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-white/85 dark:bg-[#14161C]/70 text-[#141413] dark:text-[#F3EFE9] whitespace-nowrap">
                        {ch.numberLabel}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#14161C]/75 text-[#141413] dark:text-[#F3EFE9] tabular-nums whitespace-nowrap shrink-0">
                      <Star className="w-3 h-3 fill-[#E89B2D] text-[#E89B2D]" />
                      {tableCount > 0 ? `${tableCount} Tables` : `${pct}%`}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-[16.5px] leading-[1.28] tracking-[-0.015em] text-[#141413] dark:text-[#F3EFE9] mb-2 line-clamp-3">
                    {ch.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-[12.5px] leading-[1.52] text-[#35322E] dark:text-[#D9D3CA] line-clamp-3">
                    {ch.summary}
                  </p>
                </div>

                {/* Footer stats & progress */}
                <div className="mt-5 pt-3 border-t border-black/[0.08] dark:border-white/[0.12]">
                  <div className="flex items-center justify-between text-[11.5px] font-medium text-[#35322E] dark:text-[#D9D3CA] tabular-nums mb-2">
                    <span>
                      {ch.isStub ? 'Queued for next update' : `${ch.sections.length} sections · ${tableCount} tables`}
                    </span>
                    <span className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      {pct}%
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-white/70 dark:bg-black/30 overflow-hidden mb-3">
                    <div
                      className="h-full rounded-full bg-[#141413] dark:bg-[#F3EFE9] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[12.5px] font-bold text-[#141413] dark:text-[#F3EFE9]">
                    <span>{ch.isStub ? 'Preview Chapter' : 'Open Chapter'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
