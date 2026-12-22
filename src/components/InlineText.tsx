import React from 'react';

interface InlineTextProps {
  text: string;
  searchQuery?: string;
}

function highlightMatch(text: string, query: string, keyPrefix: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  const lowerQuery = trimmed.toLowerCase();

  return parts.map((part, idx) =>
    part.toLowerCase() === lowerQuery ? (
      <mark key={`${keyPrefix}-m-${idx}`} className="study-highlight">
        {part}
      </mark>
    ) : (
      <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>
    )
  );
}

/**
 * Safely renders lightweight inline markdown (**bold**, *italic*, `code`, newlines)
 * plus live search <mark> highlighting using React nodes (zero raw HTML injection).
 */
export function InlineText({ text, searchQuery = '' }: InlineTextProps) {
  const lines = text.split('\n');

  return (
    <>
      {lines.map((line, lineIdx) => {
        const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
        return (
          <React.Fragment key={`line-${lineIdx}`}>
            {lineIdx > 0 && <br />}
            {tokens.map((token, tokIdx) => {
              const key = `${lineIdx}-${tokIdx}`;
              if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
                return (
                  <strong key={key} className="font-semibold text-[var(--ink)]">
                    {highlightMatch(token.slice(2, -2), searchQuery, key)}
                  </strong>
                );
              }
              if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
                return (
                  <em key={key} className="italic">
                    {highlightMatch(token.slice(1, -1), searchQuery, key)}
                  </em>
                );
              }
              if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
                return (
                  <code
                    key={key}
                    className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[var(--surface-muted)] text-[var(--ink)]"
                  >
                    {highlightMatch(token.slice(1, -1), searchQuery, key)}
                  </code>
                );
              }
              return (
                <React.Fragment key={key}>
                  {highlightMatch(token, searchQuery, key)}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </>
  );
}
