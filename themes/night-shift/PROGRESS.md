# Night Shift · implementation log

Branch `astra/alternative-theme`, starting at `cde427de2c6cad189c8a1d98939cffdf8a7d3a28`. Direction recorded in STYLE.md after reading concepts and narrative, before looking at the application.

## Protection boundary

Baseline tree IDs recorded locally in `.local/alternative-review/baseline-tree.txt`. Preserve `concepts/`, `narrative/`, `public/mark.svg`, `themes/canonical-japandi/`, `vite.config.js` and all existing `src/` modules and styles (`bench.js`, `composition.js`, `details.js`, `ink.js`, `lettering.js`, `plate.css`, `score.js`, `stage.js`, `style.css`, `systems.js`, `travel.js`). Limit `src/main.js` to a menu addition; use `index.html` for entry selection. Keep the night renderer, motion and type separate. The two npm manifests can change for locally bundled fonts.

## Baseline

Clean branch and base verified. `npm ci` and baseline `npm run build` succeeded. Keep local review captures out of git.

## Working route

`?theme=night-shift#prompt` loads a separate module and stylesheet. No preference is stored. The Index in either document offers the other theme at the current fragment. The original document keeps its listeners, fonts and illustration pipeline. The Night Shift document reads the same `score.js` and renders its own 24 interactive miniatures with a reusable set of pixel sprites and props. Mobile can swipe across the miniature, or use the footer. The animation is optional; no simulated action needs a timer to complete.

The main entry is hidden until a renderer is selected to avoid flashing unstyled original markup. `src/main.js` unhides it before the stage is measured and adds the chooser after the Index heading. The only shared new CSS targets `#themes`. The npm manifests add local DM Sans and Silkscreen assets for the night chunk only.

## Review

Added district skylines, stepped parcel handoffs and a moving test clock. The permissions example now contrasts an uncertain estimate, a single approval, a low estimate and a fixed mail ban. The outer loop compares key changes, successful review and exhaustion as well as the four triggers in the score. A background tab paints a complete frame once; only a visible, unpaused, motion-enabled tab runs the clock.

Clean install and production build passed. Served the output at `/` and under a local `/agentic-glossary/`. In Chromium, exercised the concepts and their controls, keyboard and emulated touch switching, a swipe, related-note navigation, pause and reduced motion. A fresh visit in dark mode still used the original renderer. Tested desktop and emulated phone sizes, not Safari or a physical phone.

Protected paths compared cleanly to the starting commit. The matching desktop and phone opening captures were byte-identical before and after; this is evidence for those two views, not a claim of exhaustive visual parity. Local captures and a silent walkthrough stay outside git in `.local/alternative-review/`. No deployment.

## Switchyard · transition pass from `77c0196`

The old roof changed equipment in one cut. It now stays in view as instruments travel between berths or rise through the deck. `scenes.js` describes both the settled workshop and each demonstration. `switchyard.js` pairs its parts by role, including the conveyor runs, and computes the journey in either direction. The first context rack rises and is scanned into the cache comparison; the model and server trade places; the inbox carries the count into verification; the join opens after the scan; the release sheet travels around the server before the factory opens out.

District changes pull back against three moving depths of skyline and relay the new colour along the fascia. Distant Index and note links take one express trip. `projection.js` starts from the last painted positions, moves the route marker and shared labels, and carries the controls with the ledge when the mobile layout changes height. Review caught the trigger strip clipping that ledge and a scrolled heading passing behind the header; both were corrected. The destination, URL, controls and accessible description change immediately. Motion is interruptible, with a separate idle clock. Pause, reduced motion and hidden tabs settle to complete illustrations.

Production build passed (131 modules). Served locally at `/` and `/agentic-glossary/`. In Chromium, traversed all 24 stops forward and back by keyboard. Also tried Index jumps, a related note, Escape and focus return, rapid reversals and actions, restart, pause mid-trip, reduced motion, emulated taps and swipes. Checked the tool read, permission branches, receipt count, loop triggers and stopping cases, graph join and factory switch. The original remained the default and the chooser preserved the concept in both directions. Git comparison to `77c0196` found no changes outside `themes/night-shift/`.

Local evidence in `.local/night-transitions-review/` only. `comparison.mp4` (stage crop) and `comparison-mobile.mp4` show before on the left, after on the right. `desktop.mp4` includes two Index jumps and the return from the factory. Inspected live changes and frame sequences extracted from the encoded clips, not continuous video playback. For the matched after clips and desktop tour the browser's navigation clock was sampled at fixed increments with holds between commands; these are not frame-rate measurements. `live-taps.mp4` uses the unmodified clock but screenshot throughput was low. No physical phone or Safari test, merge or deployment.
