# Design guide: Coinmind redesign ("Coin" style)

Simple and minimal finance. White space, near-black text, one gold accent, soft rounded blocks, motion that answers the visitor. The owner chose this (design B) on 2026-12-13.

## Colours (variables in `theme.css`)

| Variable | Value | Use |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--ink` | `#0e0e10` | Text, dark buttons, dark blocks, footer |
| `--muted` | `#5b5b64` | Secondary text |
| `--soft` | `#f5f4f1` | Soft blocks and cards |
| `--line` | `#e7e5e0` | Thin borders |
| `--track` | `#dcd9d2` | Empty bars and tracks |
| `--gold` | `#f4b21b` | The one accent: highlights, sliders, hover |
| `--goldsoft` | `#fdf1d3` | Open FAQ, takeaways |
| `--goldink` | `#8a5c00` | Gold used as text on white |

Rules: never put `--gold` text on white (use `--goldink`). Text on gold is `--ink`. No other accent colour and no purple gradients or glows.

## Type

- One family: **Onest** (Google Fonts), 400 to 800.
- Headings 700 to 800 with tight letter spacing, sentence or title case, not uppercase.
- Body 17px, article text 18px with line height 1.75.

## Shape

- Radius: 20px to 40px for blocks and cards, 99px for buttons and chips.
- Borders: 1px `--line`, or none on soft blocks. No thick outlines, no hard shadows.
- Page width: `.wrap` (max 1240px).

## Motion

- Headline rises in; blocks slide up as they are scrolled to; buttons and cards spring on hover.
- Homepage adds a 3D rupee coin (three.js 0.160.0) and Motion 11.18.2, both from jsDelivr.
- Respect `prefers-reduced-motion`. The page must work if a library does not load.

## Homepage sections (`index.html`, styles inside the page)

| Section | What it does |
|---|---|
| SIP box | Slider plus a ring that can be dragged |
| Popular calculators, journey map, FAQ | Liked by the owner: keep as they are |
| Comparisons | List on the left, two-colour "A vs B" panel on the right |
| Guides | Heading on the left, simple list on the right; a row opens its summary |
| Finance terms | Large words; tap or hover shows one meaning. No A to Z letter grid |
| Editorial standards | Four tiles of different sizes with drawn icons |

## Shared blocks

| Class | What it is |
|---|---|
| `.wrap`, `.sec` | Page width, section spacing |
| `.dark`, `.blue`, `.sun`, `.white` | Section colours: ink, soft gold, soft grey, white |
| `.btn` | Pill button |
| `details.faq` | FAQ item |
| `.phead.split-head`, `.cover` | Blog and news header: title on the left, whole 16:9 picture on the right (`blog.css`) |
| `.reading`, `.toc3`, `.post` | Two columns only: contents and article. No right column |
| `.band` | Signup or "next step" strip under the article |
| `.rel` | Related stories: full width, large pictures, no boxes |
| `.keys`, `.tbl`, `.note` | Takeaways, table, trust note |
| `.stackp`, `.panel` + `.t-sun` / `.t-mint` / `.t-ink` | Page sections in a column (`pages.css`) |
| `.wbox` | Soft box for the interactive part |
| `.duo`, `.tiles`, `.tile`, `.cardgrid`, `.picks`, `.pill` | Two columns, fact tiles, link cards, toggle buttons |

## Calculator page (`sip-calculator.html`, styles inside the page)

Copy this page for other calculators. The whole calculator should show on the first screen of a laptop. Every section looks different, in the homepage style: no plain text blocks.

| Section | Look |
|---|---|
| Calculator | Tidy inputs on the left, dark result panel on the right |
| Quick answer | The example as four steps, then the formula |
| What is / How it works | "You enter, it shows" picture and tiles; dark box with numbered steps and a chart |
| Formula | Large typeset formula with the calculator's live numbers |
| Examples, related calculators | Large cards with drawn icons (related ones slide sideways) |
| Milestones, comparison | Table with bars; gold heat grid that loads the calculator |
| Mistakes, expert tips | "Avoid / Do this" pairs; stacking numbered cards |
| FAQ, glossary | Same as the homepage |

Glossary pages (`glossary.html`, `glossary-term.html`, styles inside each page): the list is a dictionary, not a card grid (owner found cards messy): word names on the left, one large meaning panel on the right that stays in view; on phones a word opens in place. at the top one dark banner holds the title and a large search box, then plain underlined category tabs (no capsules); A to Z is behind a button; a term page has a word card, one thing to play with and a different look for each section.

Body text is left aligned, not justified: justified text leaves uneven gaps between words, worst on phones.

`pages.html` is a review list of every mockup (http://localhost:8000/pages.html). It is not a website page: do not upload it.

## Clean style (`kit.css`, `kit.js`)

Owner wants neat, minimal pages: no card walls, no large buttons, a compact FAQ, some animation.

- Add both files to a new page. `class="fx"` on `<body>` gives the clean inner-page layout: section title on the left, content on the right, thin lines instead of cards.
- FAQ: write `<details class="faq">`; on wide screens the questions sit left and one answer right, on phones it is a simple list.
- Drawings are our own SVG files in `img/`.
- Calculators list (`calculator-list.html`): animated orbit, search, category tabs, rows with a drawn icon for every calculator.
- Topic hub (`topic-hub.html`): link rows, amounts as rising steps, durations on a line.
- News list (`news.html`): moving headline strip, large first story, simple rows.
- Comparisons (`comparison.html`, `comparisons/`): two large sides, tick list, one table down the middle. No cards.

## Every page must have

1. One thing the visitor can play with (dial, sliders, chart, tabs).
2. No sideways scrolling at 375px width.
3. Visible keyboard focus and real `<button>`, `<a>`, `<label>` elements.
