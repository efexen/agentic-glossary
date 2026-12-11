# Agentic Visual Glossary — implementation direction

Read `docs/ORIGINAL_HANDOVER.md` as the project brief. Build a stunning, genuinely working demo, not a planning-only scaffold.

## Priorities
- Visual storytelling, spatial permanence, beautiful restrained Japandi art direction and the main journey come first.
- Implement the six-act experience end to end, with real content and meaningful animated diagram changes. Avoid a generic card dashboard or text slide deck.
- Separate editable concept Markdown and typed relationships from narrative order, theme tokens and renderer.
- Fetch actual palette/typography from https://fxndev.com or `efexen/fxndev` / `efexen/fxndev.com` using authenticated GitHub reads. Record sources. Do not change that site or its repositories.
- Choose reasonable defaults independently and keep moving. The handover's starter steps are not a limit: deliver a runnable experience.
- Do not build automated visual conformance checklists, Playwright suites, screenshot regression infrastructure, or exhaustive test machinery. Run the real build and manually inspect representative desktop/mobile states. Address demo-blocking or plainly visible issues; record non-blockers rather than endlessly fixing them.
- Include useful run/build instructions, lean RENDER_BRIEF.md, CONTRIBUTING.md, canonical theme docs, progress notes and known issues.

## Scope and checkpoints
- Work only inside this repository. No household automation, Hermes configuration, credentials, other profiles or unrelated repository changes. No paid services, public deployment or changing repository visibility without the owner.
- Worktrees isolate git changes, not untrusted execution; explain security boundaries accurately in the glossary. Do not conflate cache prefixes with permanently frozen content, model-based safety checks with guarantees, or dark factories with zero accountability.
- Work on `astra/demo`. Commit useful working milestones and push that branch to origin. Never force push. Do not merge into main yet.
- Maintain PROGRESS.md with implemented behavior, actual verification, blockers, next steps and exact local demo startup command. Checkpoint before finishing or approaching limits so another run can resume.
- Finish with a compelling preview and honest evidence, not fabricated test or screenshot claims.
