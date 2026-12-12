# Night Shift · implementation log

Branch `astra/alternative-theme`, starting at `cde427de2c6cad189c8a1d98939cffdf8a7d3a28`. Direction recorded in STYLE.md after reading concepts and narrative, before looking at the application.

## Protection boundary

Baseline tree IDs recorded locally in `.local/alternative-review/baseline-tree.txt`. Preserve `concepts/`, `narrative/`, `public/mark.svg`, `themes/canonical-japandi/`, `vite.config.js` and all existing `src/` modules and styles (`bench.js`, `composition.js`, `details.js`, `ink.js`, `lettering.js`, `plate.css`, `score.js`, `stage.js`, `style.css`, `systems.js`, `travel.js`). Limit `src/main.js` to a menu addition; use `index.html` for entry selection. Keep the night renderer, motion and type separate. The two npm manifests can change for locally bundled fonts.

## Baseline

Clean branch and base verified. `npm ci` and baseline `npm run build` succeeded. Keep local review captures out of git.

## Working route

`?theme=night-shift#prompt` loads a separate module and stylesheet. No preference is stored. The Index in either document offers the other theme at the current fragment. The original document keeps its listeners, fonts and illustration pipeline. The Night Shift document reads the same `score.js` and renders its own 24 interactive miniatures with a reusable set of pixel sprites and props. Mobile can swipe across the miniature, or use the footer. The animation is optional; no simulated action needs a timer to complete.

Production build passed. Previewed both documents in Chromium and used emulated touch to switch from the default Index, inspect a request and advance to Context window. Next: review the scene interactions, narrow displays, keyboard and return route, and finish local evidence.
