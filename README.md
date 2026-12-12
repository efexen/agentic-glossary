# Agentic Visual Glossary

A six-act field guide to one repair: a buyer got two receipts after a retry. Start with a prompt. End with the system that noticed the duplicate and checked the fix in production.

## Run locally

Use Node 24 and npm (developed with Node 24.20.0 / npm 11.19.0).

    git switch astra/demo
    npm ci
    npm run dev

For a production preview:

    npm run build
    npm run preview

Open http://127.0.0.1:4173/ in the same machine’s browser. The preview command binds only to loopback and requires that port to be free. Vite builds `dist/` with local fonts and SVG artwork. No API key, model or network service is used by the reader. The repair and its test results are a scripted illustration, not a live agent.

## Explore

Scroll, use the arrows or Space, or press Next. Home and End jump to the first and last plates. Index works at any size. Desktop also has act and step navigation. Field note opens caveats and linked terms; Escape closes it. Copy the current URL to revisit a concept. The reader respects the OS reduced-motion setting.

Use the outlined control or tap the part it operates. Add a trace at `#context`, edit the matching prefix at `#caching`, or replay one tool turn at `#tools`. Try unfolding the checkpoint at `#compaction`, approving only the fixture at `#permissions` and returning a finding at `#delegates`.

For a short tour start at http://127.0.0.1:4173/#loops. Retry with the stable key. Follow the counter into `#verification`, then hold the scan at `#graph`. Finish it and advance three times. Change the factory mode to move the people from individual approvals to policy and incidents.

## Reinterpret

- `concepts/` — 24 independent Markdown entries with YAML metadata, typed relations and visual intent.
- `narrative/` — running scenario and ordered act boundaries. `src/score.js` joins these IDs to the content; the spine wins for ordering and act labels.
- `themes/canonical-japandi/` — style guide, source attribution and tokens. Font files come from Fontsource npm dependencies.
- `src/main.js` — reader and navigation. `src/composition.js` frames the viewport and typesets each stop. `src/travel.js` directs the intervening journeys. `src/stage.js` places the persistent SVG layers and connects the controls. `ink.js`, `bench.js`, `details.js`, `systems.js` supply the drawings. `style.css` and `plate.css` style the reader and artwork respectively.

## Live demo

Explore the current review build at **https://efexen.github.io/agentic-glossary/**.

Source lives on `main`; design iterations use `astra/demo`. GitHub Pages serves the generated production assets from the `gh-pages` branch, not the Vite source. Build with `npm ci && npm run build` before publishing. `vite.config.js` uses relative asset URLs so fonts, scripts and artwork resolve under the project subpath. Only the contents of `dist/` belong on `gh-pages`; local captures, logs and credentials must never be published.

Read `RENDER_BRIEF.md` to make a different rendering, `CONTRIBUTING.md` to edit the score, and `PROGRESS.md` for review status.
