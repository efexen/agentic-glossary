# Editing the glossary

This is a private review branch. Propose a focused change for the owner’s review. No public publishing or licensing decision is implied.

A new concept earns a step only if it:

1. Names a vendor-neutral idea. Use `aliases` for specific filenames, product terms or genuine synonyms.
2. Changes what the reader can see. If there is no distinct visual move, improve an existing nuance instead.
3. Relates clearly to at least two existing concepts. Incoming links count too.

Start from `concepts/03-caching.md`. Use a unique stable lowercase `id`. Keep `term` short and `gloss` one sentence of at most 20 words. Match `act` (one-based) and `altitude` to the spine. Add directed `{type, target}` edges to IDs: `contained_by`, `uses`, `triggers`, `gates`, `solves`, `returns_to`, `contrasts_with`. Read each edge as “this concept [verb] that concept”.

The four `visual` fields describe intent, not coordinates. Keep the exact headings `## In the Running Story` (two sentences about order 1042) and `## Nuance` (an operational caveat or example). The canonical reader treats both as plain text, not HTML or rich Markdown.

Place the ID in `narrative/spine.yaml`. A new plate needs an illustration in the renderer; the Markdown does not program the camera. For the canonical reader start in `src/stage.js`, then add the movement to `src/details.js` or `src/systems.js`. Keep diagrams legible at rest. Run `npm run build` and walk the transition in both directions on desktop and phone. Describe the editorial reason and observed behavior in the PR; no screenshot test suite.
