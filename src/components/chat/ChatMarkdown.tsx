import Link from "next/link";
import { Fragment, type ReactNode } from "react";

// A tiny, safe Markdown renderer for chat replies: paragraphs, bullet lists,
// **bold** and [links](/path). No HTML is ever injected, so model output can't
// run scripts in the page.
const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

function renderInline(text: string, onNavigate?: () => void): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-navy-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const cls = "font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800";
      if (href.startsWith("/") && !href.startsWith("//")) {
        return (
          <Link key={i} href={href} className={cls} onClick={onNavigate}>
            {label}
          </Link>
        );
      }
      if (href.startsWith("mailto:") || href.startsWith("https://")) {
        return (
          <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
      return <Fragment key={i}>{label}</Fragment>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function ChatMarkdown({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];

  const flush = () => {
    if (!list.length) return;
    const items = list;
    blocks.push(
      <ul key={`l${blocks.length}`} className="ml-4 list-disc space-y-1 marker:text-emerald-500">
        {items.map((item, i) => (
          <li key={i}>{renderInline(item, onNavigate)}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bullet = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      list.push(bullet[1]);
      continue;
    }
    flush();
    if (line) {
      blocks.push(<p key={`p${blocks.length}`}>{renderInline(line.replace(/^#+\s*/, ""), onNavigate)}</p>);
    }
  }
  flush();

  return <div className="space-y-2">{blocks}</div>;
}
