import { useState, useMemo } from 'react';
import { X, Printer, Download } from 'lucide-react';
import type { ChapterData } from '../types/study';
import {
  buildStudySheetHtml,
  downloadStudySheetHtml,
  type ExportScope,
} from '../utils/exportStudySheet';

interface PrintExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: ChapterData[];
  activeChapterId: number;
  onNotify: (msg: string) => void;
}

export function PrintExportModal({
  isOpen,
  onClose,
  chapters,
  activeChapterId,
  onNotify,
}: PrintExportModalProps) {
  const [scope, setScope] = useState<ExportScope>('current');

  const previewHtml = useMemo(
    () => buildStudySheetHtml(chapters, scope, activeChapterId),
    [chapters, scope, activeChapterId]
  );

  if (!isOpen) return null;

  const activeChapter = chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  const handleDownload = () => {
    const filename =
      scope === 'current'
        ? `services-marketing-chapter-${activeChapterId}.html`
        : scope === 'tables'
        ? 'services-marketing-exam-tables.html'
        : 'services-marketing-all-8-chapters.html';
    downloadStudySheetHtml(previewHtml, filename);
    onNotify(`Downloaded ${filename} — open it and choose Print → Save as PDF.`);
  };

  const handlePrint = () => {
    try {
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);
      const doc = iframe.contentWindow?.document;
      if (!doc) throw new Error('Print iframe unavailable');
      doc.open();
      doc.write(previewHtml);
      doc.close();
      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
          onNotify('Print dialog opened for your study sheet.');
        } catch {
          onNotify('Direct printing blocked by preview sandbox — use "Download Print-Ready HTML" instead.');
        } finally {
          setTimeout(() => {
            if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
          }, 1500);
        }
      }, 250);
    } catch {
      onNotify('Direct printing blocked by preview sandbox — use "Download Print-Ready HTML" instead.');
    }
  };

  const scopes: { id: ExportScope; label: string; sub: string }[] = [
    {
      id: 'current',
      label: 'Current Chapter Only',
      sub: `${activeChapter.numberLabel}: ${activeChapter.tabLabel}`,
    },
    {
      id: 'all',
      label: 'All 8 Chapters',
      sub: 'Complete syllabus pack',
    },
    {
      id: 'tables',
      label: 'Exam Tables & Key Takeaways Only',
      sub: 'Fast revision cheat sheet',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Print and export study sheet"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-[#FAF8F5] dark:bg-[#181B22] border border-black/[0.08] dark:border-white/[0.12] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.07] dark:border-white/[0.09]">
          <div>
            <h2 className="font-display font-bold text-lg text-[#141413] dark:text-[#F3EFE9]">
              Print & Export Study Sheet
            </h2>
            <p className="text-xs text-[#5C5852] dark:text-[#B0AAA2]">
              Ink-friendly formatted layout ready to save as PDF
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="w-9 h-9 rounded-full bg-[#F2EDE6] dark:bg-[#232833] text-[#141413] dark:text-[#F3EFE9] flex items-center justify-center cursor-pointer hover:bg-[#E7E0D6] dark:hover:bg-[#2D3340]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope selector */}
        <div className="px-6 py-4 border-b border-black/[0.07] dark:border-white/[0.09] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {scopes.map((s) => {
            const active = scope === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                className={[
                  'text-left p-3.5 rounded-2xl border cursor-pointer transition-all',
                  active
                    ? 'bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] border-transparent'
                    : 'bg-white dark:bg-[#222731] text-[#141413] dark:text-[#F3EFE9] border-black/[0.07] dark:border-white/[0.08]',
                ].join(' ')}
              >
                <div className="font-display font-bold text-xs">{s.label}</div>
                <div
                  className={[
                    'text-[11px] mt-0.5 truncate',
                    active ? 'opacity-75' : 'text-[#5C5852] dark:text-[#B0AAA2]',
                  ].join(' ')}
                >
                  {s.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Preview */}
        <div className="flex-1 min-h-[260px] p-5 bg-[#EFEBE4] dark:bg-[#101216] overflow-hidden">
          <iframe
            title="Ink-friendly study sheet preview"
            srcDoc={previewHtml}
            sandbox="allow-same-origin"
            className="w-full h-full min-h-[280px] rounded-xl bg-white border border-black/[0.08]"
          />
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-black/[0.07] dark:border-white/[0.09] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F2EDE6] dark:bg-[#232833] text-[#141413] dark:text-[#F3EFE9] text-xs font-semibold cursor-pointer hover:bg-[#E7E0D6] dark:hover:bg-[#2D3340] transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print Directly
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-white dark:bg-[#F3EFE9] dark:text-[#141413] text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Download Print-Ready HTML (Save as PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
