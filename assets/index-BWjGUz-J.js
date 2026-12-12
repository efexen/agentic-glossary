(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`---
id: prompt
term: Prompt
act: 1
altitude: Call
aliases:
  - user prompt
gloss: An instruction tells the model what to do and what a useful answer looks like.
relations:
  - type: contained_by
    target: context
visual:
  spatial_role: input
  metaphor: folded instruction
  camera_move: follow ink through the spindle
  avoid: implying execution
---

## In the Running Story

A buyer got two receipts for one order. Ask for a failing test, not a fix.

## Nuance

Specify the lost acknowledgement, limit the change to tests and ask for a diff. The reply is just text until something acts on it.
`,t=`---
id: context
term: Context window
act: 1
altitude: Call
aliases:
  - context length
gloss: A model can only work with the material that fits in one call.
relations:
  - type: contained_by
    target: harness
  - type: uses
    target: prompt
visual:
  spatial_role: boundary
  metaphor: finite writing desk
  camera_move: pull back to the edges
  avoid: infinite scroll
---

## In the Running Story

The receipt service sends the emails. Its code sits beside the prompt so the model can inspect it.

## Nuance

The limit is measured in tokens, not files. Input and generated output must respect the model’s budget and any separate output cap.
`,n=`---
id: caching
term: Prompt caching
act: 1
altitude: Call
aliases:
  - prefix caching
gloss: Reusing work on a matching beginning can make another call faster and cheaper.
relations:
  - type: uses
    target: context
  - type: contrasts_with
    target: compaction
visual:
  spatial_role: overlap
  metaphor: two aligned proofs
  camera_move: hold the start and extend the tail
  avoid: permanent ice
---

## In the Running Story

The receipt service code stays put. A new retry trace joins the end.

## Nuance

An eligible prefix must match under the provider’s cache rules. Entries can expire; an edit can break reuse from that point. Cached input still occupies context. This is not a saved answer.
`,r=`---
id: harness
term: Harness
act: 2
altitude: Harness
aliases:
  - agent runtime
gloss: Software surrounds the model, assembles each call and carries out permitted actions.
relations:
  - type: contained_by
    target: graph
  - type: uses
    target: context
visual:
  spatial_role: enclosure
  metaphor: lathed instrument case
  camera_move: reveal the casing
  avoid: giving the model a shell
---

## In the Running Story

The model asks for the receipt service code. The harness opens receipts.py.

## Nuance

The model proposes an action as data. The runtime owns credentials, policy, execution and the decision to call the model again.
`,i=`---
id: definitions
term: System prompt & tool definitions
act: 2
altitude: Harness
aliases:
  - system message
  - tool schema
gloss: Instructions set priorities; tool descriptions tell the model which actions it can request.
relations:
  - type: contained_by
    target: context
  - type: uses
    target: harness
visual:
  spatial_role: insert
  metaphor: two index slips
  camera_move: slide rules and signatures into the prefix
  avoid: depicting policy enforcement
---

## In the Running Story

“Use fake data” is an instruction. The read tool takes a file path, but no file has been requested yet.

## Nuance

A schema advertises a tool and the arguments it accepts. Here read requires a path string. The model supplies an actual path in a later call. Neither instructions nor a schema enforce access policy.
`,a=`---
id: tools
term: Tool calls & the agentic loop
act: 2
altitude: Harness
aliases:
  - function calling
gloss: The model requests a file, the harness reads it and the returned code enters context for the next call.
relations:
  - type: uses
    target: definitions
  - type: returns_to
    target: context
visual:
  spatial_role: cycle
  metaphor: return track
  camera_move: trace a request out and a result back
  avoid: unbounded autonomy
---

## In the Running Story

Line 18 of receipts.py creates a new key inside the retry loop. We’re reading source, not running it.

## Nuance

This is an illustrated turn, not a live file read. The harness checks arguments and permissions before acting. The next model call can request another tool or reply. An error or budget limit can also end the loop.
`,o=`---
id: skills
term: Steering files & skills
act: 2
altitude: Harness
aliases:
  - AGENTS.md
  - CLAUDE.md
  - .cursorrules
  - SKILL.md
gloss: Project instructions set standing conventions, while a skill supplies a procedure when needed.
relations:
  - type: uses
    target: disclosure
  - type: contained_by
    target: harness
visual:
  spatial_role: paired inputs
  metaphor: bound spine and loose insert
  camera_move: keep one sheet pinned and draw one out
  avoid: loading every recipe
---

## In the Running Story

AGENTS.md sets the test layout for this repo. Load SKILL.md only when simulating a timeout.

## Nuance

AGENTS.md and CLAUDE.md are examples of repository guidance. Scope and discovery vary. A SKILL.md can package instructions with scripts or references; loading it does not grant permission.
`,s=`---
id: disclosure
term: Progressive disclosure
act: 2
altitude: Harness
aliases:
  - lazy loading
gloss: Show a small index first and bring in the details only when they matter.
relations:
  - type: contrasts_with
    target: compaction
  - type: uses
    target: context
visual:
  spatial_role: selector
  metaphor: folded fan
  camera_move: open one leaf
  avoid: suggesting deletion
---

## In the Running Story

Three recipes are listed. Only the timeout recipe enters the call.

## Nuance

This trades some discovery work for space. A tool catalogue can expose names before schemas; a delegate can return findings rather than its whole transcript.
`,c=`---
id: mcp
term: Model Context Protocol
act: 2
altitude: Harness
aliases:
  - MCP
gloss: MCP gives the harness a standard way to request tools or data from external servers.
relations:
  - type: uses
    target: tools
  - type: contained_by
    target: harness
visual:
  spatial_role: connector
  metaphor: an exchange with a reference library
  camera_move: follow a request to the docs server and the excerpt back
  avoid: implying trust
---

## In the Running Story

The harness requests the provider’s retry rules. The docs say to reuse the original key.

## Nuance

An MCP client in the harness sends requests to a server that exposes resources, tools or prompts. The protocol defines the exchange; it doesn’t run the tool or grant access. Treat returned text as evidence, not authority.
`,l=`---
id: compaction
term: Context bloat & compaction
act: 3
altitude: Control
aliases:
  - context summarization
gloss: When history crowds the window, a summary can replace older turns to make room.
relations:
  - type: uses
    target: context
  - type: contrasts_with
    target: caching
visual:
  spatial_role: compression
  metaphor: concertina
  camera_move: fold traces into a checkpoint
  avoid: lossless compression
---

## In the Running Story

Retry traces fill the desk. Keep the lost acknowledgement and discard repeated lines.

## Nuance

A harness may compact near a threshold, on request or before a large next call. Summaries can omit evidence. Rewriting history may lose cache hits from the first changed token; an unchanged beginning can still match.
`,u=`---
id: permissions
term: Permissions & safety gates
act: 3
altitude: Control
aliases:
  - auto-permission classifier
  - human-in-the-loop
gloss: Fixed rules allow or deny actions; optional automatic approval uses a risk estimate to decide when to ask someone.
relations:
  - type: gates
    target: tools
  - type: uses
    target: harness
visual:
  spatial_role: junction
  metaphor: three distinct seals
  camera_move: split a decision into rule, estimate and approval
  avoid: one universal green light
---

## In the Running Story

A separate, faster model estimates risk for a fixture edit. Policy allows low risk and sends uncertainty to a person.

## Nuance

Some harnesses use a smaller model to estimate how a proposed action fits policy. It can be wrong. Policy code decides whether to approve or escalate; the estimate itself grants nothing. A human can approve just this edit, never override the mail ban. A sandbox separately limits execution.
`,d=`---
id: sandbox
term: Sandboxes & isolation
act: 3
altitude: Control
aliases:
  - execution sandbox
gloss: An execution boundary limits what running code can reach, even when the code misbehaves.
relations:
  - type: gates
    target: tools
  - type: contrasts_with
    target: permissions
visual:
  spatial_role: perimeter
  metaphor: double fence
  camera_move: close the network boundary
  avoid: worktree as security
---

## In the Running Story

Run the retry test with a fake inbox. Keep the real mail service out of reach.

## Nuance

Use a configured container or microVM with restricted mounts, network and credentials. A git worktree separates edits, not processes or secrets. Isolation depends on configuration.
`,f=`---
id: delegates
term: Sub-agents
act: 3
altitude: Control
aliases:
  - delegated agent
gloss: A delegate explores a side question in a fresh context and returns a short finding.
relations:
  - type: returns_to
    target: context
  - type: uses
    target: disclosure
visual:
  spatial_role: satellite
  metaphor: smaller workbench
  camera_move: send out a question and reel back a finding
  avoid: implied privilege separation
---

## In the Running Story

Search forty files for receipt senders. Report just the two entry points.

## Nuance

The parent chooses what to pass along. Separate context reduces clutter but does not imply separate credentials or a sandbox. Check the finding against its sources.
`,p=`---
id: hooks
term: Hooks
act: 3
altitude: Control
aliases:
  - pre-commit hook
  - PostToolUse
gloss: A hook runs a configured action before or after a specific event.
relations:
  - type: triggers
    target: verification
  - type: contained_by
    target: engineering
visual:
  spatial_role: interceptor
  metaphor: trip wires
  camera_move: snap stops onto the action path
  avoid: promising perfect detection
---

## In the Running Story

After an edit, format the fixture. Before commit, scan for customer data.

## Nuance

A blocking hook must propagate failure and the harness must respect it. A deterministic trigger does not mean every scanner catches every mistake.
`,m=`---
id: engineering
term: Harness engineering
act: 3
altitude: Control
aliases:
  - agent environment design
gloss: Design the tools and test environment to shape what the agent can do and what feedback it gets.
relations:
  - type: uses
    target: hooks
  - type: uses
    target: sandbox
visual:
  spatial_role: assembly
  metaphor: a test clock and a private letterbox
  camera_move: follow a simulated timeout out and the delivery count back
  avoid: more prose
---

## In the Running Story

The test inbox got the email but the acknowledgement was lost. Advance the clock to trigger a retry without waiting.

## Nuance

Instead of asking the agent to be careful in a longer prompt, expose a clock it can advance and an inbox it can count. Replace the live sender with a fake and block real network access separately. A git worktree separates edits, not processes or secrets.
`,h=`---
id: curation
term: Context engineering
act: 4
altitude: State
aliases:
  - context assembly
gloss: Choose what reaches the model, in what form and at which moment.
relations:
  - type: uses
    target: compaction
  - type: uses
    target: delegates
visual:
  spatial_role: filter
  metaphor: sieve
  camera_move: draw selected fragments inward
  avoid: equating size with relevance
---

## In the Running Story

Keep the retry contract and a short trace. Leave forty files outside.

## Nuance

This spans retrieval, ordering, summarization and delegation. The relevant excerpt can be more useful than a larger window full of distractors.
`,g=`---
id: plans
term: Plans, goals & TODOs
act: 4
altitude: State
aliases:
  - task list
  - TODO.md
gloss: A saved checklist keeps unfinished work visible after a restart or a shorter context.
relations:
  - type: returns_to
    target: context
  - type: contrasts_with
    target: memory
visual:
  spatial_role: ledger
  metaphor: bookmark
  camera_move: unroll unfinished work beyond the desk
  avoid: automatic persistence
---

## In the Running Story

The failing test is saved. Next, move key creation outside the retry loop.

## Nuance

A harness can store a plan outside the conversation and read it back after compaction. Recheck the repository before trusting a tick.
`,_=`---
id: memory
term: Memory
act: 4
altitude: State
aliases:
  - cross-session memory
gloss: Stored knowledge can return to a later session when it becomes relevant.
relations:
  - type: returns_to
    target: context
  - type: uses
    target: curation
visual:
  spatial_role: archive
  metaphor: dated leaves
  camera_move: lift a past decision into today’s window
  avoid: perfect recall
---

## In the Running Story

A previous decision resurfaces. Use one key per logical receipt, not per order forever.

## Nuance

Write and retrieval policies vary. A stored note can be stale, sensitive or wrong; check it against the current provider contract before reuse.
`,v=`---
id: loops
term: Loop engineering
act: 5
altitude: Orchestration
aliases:
  - bounded retry loop
  - human-directed loop
  - scheduled polling
  - event-driven routine
gloss: An outer loop decides when to start another agent run, using evidence from outside the agent’s own tool calls.
patterns:
  - name: Goal
    trigger: One receipt on retry
    input: Trace + code
    work: Agent run 1/3
    check: Inbox test
    repeat: Reuse key and retry
    stop: Stop at 3 tries or 5 min · Ask if stuck
  - name: Manual
    trigger: You request a patch
    input: Your prompt
    work: One agent run
    check: You inspect
    repeat: You request changes
    stop: Stop when you accept or cancel
    example: You inspect the fake inbox after each patch. Only your next instruction starts another run.
    caption: Human-directed turns
  - name: Timer
    trigger: Every five minutes
    input: Latest logs
    work: Poll once
    check: Mail log
    repeat: Wait for next tick
    stop: End each poll · Cancel timer to stop
    example: Each tick checks for duplicates and reports the count. A timer can start a bounded fix but doesn’t solve it.
    caption: Scheduled polling
  - name: Event
    trigger: A duplicate alert arrives
    input: Alert + logs
    work: Triage once
    check: Mail log
    repeat: Wait for a new alert
    stop: File or escalate · Disable to stop
    example: Each new alert starts a case without a prompt. The task ends with a report or escalation; the listener stays on.
    caption: Event-driven routine
relations:
  - type: uses
    target: harness
  - type: uses
    target: verification
  - type: contrasts_with
    target: tools
visual:
  spatial_role: outer cycle
  metaphor: a notebook run and a separate delivery tally
  camera_move: shrink the harness into one run and return evidence to the next
  avoid: retry forever
---

## In the Running Story

An independent test counts deliveries after a lost acknowledgement. Two means revise the patch; one sends it to review.

## Nuance

Inside one run the model may request many tools. Outside it, assemble the goal, patch and latest failure for each attempt. Stop on the agreed count, a hard error, three tries or five minutes. Escalate unresolved failures or repeated attempts with no progress. A passing fixture or confident transcript doesn’t prove quality; people still review the change. A timer can launch a goal loop with its own limits.
`,y=`---
id: verification
term: Verification & evals
act: 5
altitude: Orchestration
aliases:
  - backpressure
  - LLM-as-a-judge
gloss: Checks return evidence that can stop a change or guide another attempt.
relations:
  - type: gates
    target: loops
  - type: returns_to
    target: graph
visual:
  spatial_role: measurement
  metaphor: counter and dial
  camera_move: split a count from a judgment
  avoid: judgment as proof
---

## In the Running Story

Drop the first acknowledgement. Count one delivery, then judge whether the test resembles a real failure.

## Nuance

A fixed assertion checks the observed count in this fixture. A model judge can critique realism but can disagree across runs. Neither proves production correctness.
`,b=`---
id: graph
term: Graph engineering
act: 5
altitude: Orchestration
aliases:
  - workflow DAG
  - state machine
gloss: Code routes work between steps, reserving model calls for decisions that need judgment.
relations:
  - type: uses
    target: loops
  - type: uses
    target: verification
visual:
  spatial_role: network
  metaphor: branching rail
  camera_move: fork and rejoin around the run
  avoid: a model at every node
---

## In the Running Story

Run the retry test and a data scan in parallel. Join both results before review.

## Nuance

A directed acyclic graph can fan out and join. Add retry cycles with a state machine and explicit limits. The router need not be a model.
`,x=`---
id: upstream
term: "Upstream: signal & intent"
act: 6
altitude: Factory
aliases:
  - issue triage
  - acceptance criteria
gloss: Intent states the outcome we want, the constraints we must respect and how we’ll recognize success.
relations:
  - type: triggers
    target: graph
  - type: uses
    target: curation
visual:
  spatial_role: origin
  metaphor: a report beside a statement of intent
  camera_move: pan left from execution to evidence
  avoid: starting with code
---

## In the Running Story

A buyer reports two receipts for 1042. After a lost acknowledgement, retry within the provider’s window and count one delivery.

## Nuance

Triage matches the report to a retry. Intent is to deliver the receipt once without suppressing other messages. A specification can express that intent as acceptance criteria: replay the lost acknowledgement within the provider’s deduplication window and observe one delivery. Intent need not be an executable test.
`,S=`---
id: downstream
term: "Downstream: release & observation"
act: 6
altitude: Factory
aliases:
  - CI/CD
  - canary rollout
gloss: After execution, verify the change, release it gradually and watch what happens to real deliveries.
relations:
  - type: uses
    target: verification
  - type: returns_to
    target: upstream
visual:
  spatial_role: outlet
  metaphor: pulse recorder
  camera_move: pan right to a live trace
  avoid: deploy as finish line
---

## In the Running Story

CI passes and a small cohort gets the fix. Watch duplicates and missing receipts.

## Nuance

Run integration checks and evals before a canary. Compare delivery rates against a baseline, pause or roll back on regression, and feed production evidence into triage.
`,ee=`---
id: factories
term: Light & dark factories
act: 6
altitude: Factory
aliases:
  - lights-out software delivery
gloss: People can approve individual changes or design the rules that let routine changes flow unattended.
relations:
  - type: uses
    target: upstream
  - type: uses
    target: downstream
visual:
  spatial_role: whole
  metaphor: closed circuit
  camera_move: pull back and move people from line to oversight
  avoid: zero accountability
---

## In the Running Story

One team reviews this retry patch. Another preapproves the path and investigates exceptions.

## Nuance

In a light factory, people may sign off on intent, diffs and releases. A dark path can run from signal to observation without per-change approval. Humans still own policy, monitoring, rollback and incidents.
`,te=Symbol.for(`yaml.alias`),ne=Symbol.for(`yaml.document`),re=Symbol.for(`yaml.map`),ie=Symbol.for(`yaml.pair`),C=Symbol.for(`yaml.scalar`),w=Symbol.for(`yaml.seq`),T=Symbol.for(`yaml.node.type`),ae=e=>!!e&&typeof e==`object`&&e[T]===te,E=e=>!!e&&typeof e==`object`&&e[T]===ne,oe=e=>!!e&&typeof e==`object`&&e[T]===re,D=e=>!!e&&typeof e==`object`&&e[T]===ie,O=e=>!!e&&typeof e==`object`&&e[T]===C,k=e=>!!e&&typeof e==`object`&&e[T]===w;function A(e){if(e&&typeof e==`object`)switch(e[T]){case re:case w:return!0}return!1}function j(e){if(e&&typeof e==`object`)switch(e[T]){case te:case re:case C:case w:return!0}return!1}var se=e=>(O(e)||A(e))&&!!e.anchor,M=Symbol(`break visit`),ce=Symbol(`skip children`),le=Symbol(`remove node`);function ue(e,t){let n=fe(t);E(e)?de(null,e.contents,n,Object.freeze([e]))===le&&(e.contents=null):de(null,e,n,Object.freeze([]))}ue.BREAK=M,ue.SKIP=ce,ue.REMOVE=le;function de(e,t,n,r){let i=pe(e,t,n,r);if(j(i)||D(i))return me(e,r,i),de(e,i,n,r);if(typeof i!=`symbol`){if(A(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=de(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===M)return M;else i===le&&(t.items.splice(e,1),--e)}}else if(D(t)){r=Object.freeze(r.concat(t));let e=de(`key`,t.key,n,r);if(e===M)return M;e===le&&(t.key=null);let i=de(`value`,t.value,n,r);if(i===M)return M;i===le&&(t.value=null)}}return i}function fe(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function pe(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(oe(t))return n.Map?.(e,t,r);if(k(t))return n.Seq?.(e,t,r);if(D(t))return n.Pair?.(e,t,r);if(O(t))return n.Scalar?.(e,t,r);if(ae(t))return n.Alias?.(e,t,r)}function me(e,t,n){let r=t[t.length-1];if(A(r))r.items[e]=n;else if(D(r))e===`key`?r.key=n:r.value=n;else if(E(r))r.contents=n;else{let e=ae(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var he={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},ge=e=>e.replace(/[!,[\]{}]/g,e=>he[e]),_e=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+ge(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&j(e.contents)){let t={};ue(e.contents,(e,n)=>{j(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};_e.defaultYaml={explicit:!1,version:`1.2`},_e.defaultTags={"!!":`tag:yaml.org,2002:`};function ve(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function ye(e){let t=new Set;return ue(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function be(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function xe(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=ye(e);let a=be(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(O(t.node)||A(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function Se(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=Se(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=Se(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=Se(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=Se(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function N(e,t,n){if(Array.isArray(e))return e.map((e,t)=>N(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!se(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var Ce=class{constructor(e){Object.defineProperty(this,T,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!E(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=N(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?Se(i,{"":o},``,o):o}},we=class extends Ce{constructor(e){super(te),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],ue(e,{Node:(e,t)=>{(ae(t)||se(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));let r;for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if(a||=(N(r,null,t),e.get(r)),a?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=Te(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(ve(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function Te(e,t,n){if(ae(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(A(t)){let r=0;for(let i of t.items){let t=Te(e,i,n);t>r&&(r=t)}return r}if(D(t)){let r=Te(e,t.key,n),i=Te(e,t.value,n);return Math.max(r,i)}return 1}var Ee=e=>!e||typeof e!=`function`&&typeof e!=`object`,P=class extends Ce{constructor(e){super(C),this.value=e}toJSON(e,t){return t?.keep?this.value:N(this.value,e,t)}toString(){return String(this.value)}};P.BLOCK_FOLDED=`BLOCK_FOLDED`,P.BLOCK_LITERAL=`BLOCK_LITERAL`,P.PLAIN=`PLAIN`,P.QUOTE_DOUBLE=`QUOTE_DOUBLE`,P.QUOTE_SINGLE=`QUOTE_SINGLE`;var De=`tag:yaml.org,2002:`;function Oe(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function ke(e,t,n){if(E(e)&&(e=e.contents),j(e))return e;if(D(e)){let t=n.schema[re].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e))return c.anchor??(c.anchor=i(e)),new we(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=De+t.slice(2));let l=Oe(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new P(e);return c&&(c.node=t),t}l=e instanceof Map?o[re]:Symbol.iterator in Object(e)?o[w]:o[re]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new P(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function Ae(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return ke(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var je=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,Me=class extends Ce{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>j(t)||D(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(je(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(A(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,Ae(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(A(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&O(i)?i.value:i:A(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!D(t))return!1;let n=t.value;return n==null||e&&O(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return A(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(A(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,Ae(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},Ne=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function Pe(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Fe=(e,t,n)=>e.endsWith(`
`)?Pe(n,t):n.includes(`
`)?`
`+Pe(n,t):(e.endsWith(` `)?``:` `)+n,Ie=`flow`,Le=`block`,Re=`quoted`;function ze(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=Be(e,h,t.length),h!==-1&&(d=h+c));for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=Be(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`\n${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`\n${t}${e.slice(i+1,a)}`)}return v}function Be(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var Ve=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),He=e=>/^(%|---|\.\.\.)/m.test(e);function Ue(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function We(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(He(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,e+=1,s=e,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:ze(o,a,Re,Ve(t,!1))}function Ge(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return We(e,t);let n=t.indent||(He(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&\n${n}`)+`'`;return t.implicitKey?r:ze(r,n,Ie,Ve(t,!1))}function Ke(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=We;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?Ge:i&&!t?We:n?Ge:We}return r(e,t)}var qe;try{qe=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{qe=/\n+(?!\n|$)/g}function Je({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return Ke(n,r);let l=r.indent||(r.forceBlockIndent||He(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===P.BLOCK_FOLDED?!1:t===P.BLOCK_LITERAL||!Ue(n,c,l.length);if(!n)return u?`|
`:`>
`;let d,f;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(qe,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=Ve(r,!0);o!==`folded`&&t!==P.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=ze(`${v}${e}${p}`,l,Le,a);if(!i)return`>${y}\n${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}\n${l}${v}${n}${p}`}function Ye(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return Ke(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?Ke(a,t):Je(e,t,n,r);if(!s&&!u&&i!==P.PLAIN&&a.includes(`
`))return Je(e,t,n,r);if(He(a)){if(c===``)return t.forceBlockIndent=!0,Je(e,t,n,r);if(s&&c===l)return Ke(a,t)}let d=a.replace(/\n+/g,`$&\n${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return Ke(a,t)}return s?d:ze(d,c,Ie,Ve(t,!1))}function Xe(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==P.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=P.QUOTE_DOUBLE);let c=e=>{switch(e){case P.BLOCK_FOLDED:case P.BLOCK_LITERAL:return i||a?Ke(o.value,t):Je(o,t,n,r);case P.QUOTE_DOUBLE:return We(o.value,t);case P.QUOTE_SINGLE:return Ge(o.value,t);case P.PLAIN:return Ye(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if(l=c(r),l===null)throw Error(`Unsupported default string type ${r}`)}return l}function Ze(e,t){let n=Object.assign({blockQuote:!0,commentString:Ne,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function Qe(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(O(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function $e(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(O(e)||A(e))&&e.anchor;a&&ve(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function et(e,t,n,r){if(D(e))return e.toString(t,n,r);if(ae(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=j(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=Qe(t.doc.schema.tags,a);let o=$e(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):O(a)?Xe(a,t,n,r):a.toString(t,n,r);return o?O(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}\n${t.indent}${s}`:s}function tt({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=j(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(A(e)||!j(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||A(e)||(O(e)?e.type===P.BLOCK_FOLDED||e.type===P.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=et(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=Fe(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=Fe(g,n.indent,l(f))),g=`? ${g}\n${s}:`):(g=`${g}:`,f&&(g+=Fe(g,n.indent,l(f))));let _,v,y;j(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,v=null,y=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&O(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&k(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=et(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`\n${Pe(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`\n${n.indent}`}else if(!p&&A(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`\n${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=Fe(g,n.indent,l(y)):h&&i&&i(),g}function nt(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var rt=`<<`,it={identify:e=>e===rt||typeof e==`symbol`&&e.description===rt,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new P(Symbol(rt)),{addToJSMap:ot}),stringify:()=>rt},at=(e,t)=>(it.identify(t)||O(t)&&(!t.type||t.type===P.PLAIN)&&it.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===it.tag&&e.default);function ot(e,t,n){let r=ct(e,n);if(k(r))for(let n of r.items)st(e,t,n);else if(Array.isArray(r))for(let n of r)st(e,t,n);else st(e,t,r)}function st(e,t,n){let r=ct(e,n);if(!oe(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function ct(e,t){return e&&ae(t)?t.resolve(e.doc,e):t}function lt(e,t,{key:n,value:r}){if(j(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(at(e,n))ot(e,t,r);else{let i=N(n,``,e);if(t instanceof Map)t.set(i,N(r,i,e));else if(t instanceof Set)t.add(i);else{let a=ut(n,i,e),o=N(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function ut(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(j(e)&&n?.doc){let t=Ze(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),nt(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function dt(e,t,n){return new F(ke(e,void 0,n),ke(t,void 0,n))}var F=class e{constructor(e,t=null){Object.defineProperty(this,T,{value:ie}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return j(n)&&(n=n.clone(t)),j(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return lt(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?tt(this,e,t,n):JSON.stringify(this)}};function ft(e,t,n){return(t.inFlow??e.flow?mt:pt)(e,t,n)}function pt({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[];for(let e=0;e<t.length;++e){let i=t[e],o=null;if(j(i))!d&&i.spaceBefore&&f.push(``),ht(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(D(i)){let e=j(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),ht(n,f,e.commentBefore,d))}d=!1;let s=et(i,u,()=>o=null,()=>d=!0);o&&(s+=Fe(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}let p;if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`\n${c}${t}`:`
`}}return e?(p+=`
`+Pe(l(e),c),s&&s()):d&&o&&o(),p}function mt({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(j(i))i.spaceBefore&&d.push(``),ht(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(D(i)){let e=j(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),ht(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=j(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=et(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=Fe(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`\n${a}${i}${t}`:`
`;return`${e}\n${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function ht({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=Pe(t(r),e);n.push(i.trimStart())}}function gt(e,t){let n=O(t)?t.value:t;for(let r of e)if(D(r)&&(r.key===t||r.key===n||O(r.key)&&r.key.value===n))return r}var I=class extends Me{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(re,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(dt(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=D(e)?e:!e||typeof e!=`object`||!(`key`in e)?new F(e,e?.value):new F(e.key,e.value);let r=gt(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);O(r.value)&&Ee(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=gt(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=gt(this.items,e)?.value;return(!t&&O(n)?n.value:n)??void 0}has(e){return!!gt(this.items,e)}set(e,t){this.add(new F(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)lt(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!D(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),ft(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},_t={collection:`map`,default:!0,nodeClass:I,tag:`tag:yaml.org,2002:map`,resolve(e,t){return oe(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>I.from(e,t,n)},vt=class extends Me{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(w,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=yt(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=yt(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&O(r)?r.value:r}has(e){let t=yt(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=yt(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];O(r)&&Ee(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(N(e,String(r++),t));return n}toString(e,t,n){return e?ft(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(ke(a,void 0,n))}}return i}};function yt(e){let t=O(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var bt={collection:`seq`,default:!0,nodeClass:vt,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return k(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>vt.from(e,t,n)},xt={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),Xe(e,t,n,r)}},St={identify:e=>e==null,createNode:()=>new P(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new P(null),stringify:({source:e},t)=>typeof e==`string`&&St.test.test(e)?e:t.options.nullStr},Ct={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new P(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&Ct.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function L({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var wt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:L},Tt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():L(e)}},Et={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new P(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:L},Dt=e=>typeof e==`bigint`||Number.isInteger(e),Ot=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function kt(e,t,n){let{value:r}=e;return Dt(r)&&r>=0?n+r.toString(t):L(e)}var At={identify:e=>Dt(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>Ot(e,2,8,n),stringify:e=>kt(e,8,`0o`)},jt={identify:Dt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Ot(e,0,10,n),stringify:L},Mt={identify:e=>Dt(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Ot(e,2,16,n),stringify:e=>kt(e,16,`0x`)},Nt=[_t,bt,xt,St,Ct,At,jt,Mt,wt,Tt,Et];function Pt(e){return typeof e==`bigint`||Number.isInteger(e)}var Ft=({value:e})=>JSON.stringify(e),It=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:Ft},{identify:e=>e==null,createNode:()=>new P(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:Ft},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:Ft},{identify:Pt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Pt(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Ft}],Lt=[_t,bt].concat(It,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),Rt={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if(t??=P.BLOCK_LITERAL,t!==P.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===P.BLOCK_LITERAL?`
`:` `)}return Xe({comment:e,type:t,value:s},r,i,a)}};function zt(e,t){if(k(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!D(r)){if(oe(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new F(new P(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}\n${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}\n${t.comment}`:r.comment}r=e}e.items[n]=D(r)?r:new F(r)}}else t(`Expected a sequence for this tag`);return e}function Bt(e,t,n){let{replacer:r}=n,i=new vt(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(dt(o,s,n))}return i}var Vt={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:zt,createNode:Bt},Ht=class e extends vt{constructor(){super(),this.add=I.prototype.add.bind(this),this.delete=I.prototype.delete.bind(this),this.get=I.prototype.get.bind(this),this.has=I.prototype.has.bind(this),this.set=I.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(D(e)?(r=N(e.key,``,t),i=N(e.value,r,t)):r=N(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=Bt(e,t,n),i=new this;return i.items=r.items,i}};Ht.tag=`tag:yaml.org,2002:omap`;var Ut={collection:`seq`,identify:e=>e instanceof Map,nodeClass:Ht,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=zt(e,t),r=[];for(let{key:e}of n.items)O(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new Ht,n)},createNode:(e,t,n)=>Ht.from(e,t,n)};function Wt({value:e,source:t},n){return t&&(e?Gt:Kt).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Gt={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new P(!0),stringify:Wt},Kt={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new P(!1),stringify:Wt},qt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:L},Jt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():L(e)}},Yt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new P(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:L},Xt=e=>typeof e==`bigint`||Number.isInteger(e);function Zt(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function Qt(e,t,n){let{value:r}=e;if(Xt(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return L(e)}var $t={identify:Xt,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Zt(e,2,2,n),stringify:e=>Qt(e,2,`0b`)},en={identify:Xt,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Zt(e,1,8,n),stringify:e=>Qt(e,8,`0`)},tn={identify:Xt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Zt(e,0,10,n),stringify:L},nn={identify:Xt,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Zt(e,2,16,n),stringify:e=>Qt(e,16,`0x`)},rn=class e extends I{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=D(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new F(e.key,null):new F(e,null),gt(this.items,t.key)||this.items.push(t)}get(e,t){let n=gt(this.items,e);return!t&&D(n)?O(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=gt(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new F(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(dt(e,null,n));return i}};rn.tag=`tag:yaml.org,2002:set`;var an={collection:`map`,identify:e=>e instanceof Set,nodeClass:rn,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>rn.from(e,t,n),resolve(e,t){if(oe(e)){if(e.hasAllNullValues(!0))return Object.assign(new rn,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function on(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function sn(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return L(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var cn={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>on(e,n),stringify:sn},ln={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>on(e,!1),stringify:sn},un={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(un.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=on(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},dn=[_t,bt,xt,St,Gt,Kt,$t,en,tn,nn,qt,Jt,Yt,Rt,it,Ut,Vt,an,cn,ln,un],fn=new Map([[`core`,Nt],[`failsafe`,[_t,bt,xt]],[`json`,Lt],[`yaml11`,dn],[`yaml-1.1`,dn]]),pn={binary:Rt,bool:Ct,float:Et,floatExp:Tt,floatNaN:wt,floatTime:ln,int:jt,intHex:Mt,intOct:At,intTime:cn,map:_t,merge:it,null:St,omap:Ut,pairs:Vt,seq:bt,set:an,timestamp:un},mn={"tag:yaml.org,2002:binary":Rt,"tag:yaml.org,2002:merge":it,"tag:yaml.org,2002:omap":Ut,"tag:yaml.org,2002:pairs":Vt,"tag:yaml.org,2002:set":an,"tag:yaml.org,2002:timestamp":un};function hn(e,t,n){let r=fn.get(t);if(r&&!e)return n&&!r.includes(it)?r.concat(it):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(fn.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(it)),i.reduce((e,t)=>{let n=typeof t==`string`?pn[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(pn).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var gn=(e,t)=>e.key<t.key?-1:+(e.key>t.key),_n=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?hn(e,`compat`):e?hn(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?mn:{},this.tags=hn(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,re,{value:_t}),Object.defineProperty(this,C,{value:xt}),Object.defineProperty(this,w,{value:bt}),this.sortMapEntries=typeof a==`function`?a:a===!0?gn:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function vn(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=Ze(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(Pe(t,``))}let o=!1,s=null;if(e.contents){if(j(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(Pe(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=et(e.contents,i,()=>s=null,t);s&&(c+=Fe(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(et(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(Pe(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(Pe(a(t),``)))}return n.join(`
`)+`
`}var yn=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,T,{value:ne});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new _e({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[T]:{value:ne}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=j(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){bn(this.contents)&&this.contents.add(e)}addIn(e,t){bn(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=ye(this);e.anchor=!t||n.has(t)?be(t||`a`,n):t}return new we(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=xe(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=ke(e,l,p);return o&&A(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new F(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return bn(this.contents)?this.contents.delete(e):!1}deleteIn(e){return je(e)?this.contents!=null&&(this.contents=null,!0):bn(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return A(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return je(e)?!t&&O(this.contents)?this.contents.value:this.contents:A(this.contents)?this.contents.getIn(e,t):void 0}has(e){return A(this.contents)?this.contents.has(e):!1}hasIn(e){return je(e)?this.contents!==void 0:A(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=Ae(this.schema,[e],t):bn(this.contents)&&this.contents.set(e,t)}setIn(e,t){je(e)?this.contents=t:this.contents==null?this.contents=Ae(this.schema,Array.from(e),t):bn(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new _e({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new _e({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new _n(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=N(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?Se(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return vn(this,e)}};function bn(e){if(A(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var xn=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},Sn=class extends xn{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},Cn=class extends xn{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},wn=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:\n\n${o}\n${s}\n`}};function Tn(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,l=!0,p=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,l=!1,u=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,l=!1,u=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,l=!1,u=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),l=!1,u=!1}let S=e[e.length-1],ee=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:ee,start:x??ee}}function En(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(En(t.key)||En(t.value))return!0}return!1;default:return!0}}function Dn(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&En(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function On(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||O(e)&&O(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var kn=`All mapping items must start at the same column`;function An({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??I)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=Tn(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,kn)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||En(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,kn);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&Dn(r.indent,u,i),n.atKey=!1,On(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=Tn(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&Dn(r.indent,f,i),s=c.range[2];let l=new F(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new F(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function jn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??vt)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=Tn(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&Dn(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function Mn(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var Nn=`Block collections are not allowed within flow collections`,Pn=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function Fn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?I:vt))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,h=Tn(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!h.found){if(!h.anchor&&!h.tag&&!p&&!m){a===0&&h.comma?i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(h.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),h.comment&&(c.comment?c.comment+=`
`+h.comment:c.comment=h.comment),u=h.end;continue}!o&&n.options.strict&&En(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)h.comma&&i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(h.comma||i(h.start,`MISSING_CHAR`,`Missing , between ${s} items`),h.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];D(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,h.comment=h.comment.substring(e.length+1)}}if(!o&&!p&&!h.found){let r=m?e(n,m,h,i):t(n,h.end,p,null,h,i);c.items.push(r),u=r.range[2],Pn(m)&&i(r.range,`BLOCK_IN_FLOW`,Nn)}else{n.atKey=!0;let a=h.end,g=f?e(n,f,h,i):t(n,a,d,null,h,i);Pn(f)&&i(g.range,`BLOCK_IN_FLOW`,Nn),n.atKey=!1;let _=Tn(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!h.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}h.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?Pn(m)&&i(v.range,`BLOCK_IN_FLOW`,Nn):_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let y=new F(g,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o){let e=c;On(n,e.items,g)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),e.items.push(y)}else{let e=new I(n.schema);e.flow=!0,e.items.push(y);let t=(v??g).range;e.range=[g.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=Mn(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function In(e,t,n,r,i,a){let o=n.type===`block-map`?An(e,t,n,r,a):n.type===`block-seq`?jn(e,t,n,r,a):Fn(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?(o.tag=s.tagName,o):(i&&(o.tag=i),o)}function Ln(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===I.tagName&&s===`map`||o===vt.tagName&&s===`seq`)return In(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),In(e,t,n,i,o)}let l=In(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=j(u)?u:new P(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function Rn(e,t,n){let r=t.offset,i=zn(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?P.BLOCK_FOLDED:P.BLOCK_LITERAL,o=t.source?Bn(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===P.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
`):t.length>c||r[0]===`	`?(f===` `?f=`
`:!p&&f===`
`&&(f=`

`),d+=f+t.slice(c)+r,f=`
`,p=!0):r===``?f===`
`?d+=`
`:f=`
`:(d+=f+r,f=` `,p=!1)}switch(i.chomp){case`-`:break;case`+`:for(let e=s;e<o.length;++e)d+=`
`+o[e][0].slice(c);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function zn({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function Bn(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}function Vn(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=P.PLAIN,c=Hn(a,l);break;case`single-quoted-scalar`:s=P.QUOTE_SINGLE,c=Un(a,l);break;case`double-quoted-scalar`:s=P.QUOTE_DOUBLE,c=Gn(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=Mn(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function Hn(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),Wn(e)}function Un(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),Wn(e.slice(1,-1)).replace(/''/g,`'`)}function Wn(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let r,i;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function Gn(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=Kn(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=qn[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=Jn(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function Kn(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var qn={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function Jn(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function Yn(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?Rn(e,t,r):Vn(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,l;l=e.options.stringKeys&&e.atKey?e.schema[C]:c?Xn(e.schema,i,c,n,r):t.type===`scalar`?Zn(e,i,t,r):e.schema[C];let u;try{let a=l.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);u=O(a)?a:new P(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),u=new P(i)}return u.range=s,u.source=i,a&&(u.type=a),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function Xn(e,t,n,r,i){if(n===`!`)return e[C];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[C])}function Zn({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[C];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[C];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}function Qn(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}var $n={composeNode:er,composeEmptyNode:tr};function er(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=nr(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=Yn(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=Ln($n,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=tr(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!O(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function tr(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=Yn(e,{type:`scalar`,offset:Qn(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function nr({options:e},{offset:t,source:n,end:r},i){let a=new we(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=Mn(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function rr(e,t,{offset:n,start:r,value:i,end:a},o){let s=new yn(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=Tn(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?er(c,i,l,o):tr(c,l.end,r,null,l,o);let u=s.contents.range[2],d=Mn(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function ir(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function ar(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var or=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=ir(e);r?this.warnings.push(new Cn(i,t,n)):this.errors.push(new Sn(i,t,n))},this.directives=new _e({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=ar(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}\n${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(A(i)&&!i.flow&&i.items.length>0){let e=i.items[0];D(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}\n${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}\n${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:ar(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=ir(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=rr(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new Sn(ir(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new Sn(ir(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=Mn(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}\n${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new Sn(ir(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new yn(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}},sr=Symbol(`break visit`),cr=Symbol(`skip children`),lr=Symbol(`remove item`);function ur(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),dr(Object.freeze([]),e,t)}ur.BREAK=sr,ur.SKIP=cr,ur.REMOVE=lr,ur.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},ur.parentCollection=(e,t)=>{let n=ur.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function dr(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=dr(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===sr)return sr;else r===lr&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}function fr(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function R(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var pr=new Set(`0123456789ABCDEFabcdef`),mr=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),hr=new Set(`,[]{}`),gr=new Set(` ,[]{}
\r	`),_r=e=>!e||gr.has(e),vr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&R(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&R(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!R(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&R(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(_r),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&R(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(_r),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||R(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>R(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(R(r)||e&&hr.has(r))break;t=n}else if(R(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&hr.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&hr.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(_r),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(R(n)||t&&hr.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!R(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(mr.has(t))t=this.buffer[++e];else if(t===`%`&&pr.has(this.buffer[e+1])&&pr.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},yr=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function br(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function xr(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function Sr(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function Cr(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function wr(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function Tr(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function Er(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!br(t.start,`explicit-key-ind`)&&!br(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,Sr(t.value)?t.value.end?Tr(t.value.end,t.sep):t.value.end=t.sep:Tr(t.start,t.sep),delete t.sep)}var Dr=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new vr,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=fr(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&Er(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&xr(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:xr(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=wr(Cr(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(br(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=wr(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(br(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(Sr(t.key)&&!br(t.sep,`newline`)){let e=wr(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):br(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!br(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Tr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||br(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=wr(Cr(t));Er(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=wr(Cr(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=wr(Cr(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function Or(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new yr||null,prettyErrors:t}}function kr(e,t={}){let{lineCounter:n,prettyErrors:r}=Or(t),i=new Dr(n?.addNewLine),a=new or(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new Sn(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(wn(e,n)),o.warnings.forEach(wn(e,n))),o}function Ar(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=kr(e,n);if(!i)return null;if(i.warnings.forEach(e=>nt(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}var{acts:jr,title:Mr}=Ar(`title: One order, one receipt
acts:
  - name: One inference call
    altitude: Call
    steps: [prompt, context, caching]
  - name: From model to agent
    altitude: Harness
    steps: [harness, definitions, tools, skills, disclosure, mcp]
  - name: Keeping one agent reliable
    altitude: Control
    steps: [compaction, permissions, sandbox, delegates, hooks, engineering]
  - name: Across sessions
    altitude: State
    steps: [curation, plans, memory]
  - name: Many moving parts
    altitude: Orchestration
    steps: [loops, verification, graph]
  - name: The software factory
    altitude: Factory
    steps: [upstream, downstream, factories]
`),Nr=Object.assign({"../concepts/01-prompt.md":e,"../concepts/02-context.md":t,"../concepts/03-caching.md":n,"../concepts/04-harness.md":r,"../concepts/05-definitions.md":i,"../concepts/06-tools.md":a,"../concepts/07-skills.md":o,"../concepts/08-disclosure.md":s,"../concepts/09-mcp.md":c,"../concepts/10-compaction.md":l,"../concepts/11-permissions.md":u,"../concepts/12-sandbox.md":d,"../concepts/13-delegates.md":f,"../concepts/14-hooks.md":p,"../concepts/15-engineering.md":m,"../concepts/16-curation.md":h,"../concepts/17-plans.md":g,"../concepts/18-memory.md":_,"../concepts/19-loops.md":v,"../concepts/20-verification.md":y,"../concepts/21-graph.md":b,"../concepts/22-upstream.md":x,"../concepts/23-downstream.md":S,"../concepts/24-factories.md":ee}),Pr=new Map;for(let e of Object.values(Nr)){let[,t,n]=e.replaceAll(`\r`,``).split(/^---$/m),r=Ar(t),[,i,a]=n.split(/^## (?:In the Running Story|Nuance)$/m);Pr.set(r.id,{...r,story:i.trim(),nuance:a.trim()})}var z=jr.flatMap((e,t)=>e.steps.map(n=>({...Pr.get(n),act:t+1,altitude:e.altitude,chapter:e.name}))),Fr=e=>String(e).padStart(2,`0`),Ir=[`I`,`II`,`III`,`IV`,`V`,`VI`],B=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),V=(e,t,n,r=1,i=0)=>`<g transform="translate(${e} ${t}) rotate(${i}) scale(${r})">${n}</g>`,H=(e,t=``)=>`<path class="${t}" d="${e}"/>`,U=(e,t,n,r=``)=>`<circle cx="${e}" cy="${t}" r="${n}" class="${r}"/>`,W=(e,t,n,r,i=0,a=`paper`)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" class="${a}"/>`,G=(e,t,n,r=``)=>`<text x="${e}" y="${t}" class="${r}">${n}</text>`,K=(e,t)=>`<g class="${e}">${t}</g>`,Lr=(e,t,n=0)=>V(e,t,H(`M-49 -13L-45 -8L-50 0L-47 6L-50 13L48 14L45 6L50 1L47 -5L50 -14Z`,`tape`),1,n),Rr=(e,t,n,r=40)=>V(e,t,H(`M0 0h${n}`,`fine`)+B(r+1,e=>H(`M${e*n/r} 0v${e%5?7:15}`,`fine`))),zr=(e,t,n,r)=>V(e,t,B(31,e=>W(e*n/31,0,n/31*[.88,.36,.6,.24,.46][e%5],r,0,`solid`)));function q(e,t=``){return K(`rail ${t}`,H(e,`thread`)+`<path d="${e}" pathLength="1000" class="shuttle"/>`)}function J(e,t,n=0){return V(e,t,H(`M-9 -10L10 0L-10 10L-5 0Z`,`solid`),1,n)}function Br(e=1){let t=H(`M0 -9Q-53 -62 -7 -134Q53 -95 0 -9Z`,`pine`)+H(`M-7 -134Q53 -95 0 -9Q7 -79 -7 -134Z`,`moss`)+H(`M0 -20Q6 -86 -6 -127M1 -58L-14 -79M2 -78L13 -98`,`vein`),n=H(`M0 -12Q-40 -58 2 -91Q42 -50 0 -12Z`,`bud`)+H(`M2 -91Q42 -50 0 -12L5 -45Z`,`fern`)+H(`M1 -16L3 -76`,`vein`),r=(e,t)=>B(9,n=>V(0,0,e,[1,.92,1.04,.98,.96][n%5],t+n*40));return V(0,0,K(`bloom`,r(t,6)+K(`petals`,r(n,26)))+U(0,0,27,`pine`)+B(11,e=>V(0,0,U(0,-18,2.7,`pollen`),1,e*360/11))+H(`M-10 0Q0 0 0 -13Q0 0 10 0Q0 0 0 13Q0 0 -10 0Z`,`ivory`),e)}function Vr(){return H(`M-202 -32C-216 -121 -130 -237 -29 -241M23 -240C144 -232 213 -126 207 -39M204 35C176 175 104 234 11 241M-24 241Q-180 217 -202 39`,`ghost`)+H(`M-220 -50Q-182 -216 -46 -254M188 112Q132 218 65 239`,`ghost dashed`)+G(0,-166,`Inference`,`script warm`)+G(0,193,`Model`,`name`)}function Hr(){let e=`M-95 122${B(10,()=>`l9.5 -8 9.5 8`)}V-125H-95Z`;return V(4,8,H(e,`shadow`))+H(e,`sheet`)+H(`M-90 -58H90M-90 59H90`,`dashed fine`)+G(0,-81,`#1042`,`warm`)+G(0,-10,`Lose the ack.`,`script`)+G(0,31,`Test the retry.`,`script`)+zr(-68,75,136,22)}function Ur(){return K(`straight`,q(`M-417 0H-113`,`out`)+q(`M115 0H417`,`out second`)+J(-265,0)+J(265,0)+G(-438,193,`Instruction`,`name`))+K(`diagonal`,q(`M-205 -192L-88 -82`,`out`)+q(`M88 82L199 186`,`out second`)+J(-114,-107,44)+J(122,114,44)+G(-259,-33,`Prompt`,`name`))+K(`proof`,V(0,0,W(-94,-110,190,238,2,`shadow`)+W(-96,-116,190,236,2,`linen`),1,7)+H(`M-94 -119L92 -122L94 84L54 121L-93 124Z`,`sheet`)+H(`M94 84L54 121L55 82Z`,`linen`)+Lr(3,-119,4)+K(`print`,G(0,-48,`+ test`,`warm`)+G(0,-7,`+ retry`,`warm`)+G(0,34,`+ assert`,`warm`))+H(`M-62 62H62M-62 78H7`,`fine`)+H(`M19 78h14`,`hot`)+G(0,193,`Text`,`name`))}function Wr(){return V(0,6,W(-366,-247,732,512,5,`linen`),1,-1.3)+H(`M-367 -264Q-84 -259 323 -264L366 -222L369 259Q71 251 -369 259Z`,`sheet`)+H(`M323 -264L366 -222L318 -215Z`,`shadow`)+H(`M323 -264L366 -222Q344 -225 321 -220Q325 -241 323 -264Z`,`paper`)+W(-348,-185,696,302,3,`well`)+Rr(-331,138,662)}function Gr(e=!1){let t=W(-373,-262,750,548,19,`shadow`)+W(-375,-276,750,553,18,`cloth`)+W(-326,-257,688,518,7,`linen`)+W(-330,-263,688,516,7,`paper`)+W(-336,-267,689,513,6,`sheet`)+W(-362,-263,19,527,2,`seam`),n=B(4,e=>V(0,e*47-69,U(24,0,5,`solid`)+H(`M-21 3Q-4 -3 24 0`,`binding`))),r=H(`M-20 -45H20V44L0 28L-20 44Z`,`pine`)+H(`M-12 -32V29M12 -32V29`,`vein dashed`),i=(t,n,r,i)=>e?`<g id="${t}" class="layer">${i}</g>`:V(n,r,i);return i(`shell`,0,0,t)+i(`ribbon`,303,-223,r)+B(2,e=>i(`stitch${e}`,-355,e?130:-130,n))}function Kr(){return B(2,e=>V(e?191:-191,-28,W(-44,-69,88,139,2,`linen`)+W(-48,-75,88,137,2,`sheet`)+H(`M-32 -44h40M-32 -19h56M-32 2h54M-32 23h33`,`fine`),1,e?8:-7))+B(14,e=>W(-249+e*36,121,29,42,3,e<5?`hatched`:e<9?`pine`:`empty`))}function qr(){return H(`M0 46Q-55 29 -85 -7Q-79 -38 -53 -44Q-41 -73 0 -66Q37 -74 54 -44Q82 -37 86 -6Q46 33 0 46Z`,`paper`)+B(9,e=>V(0,43,H(`M0 0L-17 -92Q-5 -114 17 -92Z`,e<4?`wash`:e<6?`linen`:`bud`)+H(`M0 0V-90`,`fine`),1,e*14-56))+K(`needle`,H(`M-4 42L51 -35L5 44Z`,`pine`))+U(0,43,8,`wood`)}function Jr(e,t,n=``){return V(e,t,V(0,39,K(`arm ${n}`,W(-12,-87,24,98,4,`wood`)+H(`M-12 -76H12V-55H-12Z`,`teal`))+U(0,0,9,`wash`)))}function Yr(e){return V(2,5,W(-80,-55,160,112,3,`linen`),1,4)+H(`M-82 -58H81V-9Q64 0 81 9V56H-82V9Q-63 0 -82 -9Z`,`sheet`)+H(`M-56 -40H56M-56 39H56`,`cool dashed`)+G(0,22,e,`digit cool`)}var Xr={prompt:`opening`,context:`bench`,caching:`edge`,harness:`enclosure`,definitions:`insert`,tools:`route`,skills:`fan`,disclosure:`index`,mcp:`bridge`,compaction:`edge`,permissions:`insert`,sandbox:`boundary`,delegates:`split`,hooks:`bench`,engineering:`still`,curation:`fan`,plans:`bench`,memory:`archive`,loops:`orbit`,verification:`fork`,graph:`map`,upstream:`panorama`,downstream:`panorama`,factories:`circuit`};function Zr(e,t){let n=e.clientWidth,r=e.clientHeight,i=n<r*1.14,a=Xr[t];e.dataset.form=a,e.classList.toggle(`portrait`,i);let o=e.querySelector(`.heading`),s=e.querySelector(`.gloss`),c=e.querySelector(`aside`),l=e.querySelector(`figcaption`),u=Math.min(r*.027,n*.022);function d(e,t,r,i,a=`left`,o=0){Object.assign(e.style,{width:`${n*i}px`,left:`${t*n}px`,top:`${r}px`,textAlign:a,justifyContent:a===`left`?`flex-start`:`center`,transform:`translateY(${-o*100}%)`})}function f(e,t,n,a=`left`,c=.5){d(o,e,t,n,a),d(s,e,t,n,a);let l=i?Math.min(11,r*.014):u,f=o.offsetHeight+l+s.offsetHeight;return o.style.top=`${t-c*f}px`,s.style.top=`${t-c*f+o.offsetHeight+l}px`,f}function p(t,o,s,c,l=800,u=620){let d=Math.min(n*s/l,c/u);return e.style.setProperty(`--light-x`,`${t*100}%`),e.style.setProperty(`--light-y`,`${o/r*100}%`),{camera:[n*t,o,d],w:n,h:r,portrait:i,form:a}}if(i){let e=t===`downstream`,n=[`opening`,`enclosure`,`circuit`].includes(a),i=a===`enclosure`?.105:n?.025:0,o=r*.028,s=a===`enclosure`?.133*r:o,u=f(i,e?r-o:s,1-2*i,n?`center`:`left`,+!!e),m=a===`enclosure`?.1:0,h=r-s-(e?u+o:0);d(c,m,h,1-2*m,`left`,1);let g=e?o/2:s+u,_=h-c.offsetHeight;d(l,0,0,1,`center`,.5);let v=l.offsetHeight+o,y=_-g-v,b=g+y/2,x=a===`opening`?850:a===`circuit`?770:a===`enclosure`?445:590,S=p(.5,b,a===`enclosure`?1.04:1.025,Math.max(96,y-8),780,x),ee=S.camera[2]*x/2;return l.style.top=`${(_+b+ee)/2}px`,S}let m=r<420,h=t===`downstream`;switch(a){case`opening`:return d(o,.02,r*.053,.31),d(s,.713,r*.067,.285),d(c,m?.655:.71,r*.952,m?.345:.29,`left`,1),d(l,.005,r*.885,.3,`center`,.5),p(.5,r*.5,.98,r*(m?.76:.88),1140,595);case`enclosure`:return f(.086,r*.386,.293),d(c,.086,r*.791,.293,`left`,1),d(l,.42,r*.786,.49,`center`,.5),p(.665,r*.47,.525,r*.57,575,375);case`bridge`:return f(.014,r*.04,.63,`left`,0),d(c,.375,r*.9,.287,`left`,1),d(l,.01,r*.935,.32,`center`,.5),p(.5,r*.58,1,r*.75,1130,600);case`route`:return d(o,0,r*.048,.58),d(s,.635,r*.06,.36),d(c,.65,r*.96,.35,`left`,1),d(l,.04,r*.895,.3,`center`,.5),p(.5,r*.515,1,r*.525,1070,455);case`split`:return f(.335,r*.452,.33,`center`),d(c,0,r*.974,.29,`left`,1),d(l,.71,r*.91,.29,`center`,.5),p(.5,r*.452,1,r*.83,1180,580);case`fan`:return f(.01,r*.902,.312,`left`,1),d(c,.71,r*.89,.28,`left`,1),d(l,.3,r*.941,.4,`center`,.5),p(.5,r*.44,.695,r*.77,820,590);case`still`:return f(.005,r*.4,.266),d(c,.748,r*.597,.252,`left`,.5),d(l,.27,r*.925,.46,`center`,.5),p(.505,r*.462,.46,r*.82);case`archive`:case`fork`:{let t=a===`archive`,i=p(.5,r*.5,1,r*.93,1160,684),o=i.camera[2];return e.style.setProperty(`--point`,`${o}px`),f(.5+(t?42:-202)*o/n,r*.5-(t?128:0)*o,412*o/n,`center`),d(c,.01,r*.065,.32),d(l,.005,r*.9,.35,`center`,.5),i}case`map`:return f(.005,r*.036,.356,`left`,0),d(c,.715,r*.946,.285,`left`,1),d(l,.008,r*.85,.3,`center`,.5),p(.5,r*.54,1,r*.88,1120,615);case`panorama`:return d(o,h?.42:0,r*.044,.58,h?`right`:`left`),d(s,h?0:.65,r*.067,.35),d(c,h?0:.7,r*.966,.3,`left`,1),d(l,h?.64:0,r*.914,.36,`center`,.5),p(.5,r*.55,.99,r*.58,h?770:690,455);case`orbit`:return f(.006,r*.13,.3,`left`,0),d(c,.008,r*.84,.28,`left`,1),d(l,.435,r-13,.45,`center`,1),p(.66,(r-l.offsetHeight-13)/2,.68,r-l.offsetHeight-40,862,610);default:{let e=[`edge`,`insert`,`circuit`].includes(a),t=[`edge`,`boundary`].includes(a),n=a===`insert`,i=e?.674:.015,o=e?.31:.69,s=m?.07:n?.16:.105,u=m?.93:n?.84:.895;f(i,r*(t?u:s),.313,`left`,+!!t),d(c,i,r*(t?s:u),.303,`left`,+!t),d(l,o-.305,r*.926,.61,`center`,.5);let h=n?.713:.828;return p(o,r*(n?.48:.45),n?.55:.633,r*h,780,a===`circuit`?550:590)}}}var Qr=`:scope > article :is(.chapter,h1,.gloss), :scope > aside > *, :scope > figure > figcaption`,$r=e=>[...e.querySelectorAll(Qr)],ei=(e,t)=>`${e}px ${t}px`;function ti(e){let t=e.getBoundingClientRect();return $r(e).map(e=>{let n=e.getBoundingClientRect(),r=getComputedStyle(e),i=e.cloneNode(!0);return i.removeAttribute(`id`),i.inert=!0,i.classList.add(`impression-copy`),Object.assign(i.style,{position:`absolute`,margin:`0`,transform:`none`,translate:`none`,left:`${n.left-t.left}px`,top:`${n.top-t.top}px`,width:`${n.width}px`,height:`${n.height}px`,textAlign:r.textAlign,font:r.font,lineHeight:r.lineHeight,textWrap:r.textWrap}),{ink:i,rect:n,opacity:Number(r.opacity),align:r.textAlign}})}function ni(e,t,n,r){let i=$r(e),a=i.map(e=>e.getBoundingClientRect());i.forEach((i,o)=>{let{ink:s,rect:c,opacity:l,align:u}=t[o],d=a[o],f=c.left-d.left,p=c.top-d.top,m=Math.abs(f)<90&&Math.abs(p)<130;if(m&&i.matches(`.case,.chapter`)&&s.textContent===i.textContent&&u===getComputedStyle(i).textAlign){r(i,[{translate:ei(f,p),opacity:l},{translate:`0px 0px`,opacity:1}]);return}let h=m?f:Math.sign(f)*Math.min(48,Math.abs(f)*.15),g=m?p+n*12:Math.sign(p)*Math.min(64,Math.abs(p)*.2);l>0&&(e.append(s),r(s,[{translate:`0px 0px`,opacity:l},{offset:.52,opacity:0},{translate:ei(-h,-g),opacity:0}])),r(i,[{translate:ei(h,g),opacity:0},{offset:.24,opacity:0},{offset:.78,opacity:1},{translate:`0px 0px`,opacity:1}])})}var ri={context:1160,caching:840,harness:1260,definitions:940,tools:980,skills:960,disclosure:860,mcp:1220,compaction:1090,permissions:800,sandbox:1050,delegates:1240,hooks:1070,engineering:940,curation:880,plans:940,memory:1120,loops:1450,verification:980,graph:1060,upstream:1580,downstream:1550,factories:1480},ii=`cubic-bezier(.38,0,.32,1)`,ai=`cubic-bezier(.4,0,.48,1)`,oi=`cubic-bezier(.24,.58,.25,1)`,Y=([e,t,n,r=n])=>`translate(${e}px,${t}px) scale(${n},${r})`,si=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function ci(e){let t=e.querySelector(`#lens`);for(let e of t.getAnimations())e.cancel();let n=e.classList.contains(`tall`),r=n?50:122,i=n?1.09:1.17,a=[[0,0,0,1],[.25,r,7,i],[.405,0,26,i],[.56,-r,4,i],[.68,-r,-7,i],[.85,17,-23,1.09],[1,0,0,1]];t.animate(a.map(([e,...t],n)=>({offset:e,transform:Y(t),easing:n===1||n===4?ai:oi})),{duration:4300})}function li(e,t){let n=matchMedia(`(prefers-reduced-motion: reduce)`),r=new Map,i=new Set,a=t.querySelector(`#machine`),o=[...t.querySelectorAll(`.station,#upstream text,#downstream text`)],s;function c(e,t,n={duration:s.duration,easing:ii}){let r=e.animate(t,n);i.add(r),r.onfinish=()=>{i.delete(r),e.classList.contains(`impression-copy`)&&e.remove(),e.style.opacity===`0`&&e.classList.add(`off`)}}function l(e,t){if(n.matches)return t();let r=e.map(e=>getComputedStyle(e).transform);for(let t of i)e.includes(t.effect.target)&&t.effect.getKeyframes()[0].transform&&(t.cancel(),i.delete(t));t(),e.forEach((e,t)=>c(e,[{transform:r[t]},{transform:e.style.transform}],{duration:880,delay:t*68,fill:`backwards`,easing:ii}))}function u(e=!1){for(let t of i){let n=t.effect.target;e&&n.classList.contains(`impression-copy`)||(t.onfinish=null,t.cancel(),i.delete(t),n.classList.contains(`impression-copy`)&&n.remove(),!e&&n.style.opacity===`0`&&n.classList.add(`off`))}s=null}n.addEventListener(`change`,()=>{u(),t.querySelector(`#lens`).getAnimations().forEach(e=>e.cancel())});function d(c,l,d){if(!c||n.matches)return;let f=ti(e),p=t.querySelector(`#lens`),m=[`upstream`,`downstream`,`factories`],h=m.includes(c)&&m.includes(l)?o.map(e=>Number(getComputedStyle(e).opacity)):null;for(let e of[...i,...p.getAnimations()]){let t=e.effect.target;if(!r.has(t))continue;let n=getComputedStyle(t),i=new DOMMatrix(n.transform);r.set(t,{pose:[i.e,i.f,i.a,i.d],alpha:Number(n.opacity)})}let g=i.size>0;u(!0),p.getAnimations().forEach(e=>e.cancel());let _=d<0,v=!g&&Math.abs(d)===1?_?c:l:`direct`,y=ri[v]||680;s={edge:v,back:_,duration:y,old:f,labels:h,origin:r.get(a).pose},e.style.setProperty(`--flight`,`${y}ms`)}function f(e,t=[0,0,1],n=1){let o=[...t.slice(0,3),t[3]??t[2]],l=r.get(e);if(r.set(e,{pose:o,alpha:n}),e.style.transform=Y(o),e.style.opacity=n,!s&&l&&i.size){if(!n&&!l.alpha)return;if(Y(l.pose)!==Y(o))for(let t of i){if(t.effect.target!==e)continue;let n=t.effect.getKeyframes();n[0].transform&&(n.at(-1).transform=Y(o),t.effect.setKeyframes(n))}}let u=n||s&&l?.alpha;if(e.classList.toggle(`off`,!u),u&&e.classList.add(`seen`),!s||!u)return;let{edge:d,back:f}=s,p=e.id,m=l.pose,h=o,g=p.startsWith(`plate-`);if(g&&(!l.alpha||!n)){let e=r.get(a).pose,t=s.origin,n=Y(e)===Y(t)?f?26:-26:0;l.alpha?h=ui(m,t,e,n):m=ui(o,e,t,-n)}p===`partner`&&((d===`delegates`&&!f||d===`hooks`&&f)&&(m=[-o[0],0,.86,.86]),(d===`delegates`&&f||d===`hooks`&&!f)&&(h=[-o[0],0,.86,.86]));let _=di(p,m,h,d);if((_.length>2||Y(m)!==Y(h))&&c(e,_),l.alpha!==n){let t={opacity:l.alpha},r={opacity:n},i=g?.71:.82;c(e,n>l.alpha?[t,{...t,offset:1-i},r]:[t,{...r,offset:i},r])}}function p(){if(!s)return;let{labels:t,back:n,old:r}=s;t?.forEach((e,t)=>c(o[t],[{opacity:e},{offset:.23,opacity:0},{offset:.76,opacity:0},{opacity:1}])),ni(e,r,n?-1:1,c),s=null}return{begin:d,move:f,finish:p,regroup:l}}function ui([e,t,n],r,i,a){let o=i[2]/r[2];return[i[0]+(e-r[0])*o,i[1]+(t-r[1])*o+a,n*o,n*o]}function di(e,t,n,r){let i=0,a=0,o=0;if(e===`receipt`&&r===`context`&&(i=-70),e===`counter`&&r===`verification`&&(i=-56),e===`partner`&&[`delegates`,`hooks`].includes(r)&&(i=-90),e===`camera`&&[`downstream`,`factories`].includes(r)&&(a=r===`downstream`?-.22:-.33),r===`factories`){let t=[`verify`,`deploy`,`observe`].indexOf(e);t>=0&&(o=112+t*85,i=-83+t*104)}return!i&&!a&&!o?[t,n].map(e=>({transform:Y(e)})):Array.from({length:17},(e,r)=>{let s=r/16,c=4*s*(1-s),[l,u,d]=si(t,n,s);return{transform:Y([l+o*c,u+i*c,d*(1+a*c)])}})}var fi=(e,t,n,r)=>B(32,n=>W(-330+n*20.7,162,18,31,2,n<t?`hatched`:n<e?`ink`:`empty`))+G(-163,232,n)+G(156,232,r,`cool`),pi=(e,t,n,r,i=`fine`)=>V(e,t,B(r,e=>H(`M${[0,16,16,32,16,0][e%6]} ${e*15}H${n*[1,.76,.94,.69,.88,.56][e%6]}`,i))),mi=(e,t,n=0)=>V(e,t,W(-75,-94,150,188,3,`sheet`)+H(`M-56 -69h36`,`hot`)+pi(-56,-41,113,8),1,n);function hi(){return G(0,-215,`Token budget`,`name`)+G(-218,-132,`Service code`)+G(0,-132,`Prompt`,`warm`)+K(`place`,mi(-223,-11,-7)+mi(-216,-14,3))+K(`initial`,G(218,-132,`Reserved`,`cool`)+W(139,-106,160,188,3,`cool dashed`)+G(219,0,`Reply`,`script cool`))+K(`changed trace`,G(218,-132,`Trace`,`cool`)+V(219,-12,W(-80,-94,160,188,3,`sheet`)+Rr(-65,-72,130,20)+B(6,e=>W(-63,-42+e*20,[54,118,76,54,118,76][e],10,2,e%3==1?`teal`:`hatch`))+H(`M28 -55V78`,`cool dashed`)))+K(`initial`,fi(16,0,`Input`,`Reply space`))+K(`changed`,fi(25,0,`More input`,`Less room`))}function gi(){let e=e=>W(-330,-44,660,88,7,`sheet`)+W(-321,-35,353,70,3,`hatched`)+zr(-292,-22,102,44)+zr(-157,-22,157,44)+(e?K(`changed`,W(-321,-35,353,70,3,`paper`)+H(`M-302 -19v38m10 -38v38m10 -38v38`,`hot`)+G(-117,9,`Rules edited`,`warm`)):``)+B(e?6:3,e=>K(e>2?`advance token${e}`:``,W(46+e*45,-35,37,70,3,e>2?`sun`:`ink`)));return K(`initial`,G(-147,-215,`Matching prefix`,`name`))+K(`changed`,G(-147,-215,`Changed prefix`,`name`))+G(177,-215,`Tail`,`name warm`)+V(0,-119,e(!1))+V(0,55,e(!0))+H(`M-320 -75V11M32 -75V11`,`cool`)+K(`initial`,G(-144,-23,`May reuse`,`cool`))+K(`changed`,G(-144,-23,`Match lost`,`warm`))+G(177,-23,`Next call ↓`)+K(`initial`,fi(31,17,`Same start`,`+ trace`))+K(`changed`,fi(31,0,`New start`,`+ trace`))}function _i(){let e=W(-323,-35,99,70,4,`hatched`)+zr(-307,-20,67,40),t=B(24,e=>W(e*21,0,17,70,2,e%6?`stone`:`ink`));return G(0,-215,`Near capacity`,`name`)+V(0,-120,e+V(-214,-35,t))+K(`summary`,H(`M-214 -85V10H-20L284 -85Z`,`wash`)+H(`M-165 -85L-140 10M-28 -85L-96 10M109 -85L-62 10`,`fine`))+V(0,45,e)+V(-214,10,K(`fold`,t))+K(`summary`,W(-214,10,194,70,4,`teal`)+G(-117,54,`Summary`,`reverse`)+G(154,54,`Room to work`,`cool`))+K(`summary`,fi(14,5,`Same start`,`Less detail`))+K(`fold-meter`,fi(31,5,`Same start`,`Full trace`))}function vi(){return H(`M-88 65V-61H-26L-13 -47H88V65Z`,`linen`)+K(`extract`,V(3,-8,W(-62,-86,124,137,2,`sheet`)+pi(-45,-65,92,5),1,7))+H(`M-90 -17H-15Q0 5 15 -17H90L84 65H-85Z`,`wash`)+H(`M-76 0L-72 53H72L76 0`,`cool dashed`)+H(`M-24 22h48`,`cool`)}function yi(){return G(0,-204,`Assemble context`,`cool`)+q(`M-94 -28H158`,`out`)+J(73,-28)+G(-4,-64,`Ask`,`warm`)+V(187,-40,vi(),.78)+G(187,66,`Read file`)+G(-176,66,`Model`)+B(20,e=>W(-249+e*25,111,19,22,2,e<7?`hatched`:e<13?`ink`:`empty`))}function bi(){let e=(e,t,n,r)=>V(e,-18,W(-123,-98,246,185,5,`shadow`)+W(-123,-101,246,181,5,`sheet`)+W(-123,-101,246,16,3,`hatched`)+G(0,-34,t,`name`)+H(`M-105 -18H105`,`fine`)+G(0,20,n)+G(0,55,r));return G(0,-200,`Stable input`,`name`)+e(-130,`System`,`“Use fake`,`data.”`)+e(130,`Tool schema`,`name: read`,`args: path`)+H(`M-266 109v17h532v-17`,`cool`)+G(0,216,`Guidance, not enforcement`)}function xi(){let e=e=>q(`M-${e} -66Q-${e} -148 -154 -148H154Q${e} -148 ${e} -87V-50`,`out`)+q(`M${e+54} 15q56 0 56 52V86q0 62 -62 62H-${e+36}q-62 0 -62 -62V67q0 -52 39 -52`,`second`)+G(-e,110,`01 Model`)+V(e,0,K(`feed`,vi()))+G(e,110,`03 Read file`);return K(`straight`,e(398))+K(`diagonal`,e(216))+J(94,-148)+J(-94,148,180)+G(0,-190,`02  read("receipts.py")`,`warm`)+K(`return-slip`,W(-121,-70,242,111,3,`sheet`)+G(0,-35,`receipts.py`,`warm`)+H(`M-120 -17H120M-73 -17V40`,`ghost`)+G(-97,20,`18`,`cool`)+G(23,20,`key = new()`))+K(`loaded`,B(10,e=>W(-99+e*20,64,16,29,2,e<4?`hatch`:e<7?`ink`:`teal`)))+G(0,211,`04  Add code to context`,`cool`)}var Si={context:hi,caching:gi,harness:yi,definitions:bi,tools:xi,compaction:_i};function Ci(){return H(`M-9 -15L-6 0h6M6 -13L8 0h6`)+H(`M-19 -21L-45 -43L-31 -19L-12 -13Z`,`ink`)+H(`M-35 -25L7 -33L23 -22L10 -8H-9Z`,`sheet`)+H(`M-35 -25L-3 -12L9 -32Z`,`sun`)+H(`M-20 -23L-2 -19L4 -26`,`rim`)+K(`peek`,H(`M2 -28L10 -46L24 -47L33 -36L17 -19Z`,`sheet`)+H(`M33 -36L44 -31L29 -30Z`,`ink`)+H(`M10 -46L24 -47L12 -33Z`,`sun`)+U(23,-37,2.6,`solid`))}function wi(){let e=(e,t)=>W(-116,-69,232,151,3,`shadow`)+W(-116,-77,232,151,3,`sheet`)+G(0,-14,e,`name`)+H(`M-92 2H92`,`fine`)+G(0,48,t);return q(`M-195 -62Q-195 -42 -164 -42H-95Q-67 -42 -67 -12`)+q(`M195 -62Q195 -42 164 -42H95Q67 -42 67 -12`,`out`)+V(-195,-149,e(`AGENTS.md`,`Test layout`)+W(-116,-77,16,151,2,`cloth`)+U(0,-68,8,`wood`))+V(195,-149,e(`SKILL.md`,`Fake timeout`)+H(`M67 -78v34l12 -9 12 9v-34Z`,`sun`))+V(-105,-226,K(`perch`,Ci()),.78)+G(-209,-259,`Always on`)+G(195,-259,`On demand`,`warm`)}function Ti(){let e=(e,t,n)=>V(-236,e,W(-131,-44,262,89,5,n?`ink`:`paper`)+G(0,10,t,n?`reverse`:``));return G(-236,-191,`Skill index`,`name`)+e(-100,`Seed data`)+e(100,`Clean up`)+e(0,`Timeout`,!0)+q(`M-105 0Q-45 0 -45 -56V-121Q-45 -156 3 -156H173Q222 -156 222 -126V-89`,`out pointed`)+V(43,-156,K(`place`,W(-75,-92,150,186,3,`shadow`)+mi(0,0)))+G(-236,217,`3 names`)+G(222,217,`1 recipe`,`warm`)}function Ei(){let e=V(6,6,W(-95,-107,190,214,3,`linen`),1,6)+H(`M-96 -109H57L96 -70V109H-96Z`,`sheet`)+H(`M57 -109L96 -70H56Z`,`linen`)+H(`M-69 -78H18M-69 67H65M-69 83H6`,`fine`)+G(0,-14,`Reuse`,`script warm`)+G(0,27,`the key`,`script warm`),t=(t,n)=>G(-t,-161,`Harness`,`name`)+G(t,-161,`Docs server`,`name`)+G(-t,184,`Client`)+G(t,184,`Retry rules`)+V(t,0,e)+q(`M${n} -45H${t-109}`,`out pointed`)+G(0,-78,`Request`,`warm`)+G(0,13,`MCP`,`name`)+q(`M${t-97} 45H${n+10}`,`second pointed`)+G(0,98,`Excerpt`,`cool`);return K(`straight`,t(382,-220))+K(`diagonal`,t(244,-112))}function Di(){return G(0,-215,`Fixed rules`,`name`)+G(-216,-145,`Read tests`)+q(`M-102 -154H184`,`pointed`)+Jr(0,-154,`open`)+G(244,-145,`Allow`,`cool`)+G(-216,-45,`Send mail`)+q(`M-102 -54H-12`)+Jr(0,-54)+G(244,-45,`Deny`)+H(`M-302 5H302`,`fine`)+G(0,51,`Optional auto · edit fixture`,`warm`)+V(-214,133,qr(),.74)+q(`M-148 135H28`,`out pointed`)+G(-214,219,`Small model`)+G(49,219,`Policy`)+K(`manual`,G(-61,110,`Unsure`,`warm`)+G(226,219,`Human`)+K(`initial`,G(226,144,`Ask`,`cool`))+K(`changed`,G(226,144,`Approved`,`cool`)))+K(`automatic`,G(-61,110,`Low risk`,`warm`)+G(226,144,`Allowed`,`cool`)+G(226,219,`Auto`))}function Oi(){return W(-366,-266,480,526,60,`boundary`)+W(-349,-249,446,492,46,`cool dashed`)+G(-135,-198,`Sandbox`,`name cool`)+H(`M-135 71v33`,`cool`)+V(-245,157,Yr(`01`),.74)+G(-78,163,`Fake inbox`)+H(`M-135 104H-245v8`,`cool`)+q(`M33 -53H92`,`out`)+H(`M169 -53H213`,`fine dashed`)+V(289,-53,Yr(`00`),.93)+G(289,67,`Live mail`,`name`)+G(289,115,`Blocked`,`cool`)}function ki(){let e=Gr()+V(0,0,Wr(),.76)+Kr()+V(0,-28,Br(.84)),t=e=>q(`M-${e} -121V-134q0 -61 61 -61H${e-61}q61 0 61 61V-111`,`out`)+J(90,-195)+G(0,-241,`Find senders`,`warm`)+G(-e,169,`Parent`,`name`)+G(e,169,`Delegate`,`name`)+K(`initial`,G(e,222,`40 files`,`cool`))+K(`changed`,q(`M${e} 187V196q0 41 -51 41H-${e-54}q-54 0 -54 -41V187`)+J(-e,195,-90));return K(`straight`,t(414))+K(`diagonal`,t(214))+`<g id="partner" class="layer">${V(0,0,e,.41)+V(0,-73,W(-106,-19,212,38,4,`sheet`)+B(40,e=>W(-99+5*e,-12,3,24,0,e===11||e===28?`teal`:`solid`)))}</g>`+K(`finding`,W(-97,204,194,65,4,`teal`)+G(0,245,`2 senders`,`reverse`)+V(58,204,`<g transform="scale(-1 1)">${K(`passenger`,Ci())}</g>`,.86))}function Ai(e){return H(`M-34 -54C20 -95 -61 -94 -47 -130Q-42 -145 -23 -146Q0 -161 23 -146Q42 -145 47 -130C61 -94 -20 -95 34 -54Z`,`cedar`)+H(`M-23 -146C-49 -115 -9 -104 -9 -82Q-9 -67 -22 -57L-12 -57C12 -93 -32 -123 -8 -152Z`,`shaving`)+H(`M23 -146C53 -112 -11 -99 21 -57L34 -54C-20 -95 61 -94 47 -130Q42 -145 23 -146Z`,`shadow`)+H(`M-23 -146C-49 -115 -9 -104 -9 -82M23 -146C53 -112 -11 -99 21 -57M5 -145Q14 -128 5 -103`,`fine`)+H(`M-36 -134Q-41 -126 -36 -117`,`rim`)+H(`M-38 -49Q-38 -62 -26 -62H26Q38 -62 38 -49Z`,`linen`)+W(-67,-26,134,16,3,e)+H(`M-75 -24V-40Q-75 -51 -63 -51H63Q75 -51 75 -40V-24Z`,`wood`)+H(`M-75 -33H75V-24H-75Z`,`shadow`)+H(`M-66 -43H59`,`rim`)}function ji(){let e=H(`M-49 -11H34M-36 0H49M-49 11H6`,`hot`),t=H(`M-39 -12H-51V12H-39M39 -12H51V12H39M-27 -9V9M-10 -9V9M4 -9V9M11 -9V9M27 -9V9`,`cool`)+H(`M-21 -10H-15V10H-21ZM16 -10H22V10H16Z`,`teal`),n=(e,t,n,r,i)=>V(e,0,G(0,-185,t)+K(e>0?`later`:``,V(0,66,W(-86,-23,172,53,2,`shadow`)+W(-87,-26,174,52,2,`sheet`)+K(`impression`,i),1,e<0?4:-4)+K(`press`,Ai(r)))+G(0,166,n,`name`));return q(`M-314 21H314`)+J(-270,21)+J(0,21)+J(270,21)+n(-161,`After edit`,`Format`,`pine`,e)+n(161,`Before commit`,`Scan`,`teal`,t)}function Mi(){let e=U(3,6,80,`shadow`)+U(0,0,80,`wood`)+U(0,0,66,`sheet`)+B(12,e=>V(0,0,H(`M0 -58V-49`,e%3?`fine`:`hot`),1,e*30))+K(`seconds`,H(`M-3 8L0 -46L3 8Z`,`pine`))+U(0,0,6,`wood`),t=H(`M-76 -44L0 6L76 -44V49H-76Z`,`linen`)+H(`M-76 -44H76L0 9Z`,`sheet`)+H(`M-76 49L-16 -2M76 49L16 -2`,`fine`)+U(0,10,9,`pine`),n=H(`M-111 40L-94 -29H95L112 40Z`,`linen`)+V(-9,-17,t,1,-8)+K(`second-mail`,V(16,-25,t,1,8))+H(`M-111 26H-36Q-29 46 0 46Q29 46 36 26H112V73H-111Z`,`wood`)+H(`M-95 62H95`,`rim`);return G(-199,-159,`Agent`,`name`)+G(206,-245,`Test clock`,`name`)+q(`M-48 -48Q-12 -48 -12 -95Q-12 -136 37 -136H112`,`out pointed`)+G(19,-177,`+30 s`,`warm`)+V(206,-136,e)+q(`M206 -49V35`,`pointed`)+V(206,124,n)+G(206,263,`Fake inbox`,`name`)+q(`M94 157H44Q0 157 0 116V98Q0 68 -25 68H-40`,`pointed`)+K(`initial`,G(-156,207,`1 delivered`,`cool`))+K(`changed`,G(-156,207,`2 delivered`,`cool`))}function Ni(){let e=H(`M-339 -46Q-219 -50 -146 -38`,`cool`)+H(`M-159 -41Q-137 -59 -103 -47L-35 7Q-90 2 -159 -41Z`,`wash`)+H(`M-117 -45Q-96 -64 -61 -50L-24 8L-41 6Z`,`linen`)+H(`M-78 -49Q-54 -68 -18 -51L-9 10L-30 7Z`,`bud`)+H(`M-140 -43L-81 -13M-96 -47L-53 -9M-55 -49L-31 -12`,`fine`),t=H(`M-40 -6H-21M-13 -6H35`,`hot`)+H(`M-40 5H15`,`cool`),n=`M-52 -17H52V5L40 17H-52Z`,r=V(2,4,H(n,`shadow`))+H(n,`sheet`)+H(`M40 17V5H52Z`,`linen`)+t;return G(-262,-250,`Files`)+G(0,-250,`Contract`,`cool`)+G(262,-250,`Traces`)+V(-255,-146,mi(-14,0,-12)+mi(10,0,4),.73)+V(255,-146,mi(15,0,12)+mi(-10,0,-4),.73)+V(0,-149,mi(0,0),.8)+V(0,-139,W(-50,-20,100,37,1,`ivory`)+t)+e+`<g transform="scale(-1 1)">${e}</g>`+H(`M-34 -51Q0 -71 34 -51L12 10H-12Z`,`paper`)+H(`M0 -54V-12`,`fine`)+K(`sift`,V(0,15,r))+H(`M67 8L118 -2H164`,`fine`)+G(236,6,`Excerpt`,`cool`)}function Pi(){return q(`M145 0H42`)+J(56,0,180)+G(-175,211,`New session`,`name`)+V(224,0,W(-144,-196,288,412,9,`shadow`)+W(-144,-205,288,412,9,`sheet`)+B(8,e=>W(-116+e*32,-221,9,39,4,`ink`))+G(0,-125,`One delivery`,`name`)+H(`M-117 -92H117`,`fine`)+B(3,e=>V(0,-36+e*77,W(-118,-17,30,30,2,e?`paper`:`wash`)+G(21,7,[`Reproduce`,`Reuse key`,`Verify`][e],e===1?`warm`:``)))+H(`M-112 -38l8 8 19 -26`,`cool`)+K(`place`,H(`M144 19H124L104 41L124 62H144Z`,`sun`)))+G(224,268,`Saved plan`,`cool`)}function Fi(){return K(`beetle`,H(`M-4 -12Q-6 -19 -11 -21M4 -12Q6 -19 11 -21M-16 -6L16 -6M-18 1H18M-15 13L-8 8H8L15 13`)+U(0,-9,7,`solid`)+H(`M0 -9C-17 -9 -18 17 0 17C17 17 16 -9 0 -9Z`,`pollen`)+H(`M0 -9V16`)+B(4,e=>U(e%2?6:-6,e<2?-1:8,2.6,`solid`)))}function Ii(){let e=B(4,e=>V(0,55+e*34,W(-139,-95,278,136,4,`paper`)+H(`M-108 -76h46M-43 -76h135`,`fine`))),t=G(-175,211,`Today`,`name`)+q(`M155 -126Q72 -126 72 -55Q72 0 42 0`)+J(55,-3,155)+V(222,0,e+K(`lift`,W(-118,-243,236,252,3,`sheet`)+Rr(-98,-224,196,20)+G(0,-143,`One key`,`name`)+G(0,-97,`per receipt`,`script`)+pi(-92,-62,181,3)+V(87,-232,Fi(),1.4,68))+W(-144,7,288,195,6,`wood`)+W(-94,48,188,63,4,`sheet`)+G(0,89,`Decisions`)+H(`M-52 142Q0 178 52 142`,`binding`))+G(222,267,`Past sessions`,`cool`),n=V(248,0,B(4,e=>W(-265,-26+e*23,530,191,6,`paper`))+K(`lift`,W(-245,-314,490,397,7,`sheet`)+Rr(-216,-284,432)+H(`M-213 17H213`,`fine dashed`)+V(187,-294,Fi(),1,68))+W(-276,56,552,186,7,`shadow`)+W(-276,45,552,185,6,`wood`)+W(-180,73,360,80,3,`sheet`)+G(0,125,`One key per receipt`,`script`)+H(`M-62 181Q0 222 62 181`,`binding`)+G(0,289,`Past decisions`,`cool`));return K(`diagonal`,t)+K(`straight`,G(-317,246,`Today`,`name`)+q(`M12 113H-37Q-86 113 -86 64V49H-136`)+J(-106,49,180)+n)}var Li={skills:wi,disclosure:Ti,mcp:Ei,permissions:Di,sandbox:Oi,delegates:ki,hooks:ji,engineering:Mi,curation:Ni,plans:Pi,memory:Ii};function Ri(){return K(`duplicate`,Yr(`02`))+K(`single`,Yr(`01`))+K(`micro`,H(`M-42 -16v32M-22 -16v32M22 -16v32M42 -16v32`,`cool`))}function zi(){return G(0,-236,``,`name trigger`)+G(-208,-154,``,`input`)+G(208,-154,``,`check-label cool`)+q(`M-72 0H92`,`out pointed`)+G(8,-30,`Check`,`warm`)+G(208,143,`Delivered`)+G(0,278,``,`stop cool`)+K(`initial`,G(-208,143,``,`work`)+H(`M318 0Q366 0 366 55V147Q366 206 295 206H180`,`cool`)+H(`M-180 206H-310Q-368 206 -368 150V31Q-368 0 -347 0`,`cool return-tip`)+G(0,215,``,`repeat warm`))+K(`changed`,G(-208,143,`Agent run 2/3`)+H(`M318 0Q366 0 366 55V147Q366 206 295 206H198`,`cool return-tip`)+G(0,215,`Count met → review`,`warm`)+V(267,-66,K(`shoot`,H(`M0 0Q12 -30 -11 -57`,`hot`)+H(`M1 -25Q5 -62 50 -62Q48 -26 1 -25Z`,`sun`)+H(`M-4 -40Q-36 -35 -43 -73Q-3 -72 -4 -40Z`,`sun`)+H(`M4 -28L38 -53M-6 -43L-33 -65`,`rim`))))}function Bi(){let e=(e,t)=>q(`M-${e-110} 0H${t-47}c61 0 7 -151 95 -151H-8`,`out`)+q(`M-${e-110} 0H${t-47}c61 0 7 151 95 151H-8`,`out`)+J(t,-83,-76)+J(t,83,76)+G(-e,158,`Agent run`,`name`);return K(`regular`,e(248,-91))+K(`extended`,e(403,-153))}function Vi(){let e=G(47,-248,`Assertion`,`name`)+V(47,143,qr())+G(47,278,`Model judge`,`name`)+G(264,-169,`Delivered`)+G(264,-124,`1 of 1`,`cool`)+G(264,128,`Realistic?`)+G(264,173,`Likely`,`warm`),t=q(`M-297 0C-208 0 -302 -176 -176 -176H200`,`out`)+q(`M-297 0C-208 0 -302 176 -176 176H200`,`out`)+J(-80,-176)+J(-80,176)+G(-424,170,`Agent run`,`name`)+V(274,176,qr())+G(274,310,`Model judge`,`name`)+G(274,-278,`Assertion`,`name`)+G(463,-187,`Delivered`)+G(463,-146,`1 of 1`,`cool`)+G(463,160,`Realistic?`)+G(463,202,`Likely`,`warm`);return K(`diagonal`,e)+K(`straight`,t)}function Hi(){return V(1,3,W(-64,-72,128,146,2,`linen`),1,-9)+W(-61,-75,122,150,4,`sheet`)+pi(-45,-53,90,8)+K(`scan`,W(-71,-8,142,16,1,`teal`)+H(`M-63 0H63`,`rim`))}function Ui(){let e=W(-39,-12,78,24,6,`wash`)+H(`M-25 0H25`,`cool`);return G(47,-248,`Retry test`,`name`)+G(47,278,`Data scan`,`name`)+G(47,10,`Parallel`,`script`)+K(`regular`,q(`M128 -151H231Q300 -151 300 -86V-51`,`second`)+q(`M128 151H231Q300 151 300 86V51`,`second lower`))+K(`extended`,q(`M128 -151H348Q417 -151 417 -86V-51`,`second`)+q(`M128 151H348Q417 151 417 86V51`,`second lower`))+J(208,-151)+J(208,151)+V(47,151,Hi())+K(`join`,V(0,0,W(-72,-81,144,166,4,`linen`),1,-6)+W(-73,-80,146,160,4,`sheet`)+V(0,-58,K(`top-bolt`,e))+V(0,58,K(`bolt`,e))+K(`initial`,W(-65,-33,130,66,8,`teal`)+G(0,12,`2 / 2`,`reverse`)+G(-9,-211,`Join`,`name cool`))+K(`changed`,W(-65,-33,130,66,8,`paper`)+G(0,12,`1 / 2`)+G(-9,-211,`Waiting`,`name`)+G(-85,131,`Held`,`warm`)))}function Wi(){let e=H(`M-17 -5Q-6 -5 0 3Q4 -6 15 -8`,`hot`);return U(-213,-149,69,`pollen`)+H(`M-1700 24V-96L-1010 -139L-900 -88L-694 -175L-587 -122L-436 -182L-226 -49L-95 -99L53 -191L125 -158L267 -85L499 -163L599 -110L811 -142L963 -72L1700 -95V25Z`,`distant`)+H(`M-694 -175L-749 -117L-702 -133L-675 -124L-631 -144ZM53 -191L-18 -138L12 -145L40 -132L74 -147L116 -139L90 -174Z`,`ivory`)+V(302,-159,e)+V(348,-184,e,.72)+V(253,-185,e,.58)}function Gi(){let e=H(`M0 0L-5 -23L-20 -26L-11 -44L-16 -43L-8 -64L-11 -64L2 -100L13 -61L9 -62L17 -40L11 -42L21 -22L5 -23Z`,`pine`)+H(`M0 -4L1 -81M0 -37L-9 -48M0 -52L9 -58`,`vein`),t=V(-29,0,e,.62,-3)+V(-7,-3,e,1)+V(23,0,e,.74,4);return H(`M-1900 0V-85C-710 -105 -712 -202 -414 -85S-155 -174 48 -103S286 -44 414 -112S689 -32 870 -98L1900 -101V0Z`,`hills`)+V(-647,-22,t,1.05)+V(-294,-19,t,.66)+V(-127,-55,t,1.05)+V(112,-4,t,.66)+V(304,-34,t,1.14)+V(514,-27,t,.66)+V(725,-13,t,1.3)+H(`M-1900 -23Q-676 -98 -393 -23C-233 27 -199 -106 -37 -62S158 -5 262 -52S458 -2 626 -51S981 14 1900 -50V43Q756 52 447 37T-292 42T-1900 26Z`,`meadow`)+H(`M-643 -28Q-425 11 -336 2M-298 -1Q-146 -62 -85 -43M123 7Q204 -17 274 -17M463 -3Q564 -17 697 -32`,`vein`)}function Ki(e,t=``){return K(`stream ${t}`,H(e,`water`)+H(e,`flow`)+`<path d="${e}" pathLength="1000" class="carrier"/>`)}function qi(){let e=`M-235 -140C-53 -167 60 -113 235 -140C316 -152 370 -69 365 0C358 93 323 137 235 140C74 146 -101 156 -235 140C-318 130 -372 90 -365 0S-318 -128 -235 -140Z`;return H(e,`island`)+V(0,0,H(e,`contour`),1.14)+V(0,0,H(e,`contour`),.82)+Ki(e,`round`)+J(-117,-148)+J(-117,149,180)+J(365,0,90)+J(-365,0,-90)}function Ji(){return Ki(`M-468 0C-391 48 -312 -23 -234 0S-86 19 0 0`)+J(-351,9,-12)+J(-117,16)+G(-468,182,`2 receipts`,`cool`)+G(-234,182,`1 on retry`)+G(0,182,`Acts I–V`,`warm`)}function Yi(){return K(`straight`,Ki(`M0 0C95 -29 103 36 190 0S310 31 380 0S481 33 570 0`)+J(95,3,12)+J(285,-2,13)+J(475,1,12)+G(0,182,`Patch`,`warm`)+G(190,182,`CI + evals`)+G(380,182,`Canary`,`cool`)+G(570,182,`Duplicates`,`cool`))+K(`diagonal`,Ki(`M0 87C95 87 95 -87 190 -87S285 87 380 87S475 -87 570 -87`)+J(95,0,-60)+J(285,0,60)+J(475,0,-60)+G(0,269,`Patch`,`warm`)+G(190,-242,`CI + evals`)+G(380,269,`Canary`,`cool`)+G(570,-242,`Duplicates`,`cool`))}var Xi=e=>G(0,132,e,`name station`);function Zi(){return H(`M-48 68${B(6,()=>`l8 -7 8 7`)}V-68H-48Z`,`sheet`)+zr(-34,29,68,16)+H(`M-33 -20H33M-33 16H33`,`fine dashed`)+H(`M-33 -41h26`,`cool`)+G(0,7,`1042`)}function Qi(){return V(-29,-6,Zi(),1,-13)+V(23,1,K(`issue`,Zi()),1,8)+Xi(`Signal`)}function $i(){return W(-59,-65,118,130,2,`sheet`)+G(0,28,`1`,`digit`)+Lr(0,-62,4)+Xi(`Intent`)}function ea(){return V(1,1,W(-89,-64,178,128,5,`cloth`),1,4)+W(-86,-65,172,126,3,`sheet`)+Lr(0,-62,-3)+Xi(`Execution`)}function ta(){return V(0,0,Yr(`01`),.92)+V(47,43,U(0,0,24,`teal`)+H(`M-12 0L-4 9L13 -11`,`check`),1,7)+Xi(`Verify`)}function na(){let e=H(`M-27 -6L-13 14L8 10L21 -6L7 -8L0 0Z`,`sheet`)+H(`M-13 14L-10 -14L-2 4Z`,`wash`)+U(10,-4,1.6,`solid`);return V(0,0,W(-71,-55,142,119,3,`sheet`)+B(6,t=>V(t%3*45-42,t<3?1:36,e,.76))+B(2,t=>V(t*45-42,-33,e,.76)),1,-4)+V(42,-49,K(`cohort`,H(`M-50 -10L-32 21L8 12L35 -18L15 -21L0 -4Z`,`pollen`)+H(`M-32 21L-34 -36L-3 2Z`,`wood`)+H(`M35 -18L45 -11L29 -10Z`,`ink`)+U(23,-14,3,`solid`)))+Xi(`Deploy`)}function ra(){return V(1,2,W(-66,-72,132,144,1,`linen`),1,9)+W(-66,-74,132,148,2,`sheet`)+Rr(-56,-58,112,20)+B(5,e=>H(`M-55 ${e*21-34}h110`,`ghost`))+H(`M-55 -29H-31V-9H-12V-29H2V25H52`,`cool`)+U(52,25,5,`teal`)+H(`M-50 54H9`,`fine`)+Xi(`Observe`)}function ia(e){let t=[H(`M-11 12C-2 6 -9 2 -13 -4Q-17 -9 -14 -15C-24 -17 -18 -30 -9 -23L-7 -20C3 -25 13 -19 12 -10L16 -4L12 -3L11 0Q12 5 7 5L3 5Q2 10 8 14Z`,`solid`)+H(`M-12 -14Q-6 -22 4 -18Q-5 -19 -12 -14Z`,`ivory`),H(`M-12 12Q-5 6 -11 -2Q-16 -3 -15 -8Q-20 -12 -15 -15Q-15 -21 -9 -20Q-6 -25 0 -22Q6 -25 9 -20Q16 -20 14 -14L11 -13L12 -9L17 -3L13 -2L12 2Q12 6 8 6L3 6Q3 10 8 14Z`,`solid`)+H(`M-13 -12Q-14 -18 -8 -17Q-5 -22 1 -18Q-5 -19 -7 -15Q-11 -16 -13 -12Z`,`ivory`),H(`M-20 7C-13 1 -22 -18 -5 -22Q11 -26 16 -11L11 -11Q11 -8 16 -4L12 -3Q12 0 11 1Q11 6 6 5L3 5Q2 10 8 14L-11 13L-7 9Q-14 10 -20 7Z`,`solid`)+H(`M5 -19C-9 -18 -8 0 -15 4C-10 -3 -12 -20 5 -19Z`,`ivory`)];return U(1,3,33,`shadow`)+U(0,0,32,`sheet`)+t[e]+H(`M-22 18Q-19 14 -10 10Q-2 15 6 11Q16 12 22 18A28.5 28.5 0 0 1 -22 18Z`,[`pine`,`teal`,`moss`][e])+H(`M-10 10Q-2 15 6 11`,`vein`)}function aa(){return K(`initial`,G(0,13,`People approve changes`,`name`)+H(`M-297 0H-212M212 0H299`,`fine`))+K(`changed`,G(83,11,`People own policy &amp; incidents`,`script cool`))}var oa={skills:[0,136,.51],disclosure:[222,28,.41],mcp:[-244,0,.35],sandbox:[-135,-53,.43],delegates:[-214,0,.41],engineering:[-199,0,.41],curation:[0,151,.47],plans:[-175,0,.56],memory:[-175,0,.56],loops:[-208,0,.36],verification:[-248,0,.34],graph:[-248,0,.34]},sa={upstream:234,downstream:-285,factories:234},ca={context:[115,-169,208,275],caching:[-332,-2,377,115],compaction:[-226,-7,522,106],permissions:[134,74,182,162],engineering:[115,-224,185,182],loops:[80,-105,256,207],graph:[-52,58,198,188],factories:[-318,-50,636,100]},la={prompt:`Instruction → model → text`,context:`Finite token budget`,caching:`Same beginning · different endings`,harness:`One call inside a runtime`,definitions:`An instruction and a tool menu`,tools:`Request → read file → add code to context`,skills:`Standing guidance + a recipe`,disclosure:`Index first · detail later`,mcp:`One protocol for the exchange`,compaction:`Older turns → shorter checkpoint`,permissions:`A prediction is not approval`,sandbox:`Network access blocked`,delegates:`Separate context · short return`,hooks:`Actions tied to events`,engineering:`Shape the environment`,curation:`Select → shorten → supply`,plans:`Read back after restart`,memory:`Retrieve when relevant`,loops:`A bounded outer loop`,verification:`Measured vs. estimated`,graph:`Branch → check → join`,upstream:`Before the first prompt`,downstream:`From patch to production`},X=(e,t)=>`<g id="${e}" class="layer off">${t}</g>`;function ua(e,t){let n={...Li,...Si,loops:zi,verification:Vi,graph:Ui};e.innerHTML=`<defs>
    <marker id="tip" viewBox="0 0 20 20" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" refX="20" refY="10" orient="auto">
      <path d="M0 0L20 10L0 20L5 10Z" class="solid"/>
    </marker>
    <pattern id="weave" width="8" height="9" patternUnits="userSpaceOnUse"><rect width="8" height="9" fill="var(--forest)" stroke="none"/><path d="M2 0V9M0 3H8" stroke="var(--bud)" opacity=".21"/></pattern>
    <pattern id="grain" width="227" height="46" patternUnits="userSpaceOnUse"><rect width="227" height="46" fill="var(--cedar)" stroke="none"/><path d="M0 9C56 5 63 19 139 11S208 10 227 9M38 30Q89 22 114 31T200 29M64 38Q110 31 146 42M120 25q22 -7 36 0q-17 5 -36 0" stroke="var(--bark)" opacity=".22"/></pattern>
    <filter id="contact" x="-22%" y="-22%" width="150%" height="160%" color-interpolation-filters="sRGB">
      <feDropShadow dx="2" dy="7" stdDeviation="7" flood-color="var(--ink)" flood-opacity=".15"/>
    </filter>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="var(--cream)" stroke="none"/><path d="M0 0V8" class="fine"/></pattern>
    </defs>
    <g id="camera" class="layer"><g id="lens"><g id="world" class="layer">
      ${X(`ridge`,Wi())+X(`bank`,Gi())}
      ${X(`circuit`,qi())+X(`upstream`,Ji())+X(`downstream`,Yi())}
      ${X(`signal`,Qi())+X(`spec`,$i())+X(`execution`,ea())}
      ${X(`verify`,ta())+X(`deploy`,na())+X(`observe`,ra())}
      ${X(`control`,aa())+X(`review`,ia(0))+X(`audit`,ia(1))+X(`release`,ia(2))}
      <g id="network" class="layer">
        ${X(`fork`,Bi())}
        <g id="machine" class="layer">
          ${X(`casework`,Gr(!0))+X(`desk`,Wr())+X(`dial`,Vr())+X(`call`,Ur())}
          ${X(`receipt`,`<g>${Hr()}</g>`)+X(`slots`,Kr())+X(`glyph`,Br())}
        </g>
        <g id="inserts">${Object.entries(n).map(([e,t])=>X(`plate-${e}`,t())).join(``)}</g>
        ${X(`lever`,Jr(0,0,`approval`))}
        ${X(`counter`,Ri())}
      </g>
    </g><rect id="handle" rx="16" aria-hidden="true"/></g></g>`;let r=e.closest(`.spread`),i=li(r,e),a=t=>e.querySelector(`#`+t),o=a(`handle`);o.onclick=()=>t.querySelector(`.switch`)?.click();let s=matchMedia(`(prefers-reduced-motion: reduce)`);function c(e,t,n){i.move(a(e),n,Number(t))}function l(n,r){t.innerHTML=`<button class="switch" aria-controls="stage"></button>`;let i=t.firstElementChild;function o(t,s=!1){i.textContent=n[Number(t)],e.classList.toggle(`active`,t);let c=e.dataset.view;a(c===`factories`?`control`:`plate-${c}`).classList.toggle(`engaged`,t),i.onclick=()=>o(!t,!0),r(t,s)}o(!1)}function u(t,n){l(t,t=>e.setAttribute(`aria-label`,n[Number(t)]))}function d(){let n=a(`plate-permissions`);t.innerHTML=`<button class="switch" aria-controls="stage"></button><button class="variant" aria-controls="stage"></button>`;let[r,i]=t.children;function o(t,s){n.classList.toggle(`low`,t),n.classList.toggle(`engaged`,s),a(`lever`).classList.toggle(`engaged`,t||s),r.disabled=t,r.textContent=s?`Reset edit`:`Approve edit`,i.textContent=t?`Try uncertain`:`Try low risk`,r.onclick=()=>o(!1,!s),i.onclick=()=>o(!t,!1);let c=t?`Low risk: policy automatically allows the fixture edit.`:s?`A human approved only this edit.`:`Uncertain risk: policy asks a human to approve the fixture edit.`;e.setAttribute(`aria-label`,`Rules allow reading tests and deny sending mail. Optional auto mode uses a separate model. ${c}`)}o(!1,!1)}function f({patterns:n,story:i}){let s=a(`plate-loops`),c=document.createElement(`div`);c.className=`patterns`,c.setAttribute(`role`,`group`),c.setAttribute(`aria-label`,`Loop type`);let l=n.map((e,t)=>{let n=document.createElement(`button`);return n.textContent=e.name,n.setAttribute(`aria-controls`,`stage story`),n.onclick=()=>u(t),c.append(n),n});function u(u){let d=n[u],f=u===0;o.style.display=f?`inline`:`none`,l.forEach((e,t)=>e.setAttribute(`aria-pressed`,t===u));for(let e of[`trigger`,`input`,`work`,`check`,`repeat`,`stop`])s.querySelector(e===`check`?`.check-label`:`.${e}`).textContent=d[e];let p=d.example||i;r.querySelector(`#story`).textContent=p;let m=document.createElement(f?`button`:`span`);t.contains(c)?c.nextElementSibling.replaceWith(m):t.replaceChildren(c,m),f?(m.className=`switch`,m.setAttribute(`aria-controls`,`stage`),m.onclick=()=>h(!s.classList.contains(`engaged`))):m.textContent=d.caption;function h(t){e.classList.toggle(`active`,t),s.classList.toggle(`engaged`,t),a(`counter`).classList.toggle(`failed`,!t),f&&(m.textContent=t?`Show failed attempt`:`Retry with stable key`);let n=t?`Run two: one delivery. Stop for review.`:`Two deliveries. ${d.repeat}.`;e.setAttribute(`aria-label`,`${d.name}: ${d.trigger}. ${p} ${n} ${d.stop}.`)}h(!1)}u(0)}function p(i){let{camera:s,w:l,h:u,portrait:d}=Zr(r,i),f=i===`factories`,p=d&&f,h=d&&i===`prompt`;e.classList.toggle(`tall`,d);let g=i in sa;g&&a(`plate-graph`).classList.remove(`engaged`);let _=g?`graph`:i,v=i===`prompt`,y=[`context`,`caching`,`compaction`].includes(i),b=v||y,x=_ in oa,S=p?183:140,ee=d?214:414,te=d?216:398,ne=!d&&_===`graph`;e.classList.toggle(`map`,!d),c(`camera`,1,s),c(`lens`,1);let[re,ie,C]=s,w=d||f||!g?1:Math.min(2.35,Math.max(1,(l/C-233)/(i===`upstream`?468:570)));c(`world`,1,g?[sa[i]*w,f?-S:0,1]:void 0);let T=d&&i===`downstream`?87:0;c(`network`,1,g?[0,T,ne?.153:.214]:void 0);let ae=!d&&i===`verification`;c(`fork`,d&&_===`verification`||_===`graph`),c(`counter`,[`loops`,`verification`,`graph`].includes(_),_===`loops`?[208,0,1.36]:ae?[274,-176,1]:[47,-151,1]);let E={...oa,delegates:[-ee,0,.41]};ne&&(E.graph=[-403,0,.34]),ae&&(E.verification=[-424,0,.36]),d||(E.memory=[-317,49,.49]),d||(E.mcp=[-382,0,.43]),c(`machine`,1,E[_]),c(`partner`,1,[ee,0,1]),i===`sandbox`&&a(`lever`).classList.remove(`engaged`),c(`lever`,i===`permissions`||i===`sandbox`,i===`sandbox`?[114,-53,1]:[49,135,1]);let oe=i===`harness`,D=oe?l/(750*C):i===`tools`&&!d?1.4:1,O=oe?(d?.96:.9)*u/(572*C):1,k=Math.min(D,O);c(`casework`,!b,oe?[(l/2-re)/C,(.49*u-ie)/C,1]:void 0);let A=286*(O/k-1);c(`shell`,1,[0,0,D,k]);for(let e of a(`shell`).children)e.style.y=`${Number(e.getAttribute(`y`))-A}px`,e.style.height=`${Number(e.getAttribute(`height`))+2*A}px`;c(`ribbon`,1,[303*D,(-223-A)*k,k]);for(let e=0;e<2;e++)c(`stitch${e}`,1,[-355*D,(e?130:-130)*O,D,k]);c(`desk`,y||x||[`harness`,`definitions`].includes(i),b?void 0:[0,0,.76,x?.76:.65]),c(`dial`,v),c(`call`,v,v?void 0:[0,0,.68]),c(`receipt`,v||i===`context`,h?[-259,-232,1.04]:v?[-438,0,1]:[0,-16,.76]);let j={prompt:[0,0,1],harness:[-176,-38,.57],tools:[-te,0,.61]};c(`slots`,x),c(`glyph`,x||i in j,x?[0,-28,.84]:j[i]||[0,-15,.24]);for(let e in n)c(`plate-${e}`,_===e);let se=i===`upstream`||f,M=i===`downstream`||f,ce=g&&!f,le=ce?sa[i]*w:0,ue=T?.38:ce;c(`ridge`,ue,[-le*.55,0,1]),c(`bank`,ue,[-le*.16,0,1]),c(`execution`,g,[0,T,1]);for(let e of[`upstream`,`downstream`])c(e,i===e,[0,0,w,1]),a(e).style.setProperty(`--unfold`,1/w);if(c(`signal`,se,[-468*w,0,1]),c(`spec`,se,[-234*w,0,1]),c(`verify`,M,f?[0,S*2,1]:[190*w,-T,1]),c(`deploy`,M,f?[-234,S*2,1]:[380*w,T,1]),c(`observe`,M,f?[-468,S*2,1]:[570*w,-T,1]),c(`circuit`,f,[-234,S,1,S/140]),c(`control`,f,[-234,S,1]),f)m(S,e.classList.contains(`active`));else for(let e of[`review`,`audit`,`release`])c(e,!1);let de={...ca,tools:[te-105,-120,205,209],delegates:[ee-167,-126,333,254]},fe=t.querySelector(`.switch`)&&de[i];o.style.display=fe?`inline`:`none`,fe&&[`x`,`y`,`width`,`height`].forEach((e,t)=>o.setAttribute(e,fe[t]))}function m(e,t){c(`review`,!0,t?[-490,e,1]:[-117,7,1]),c(`audit`,!0,t?[-438,e,1]:[131,e,1]),c(`release`,!0,t?[-386,e,1]:[-117,e*2+6,1])}function h(t,n){for(let e of[`circuit`,`review`,`audit`,`release`])a(e).classList.toggle(`engaged`,t);n&&i.regroup([`review`,`audit`,`release`].map(a),()=>m(e.classList.contains(`tall`)?183:140,t)),e.setAttribute(`aria-label`,t?`Dark factory: people oversee policy and incidents across the entire circuit.`:`Light factory: people approve the intent, review the diff and authorize release.`)}let g=r.clientWidth,_=r.clientHeight;new ResizeObserver(()=>{(g!==r.clientWidth||_!==r.clientHeight)&&(g=r.clientWidth,_=r.clientHeight,p(e.dataset.view))}).observe(r),document.fonts.ready.then(()=>p(e.dataset.view));let v;function y(n){v=n;let{id:r,story:o}=n,c=r===`factories`;e.dataset.view=r,e.classList.remove(`active`),r!==`loops`&&a(`counter`).classList.remove(`failed`),e.setAttribute(`aria-label`,`${la[r]||`Approval on the line or supervision of the system`}. ${o}`),c?l([`Light factory · switch to dark`,`Dark factory · switch to light`],h):r===`context`?u([`Add a retry trace`,`Remove the trace`],[`Receipt service code and prompt share a fixed budget with the reply.`,`The trace uses more tokens, leaving less room for the reply.`]):r===`tools`&&!s.matches?(t.innerHTML=`<button class="switch" aria-controls="stage">Follow one read</button>`,t.firstElementChild.onclick=()=>{a(`plate-tools`).classList.add(`replay`),ci(e);for(let e of a(`plate-tools`).getAnimations({subtree:!0}))e instanceof CSSAnimation&&(e.currentTime=0)}):r===`caching`?u([`Edit the prefix`,`Restore matching prefix`],[`The matching rules and receipt service code may be reused. The tail grows.`,`The changed rules break reuse from the edit onward.`]):r===`compaction`?u([`Unfold full trace`,`Compact history`],[`A shorter summary replaces the trace, losing some detail.`,`Repeated traces nearly fill the window.`]):r===`permissions`?d():r===`engineering`?u([`Advance test clock 30 s`,`Reset test clock`],[`One receipt in the fake inbox. The test clock is paused before the timeout.`,`The timeout triggers a retry. Two receipts in the fake inbox expose the duplicate without sending real mail.`]):r===`delegates`?u([`Return summary`,`Repeat search`],[`A delegate searches forty files in a separate context.`,`Only the two sender locations reach the parent. Files remain with the delegate.`]):r===`loops`?f(n):r===`graph`?u([`Hold the data scan`,`Finish the scan`],[`The patch branches into two parallel checks. Both results have arrived for review.`,`Only the retry result has arrived. The join waits for the scan.`]):t.textContent=la[r],p(r),i.finish()}return s.addEventListener(`change`,()=>{e.dataset.view===`tools`&&y(v)}),{begin:i.begin,render:y}}var Z=e=>document.querySelector(e),da=ua(Z(`#stage`),Z(`figcaption`)),Q=Z(`dialog`),fa=e=>z.findIndex(t=>t.id===e),pa=()=>Math.max(0,fa(location.hash.slice(1))),ma=Math.round(innerHeight*.77),$=-1;history.scrollRestoration=`manual`;function ha(e){Q.open&&Q.close(),e=Math.min(z.length-1,Math.max(0,e)),scrollTo(0,ma*e),_a(e)}function ga(e,t,n,r){t.forEach((t,i)=>{let a=document.createElement(`button`);a.innerHTML=n(t,i),a.title=t.term||t.name,a.setAttribute(`aria-label`,a.title),a.onclick=()=>ha(r(t,i)),e.append(a)})}ga(Z(`#altitude`),jr,(e,t)=>`<b>${Ir[t]}</b><span>${e.altitude}</span>`,e=>fa(e.steps[0])),ga(Z(`#ticks`),z,e=>`<i class="${jr[e.act-1].steps[0]===e.id?`start`:``}"></i>`,(e,t)=>t),Z(`#case`).textContent=`1042 / ${Mr}`;function _a(e){if($===e)return;let t=e-$;da.begin(z[$]?.id,z[e].id,t),$=e;let n=z[e];history.replaceState(null,``,`#${n.id}`),Z(`#chapter`).textContent=`Act ${Ir[n.act-1]}  —  ${n.chapter}`,Z(`#chapter`).dataset.short=`Act ${Ir[n.act-1]} / ${n.altitude}`;let r=n.term.split(/(?= & )|(?<=:) /,2),i=document.createElement(`em`);i.textContent=n.term.slice(r[0].length),Z(`h1`).replaceChildren(r[0],i),Z(`h1`).classList.toggle(`long`,n.term.length>19),Z(`#gloss`).textContent=n.gloss,Z(`figcaption`).dataset.plate=Fr(e+1),Z(`#story`).textContent=n.story,Z(`#count`).innerHTML=`${Fr(e+1)} <span>/ ${z.length}</span>`,Z(`#prev`).disabled=!e,Z(`#next`).innerHTML=e===z.length-1?`<span>Restart</span> ↺`:`<span>Next</span> →`;for(let[t,r]of[[`#altitude`,n.act-1],[`#ticks`,e]])Array.from(Z(t).children).forEach((e,t)=>e.setAttribute(`aria-current`,t===r?`step`:`false`));da.render(n)}function va(){document.body.style.height=`${ma*(z.length-1)+innerHeight}px`}va(),ha(pa());var ya=innerWidth;window.addEventListener(`resize`,()=>{let e=ma;ya===innerWidth&&matchMedia(`(pointer: coarse)`).matches||(ma=Math.round(innerHeight*.77)),ya=innerWidth;let t=scrollY/e;va(),ma!==e&&scrollTo(0,t*ma)}),window.addEventListener(`hashchange`,()=>ha(pa())),window.addEventListener(`scroll`,()=>_a(Math.max(0,Math.min(z.length-1,Math.round(scrollY/ma))))),Z(`#home`).onclick=()=>ha(0),Z(`#prev`).onclick=()=>ha($-1),Z(`#next`).onclick=()=>ha(($+1)%z.length),window.addEventListener(`keydown`,e=>{if(Q.open||e.metaKey||e.ctrlKey||e.altKey||e.key===` `&&e.target.matches(`button:focus-visible`))return;let t={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1," ":e.shiftKey?-1:1},n=e.key===`Home`?0:e.key===`End`?z.length-1:$+t[e.key];Number.isFinite(n)&&(e.preventDefault(),ha(n))});function ba(e){let t=document.createElement(`span`);return t.textContent=e,t.innerHTML}function xa(e){Z(`#panel`).innerHTML=e,Q.showModal(),Q.scrollTop=0}Z(`#index`).onclick=()=>{xa(`<h2 id="heading">Index</h2><div class="contents">${jr.map((e,t)=>`<section><h3>${Ir[t]} / ${ba(e.name)}</h3>${e.steps.map(e=>Sa(fa(e))).join(``)}</section>`).join(``)}</div>`)};function Sa(e){return`<button data-step="${e}" aria-current="${e===$?`step`:`false`}"><small>${Fr(e+1)}</small>${ba(z[e].term)}</button>`}Z(`#note`).onclick=()=>{let e=z[$];xa(`<h3>Field note / ${Fr($+1)}</h3><h2 id="heading">${ba(e.term)}</h2><p>${ba(e.nuance)}</p><h3>Related vocabulary</h3><p class="aliases">${ba(e.aliases.join(` · `))}</p>${e.relations.map(e=>`<h3>${ba(e.type.replaceAll(`_`,` `))}</h3>${Sa(fa(e.target))}`).join(``)}`)},Z(`#panel`).onclick=e=>{let t=e.target.closest(`[data-step]`);t&&ha(Number(t.dataset.step))},Z(`#close`).onclick=()=>Q.close(),Q.onclick=e=>{e.target===Q&&Q.close()};