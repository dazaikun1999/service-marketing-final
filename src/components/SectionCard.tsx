import { Bookmark, Check, Lightbulb, Quote as QuoteIcon, Info } from 'lucide-react';
import type { ChapterData, ContentBlock, StudySection, StudyTable } from '../types/study';
import { InlineText } from './InlineText';
import { StudyTableView } from './StudyTableView';

interface SectionCardProps {
  section: StudySection;
  chapter: ChapterData;
  isDark: boolean;
  isMastered: boolean;
  isBookmarked: boolean;
  bookmarkedTableIds: Set<string>;
  onToggleMastered: (sectionId: string) => void;
  onToggleSectionBookmark: (section: StudySection, chapter: ChapterData) => void;
  onToggleTableBookmark: (table: StudyTable, chapter: ChapterData, section: StudySection) => void;
  searchQuery?: string;
  fontScale?: 'normal' | 'large';
  highlightExamples?: boolean;
}

export function SectionCard({
  section,
  chapter,
  isDark,
  isMastered,
  isBookmarked,
  bookmarkedTableIds,
  onToggleMastered,
  onToggleSectionBookmark,
  onToggleTableBookmark,
  searchQuery = '',
  fontScale = 'normal',
  highlightExamples = true,
}: SectionCardProps) {
  const proseSize = fontScale === 'large' ? 'text-[16.5px] leading-[1.78]' : 'text-[15px] leading-[1.7]';
  const softBg = isDark ? chapter.palette.darkSoft : chapter.palette.soft;

  const renderBlock = (block: ContentBlock, idx: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p
            key={idx}
            className={`${proseSize} text-[#2C2A27] dark:text-[#E5E0D8] mb-3.5 max-w-[78ch]`}
          >
            <InlineText text={block.text ?? ''} searchQuery={searchQuery} />
          </p>
        );

      case 'subheading':
        return (
          <h4
            key={idx}
            className="font-display font-bold text-[16.5px] text-[#141413] dark:text-[#F3EFE9] mt-6 mb-2.5 tracking-[-0.01em]"
          >
            <InlineText text={block.text ?? ''} searchQuery={searchQuery} />
          </h4>
        );

      case 'quote':
        return (
          <div
            key={idx}
            className="my-4 rounded-2xl p-4 sm:p-5 border border-black/[0.06] dark:border-white/[0.10]"
            style={{ backgroundColor: softBg }}
          >
            <div className="flex items-start gap-3">
              <QuoteIcon
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: isDark ? chapter.palette.card : chapter.palette.accent }}
              />
              <div>
                {block.label && (
                  <div className="text-xs font-semibold text-[#5C5852] dark:text-[#C5BEB5] mb-1">
                    {block.label}
                  </div>
                )}
                <p className={`${proseSize} italic text-[#1F1D1B] dark:text-[#F3EFE9]`}>
                  <InlineText text={block.text ?? ''} searchQuery={searchQuery} />
                </p>
              </div>
            </div>
          </div>
        );

      case 'callout':
        return (
          <div
            key={idx}
            className="my-4 rounded-2xl p-4 sm:p-5 border border-black/[0.08] dark:border-white/[0.12] bg-[#F5F1EB] dark:bg-[#222731]"
          >
            <div className="flex items-start gap-3">
              <Info
                className="w-4 h-4 shrink-0 mt-1 text-[#141413] dark:text-[#F3EFE9]"
              />
              <div>
                {block.label && (
                  <div className="text-xs font-semibold text-[#5C5852] dark:text-[#C5BEB5] mb-1">
                    {block.label}
                  </div>
                )}
                <p className={`${proseSize} text-[#1F1D1B] dark:text-[#F0ECE6]`}>
                  <InlineText text={block.text ?? ''} searchQuery={searchQuery} />
                </p>
              </div>
            </div>
          </div>
        );

      case 'example':
        return (
          <div
            key={idx}
            className={[
              'my-4 rounded-2xl p-4 sm:p-5 border border-black/[0.07] dark:border-white/[0.10]',
              highlightExamples ? '' : 'bg-[#FAF8F5] dark:bg-[#181B22]',
            ].join(' ')}
            style={highlightExamples ? { backgroundColor: softBg } : undefined}
          >
            <div className="flex items-start gap-3">
              <Lightbulb
                className="w-4 h-4 shrink-0 mt-1"
                style={{ color: isDark ? chapter.palette.card : chapter.palette.accent }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold tracking-tight text-[#141413] dark:text-[#F3EFE9] mb-1">
                  {block.label ?? 'Example'}
                </div>
                <p className={`${proseSize} text-[#2C2A27] dark:text-[#EAE5DC]`}>
                  <InlineText text={block.text ?? ''} searchQuery={searchQuery} />
                </p>
              </div>
            </div>
          </div>
        );

      case 'bullets':
      case 'numbered': {
        const isOrdered = block.type === 'numbered';
        const ListTag = isOrdered ? 'ol' : 'ul';
        return (
          <ListTag
            key={idx}
            className={[
              'mb-4 space-y-2.5 pl-5',
              isOrdered ? 'list-decimal' : 'list-disc',
              proseSize,
              'text-[#2C2A27] dark:text-[#E5E0D8] max-w-[78ch]',
            ].join(' ')}
          >
            {(block.items ?? []).map((item, itemIdx) => {
              if (typeof item === 'string') {
                return (
                  <li key={itemIdx} className="pl-1">
                    <InlineText text={item} searchQuery={searchQuery} />
                  </li>
                );
              }
              return (
                <li key={itemIdx} className="pl-1">
                  {item.lead && (
                    <strong className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
                      <InlineText text={item.lead} searchQuery={searchQuery} />{' '}
                    </strong>
                  )}
                  <InlineText text={item.text} searchQuery={searchQuery} />
                  {item.subItems && item.subItems.length > 0 && (
                    <ul className="list-disc pl-5 mt-2 space-y-1.5">
                      {item.subItems.map((sub, subIdx) => (
                        <li key={subIdx} className="pl-0.5">
                          <InlineText text={sub} searchQuery={searchQuery} />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ListTag>
        );
      }

      case 'table':
        if (!block.table) return null;
        return (
          <StudyTableView
            key={idx}
            table={block.table}
            isBookmarked={bookmarkedTableIds.has(block.table.id)}
            onToggleBookmark={() => onToggleTableBookmark(block.table!, chapter, section)}
            searchQuery={searchQuery}
          />
        );

      default:
        return null;
    }
  };

  return (
    <article
      id={section.id}
      className="scroll-mt-24 rounded-3xl bg-white dark:bg-[#181B22] border border-black/[0.07] dark:border-white/[0.09] p-6 sm:p-8"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-5 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5852] dark:text-[#B0AAA2] mb-1.5">
            <span className="font-semibold text-[#141413] dark:text-[#F3EFE9]">
              {section.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{section.tags.join(' / ')}</span>
            {isMastered && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#2B9362] dark:text-[#7CE0B0]">
                  Mastered
                </span>
              </>
            )}
          </div>
          <h3 className="font-display font-bold text-xl sm:text-[22px] text-[#141413] dark:text-[#F3EFE9] tracking-[-0.02em] leading-snug text-balance">
            <InlineText text={section.title} searchQuery={searchQuery} />
          </h3>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleMastered(section.id)}
            className={[
              'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0',
              'transition-all duration-150 active:scale-95',
              isMastered
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] dark:bg-[#232833] text-[#141413] dark:text-[#F3EFE9] hover:bg-[#E7E0D6] dark:hover:bg-[#2D3340]',
            ].join(' ')}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
            {isMastered ? 'Mastered' : 'Mark Mastered'}
          </button>

          <button
            type="button"
            onClick={() => onToggleSectionBookmark(section, chapter)}
            aria-label={isBookmarked ? 'Remove section bookmark' : 'Bookmark section'}
            title={isBookmarked ? 'Saved to bookmarks' : 'Bookmark this section'}
            className={[
              'w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0',
              'transition-all duration-150 active:scale-95',
              isBookmarked
                ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413]'
                : 'bg-[#F2EDE6] dark:bg-[#232833] text-[#5C5852] dark:text-[#B0AAA2] hover:text-[#141413] dark:hover:text-[#F3EFE9]',
            ].join(' ')}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Content Blocks */}
      <div>{section.blocks.map((block, idx) => renderBlock(block, idx))}</div>
    </article>
  );
}
