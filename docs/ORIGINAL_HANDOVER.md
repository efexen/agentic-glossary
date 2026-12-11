# Handover Package: Open-Source Visual Glossary of Agentic Engineering

## 1. Project Vision & Goals

* **Core Idea:** A visually rich, minimal-text interactive presentation that serves as a **visual glossary** for modern agentic engineering concepts, showing how they nest and relate to one another across the software lifecycle.
* **Target Outcome:** After stepping through the experience, the audience should have a high-level mental map of where all the pieces sit relative to each other and a **shared vocabulary** for discussing agentic systems.
* **Depth Constraint:** Explicitly *not* a deep technical dive. Do **not** explain LLM internals (no model weights, transformers, or neural network math). Do clearly illustrate operational mechanics like the context window, prompt caching, and when/how compaction happens in a lifecycle.
* **Meta-Goal (Open-Source & Multi-Model Experiment):** Structure the repository so that **content and relationships are cleanly separated from design and rendering**. Contributors can propose edits or new concepts via simple PRs, while anyone (including different frontier or design-focused LLMs/agents) can ingest the repo and render their own non-deterministic visual interpretation of the presentation. The project owner will host a **canonical example** using their own style guide.

---

## 2. Format & UX Principles

* **Chosen Medium:** **Stepped Sticky-Stage Scrollytelling** (hybrid of *The Pudding* / Bartosz Ciechanowski scrollytelling and Magic-Move slide decks).
  * One persistent visual canvas remains pinned in place.
  * Short caption cards scroll past—or step cleanly via keyboard arrows / spacebar / click—triggering crisp state transitions on the canvas.
  * The user is in full control of linear navigation and pace.
