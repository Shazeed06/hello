# Research round 3, 2026-12-13
Seen in the app's own browser, animation on.

| Source | What works | Used in |
|---|---|---|
| motion.dev/examples (split text mask, scroll word reveal, card stack, coverflow, scroll zoom hero, number trend) | Text rises from a mask; words light up on scroll; numbers roll; cards swipe | A, B, C |
| supahero.io | One idea per hero; one 3D object beats a busy layout | B |
| 21st.dev heroes (free preview only, sign-in wall after that) | Big type, one visual, lots of air | all |
| hoverstat.es | Hover that changes what you see | A |
| landing.gallery | Mostly same template; do not follow it | - |
| wealthsimple.com | Serif, off-white, a giant word index, calm | A |
| cred.club | Words brighten as you scroll; one dramatic object | A, C |
| public.com | Serif list of products separated by dots | A |
| family.co | Friendly springy movement | B |
| copilot.money | Soft light page, one product object in the middle | B |
| mercury.com | One calm scene, very few words | C |
| wise.com | One brave colour, huge type | C |
| monzo.com, groww.in, coinmind.in | Photo or illustration first; Coinmind's own page is centred and text heavy | - |

Lesson from v0 to v2: all showed every word of the live page at once, so none felt minimal.
v3 keeps all text and links in the page but shows one thing at a time (tabs, switchers, accordions).

## Three directions
- **A, Paper:** off-white, ink, deep green, serif. The calculators are a giant index; a preview follows the pointer.
- **B, Coin:** white, black, gold, rounded grotesk. A real 3D rupee coin that turns with the pointer and the scroll.
- **C, Night:** near-black, white, lime. A search-first hero and a money line that draws as you scroll.

## Result (2026-12-13)
Built `mockup-v3/index.html` (chooser), `a.html`, `b.html`, `c.html`; screenshots in `mockup-v3/screenshots/`.
- A Paper: calculator word index with a drawing that follows the pointer. No outside libraries.
- B Coin: three.js coin (drag, scroll) with a drawn coin as fallback; Motion for cards and chat. Both load from jsDelivr.
- C Night: live search over the calculators; SIP line drawn by scroll. No outside libraries.
Checked: title, description, robots, canonical, H1 and JSON-LD same as the committed homepage; no links lost; no sideways scroll at 375px; no console errors.
Left out: the marquee line, dial labels and the small labels above headings ("How it works", "Journeys", "FAQ" ...).
Not checked: real phone, Safari, Firefox.
