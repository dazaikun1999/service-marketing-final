import type { ChapterData, ContentBlock } from '../types/study';

export type ExportScope = 'current' | 'all' | 'tables';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInlineHtml(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\n/g, '<br />');
  return out;
}

function renderBlockHtml(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return `<p>${formatInlineHtml(block.text ?? '')}</p>`;
    case 'subheading':
      return `<h4>${formatInlineHtml(block.text ?? '')}</h4>`;
    case 'quote':
      return `<blockquote>${block.label ? `<strong>${escapeHtml(block.label)}:</strong> ` : ''}${formatInlineHtml(block.text ?? '')}</blockquote>`;
    case 'callout':
      return `<div class="callout">${block.label ? `<strong>${escapeHtml(block.label)}:</strong> ` : ''}${formatInlineHtml(block.text ?? '')}</div>`;
    case 'example':
      return `<div class="example"><strong>${escapeHtml(block.label ?? 'Example')}:</strong> ${formatInlineHtml(block.text ?? '')}</div>`;
    case 'bullets':
    case 'numbered': {
      const tag = block.type === 'bullets' ? 'ul' : 'ol';
      const items = (block.items ?? [])
        .map((item) => {
          if (typeof item === 'string') {
            return `<li>${formatInlineHtml(item)}</li>`;
          }
          const sub = item.subItems?.length
            ? `<ul>${item.subItems.map((s) => `<li>${formatInlineHtml(s)}</li>`).join('')}</ul>`
            : '';
          return `<li>${item.lead ? `<strong>${escapeHtml(item.lead)}</strong> ` : ''}${formatInlineHtml(item.text)}${sub}</li>`;
        })
        .join('');
      return `<${tag}>${items}</${tag}>`;
    }
    case 'table': {
      const t = block.table;
      if (!t) return '';
      const ths = t.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
      const trs = t.rows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${formatInlineHtml(cell)}</td>`).join('')}</tr>`
        )
        .join('');
      const foot = t.footnote ? `<p class="footnote">${formatInlineHtml(t.footnote)}</p>` : '';
      return `<div class="table-wrap"><div class="table-title">${escapeHtml(t.title)}</div><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>${foot}</div>`;
    }
    default:
      return '';
  }
}

export function buildStudySheetHtml(
  chapters: ChapterData[],
  scope: ExportScope,
  activeChapterId: number
): string {
  const selected =
    scope === 'current'
      ? chapters.filter((c) => c.id === activeChapterId)
      : chapters;

  const heading =
    scope === 'current'
      ? selected[0]
        ? `${selected[0].numberLabel}: ${selected[0].title}`
        : 'Services Marketing Study Guide'
      : scope === 'tables'
      ? 'Services Marketing — Exam Tables & Key Takeaways'
      : 'Services Marketing — Complete 8-Chapter Study Guide';

  const bodyHtml = selected
    .map((ch) => {
      if (scope === 'tables') {
        const tablesHtml = ch.sections
          .flatMap((sec) => sec.blocks.filter((b) => b.type === 'table'))
          .map(renderBlockHtml)
          .join('');
        const takeawaysHtml = ch.keyTakeaways.length
          ? `<div class="takeaways"><h4>Key Takeaways</h4><ul>${ch.keyTakeaways.map((k) => `<li>${formatInlineHtml(k)}</li>`).join('')}</ul></div>`
          : '';
        if (!tablesHtml && !takeawaysHtml) return '';
        return `<section class="chapter"><div class="ch-kicker">${escapeHtml(ch.numberLabel)}</div><h2>${escapeHtml(ch.title)}</h2><p class="citation">${escapeHtml(ch.sourceCitation)}</p>${tablesHtml}${takeawaysHtml}</section>`;
      }

      const sectionsHtml = ch.sections
        .map(
          (sec) =>
            `<article class="section"><div class="sec-code">${escapeHtml(sec.code)}</div><h3>${escapeHtml(sec.title)}</h3>${sec.blocks.map(renderBlockHtml).join('')}</article>`
        )
        .join('');

      const takeawaysHtml = ch.keyTakeaways.length
        ? `<div class="takeaways"><h4>Summary & Key Takeaways</h4><ul>${ch.keyTakeaways.map((k) => `<li>${formatInlineHtml(k)}</li>`).join('')}</ul></div>`
        : '';

      return `<section class="chapter"><div class="ch-kicker">${escapeHtml(ch.numberLabel)}</div><h2>${escapeHtml(ch.title)}</h2><p class="subtitle">${escapeHtml(ch.subtitle)}</p><p class="citation">${escapeHtml(ch.sourceCitation)}</p>${sectionsHtml}${takeawaysHtml}</section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(heading)}</title>
<style>
  @page { margin: 16mm; }
  body { font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #141413; line-height: 1.55; max-width: 920px; margin: 0 auto; padding: 24px; background: #fff; }
  header { border-bottom: 2px solid #141413; padding-bottom: 14px; margin-bottom: 24px; }
  header h1 { font-size: 24px; margin: 0 0 6px; }
  header p { margin: 0; font-size: 12px; color: #5C5852; }
  .chapter { page-break-inside: auto; margin-bottom: 36px; border-bottom: 1px solid #ddd; padding-bottom: 20px; }
  .ch-kicker, .sec-code { font-size: 11px; font-weight: 700; color: #5C5852; letter-spacing: 0.04em; text-transform: uppercase; }
  h2 { font-size: 20px; margin: 4px 0 6px; }
  h3 { font-size: 15px; margin: 16px 0 6px; }
  h4 { font-size: 13px; margin: 12px 0 4px; }
  .subtitle { font-size: 13px; font-weight: 600; color: #3d3a36; margin: 0 0 4px; }
  .citation { font-size: 11.5px; color: #5C5852; font-style: italic; margin: 0 0 14px; }
  p, li { font-size: 12.5px; }
  ul, ol { margin: 6px 0 10px 20px; padding: 0; }
  li { margin-bottom: 4px; }
  .example, .callout, blockquote { background: #F7F5F0; border: 1px solid #E5E0D8; padding: 10px 12px; border-radius: 6px; margin: 10px 0; font-size: 12px; }
  .takeaways { background: #F5F2EC; border: 1px solid #DFDAD0; padding: 12px 14px; border-radius: 8px; margin-top: 16px; }
  .table-wrap { margin: 12px 0 16px; break-inside: avoid; }
  .table-title { font-weight: 700; font-size: 12.5px; margin-bottom: 6px; }
  table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
  th, td { border: 1px solid #CFC9BF; padding: 7px 9px; text-align: left; vertical-align: top; }
  th { background: #F2EDE6; font-weight: 700; }
  .footnote { font-size: 11px; color: #5C5852; font-style: italic; margin-top: 4px; }
  code { font-family: ui-monospace, SFMono-Regular, monospace; background: #EFECE6; padding: 1px 4px; border-radius: 3px; font-size: 11.5px; }
  @media print { body { padding: 0; } .no-print { display: none; } }
</style>
</head>
<body>
  <header>
    <h1>${escapeHtml(heading)}</h1>
    <p>Services Marketing Study Guide · Ink-friendly printable edition · Use your browser's Print → Save as PDF</p>
  </header>
  ${bodyHtml}
</body>
</html>`;
}

export function downloadStudySheetHtml(html: string, filename: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
