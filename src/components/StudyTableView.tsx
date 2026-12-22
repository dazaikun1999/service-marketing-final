import { Bookmark, Star } from 'lucide-react';
import type { StudyTable } from '../types/study';
import { InlineText } from './InlineText';

interface StudyTableViewProps {
  table: StudyTable;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  searchQuery?: string;
  headerBadge?: string;
  onJumpToSection?: () => void;
  accentColor?: string;
}

export function StudyTableView({
  table,
  isBookmarked,
  onToggleBookmark,
  searchQuery = '',
  headerBadge,
  onJumpToSection,
  accentColor,
}: StudyTableViewProps) {
  return (
    <div className="my-5 rounded-2xl border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1B1F27] overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4 border-b border-black/[0.06] dark:border-white/[0.08] bg-[#F6F3EE] dark:bg-[#222731]">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {headerBadge && (
              <span
                className="text-[11px] font-semibold text-[#5C5852] dark:text-[#C5BEB5]"
                style={accentColor ? { color: accentColor } : undefined}
              >
                {headerBadge}
              </span>
            )}
            {table.examPriority && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A5B0E] dark:text-[#F5CC7B]">
                <Star className="w-3 h-3 fill-current" />
                Exam Priority
              </span>
            )}
          </div>
          <h4 className="font-display font-bold text-[15px] text-[#141413] dark:text-[#F3EFE9] leading-snug">
            <InlineText text={table.title} searchQuery={searchQuery} />
          </h4>
          {table.subtitle && (
            <p className="text-xs text-[#5C5852] dark:text-[#B0AAA2] mt-0.5">
              <InlineText text={table.subtitle} searchQuery={searchQuery} />
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onJumpToSection && (
            <button
              type="button"
              onClick={onJumpToSection}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#FAF8F5] dark:hover:bg-[#282E3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              View in Chapter
            </button>
          )}
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove table bookmark' : 'Bookmark this table'}
            title={isBookmarked ? 'Bookmarked' : 'Bookmark table'}
            className={[
              'w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 cursor-pointer shrink-0',
              isBookmarked
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-white dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
            ].join(' ')}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-subtle">
        <table className="w-full text-left border-collapse text-[13.5px] leading-relaxed tabular-nums">
          <thead>
            <tr className="border-b border-black/[0.08] dark:border-white/[0.10] bg-[#FAF8F5] dark:bg-[#181B22]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className="px-4 py-3 font-display font-semibold text-xs text-[#141413] dark:text-[#F3EFE9] align-bottom"
                >
                  <InlineText text={header} searchQuery={searchQuery} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
            {table.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="hover:bg-[#FAF8F5]/80 dark:hover:bg-[#222731]/60 transition-colors"
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={[
                      'px-4 py-3.5 align-top',
                      cellIdx === 0
                        ? 'font-semibold text-[#141413] dark:text-[#F3EFE9] min-w-[160px]'
                        : 'text-[#3A3733] dark:text-[#DCD7CE]',
                    ].join(' ')}
                  >
                    <InlineText text={cell} searchQuery={searchQuery} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {table.footnote && (
        <div className="px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#181B22] text-xs italic text-[#5C5852] dark:text-[#B0AAA2]">
          <InlineText text={table.footnote} searchQuery={searchQuery} />
        </div>
      )}
    </div>
  );
}
