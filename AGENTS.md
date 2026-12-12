# Instructions for AI assistants (Claude, Codex, Antigravity)

This folder is a redesign **mockup** of https://coinmind.in/. The goal is to complete the rest of the site in the same style. Explain things to the owner in simple English.

## Read first
1. `DESIGN.md` for colours, type and components.
2. `PAGES.md` for the pages still to build.
3. `index.html`, `sip-calculator.html`, `blog.html` as finished examples.

## Run it
`python -m http.server 8000`, then open http://localhost:8000/

## How to build a page
- Blog or guide: copy `blog-template.html` and replace every `{{...}}`.
- Calculator: copy `sip-calculator.html`; change the inputs, the formula and the content.
- Other pages: use `theme.css` and the header and footer from any finished page.
- Keep one layout per page type. Do not redesign what is already approved.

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
