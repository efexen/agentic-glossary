# Night Shift · implementation log

Branch `astra/alternative-theme`, starting at `cde427de2c6cad189c8a1d98939cffdf8a7d3a28`. Direction recorded in STYLE.md after reading concepts and narrative, before looking at the application.

## Protection boundary

Baseline tree IDs recorded locally in `.local/alternative-review/baseline-tree.txt`. Preserve `concepts/`, `narrative/`, `public/mark.svg`, `themes/canonical-japandi/`, `vite.config.js` and all existing `src/` modules and styles (`bench.js`, `composition.js`, `details.js`, `ink.js`, `lettering.js`, `plate.css`, `score.js`, `stage.js`, `style.css`, `systems.js`, `travel.js`). Limit `src/main.js` to a menu addition; use `index.html` for entry selection. Keep the night renderer, motion and type separate. The two npm manifests can change for locally bundled fonts.

## Baseline

Clean branch and base verified. `npm ci` and baseline `npm run build` succeeded. Keep local review captures out of git.
