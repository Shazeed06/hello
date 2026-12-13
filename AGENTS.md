# Instructions for AI assistants (Claude, Codex, Antigravity)

This folder is a redesign **mockup** of https://coinmind.in/. The goal is to complete the rest of the site in the same style. Explain things to the owner in simple English.

## Read first
1. `DESIGN.md` for colours, type and components.
2. `PAGES.md` for the pages still to build.
3. `index.html`, `sip-calculator.html`, `blog.html` as finished examples.

## Run it
`python -m http.server 8000`, then open http://localhost:8000/

## How to build a page
1. Find the page type in the table below and copy that file.
2. Keep the layout and the `<link>` lines (`theme.css`, `blog.css`, `pages.css`). Replace the title, description, canonical, JSON-LD, text, numbers and widget data with the new live page's own.
3. Blog guides can also start from `blog-template.html`.
4. The mockups are samples: they show some of each live page's controls and cards, not all. Carry over everything the live page has.

## Which mockup to copy

| Page type | Copy this file | Built from live page |
|---|---|---|
| Homepage | `index.html` | `/` |
| Calculator | `sip-calculator.html` | `/calculators/sip` |
| Blog guide | `blog.html` | `/blog/sip-to-become-crorepati` |
| Glossary list | `glossary.html` | `/glossary` |
| Glossary term | `glossary-term.html` | `/glossary/sip` |
| In-hand salary | `in-hand-salary.html` | `/in-hand-salary/10-lpa` |
| Gold rate by city | `gold-rate.html` | `/gold-rate/mumbai` |
| AI tool review | `ai-tool.html` | `/ai-tools/claude` |
| IPO | `ipo.html` | `/ipos/zepto-ipo` |
| Comparison | `comparison.html` | `/comparisons/sip-vs-fd` |
| News story | `news-article.html` | `/news/upi-new-rules-2026-what-changes` |
| Data history (research) | `research-data.html` | `/research/ppf-rate-history` |
| Tool | `tool.html` | `/tools/budget-planner` |
| Author | `author.html` | `/authors/sahil` |
| List of pages (calculators, blog, glossary, news, tools) | `calculator-list.html` | `/calculators` |
| Topic hub (SIP, loans, tax, gold ...) | `topic-hub.html` | `/sip` |
| Contact and text pages (about, privacy, terms ...) | `info-page.html` | `/contact` |

## Do not lose Google traffic
- Keep each page's live URL, title, meta description, canonical, H1, text, FAQ and JSON-LD.
- Back up the live pages before changing anything on the real site.
- At launch, redirect any changed URL with a 301 and remove the `noindex` tag from the new pages. These mockup files are `.html`; the live addresses have no `.html`.

## Be careful
- Take content from the live page. Do not invent numbers, reviews or claims.
- Check every calculator result and every money figure in the text. Tell the owner about anything that looks wrong; do not silently change it.
- Forms, search and newsletter do not work in the mockup. Ask the owner before connecting them.
- Never put passwords or keys in this repository.
- Ask before publishing or changing the live website.

## Before saying a page is done
Open it in a browser at desktop and 375px width: no sideways scroll, no console errors, links and controls work.
