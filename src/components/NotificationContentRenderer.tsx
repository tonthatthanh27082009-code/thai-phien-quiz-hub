import { Fragment, type ReactNode } from 'react';

interface NotificationContentRendererProps {
  content: string;
}

const TRAILING_PUNCT_RE = /[.,;:!?)]+$/;

function sanitizeHttpUrl(raw: string): { href: string; trailing: string } | null {
  let candidate = raw;
  let trailing = '';
  const punctMatch = candidate.match(TRAILING_PUNCT_RE);
  if (punctMatch) {
    trailing = punctMatch[0];
    candidate = candidate.slice(0, -trailing.length);
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return { href: parsed.toString(), trailing };
  } catch {
    return null;
  }
}

/**
 * Renders inline formatting safely using React elements only (never dangerouslySetInnerHTML).
 * Supports **bold** and clickable http(s):// URLs; all arbitrary HTML/JS stays escaped text.
 */
function renderInlineSafe(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex = /(\*\*[^*\n]+\*\*|https?:\/\/[^\s<>'"]+)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      nodes.push(
        <strong key={key++} className="font-semibold text-slate-900">
          {renderInlineSafe(token.slice(2, -2))}
        </strong>,
      );
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      const safe = sanitizeHttpUrl(token);
      if (safe) {
        nodes.push(
          <Fragment key={key++}>
            <a
              href={safe.href}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-hover hover:decoration-accent"
            >
              {safe.href}
            </a>
            {safe.trailing}
          </Fragment>,
        );
      } else {
        nodes.push(token);
      }
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export function NotificationContentRenderer({ content }: NotificationContentRendererProps) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    // Unordered bullet list (- item or * item)
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul
          key={blockKey++}
          className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={idx} className="break-words">
              {renderInlineSafe(item)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Paragraph block preserving single line breaks
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (!cur || /^[-*]\s+/.test(cur)) break;
      paraLines.push(lines[i]);
      i += 1;
    }

    blocks.push(
      <p key={blockKey++} className="break-words text-sm leading-relaxed text-slate-700">
        {paraLines.map((line, idx) => (
          <Fragment key={idx}>
            {idx > 0 && <br />}
            {renderInlineSafe(line)}
          </Fragment>
        ))}
      </p>,
    );
  }

  return <div className="space-y-2.5">{blocks}</div>;
}
