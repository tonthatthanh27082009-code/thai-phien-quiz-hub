import katex from 'katex';
import type { ReactNode } from 'react';

function renderKatexHtml(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return expr;
  }
}

function expandSentinels(
  segment: string,
  tokens: ReactNode[],
  keyPrefix: string,
): ReactNode[] {
  if (!segment.includes('\uE000')) {
    return segment ? [segment] : [];
  }
  const parts = segment.split(/(\uE000\d+\uE001)/g);
  const out: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (!part) continue;
    if (part.startsWith('\uE000') && part.endsWith('\uE001')) {
      const idx = Number.parseInt(part.slice(1, -1), 10);
      const node = tokens[idx];
      if (node !== undefined) {
        out.push(<span key={`${keyPrefix}-t-${i}`}>{node}</span>);
      }
    } else {
      out.push(part);
    }
  }
  return out;
}

function renderMarkdownEmphasis(
  textWithSentinels: string,
  tokens: ReactNode[],
  keyPrefix: string,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*(?:(?!\*\*).)+\*\*|\*[^*\s](?:[^*]*[^*\s])?\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pattern.exec(textWithSentinels)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        ...expandSentinels(
          textWithSentinels.slice(lastIndex, match.index),
          tokens,
          `${keyPrefix}-p-${idx++}`,
        ),
      );
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-slate-900">
          {expandSentinels(token.slice(2, -2), tokens, `${keyPrefix}-bi-${idx}`)}
        </strong>,
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic">
          {expandSentinels(token.slice(1, -1), tokens, `${keyPrefix}-ii-${idx}`)}
        </em>,
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < textWithSentinels.length) {
    nodes.push(
      ...expandSentinels(
        textWithSentinels.slice(lastIndex),
        tokens,
        `${keyPrefix}-tail-${idx++}`,
      ),
    );
  }
  return nodes;
}

/**
 * Safely renders inline text containing KaTeX math ($...$ and $$...$$) plus
 * basic Markdown emphasis (**bold**, *italic*, `code`).
 * Extracts math & inline code first into sentinel placeholders so emphasis
 * like `**Giá trị $E^\circ = 0,000\text{ V}$**` renders cleanly without
 * splitting delimiters. Non-math text is always rendered as React text nodes
 * (XSS-safe); KaTeX runs with trust: false.
 */
export function renderInlineWithMath(text: string): ReactNode[] {
  if (!text) return [];
  if (!text.includes('$') && !text.includes('*') && !text.includes('`')) {
    return [text];
  }

  const tokens: ReactNode[] = [];
  let out = '';
  let i = 0;

  while (i < text.length) {
    if (text[i] === '$') {
      const isDisplay = text[i + 1] === '$';
      const delim = isDisplay ? '$$' : '$';
      const start = i + delim.length;
      const end = text.indexOf(delim, start);
      if (end !== -1 && end > start) {
        const expr = text.slice(start, end);
        const html = renderKatexHtml(expr, isDisplay);
        const tokenIndex = tokens.length;
        if (isDisplay) {
          tokens.push(
            <span
              className="my-2 block overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />,
          );
        } else {
          tokens.push(
            <span
              className="inline-block max-w-full align-baseline"
              dangerouslySetInnerHTML={{ __html: html }}
            />,
          );
        }
        out += `\uE000${tokenIndex}\uE001`;
        i = end + delim.length;
        continue;
      }
    } else if (text[i] === '`') {
      const end = text.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1) {
        const tokenIndex = tokens.length;
        tokens.push(
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-slate-800">
            {text.slice(i + 1, end)}
          </code>,
        );
        out += `\uE000${tokenIndex}\uE001`;
        i = end + 1;
        continue;
      }
    }
    out += text[i];
    i += 1;
  }

  return renderMarkdownEmphasis(out, tokens, 'md');
}

/**
 * Formats a numeric short-answer display value with its unit without duplicating
 * the unit when `displayAnswer` already ends with it (e.g. `80%` + `%` -> `80%`).
 */
export function formatCalculationDisplay(displayAnswer: string, unit?: string): string {
  const trimmed = displayAnswer.trim();
  const trimmedUnit = (unit ?? '').trim();
  if (!trimmedUnit) return trimmed;
  if (trimmed.toLowerCase().endsWith(trimmedUnit.toLowerCase())) {
    return trimmed;
  }
  return trimmedUnit === '%' ? `${trimmed}%` : `${trimmed} ${trimmedUnit}`;
}

export function renderDisplayMathBlock(expr: string, key: string | number): ReactNode {
  const html = renderKatexHtml(expr, true);
  return (
    <div
      key={key}
      className="my-3 overflow-x-auto rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface ChemTextProps {
  text: string;
  className?: string;
  preserveLineBreaks?: boolean;
}

export function ChemText({ text, className, preserveLineBreaks = true }: ChemTextProps) {
  if (!preserveLineBreaks) {
    return <span className={className}>{renderInlineWithMath(text)}</span>;
  }
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  if (lines.length === 1) {
    return <span className={className}>{renderInlineWithMath(lines[0])}</span>;
  }
  return (
    <span className={className}>
      {lines.map((line, idx) => (
        <span key={idx}>
          {idx > 0 && <br />}
          {renderInlineWithMath(line)}
        </span>
      ))}
    </span>
  );
}