* **Spatial Permanence:** Each new abstraction physically wraps around or zooms out from the previous one (e.g., the Prompt sits inside the Context Window, which sits inside the Harness, which shrinks into a single node inside a Graph, which sits inside Execution in the Software Factory).
* **Minimalist Screen Anatomy:**
  * **One term** (top-left, like a museum placard; numbered `00 — Term` style works well).
  * **One-sentence plain-English gloss** (max 15–20 words: what it *does*, not how it's implemented).
  * **Live spatial diagram** (~80% of the viewport, spotlighting the active concept while dimming the rest).
  * **Subtle altitude indicator** (a vertical breadcrumb: *Call → Harness → State → Orchestration → Factory*) so the reader always knows their zoom level.
  * **Optional nuance layer** (hover/click reveal) for extra context without cluttering the default view.

---

## 3. Narrative Spine: Six Zoom Levels

**Structural Hook:** Anchor the entire walkthrough to **one concrete software change** (e.g., fixing a flaky timeout or adding a small endpoint). Start **midway through the lifecycle** (when the agent begins working on the change), build outward layer by layer, and in the final act pan **left (upstream to signal/intent)** and **right (downstream to production observation)**.

### Act I: The Atom (One Inference Call)
1. **The Prompt** — Raw instruction in, text out; light touch on basic prompt shaping (clarity, constraints, output format).
2. **The Context Window** — Visualized as a finite desk/workbench: everything the model can currently "see."
3. **Prompt Caching** — Splitting the context window into a **frozen prefix** (fast, cheap, reused across turns) and a **growing tail** (new work).

### Act II: The Harness (From Model to Agent)
4. **The Harness** — The software runtime wrapping the model; the model thinks, the harness executes.
5. **System Prompt & Tool Definitions** — Rules of the road and menu of available actions injected into the frozen prefix.
6. **Tool Calls & The Agentic Loop** — The core cycle: *Think → Emit Tool Call → Harness Executes → Append Result to Context → Repeat*.
7. **Steering Files & Skills** — Steering files (always-on repo conventions) vs. Skills (modular capability packs loaded dynamically).
   * *Glue Concept:* **Progressive Disclosure** — The unifying pattern explaining why skills, lazy-loaded tools, and sub-agents exist (don't dump everything into context up front).
8. **MCP (Model Context Protocol)** — Standardized plugs connecting the harness to external tools, docs, and data sources.

### Act III: Hygiene, Guardrails & Delegation (Keeping One Agent Reliable)
9. **Context Bloat & Compaction** — The desk filling up over long loops; compaction sweeping/summarizing work into a clean checkpoint (showing *when* in a lifecycle this triggers and its trade-off with cache hits).
10. **Permissions & Safety Gates** — Deterministic rules (allow/deny lists), **Auto-Permission Checks** (a separate, fast classifier model inspecting proposed tool calls for safety/policy), and **Human-in-the-Loop** (`ask_user_question` / approval gates).
    * *Glue Concept:* **Sandboxes & Isolation** — Containers, microVMs, or git worktrees defining where the agent is safely allowed to execute.
11. **Sub-Agents** — Spawning a fresh, isolated context window for noisy side quests (e.g., searching 40 files) and returning only a clean summary to the main loop.
12. **Harness Engineering** — Constraining and guiding the agent through environment design rather than longer prose prompts.
    * *Glue Concept:* **Hooks / Deterministic Middleware** — Scripts triggered automatically around agent events (e.g., auto-formatting after edits, secret scanning before commits).

### Act IV: Harness-Level State (Surviving Across Turns & Sessions)
*Bridge Glue Concept:* **Context Engineering** — The umbrella term for curating the right information, in the right shape, at the right moment across Acts I–IV.
13. **Plans, Goals & TODOs** — Externalized scratchpads managed by the harness to keep the agent anchored across compactions or restarts.
14. **Memory** — Persistent knowledge across sessions (preferences, repo learnings, past decisions) retrieved back into context when relevant.

### Act V: Multi-Step Orchestration (Zooming Out to Systems)
*The entire single-agent harness now shrinks down to a single reusable building block.*
15. **Loop Engineering** — Outer autonomous loops with hard exit criteria (*run → test → inspect failure → reset/retry → repeat until green*).
    * *Glue Concept:* **Verification / Backpressure / Evals** — Deterministic checks (compilers, linters, tests) and probabilistic checks (LLM-as-a-judge) that let loops self-correct.
16. **Graph Engineering** — Explicit state machines and DAGs where deterministic code controls routing, retries, fan-out, and handoffs, while non-deterministic agents run only inside nodes requiring judgment.

### Act VI: The Software Factory (Zooming Out in Both Directions)
*Acts I–V snap into one stage—**Execution**—in the middle of the full software lifecycle:*
`Signal / Intent` → `Specification` → **`[ ★ Execution (Acts I–V) ]`** → `Verification & Evals` → `Deploy` → `Observation` → *(loops back to Signal)*

17. **Expanding Left (Upstream)** — Telemetry alerts, user feedback, issue triage, and Specification / Context Assembly.
18. **Expanding Right (Downstream)** — Automated verification, evals, CI/CD, canary rollouts, and Production Observation.
19. **Light vs. Dark Software Factories** —
    * **Light Factory:** Humans remain in/on the loop (approving specs, reviewing diffs, merging).
    * **Dark Factory:** Lights-out end-to-end flow from signal/spec to deployment and observation; humans shift to engineering the factory itself.

---

## 4. Open-Source Repo Architecture

Designed as "sheet music rather than a recording"—easy for humans to edit via PRs, rich enough for agents to render creatively.

```text
agentic-glossary/
├── concepts/                 # Layer 1: Atomic nodes (1 Markdown file per concept)
│   ├── 01-prompt.md
│   └── ...
├── narrative/                # Layer 2: Ordering, zoom acts & the running story
│   ├── spine.yaml            # Linear walkthrough order + act/altitude boundaries
│   └── scenario.md           # The single software change threading everything
├── themes/
│   ├── canonical-japandi/    # Official style guide + tokens from fxndev.com
│   └── community/            # Optional third-party style guides & model renders
├── RENDER_BRIEF.md           # Lean 1-page creative brief for rendering agents
└── CONTRIBUTING.md           # Editorial inclusion bar for community PRs
```

### Concept File Schema (Markdown + YAML Frontmatter)
* **Core metadata:** `id`, `term`, `act`, `altitude`, `aliases` (maps vendor-specific terms like `CLAUDE.md`, `.cursorrules`, `AGENTS.md` onto vendor-neutral concepts), `gloss` (one-sentence plain English).
* **Typed `relations`:** Machine-readable edges that inform layout and motion (`contained_by`, `gates`, `triggers`, `solves`, `uses`, `returns_to`, `contrasts_with`).
* **Visual stage directions (`visual`):** `spatial_role`, `metaphor`, `camera_move`, `avoid`—describes *intent and motion*, never hardcoded pixels or coordinates.
* **Body sections:** `## In the Running Story` (2-sentence beat in the concrete software change) and `## Nuance` (optional hover/deep-dive).

### Explicit Decision: No Automated Conformance Tests / Playwright Harnesses
* **Do NOT build a conformance checklist or Playwright test suite** for rendered outputs.
* **Rationale:** Automated rendering tests tend to breed "agent slop" where agents spin wheels optimizing for brittle tests instead of visual clarity.
* **Gatekeeping Model:** Maximize creative freedom for rendering agents; the **human author** generating the site acts as the ultimate gatekeeper for taste, completeness, and coherence. Keep `RENDER_BRIEF.md` lean (~1 page).

### Editorial Bar (`CONTRIBUTING.md`)
To prevent concept creep and pet-project PRs, new concepts must meet three criteria:
1. **Vendor-neutral concept first** (specific tools/frameworks belong in `aliases`, not as standalone steps).
2. **Must earn a distinct visual move** on the canvas (otherwise it's a `Nuance` note, not a new step).
3. **Must sit cleanly in the lifecycle** relative to at least two existing concepts.

---

## 5. Visual & Aesthetic Direction (Canonical Theme)

* **Reference:** The user's personal site at **`fxndev.com`** (public GitHub account: **`efexen`**).
* **Vibe:** Calm **Japandi minimalism** with subtle highlights (skip the nautical theme, keep the palette, restraint, and clean typographic numbering).
* **Semantic Color Mapping:**
  * **Warm neutrals (paper, stone, hairline borders):** *Deterministic infrastructure* (harness shell, tool definitions, files, graphs).
  * **Primary warm accent:** *Probabilistic reasoning* (active inference call, attention, generated tokens, active spotlight).
  * **Secondary cool/mineral accent:** *Boundaries & external signals* (safety/auto-permission gates, evals/backpressure, MCPs, production telemetry).
  * **Faded / low-contrast fills:** *Frozen or historical state* (cached prompt prefixes, compacted context, zoomed-out layers).
* **Action Needed:** Fetch or ask the user for the exact `:root` CSS variables / font stack from `fxndev.com` (or their `efexen` GitHub repo) when drafting `themes/canonical-japandi/STYLE.md`.

---

## 6. Recommended Next Steps for the Receiving Agent

1. **Finalize the Concept Inventory & Relationship Vocabulary:** Confirm the exact list of ~20–24 concept files across Acts I–VI and lock down the small set of typed `relations` (`contained_by`, `gates`, `solves`, etc.).
2. **Design the Running Scenario (`narrative/scenario.md`):** Pick one concrete, relatable software change and write the brief beat for each act from upstream signal to production observation.
3. **Draft the Starter Artifacts:**
   * Write `RENDER_BRIEF.md` (lean, ~1 page) and `CONTRIBUTING.md`.
   * Write 2–3 sample concept files (e.g., `03-prompt-caching.md`, `11-sub-agents.md`, `19-software-factories.md`) to validate the schema.
4. **Pull Canonical Theme Tokens:** Grab the CSS variables/typography from `fxndev.com` / `github.com/efexen` to create `themes/canonical-japandi/STYLE.md`.
5. **Test-Render:** Run the repo through one or more agents/models to see how cleanly the schema translates into a stepped sticky-stage prototype.