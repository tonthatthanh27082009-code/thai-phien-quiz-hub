import type { ReactNode } from 'react';

interface MarkdownRendererProps {
  content: string;
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key++} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key++}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-slate-800"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key++} className="italic text-slate-700">
          {token.slice(1, -1)}
        </em>,
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(line) || /^\*{3,}$/.test(line)) {
      blocks.push(<hr key={blockKey++} className="my-5 border-slate-200" />);
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2];
      if (level === 1) {
        blocks.push(
          <h1 key={blockKey++} className="mt-5 mb-2.5 text-xl font-bold text-slate-900">
            {renderInline(headingText)}
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2
            key={blockKey++}
            className="mt-6 mb-3 border-b border-slate-200 pb-1.5 text-lg font-bold text-slate-900 first:mt-0"
          >
            {renderInline(headingText)}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3 key={blockKey++} className="mt-4 mb-2 text-base font-semibold text-slate-900">
            {renderInline(headingText)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4 key={blockKey++} className="mt-3 mb-1.5 text-sm font-semibold text-slate-800">
            {renderInline(headingText)}
          </h4>,
        );
      }
      i += 1;
      continue;
    }

    // GFM Table
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      const alignments = splitTableRow(lines[i + 1]).map((sep) => {
        if (sep.startsWith(':') && sep.endsWith(':')) return 'text-center';
        if (sep.endsWith(':')) return 'text-right';
        return 'text-left';
      });
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim().length > 0) {
        bodyRows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={blockKey++}
          className="my-4 overflow-x-auto rounded-lg border border-slate-200 bg-white"
        >
          <table className="w-full min-w-[420px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    className={`px-3 py-2.5 font-semibold ${alignments[idx] ?? 'text-left'}`}
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bodyRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70">
                  {headers.map((_, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 align-top text-slate-700 ${alignments[cIdx] ?? 'text-left'}`}
                    >
                      {renderInline(row[cIdx] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Blockquote / Callout
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const joined = quoteLines.join(' ');
      const isTrap = /dễ nhầm|bẫy|tránh/i.test(joined);
      const isFormula = /công thức/i.test(joined);
      const boxClass = isTrap
        ? 'border-amber-300 bg-amber-50/70 text-amber-950'
        : isFormula
          ? 'border-blue-300 bg-blue-50/70 text-slate-800'
          : 'border-slate-300 bg-slate-50 text-slate-700';

      blocks.push(
        <blockquote
          key={blockKey++}
          className={`my-3 rounded-lg border-l-4 px-3.5 py-2.5 text-sm leading-relaxed ${boxClass}`}
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className={idx > 0 ? 'mt-1' : ''}>
              {renderInline(ql)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Unordered list (supports 1 level nested bullets)
    if (/^[-*]\s+/.test(line)) {
      const items: Array<{ text: string; nested: string[] }> = [];
      while (i < lines.length) {
        const curRaw = lines[i];
        const curTrim = curRaw.trim();
        if (/^\s{2,}[-*]\s+/.test(curRaw) && items.length > 0) {
          items[items.length - 1].nested.push(curTrim.replace(/^[-*]\s+/, ''));
          i += 1;
        } else if (/^[-*]\s+/.test(curTrim)) {
          items.push({ text: curTrim.replace(/^[-*]\s+/, ''), nested: [] });
          i += 1;
        } else {
          break;
        }
      }
      blocks.push(
        <ul key={blockKey++} className="my-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
          {items.map((item, idx) => (
            <li key={idx}>
              <span>{renderInline(item.text)}</span>
              {item.nested.length > 0 && (
                <ul className="mt-1 list-circle space-y-1 pl-5 text-slate-600">
                  {item.nested.map((sub, sIdx) => (
                    <li key={sIdx}>{renderInline(sub)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: Array<{ text: string; nested: string[] }> = [];
      while (i < lines.length) {
        const curRaw = lines[i];
        const curTrim = curRaw.trim();
        if (/^\s{2,}[-*]\s+/.test(curRaw) && items.length > 0) {
          items[items.length - 1].nested.push(curTrim.replace(/^[-*]\s+/, ''));
          i += 1;
        } else if (/^\d+\.\s+/.test(curTrim)) {
          items.push({ text: curTrim.replace(/^\d+\.\s+/, ''), nested: [] });
          i += 1;
        } else {
          break;
        }
      }
      blocks.push(
        <ol key={blockKey++} className="my-2.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
          {items.map((item, idx) => (
            <li key={idx}>
              <span>{renderInline(item.text)}</span>
              {item.nested.length > 0 && (
                <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-600">
                  {item.nested.map((sub, sIdx) => (
                    <li key={sIdx}>{renderInline(sub)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Paragraph (collect consecutive plain text lines)
    const paraLines: string[] = [line];
    i += 1;
    while (i < lines.length) {
      const nextTrim = lines[i].trim();
      if (
        !nextTrim ||
        /^#{1,4}\s+/.test(nextTrim) ||
        /^[-*]\s+/.test(nextTrim) ||
        /^\d+\.\s+/.test(nextTrim) ||
        nextTrim.startsWith('>') ||
        /^-{3,}$/.test(nextTrim) ||
        (nextTrim.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      paraLines.push(nextTrim);
      i += 1;
    }
    blocks.push(
      <p key={blockKey++} className="my-2.5 text-sm leading-relaxed text-slate-700">
        {renderInline(paraLines.join(' '))}
      </p>,
    );
  }

  return <div className="space-y-1">{blocks}</div>;
}
