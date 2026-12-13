# Research, 2026-12-13

Looked at one screen of each in a headless Chrome window (ideas only; no code, text or images taken).

## Competitors: Groww, ClearTax, ET Money
All three: white page, a grid of identical calculator cards, small headings, no answer on the first screen.
**Do differently:** show a real answer on the first screen. The calculator is the hero.

## Other sites
| Site | Seen | Used here |
|---|---|---|
| Wise | One strong brand colour, very large heavy headline | Large display type, solid colour hero |
| CRED | One large visual built for the brand | One signature visual: money as coin stacks |
| Zerodha | Calm white page, product shown directly | Calm light sections below the hero |
| Supahero, 21st.dev | Heroes with a single idea and big type | One idea per direction |
| motion.dev/examples | Spring movement, sliding highlight | Coin stacks spring; row highlight slides |

Could not open: Mercury (timed out).

## UX
- Who arrives: salaried Indians searching for SIP, salary, tax, EMI or gold rate.
- Wants: an answer fast. Sees first: what the site is, search, and a live result.
- Proof: 57+ calculators, 176+ guides, RBI/SEBI sources, named author.
- One action: open a calculator.

## Brand (from the live site)
Blue #147da8, light blue #2aa7de, navy #0a1324 / #0f3a5a, soft #eef6f9, coin-bars logo, Plus Jakarta Sans + Inter.

## Directions
- **A, Coin Skyline:** navy hero; each year is a stack of coins; drag across years.
- **B, Money Sentence:** light hero; the calculator is one large sentence with numbers you drag.

## Result (waiting for owner approval)
- **Recommended: A, Coin Skyline** (`mockup-v2/index.html`, full homepage). Special detail: a row of coin stacks, one per year, that you drag across; blue is money put in, gold is what it earns. It answers a question on the first screen, which the three competitors do not.
- **B, Money Sentence** (`mockup-v2/direction-b.html`, top and one section). Special detail: the calculator is a sentence with blue numbers you drag. Lighter, but dragging a number is harder to discover than a slider.
- Warning signs left in A: small text label above section headings (it is the live page's own text). Score 1.
- Tested: phone 375px has no sideways scroll; no console errors; local links open; title, description and JSON-LD unchanged; calculator checked at 10 and 20 years; motion seen running in the app's browser.
- Not tested: a real phone, Safari, Firefox. Search and newsletter are not connected.
- Removed from the v0 orange page on purpose: its dial, year buttons, scrolling word strip, "Make it rain" and comparison tabs.
