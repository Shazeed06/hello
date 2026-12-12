# Design guide: Coinmind redesign ("Big Dial" style)

Bold, warm, playful finance. Flat colour blocks, thick dark outlines, huge condensed headings, hands-on controls.

## Colours (variables in `theme.css`)

| Variable | Value | Use |
|---|---|---|
| `--hot` | `#ff5b22` | Page background, main brand colour |
| `--ink` | `#160b06` | Text, outlines, dark sections, footer |
| `--blue` | `#1b3cff` | Result panels, forms, focus ring |
| `--sun` | `#ffe04a` | Big numbers, buttons on dark, highlights |
| `--white` | `#ffffff` | Cards, article background |
| `--mint` | `#bff5d0` | Returns / positive values, soft cards |

Rules: text on `--hot`, `--sun`, `--mint`, white is `--ink`. Text on `--ink` and `--blue` is white or `--sun`. White on `--hot` only for very large headings. No other colours and no gradients.

## Type

- Headings and big numbers: **Anton** 400, mostly uppercase.
- Body and buttons: **DM Sans** 500 / 700 / 800.
- Body size 17px; article text 18px with line height 1.7.

## Shape

- Outline: `3px solid var(--ink)`.
- Radius: 24px to 32px for cards, 99px for buttons and chips.
- Shadow: hard, no blur, for example `6px 6px 0 var(--ink)`. Pressed buttons move into the shadow.
- Page width: `.wrap` (max 1280px).

## Building blocks

| Class | What it is |
|---|---|
| `.wrap`, `.sec` | Page width, section spacing |
| `.dark`, `.blue`, `.sun`, `.white` | Section colours |
| `.btn` | Pill button |
| `details.faq` | FAQ item |
| `.phead`, `.cols3`, `.post`, `.toc3`, `.form` | Blog page: header, three columns, article, contents, form (`blog.css`) |
| `.keys`, `.tbl`, `.note`, `.more` | Takeaways, table, trust note, related articles |

Homepage-only and calculator-only styles are inside the `<style>` block of `index.html` and `sip-calculator.html`. Copy what you need from there.

**Warning:** `index.html` uses `.side` for its large comparison boxes. Do not reuse that name (the blog sidebar uses `.gside`).

## Page-type blocks (`pages.css`)

| Class | What it is |
|---|---|
| `.stackp`, `.panel` + `.t-sun` / `.t-mint` / `.t-ink` | Page sections in a column |
| `.wbox` | Blue box for the interactive part |
| `.duo`, `.tiles`, `.tile`, `.cardgrid`, `.picks`, `.pill` | Two columns, fact tiles, link cards, toggle buttons |

## Motion

- Library: Motion (motion.dev) 11.18.2 from jsDelivr, as used in `index.html`.
- Use it for entrance, scroll and response to a tap. Keep it short.
- Respect `prefers-reduced-motion`. The page must work if the library does not load.

## Every page must have

1. One thing the visitor can play with (dial, sliders, chart, tabs).
2. No sideways scrolling at 375px width.
3. Visible keyboard focus and real `<button>`, `<a>`, `<label>` elements.
