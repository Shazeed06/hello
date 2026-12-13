import Link from "next/link";
import { ReactNode, Fragment } from "react";
import FaqAccordion, { type FaqAccordionItem } from "@/components/FaqAccordion";

// Minimal, dependency-free markdown renderer for article bodies.
// Supports: ## / ### headings with anchor IDs (even without blank lines after),
// fenced code blocks, bullet and numbered lists, blockquotes, GitHub-style
// pipe tables, bold, italic, links, and embedded FAQ sections rendered via FaqAccordion.

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  // Match **bold**, *italic* (non-space edges), or [text](url), in order of appearance.
  const re = /(\*\*([^*\n]+)\*\*)|(\[([^\]]+)\]\(([^)]+)\))|(\*(?!\s)([^*\n]+?)(?<!\s)\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[2] !== undefined) {
      nodes.push(<strong key={key++}>{m[2]}</strong>);
    } else if (m[4] !== undefined && m[5] !== undefined) {
      const href = m[5];
      const internal = href.startsWith("/");
      nodes.push(
        internal ? (
          <Link
            key={key++}
            href={href}
            className="text-forest underline underline-offset-2 decoration-forest/40 hover:decoration-forest transition-colors font-medium"
          >
            {m[4]}
          </Link>
        ) : (
          <a
            key={key++}
            href={href}
            className="text-forest underline underline-offset-2 decoration-forest/40 hover:decoration-forest transition-colors font-medium"
            target="_blank"
            rel="noopener noreferrer"
          >
            {m[4]}
          </a>
        )
      );
    } else if (m[7] !== undefined) {
      nodes.push(<em key={key++}>{m[7]}</em>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function splitRow(line: string): string[] {
  return line
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((c) => c.trim());
}

const isDivider = (line: string) =>
  /^\s*\|?[\s:-]*-[\s:|-]*\|?\s*$/.test(line) && line.includes("-");

const FAQ_H2_RE = /^(?:(?:frequently asked questions|faqs?|common questions)\b.*|.*\bfaq(?:s)?\b.*)$/i;

/**
 * Splits markdown into clean blocks while ensuring headings (`##`, `###`, `####`),
 * fenced code blocks, and inline `**Q: ...**\nA: ...` lines are never fused into one block.
 */
function splitBlocks(markdown: string): string[] {
  const lines = markdown.replace(/\r\n/g, "\n").trim().split("\n");
  const blocks: string[] = [];
  let current: string[] = [];
  let inCode = false;

  const flush = () => {
    const joined = current.join("\n").trim();
    if (joined) blocks.push(joined);
    current = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (trimmed.startsWith("```")) {
      if (!inCode) {
        flush();
        inCode = true;
        current.push(rawLine);
      } else {
        current.push(rawLine);
        flush();
        inCode = false;
      }
      continue;
    }

    if (inCode) {
      current.push(rawLine);
      continue;
    }

    if (!trimmed) {
      flush();
      continue;
    }

    // Any heading line is always its own standalone block.
    if (/^#{2,4}\s+/.test(trimmed)) {
      flush();
      blocks.push(trimmed);
      continue;
    }

    // Split `**Q: ...**`, `**Q1: ...**`, `**1. ...?**` and `A: ...` lines so Q and A become separate blocks.
    if (/^\*\*(?:Q\d*\s*[:.]\s*.+|\d+\.\s+.+\?)\*\*$/.test(trimmed)) {
      flush();
      blocks.push(trimmed);
      continue;
    }
    if (/^A\d*\s*:\s+/.test(trimmed) && current.length > 0 && /^\*\*(?:Q\d*\s*[:.]|\d+\.)/.test(current[0].trim())) {
      flush();
      current.push(rawLine);
      continue;
    }

    current.push(rawLine);
  }
  flush();
  return blocks;
}

function renderStandardBlock(block: string, key: string | number): ReactNode {
  const trimmed = block.trim();

  if (trimmed.startsWith("```")) {
    const code = trimmed.replace(/^```[^\n]*\n?/, "").replace(/\n?```$/, "");
    return (
      <pre
        key={key}
        className="my-5 overflow-x-auto rounded-xl border border-line bg-paper-2 p-4 text-sm text-ink font-mono"
      >
        <code>{code}</code>
      </pre>
    );
  }

  if (trimmed.startsWith("#### ")) {
    const headingText = trimmed.slice(5).trim();
    return (
      <h4 key={key} id={slugify(headingText)} className="mt-6 mb-2 scroll-mt-24 font-semibold text-ink">
        {renderInline(headingText)}
      </h4>
    );
  }

  if (trimmed.startsWith("### ")) {
    const headingText = trimmed.slice(4).trim();
    return (
      <h3 key={key} id={slugify(headingText)} className="scroll-mt-24">
        {renderInline(headingText)}
      </h3>
    );
  }

  if (trimmed.startsWith("## ")) {
    const headingText = trimmed.slice(3).trim();
    return (
      <h2 key={key} id={slugify(headingText)} className="scroll-mt-24">
        {renderInline(headingText)}
      </h2>
    );
  }

  if (trimmed.startsWith("> ")) {
    const quoteText = trimmed
      .split("\n")
      .map((l) => l.replace(/^>\s*/, ""))
      .join(" ");
    return (
      <blockquote
        key={key}
        className="my-6 border-l-4 border-forest bg-forest-soft/40 px-5 py-4 rounded-r-xl text-ink-soft italic leading-relaxed text-[17px]"
      >
        {renderInline(quoteText)}
      </blockquote>
    );
  }

  const lines = trimmed.split("\n").map((l) => l.trim()).filter(Boolean);

  if (lines.length >= 2 && lines[0].includes("|") && isDivider(lines[1])) {
    const head = splitRow(lines[0]);
    const rows = lines.slice(2).map(splitRow);
    return (
      <div key={key} className="table-scroll my-8 overflow-x-auto rounded-xl border border-line bg-card shadow-2xs">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line bg-paper-2 font-semibold text-ink">
            <tr>
              {head.map((c, j) => (
                <th key={j} className="p-3.5">
                  {renderInline(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-soft">
            {rows.map((r, j) => (
              <tr key={j} className="hover:bg-paper-2/40 transition-colors">
                {r.map((c, k) => (
                  <td key={k} className="p-3.5">
                    {renderInline(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (lines.length > 0 && lines.every((l) => /^[-*]\s+/.test(l))) {
    return (
      <ul key={key} className="my-5 pl-6 list-disc space-y-2.5 text-text/90">
        {lines.map((l, j) => (
          <li key={j} className="text-[17px] leading-[1.7]">
            {renderInline(l.replace(/^[-*]\s+/, ""))}
          </li>
        ))}
      </ul>
    );
  }

  if (lines.length > 0 && lines.every((l) => /^\d+\.\s+/.test(l))) {
    return (
      <ol key={key} className="my-5 pl-6 list-decimal space-y-2.5 text-text/90">
        {lines.map((l, j) => (
          <li key={j} className="text-[17px] leading-[1.7]">
            {renderInline(l.replace(/^\d+\.\s+/, ""))}
          </li>
        ))}
      </ol>
    );
  }

  // A lead-in line followed by "- item" lines: show the items as a real list.
  const isItem = (l: string) => /^[-*]\s+/.test(l);
  if (lines.some(isItem)) {
    const parts: string[][] = [];
    lines.forEach((l, j) => {
      if (j > 0 && isItem(l) === isItem(lines[j - 1])) parts[parts.length - 1].push(l);
      else parts.push([l]);
    });
    return <Fragment key={key}>{parts.map((part, j) => renderStandardBlock(part.join("\n"), `${key}-${j}`))}</Fragment>;
  }

  return (
    <p key={key} className="text-[17px] leading-[1.78] mb-5 text-text/90">
      {renderInline(trimmed.replace(/\n/g, " "))}
    </p>
  );
}

function parseFaqBlocks(faqBlocks: string[]): FaqAccordionItem[] {
  const entries: { q: string; answerBlocks: string[] }[] = [];

  for (const raw of faqBlocks) {
    const trimmed = raw.trim();
    if (trimmed.startsWith("### ")) {
      entries.push({ q: trimmed.slice(4).trim(), answerBlocks: [] });
      continue;
    }
    if (trimmed.startsWith("#### ")) {
      entries.push({ q: trimmed.slice(5).trim(), answerBlocks: [] });
      continue;
    }
    const boldQ = trimmed.match(/^\*\*(?:Q\d*\s*[:.]\s*(.+?)|\d+\.\s+(.+?\?))\*\*$/);
    if (boldQ) {
      entries.push({ q: (boldQ[1] ?? boldQ[2]).trim(), answerBlocks: [] });
      continue;
    }
    if (entries.length > 0) {
      const cleaned =
        entries[entries.length - 1].answerBlocks.length === 0
          ? trimmed.replace(/^A\d*\s*:\s+/, "")
          : trimmed;
      entries[entries.length - 1].answerBlocks.push(cleaned);
    }
  }

  const valid = entries.filter((e) => e.q && e.answerBlocks.length > 0);
  return valid.map((e) => ({
    q: e.q,
    a:
      e.answerBlocks.length === 1 &&
      !/^([-*]|\d+\.)\s/m.test(e.answerBlocks[0]) &&
      !e.answerBlocks[0].startsWith("> ") ? (
        <p>{renderInline(e.answerBlocks[0].replace(/\n/g, " "))}</p>
      ) : (
        <div className="space-y-2.5">
          {e.answerBlocks.map((b, idx) => renderStandardBlock(b, `ans-${idx}`))}
        </div>
      ),
  }));
}

export default function ArticleMarkdown({
  markdown,
  faqVariant = "default",
}: {
  markdown: string;
  faqVariant?: "default" | "bleep";
}) {
  const blocks = splitBlocks(markdown);
  const elements: ReactNode[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const trimmed = blocks[i].trim();

    if (trimmed.startsWith("## ")) {
      const headingText = trimmed.slice(3).trim();
      if (FAQ_H2_RE.test(headingText)) {
        const subBlocks: string[] = [];
        let j = i + 1;
        while (j < blocks.length && !blocks[j].trim().startsWith("## ")) {
          subBlocks.push(blocks[j]);
          j++;
        }
        const parsedFaqs = parseFaqBlocks(subBlocks);
        if (parsedFaqs.length > 0) {
          elements.push(
            <section key={`faq-${i}`} className="my-10 scroll-mt-24" id={slugify(headingText)}>
              <h2 className="scroll-mt-24 mb-5">{renderInline(headingText)}</h2>
              <FaqAccordion items={parsedFaqs} variant={faqVariant} openFirst />
            </section>
          );
          i = j - 1;
          continue;
        }
      }
    }

    elements.push(renderStandardBlock(trimmed, i));
  }

  return <>{elements}</>;
}
