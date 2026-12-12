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

The prompt sits beside the mail worker code. Leave room for the answer.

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

The worker code stays put. A new trace joins the end.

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

The model asks to read the worker. The harness opens the file.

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

Keep customer data out of tests. Offer file reads and a test runner.

## Nuance

A tool definition names an operation and describes its arguments. Stable definitions and instructions can sit early for reuse. Neither constitutes enforcement.
`,a=`---
id: tools
term: Tool calls & the agentic loop
act: 2
altitude: Harness
aliases:
  - function calling
gloss: The model requests an action, the harness runs it and the result feeds the next call.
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

Read the retry handler. Its output shows a fresh key on every attempt.

## Nuance

The harness validates arguments and checks permissions before execution. It appends the result to the next input. The loop can also stop with a reply, error or budget limit.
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

Use the repository’s test layout. Load the recipe for faking a mail timeout.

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
gloss: A shared protocol connects a host to servers offering tools, resources and prompts.
relations:
  - type: uses
    target: tools
  - type: contained_by
    target: harness
visual:
  spatial_role: connector
  metaphor: matched sockets
  camera_move: dock a documentation feed
  avoid: implying trust
---

## In the Running Story

The harness finds the mail provider’s documentation. A retry must reuse the original key.

## Nuance

An MCP client inside the host speaks to a server. Discovery does not establish trust, and returned text is not a new source of authority.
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
gloss: Rules can block an action, a model can flag risk and a person can authorize an exception.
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

Reading tests is allowed. Sending real mail is blocked; a fixture edit needs review.

## Nuance

A separate classifier can misjudge a request. Here a risk flag routes a permitted exception to a person; approval is scoped to that edit and cannot override a hard deny. Enforcement belongs in code.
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
gloss: Design the working environment so the agent has a reliable path to a good result.
relations:
  - type: uses
    target: hooks
  - type: uses
    target: sandbox
visual:
  spatial_role: assembly
  metaphor: fitted jig
  camera_move: lock fixtures around the call
  avoid: more prose
---

## In the Running Story

Supply a fake inbox and a controllable clock. Make the retry reproducible without waiting.

## Nuance

Tool design, scoped permissions, hooks and useful error messages change what actions are possible. A longer prompt alone cannot make time deterministic.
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
gloss: An outer loop runs the agent, checks the change and retries within a budget.
relations:
  - type: uses
    target: harness
  - type: uses
    target: verification
visual:
  spatial_role: outer cycle
  metaphor: ratchet
  camera_move: shrink the whole harness into one run
  avoid: retry forever
---

## In the Running Story

The first patch still sends twice. Feed the failure back for another attempt.

## Nuance

Unlike a tool turn, this loop can start a fresh agent run. Stop on success, a hard error or the attempt limit; escalate unresolved failures.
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
term: "Upstream: signal & specification"
act: 6
altitude: Factory
aliases:
  - issue triage
  - acceptance criteria
gloss: Before execution, someone turns a reported problem into a change with a clear acceptance condition.
relations:
  - type: triggers
    target: graph
  - type: uses
    target: curation
visual:
  spatial_role: origin
  metaphor: source reel
  camera_move: pan left from execution to evidence
  avoid: starting with code
---

## In the Running Story

A buyer reports two receipts for 1042. Support matches the timestamps to a retry.

## Nuance

Triage combines feedback with delivery telemetry. The specification requires one delivery after a lost acknowledgement within the provider’s deduplication window. Attach a redacted trace and the contract.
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

In a light factory, people may sign off on specs, diffs and merges. A dark path can run from signal to observation without per-change approval. Humans still own policy, monitoring, rollback and incidents.
`,te=Symbol.for(`yaml.alias`),ne=Symbol.for(`yaml.document`),C=Symbol.for(`yaml.map`),re=Symbol.for(`yaml.pair`),w=Symbol.for(`yaml.scalar`),T=Symbol.for(`yaml.seq`),E=Symbol.for(`yaml.node.type`),ie=e=>!!e&&typeof e==`object`&&e[E]===te,D=e=>!!e&&typeof e==`object`&&e[E]===ne,ae=e=>!!e&&typeof e==`object`&&e[E]===C,O=e=>!!e&&typeof e==`object`&&e[E]===re,k=e=>!!e&&typeof e==`object`&&e[E]===w,A=e=>!!e&&typeof e==`object`&&e[E]===T;function j(e){if(e&&typeof e==`object`)switch(e[E]){case C:case T:return!0}return!1}function M(e){if(e&&typeof e==`object`)switch(e[E]){case te:case C:case w:case T:return!0}return!1}var oe=e=>(k(e)||j(e))&&!!e.anchor,N=Symbol(`break visit`),se=Symbol(`skip children`),ce=Symbol(`remove node`);function le(e,t){let n=ue(t);D(e)?P(null,e.contents,n,Object.freeze([e]))===ce&&(e.contents=null):P(null,e,n,Object.freeze([]))}le.BREAK=N,le.SKIP=se,le.REMOVE=ce;function P(e,t,n,r){let i=de(e,t,n,r);if(M(i)||O(i))return fe(e,r,i),P(e,i,n,r);if(typeof i!=`symbol`){if(j(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=P(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===N)return N;else i===ce&&(t.items.splice(e,1),--e)}}else if(O(t)){r=Object.freeze(r.concat(t));let e=P(`key`,t.key,n,r);if(e===N)return N;e===ce&&(t.key=null);let i=P(`value`,t.value,n,r);if(i===N)return N;i===ce&&(t.value=null)}}return i}function ue(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function de(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(ae(t))return n.Map?.(e,t,r);if(A(t))return n.Seq?.(e,t,r);if(O(t))return n.Pair?.(e,t,r);if(k(t))return n.Scalar?.(e,t,r);if(ie(t))return n.Alias?.(e,t,r)}function fe(e,t,n){let r=t[t.length-1];if(j(r))r.items[e]=n;else if(O(r))e===`key`?r.key=n:r.value=n;else if(D(r))r.contents=n;else{let e=ie(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var pe={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},me=e=>e.replace(/[!,[\]{}]/g,e=>pe[e]),he=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+me(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&M(e.contents)){let t={};le(e.contents,(e,n)=>{M(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};he.defaultYaml={explicit:!1,version:`1.2`},he.defaultTags={"!!":`tag:yaml.org,2002:`};function ge(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function _e(e){let t=new Set;return le(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function ve(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function ye(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=_e(e);let a=ve(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(k(t.node)||j(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function be(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=be(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=be(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=be(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=be(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function F(e,t,n){if(Array.isArray(e))return e.map((e,t)=>F(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!oe(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var xe=class{constructor(e){Object.defineProperty(this,E,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!D(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=F(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?be(i,{"":o},``,o):o}},Se=class extends xe{constructor(e){super(te),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],le(e,{Node:(e,t)=>{(ie(t)||oe(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));let r;for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if(a||=(F(r,null,t),e.get(r)),a?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=Ce(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(ge(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function Ce(e,t,n){if(ie(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(j(t)){let r=0;for(let i of t.items){let t=Ce(e,i,n);t>r&&(r=t)}return r}if(O(t)){let r=Ce(e,t.key,n),i=Ce(e,t.value,n);return Math.max(r,i)}return 1}var we=e=>!e||typeof e!=`function`&&typeof e!=`object`,I=class extends xe{constructor(e){super(w),this.value=e}toJSON(e,t){return t?.keep?this.value:F(this.value,e,t)}toString(){return String(this.value)}};I.BLOCK_FOLDED=`BLOCK_FOLDED`,I.BLOCK_LITERAL=`BLOCK_LITERAL`,I.PLAIN=`PLAIN`,I.QUOTE_DOUBLE=`QUOTE_DOUBLE`,I.QUOTE_SINGLE=`QUOTE_SINGLE`;var Te=`tag:yaml.org,2002:`;function Ee(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function De(e,t,n){if(D(e)&&(e=e.contents),M(e))return e;if(O(e)){let t=n.schema[C].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e))return c.anchor??(c.anchor=i(e)),new Se(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=Te+t.slice(2));let l=Ee(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new I(e);return c&&(c.node=t),t}l=e instanceof Map?o[C]:Symbol.iterator in Object(e)?o[T]:o[C]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new I(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function Oe(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return De(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var ke=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,Ae=class extends xe{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>M(t)||O(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(ke(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(j(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,Oe(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(j(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&k(i)?i.value:i:j(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!O(t))return!1;let n=t.value;return n==null||e&&k(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return j(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(j(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,Oe(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},je=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function Me(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var Ne=(e,t,n)=>e.endsWith(`
`)?Me(n,t):n.includes(`
`)?`
`+Me(n,t):(e.endsWith(` `)?``:` `)+n,Pe=`flow`,Fe=`block`,Ie=`quoted`;function Le(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=Re(e,h,t.length),h!==-1&&(d=h+c));for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=Re(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`\n${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`\n${t}${e.slice(i+1,a)}`)}return v}function Re(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var ze=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Be=e=>/^(%|---|\.\.\.)/m.test(e);function Ve(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function He(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(Be(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,e+=1,s=e,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:Le(o,a,Ie,ze(t,!1))}function Ue(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return He(e,t);let n=t.indent||(Be(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&\n${n}`)+`'`;return t.implicitKey?r:Le(r,n,Pe,ze(t,!1))}function We(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=He;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?Ue:i&&!t?He:n?Ue:He}return r(e,t)}var Ge;try{Ge=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{Ge=/\n+(?!\n|$)/g}function Ke({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return We(n,r);let l=r.indent||(r.forceBlockIndent||Be(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===I.BLOCK_FOLDED?!1:t===I.BLOCK_LITERAL||!Ve(n,c,l.length);if(!n)return u?`|
`:`>
`;let d,f;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(Ge,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=ze(r,!0);o!==`folded`&&t!==I.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=Le(`${v}${e}${p}`,l,Fe,a);if(!i)return`>${y}\n${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}\n${l}${v}${n}${p}`}function qe(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return We(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?We(a,t):Ke(e,t,n,r);if(!s&&!u&&i!==I.PLAIN&&a.includes(`
`))return Ke(e,t,n,r);if(Be(a)){if(c===``)return t.forceBlockIndent=!0,Ke(e,t,n,r);if(s&&c===l)return We(a,t)}let d=a.replace(/\n+/g,`$&\n${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return We(a,t)}return s?d:Le(d,c,Pe,ze(t,!1))}function Je(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==I.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=I.QUOTE_DOUBLE);let c=e=>{switch(e){case I.BLOCK_FOLDED:case I.BLOCK_LITERAL:return i||a?We(o.value,t):Ke(o,t,n,r);case I.QUOTE_DOUBLE:return He(o.value,t);case I.QUOTE_SINGLE:return Ue(o.value,t);case I.PLAIN:return qe(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if(l=c(r),l===null)throw Error(`Unsupported default string type ${r}`)}return l}function Ye(e,t){let n=Object.assign({blockQuote:!0,commentString:je,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function Xe(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(k(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function Ze(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(k(e)||j(e))&&e.anchor;a&&ge(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function Qe(e,t,n,r){if(O(e))return e.toString(t,n,r);if(ie(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=M(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=Xe(t.doc.schema.tags,a);let o=Ze(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):k(a)?Je(a,t,n,r):a.toString(t,n,r);return o?k(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}\n${t.indent}${s}`:s}function $e({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=M(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(j(e)||!M(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||j(e)||(k(e)?e.type===I.BLOCK_FOLDED||e.type===I.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=Qe(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=Ne(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=Ne(g,n.indent,l(f))),g=`? ${g}\n${s}:`):(g=`${g}:`,f&&(g+=Ne(g,n.indent,l(f))));let _,v,y;M(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,v=null,y=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&k(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&A(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=Qe(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`\n${Me(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`\n${n.indent}`}else if(!p&&j(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`\n${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=Ne(g,n.indent,l(y)):h&&i&&i(),g}function et(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var tt=`<<`,nt={identify:e=>e===tt||typeof e==`symbol`&&e.description===tt,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new I(Symbol(tt)),{addToJSMap:it}),stringify:()=>tt},rt=(e,t)=>(nt.identify(t)||k(t)&&(!t.type||t.type===I.PLAIN)&&nt.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===nt.tag&&e.default);function it(e,t,n){let r=ot(e,n);if(A(r))for(let n of r.items)at(e,t,n);else if(Array.isArray(r))for(let n of r)at(e,t,n);else at(e,t,r)}function at(e,t,n){let r=ot(e,n);if(!ae(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function ot(e,t){return e&&ie(t)?t.resolve(e.doc,e):t}function st(e,t,{key:n,value:r}){if(M(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(rt(e,n))it(e,t,r);else{let i=F(n,``,e);if(t instanceof Map)t.set(i,F(r,i,e));else if(t instanceof Set)t.add(i);else{let a=ct(n,i,e),o=F(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function ct(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(M(e)&&n?.doc){let t=Ye(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),et(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function lt(e,t,n){return new L(De(e,void 0,n),De(t,void 0,n))}var L=class e{constructor(e,t=null){Object.defineProperty(this,E,{value:re}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return M(n)&&(n=n.clone(t)),M(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return st(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?$e(this,e,t,n):JSON.stringify(this)}};function ut(e,t,n){return(t.inFlow??e.flow?ft:dt)(e,t,n)}function dt({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[];for(let e=0;e<t.length;++e){let i=t[e],o=null;if(M(i))!d&&i.spaceBefore&&f.push(``),pt(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(O(i)){let e=M(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),pt(n,f,e.commentBefore,d))}d=!1;let s=Qe(i,u,()=>o=null,()=>d=!0);o&&(s+=Ne(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}let p;if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`\n${c}${t}`:`
`}}return e?(p+=`
`+Me(l(e),c),s&&s()):d&&o&&o(),p}function ft({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(M(i))i.spaceBefore&&d.push(``),pt(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(O(i)){let e=M(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),pt(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=M(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=Qe(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=Ne(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`\n${a}${i}${t}`:`
`;return`${e}\n${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function pt({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=Me(t(r),e);n.push(i.trimStart())}}function mt(e,t){let n=k(t)?t.value:t;for(let r of e)if(O(r)&&(r.key===t||r.key===n||k(r.key)&&r.key.value===n))return r}var R=class extends Ae{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(C,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(lt(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=O(e)?e:!e||typeof e!=`object`||!(`key`in e)?new L(e,e?.value):new L(e.key,e.value);let r=mt(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);k(r.value)&&we(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=mt(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=mt(this.items,e)?.value;return(!t&&k(n)?n.value:n)??void 0}has(e){return!!mt(this.items,e)}set(e,t){this.add(new L(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)st(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!O(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),ut(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},ht={collection:`map`,default:!0,nodeClass:R,tag:`tag:yaml.org,2002:map`,resolve(e,t){return ae(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>R.from(e,t,n)},gt=class extends Ae{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(T,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=_t(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=_t(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&k(r)?r.value:r}has(e){let t=_t(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=_t(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];k(r)&&we(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(F(e,String(r++),t));return n}toString(e,t,n){return e?ut(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(De(a,void 0,n))}}return i}};function _t(e){let t=k(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var vt={collection:`seq`,default:!0,nodeClass:gt,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return A(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>gt.from(e,t,n)},yt={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),Je(e,t,n,r)}},bt={identify:e=>e==null,createNode:()=>new I(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new I(null),stringify:({source:e},t)=>typeof e==`string`&&bt.test.test(e)?e:t.options.nullStr},xt={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new I(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&xt.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function z({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var St={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:z},Ct={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():z(e)}},wt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new I(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:z},Tt=e=>typeof e==`bigint`||Number.isInteger(e),Et=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function Dt(e,t,n){let{value:r}=e;return Tt(r)&&r>=0?n+r.toString(t):z(e)}var Ot={identify:e=>Tt(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>Et(e,2,8,n),stringify:e=>Dt(e,8,`0o`)},kt={identify:Tt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>Et(e,0,10,n),stringify:z},At={identify:e=>Tt(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>Et(e,2,16,n),stringify:e=>Dt(e,16,`0x`)},jt=[ht,vt,yt,bt,xt,Ot,kt,At,St,Ct,wt];function Mt(e){return typeof e==`bigint`||Number.isInteger(e)}var Nt=({value:e})=>JSON.stringify(e),Pt=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:Nt},{identify:e=>e==null,createNode:()=>new I(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:Nt},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:Nt},{identify:Mt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>Mt(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:Nt}],Ft=[ht,vt].concat(Pt,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),It={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if(t??=I.BLOCK_LITERAL,t!==I.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===I.BLOCK_LITERAL?`
`:` `)}return Je({comment:e,type:t,value:s},r,i,a)}};function Lt(e,t){if(A(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!O(r)){if(ae(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new L(new I(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}\n${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}\n${t.comment}`:r.comment}r=e}e.items[n]=O(r)?r:new L(r)}}else t(`Expected a sequence for this tag`);return e}function Rt(e,t,n){let{replacer:r}=n,i=new gt(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(lt(o,s,n))}return i}var zt={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:Lt,createNode:Rt},Bt=class e extends gt{constructor(){super(),this.add=R.prototype.add.bind(this),this.delete=R.prototype.delete.bind(this),this.get=R.prototype.get.bind(this),this.has=R.prototype.has.bind(this),this.set=R.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(O(e)?(r=F(e.key,``,t),i=F(e.value,r,t)):r=F(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=Rt(e,t,n),i=new this;return i.items=r.items,i}};Bt.tag=`tag:yaml.org,2002:omap`;var Vt={collection:`seq`,identify:e=>e instanceof Map,nodeClass:Bt,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=Lt(e,t),r=[];for(let{key:e}of n.items)k(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new Bt,n)},createNode:(e,t,n)=>Bt.from(e,t,n)};function Ht({value:e,source:t},n){return t&&(e?Ut:Wt).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var Ut={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new I(!0),stringify:Ht},Wt={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new I(!1),stringify:Ht},Gt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:z},Kt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():z(e)}},qt={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new I(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:z},Jt=e=>typeof e==`bigint`||Number.isInteger(e);function Yt(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function Xt(e,t,n){let{value:r}=e;if(Jt(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return z(e)}var Zt={identify:Jt,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Yt(e,2,2,n),stringify:e=>Xt(e,2,`0b`)},Qt={identify:Jt,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Yt(e,1,8,n),stringify:e=>Xt(e,8,`0`)},$t={identify:Jt,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Yt(e,0,10,n),stringify:z},en={identify:Jt,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Yt(e,2,16,n),stringify:e=>Xt(e,16,`0x`)},tn=class e extends R{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=O(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new L(e.key,null):new L(e,null),mt(this.items,t.key)||this.items.push(t)}get(e,t){let n=mt(this.items,e);return!t&&O(n)?k(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=mt(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new L(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(lt(e,null,n));return i}};tn.tag=`tag:yaml.org,2002:set`;var nn={collection:`map`,identify:e=>e instanceof Set,nodeClass:tn,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>tn.from(e,t,n),resolve(e,t){if(ae(e)){if(e.hasAllNullValues(!0))return Object.assign(new tn,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function rn(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function an(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return z(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var on={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>rn(e,n),stringify:an},sn={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>rn(e,!1),stringify:an},cn={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(cn.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=rn(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},ln=[ht,vt,yt,bt,Ut,Wt,Zt,Qt,$t,en,Gt,Kt,qt,It,nt,Vt,zt,nn,on,sn,cn],un=new Map([[`core`,jt],[`failsafe`,[ht,vt,yt]],[`json`,Ft],[`yaml11`,ln],[`yaml-1.1`,ln]]),dn={binary:It,bool:xt,float:wt,floatExp:Ct,floatNaN:St,floatTime:sn,int:kt,intHex:At,intOct:Ot,intTime:on,map:ht,merge:nt,null:bt,omap:Vt,pairs:zt,seq:vt,set:nn,timestamp:cn},fn={"tag:yaml.org,2002:binary":It,"tag:yaml.org,2002:merge":nt,"tag:yaml.org,2002:omap":Vt,"tag:yaml.org,2002:pairs":zt,"tag:yaml.org,2002:set":nn,"tag:yaml.org,2002:timestamp":cn};function pn(e,t,n){let r=un.get(t);if(r&&!e)return n&&!r.includes(nt)?r.concat(nt):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(un.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(nt)),i.reduce((e,t)=>{let n=typeof t==`string`?dn[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(dn).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var mn=(e,t)=>e.key<t.key?-1:+(e.key>t.key),hn=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?pn(e,`compat`):e?pn(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?fn:{},this.tags=pn(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,C,{value:ht}),Object.defineProperty(this,w,{value:yt}),Object.defineProperty(this,T,{value:vt}),this.sortMapEntries=typeof a==`function`?a:a===!0?mn:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function gn(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=Ye(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(Me(t,``))}let o=!1,s=null;if(e.contents){if(M(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(Me(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=Qe(e.contents,i,()=>s=null,t);s&&(c+=Ne(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Qe(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(Me(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(Me(a(t),``)))}return n.join(`
`)+`
`}var _n=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,E,{value:ne});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new he({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[E]:{value:ne}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=M(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){vn(this.contents)&&this.contents.add(e)}addIn(e,t){vn(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=_e(this);e.anchor=!t||n.has(t)?ve(t||`a`,n):t}return new Se(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=ye(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=De(e,l,p);return o&&j(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new L(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return vn(this.contents)?this.contents.delete(e):!1}deleteIn(e){return ke(e)?this.contents!=null&&(this.contents=null,!0):vn(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return j(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return ke(e)?!t&&k(this.contents)?this.contents.value:this.contents:j(this.contents)?this.contents.getIn(e,t):void 0}has(e){return j(this.contents)?this.contents.has(e):!1}hasIn(e){return ke(e)?this.contents!==void 0:j(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=Oe(this.schema,[e],t):vn(this.contents)&&this.contents.set(e,t)}setIn(e,t){ke(e)?this.contents=t:this.contents==null?this.contents=Oe(this.schema,Array.from(e),t):vn(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new he({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new he({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new hn(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=F(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?be(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return gn(this,e)}};function vn(e){if(j(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var yn=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},bn=class extends yn{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},xn=class extends yn{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},Sn=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:\n\n${o}\n${s}\n`}};function Cn(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,l=!0,p=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,l=!1,u=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,l=!1,u=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,l=!1,u=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),l=!1,u=!1}let S=e[e.length-1],ee=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:ee,start:x??ee}}function wn(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(wn(t.key)||wn(t.value))return!0}return!1;default:return!0}}function Tn(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&wn(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function En(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||k(e)&&k(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var Dn=`All mapping items must start at the same column`;function On({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??R)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=Cn(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,Dn)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||wn(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,Dn);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&Tn(r.indent,u,i),n.atKey=!1,En(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=Cn(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&Tn(r.indent,f,i),s=c.range[2];let l=new L(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new L(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function kn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??gt)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=Cn(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&Tn(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function An(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var jn=`Block collections are not allowed within flow collections`,Mn=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function Nn({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?R:gt))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,h=Cn(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!h.found){if(!h.anchor&&!h.tag&&!p&&!m){a===0&&h.comma?i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(h.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),h.comment&&(c.comment?c.comment+=`
`+h.comment:c.comment=h.comment),u=h.end;continue}!o&&n.options.strict&&wn(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)h.comma&&i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(h.comma||i(h.start,`MISSING_CHAR`,`Missing , between ${s} items`),h.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];O(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,h.comment=h.comment.substring(e.length+1)}}if(!o&&!p&&!h.found){let r=m?e(n,m,h,i):t(n,h.end,p,null,h,i);c.items.push(r),u=r.range[2],Mn(m)&&i(r.range,`BLOCK_IN_FLOW`,jn)}else{n.atKey=!0;let a=h.end,g=f?e(n,f,h,i):t(n,a,d,null,h,i);Mn(f)&&i(g.range,`BLOCK_IN_FLOW`,jn),n.atKey=!1;let _=Cn(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!h.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}h.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?Mn(m)&&i(v.range,`BLOCK_IN_FLOW`,jn):_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let y=new L(g,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o){let e=c;En(n,e.items,g)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),e.items.push(y)}else{let e=new R(n.schema);e.flow=!0,e.items.push(y);let t=(v??g).range;e.range=[g.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=An(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function Pn(e,t,n,r,i,a){let o=n.type===`block-map`?On(e,t,n,r,a):n.type===`block-seq`?kn(e,t,n,r,a):Nn(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?(o.tag=s.tagName,o):(i&&(o.tag=i),o)}function Fn(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===R.tagName&&s===`map`||o===gt.tagName&&s===`seq`)return Pn(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),Pn(e,t,n,i,o)}let l=Pn(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=M(u)?u:new I(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function In(e,t,n){let r=t.offset,i=Ln(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?I.BLOCK_FOLDED:I.BLOCK_LITERAL,o=t.source?Rn(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===I.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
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
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function Ln({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function Rn(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}function zn(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=I.PLAIN,c=Bn(a,l);break;case`single-quoted-scalar`:s=I.QUOTE_SINGLE,c=Vn(a,l);break;case`double-quoted-scalar`:s=I.QUOTE_DOUBLE,c=Un(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=An(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function Bn(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),Hn(e)}function Vn(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),Hn(e.slice(1,-1)).replace(/''/g,`'`)}function Hn(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let r,i;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function Un(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=Wn(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=Gn[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=Kn(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function Wn(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var Gn={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function Kn(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function qn(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?In(e,t,r):zn(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,l;l=e.options.stringKeys&&e.atKey?e.schema[w]:c?Jn(e.schema,i,c,n,r):t.type===`scalar`?Yn(e,i,t,r):e.schema[w];let u;try{let a=l.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);u=k(a)?a:new I(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),u=new I(i)}return u.range=s,u.source=i,a&&(u.type=a),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function Jn(e,t,n,r,i){if(n===`!`)return e[w];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[w])}function Yn({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[w];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[w];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}function Xn(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}var Zn={composeNode:Qn,composeEmptyNode:$n};function Qn(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=er(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=qn(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=Fn(Zn,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=$n(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!k(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function $n(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=qn(e,{type:`scalar`,offset:Xn(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function er({options:e},{offset:t,source:n,end:r},i){let a=new Se(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=An(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function tr(e,t,{offset:n,start:r,value:i,end:a},o){let s=new _n(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=Cn(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?Qn(c,i,l,o):$n(c,l.end,r,null,l,o);let u=s.contents.range[2],d=An(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function nr(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function rr(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var ir=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=nr(e);r?this.warnings.push(new xn(i,t,n)):this.errors.push(new bn(i,t,n))},this.directives=new he({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=rr(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}\n${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(j(i)&&!i.flow&&i.items.length>0){let e=i.items[0];O(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}\n${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}\n${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:rr(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=nr(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=tr(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new bn(nr(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new bn(nr(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=An(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}\n${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new bn(nr(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new _n(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}},ar=Symbol(`break visit`),or=Symbol(`skip children`),sr=Symbol(`remove item`);function cr(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),lr(Object.freeze([]),e,t)}cr.BREAK=ar,cr.SKIP=or,cr.REMOVE=sr,cr.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},cr.parentCollection=(e,t)=>{let n=cr.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function lr(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=lr(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===ar)return ar;else r===sr&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}function ur(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function B(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var dr=new Set(`0123456789ABCDEFabcdef`),fr=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),pr=new Set(`,[]{}`),mr=new Set(` ,[]{}
\r	`),hr=e=>!e||mr.has(e),gr=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&B(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&B(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!B(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&B(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(hr),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&B(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(hr),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||B(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>B(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(B(r)||e&&pr.has(r))break;t=n}else if(B(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&pr.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&pr.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(hr),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(B(n)||t&&pr.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!B(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(fr.has(t))t=this.buffer[++e];else if(t===`%`&&dr.has(this.buffer[e+1])&&dr.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},_r=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function vr(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function yr(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function br(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function xr(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function Sr(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function Cr(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function wr(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!vr(t.start,`explicit-key-ind`)&&!vr(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,br(t.value)?t.value.end?Cr(t.value.end,t.sep):t.value.end=t.sep:Cr(t.start,t.sep),delete t.sep)}var Tr=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new gr,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=ur(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&wr(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&yr(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:yr(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=Sr(xr(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Cr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(vr(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=Sr(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(vr(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(br(t.key)&&!vr(t.sep,`newline`)){let e=Sr(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):vr(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!vr(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){Cr(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||vr(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=Sr(xr(t));wr(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=Sr(xr(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=Sr(xr(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function Er(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new _r||null,prettyErrors:t}}function Dr(e,t={}){let{lineCounter:n,prettyErrors:r}=Er(t),i=new Tr(n?.addNewLine),a=new ir(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new bn(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(Sn(e,n)),o.warnings.forEach(Sn(e,n))),o}function Or(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=Dr(e,n);if(!i)return null;if(i.warnings.forEach(e=>et(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}var{acts:kr,title:Ar}=Or(`title: One order, one receipt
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
`),jr=Object.assign({"../concepts/01-prompt.md":e,"../concepts/02-context.md":t,"../concepts/03-caching.md":n,"../concepts/04-harness.md":r,"../concepts/05-definitions.md":i,"../concepts/06-tools.md":a,"../concepts/07-skills.md":o,"../concepts/08-disclosure.md":s,"../concepts/09-mcp.md":c,"../concepts/10-compaction.md":l,"../concepts/11-permissions.md":u,"../concepts/12-sandbox.md":d,"../concepts/13-delegates.md":f,"../concepts/14-hooks.md":p,"../concepts/15-engineering.md":m,"../concepts/16-curation.md":h,"../concepts/17-plans.md":g,"../concepts/18-memory.md":_,"../concepts/19-loops.md":v,"../concepts/20-verification.md":y,"../concepts/21-graph.md":b,"../concepts/22-upstream.md":x,"../concepts/23-downstream.md":S,"../concepts/24-factories.md":ee}),Mr=new Map;for(let e of Object.values(jr)){let[,t,n]=e.replaceAll(`\r`,``).split(/^---$/m),r=Or(t),[,i,a]=n.split(/^## (?:In the Running Story|Nuance)$/m);Mr.set(r.id,{...r,story:i.trim(),nuance:a.trim()})}var V=kr.flatMap((e,t)=>e.steps.map(n=>({...Mr.get(n),act:t+1,altitude:e.altitude,chapter:e.name}))),Nr=e=>String(e).padStart(2,`0`),Pr=[`I`,`II`,`III`,`IV`,`V`,`VI`],H=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),U=(e,t,n,r=1,i=0)=>`<g transform="translate(${e} ${t}) rotate(${i}) scale(${r})">${n}</g>`,W=(e,t=``)=>`<path class="${t}" d="${e}"/>`,G=(e,t,n,r=``)=>`<circle cx="${e}" cy="${t}" r="${n}" class="${r}"/>`,K=(e,t,n,r,i=0,a=`paper`)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" class="${a}"/>`,q=(e,t,n,r=``)=>`<text x="${e}" y="${t}" class="${r}">${n}</text>`,J=(e,t)=>`<g class="${e}">${t}</g>`,Fr=(e,t,n=0)=>U(e,t,W(`M-49 -13L-45 -8L-50 0L-47 6L-50 13L48 14L45 6L50 1L47 -5L50 -14Z`,`tape`),1,n),Ir=(e,t,n,r=40)=>U(e,t,W(`M0 0h${n}`,`fine`)+H(r+1,e=>W(`M${e*n/r} 0v${e%5?7:15}`,`fine`))),Lr=(e,t,n,r)=>U(e,t,H(31,e=>K(e*n/31,0,n/31*[.88,.36,.6,.24,.46][e%5],r,0,`solid`)));function Y(e,t=``){return J(`rail ${t}`,W(e,`thread`)+`<path d="${e}" pathLength="1000" class="shuttle"/>`)}function X(e,t,n=0){return U(e,t,W(`M-9 -10L10 0L-10 10L-5 0Z`,`solid`),1,n)}function Rr(e=1){let t=W(`M0 -9Q-53 -62 -7 -134Q53 -95 0 -9Z`,`pine`)+W(`M-7 -134Q53 -95 0 -9Q7 -79 -7 -134Z`,`moss`)+W(`M0 -20Q6 -86 -6 -127M1 -58L-14 -79M2 -78L13 -98`,`vein`),n=W(`M0 -12Q-40 -58 2 -91Q42 -50 0 -12Z`,`bud`)+W(`M2 -91Q42 -50 0 -12L5 -45Z`,`fern`)+W(`M1 -16L3 -76`,`vein`),r=(e,t)=>H(9,n=>U(0,0,e,[1,.92,1.04,.98,.96][n%5],t+n*40));return U(0,0,J(`bloom`,r(t,6)+J(`petals`,r(n,26)))+G(0,0,27,`pine`)+H(11,e=>U(0,0,G(0,-18,2.7,`pollen`),1,e*360/11))+W(`M-10 0Q0 0 0 -13Q0 0 10 0Q0 0 0 13Q0 0 -10 0Z`,`ivory`),e)}function zr(){return W(`M-202 -32C-216 -121 -130 -237 -29 -241M23 -240C144 -232 213 -126 207 -39M204 35C176 175 104 234 11 241M-24 241Q-180 217 -202 39`,`ghost`)+W(`M-220 -50Q-182 -216 -46 -254M188 112Q132 218 65 239`,`ghost dashed`)+q(0,-166,`Inference`,`script warm`)+q(0,193,`Model`,`name`)}function Br(){let e=`M-95 122${H(10,()=>`l9.5 -8 9.5 8`)}V-125H-95Z`;return U(4,8,W(e,`shadow`))+W(e,`sheet`)+W(`M-90 -58H90M-90 59H90`,`dashed fine`)+q(0,-81,`#1042`,`warm`)+q(0,-10,`Lose the ack.`,`script`)+q(0,31,`Test the retry.`,`script`)+Lr(-68,75,136,22)}function Vr(){return J(`straight`,Y(`M-417 0H-113`,`out`)+Y(`M115 0H417`,`out second`)+X(-265,0)+X(265,0)+q(-438,193,`Instruction`,`name`))+J(`diagonal`,Y(`M-205 -192L-88 -82`,`out`)+Y(`M88 82L199 186`,`out second`)+X(-114,-107,44)+X(122,114,44)+q(-259,-33,`Prompt`,`name`))+J(`proof`,U(0,0,K(-94,-110,190,238,2,`shadow`)+K(-96,-116,190,236,2,`linen`),1,7)+W(`M-94 -119L92 -122L94 84L54 121L-93 124Z`,`sheet`)+W(`M94 84L54 121L55 82Z`,`linen`)+Fr(3,-119,4)+J(`print`,q(0,-48,`+ test`,`warm`)+q(0,-7,`+ retry`,`warm`)+q(0,34,`+ assert`,`warm`))+W(`M-62 62H62M-62 78H7`,`fine`)+W(`M19 78h14`,`hot`)+q(0,193,`Text`,`name`))}function Hr(){return U(0,6,K(-366,-261,732,526,5,`linen`),1,-1.3)+W(`M-367 -264Q-84 -259 366 -265L369 259Q71 251 -369 259Z`,`sheet`)+K(-348,-185,696,302,3,`well`)+Ir(-331,138,662)+Fr(-320,-233,-27)+Fr(320,-233,31)}function Ur(e=!1){let t=K(-373,-262,750,548,19,`shadow`)+K(-375,-276,750,553,18,`cloth`)+K(-326,-257,688,518,7,`linen`)+K(-330,-263,688,516,7,`paper`)+K(-336,-267,689,513,6,`sheet`)+K(-362,-263,19,527,2,`seam`),n=H(4,e=>U(0,e*47-69,G(24,0,5,`solid`)+W(`M-21 3Q-4 -3 24 0`,`binding`))),r=W(`M-20 -45H20V44L0 28L-20 44Z`,`pine`)+W(`M-12 -32V29M12 -32V29`,`vein dashed`),i=(t,n,r,i)=>e?`<g id="${t}" class="layer">${i}</g>`:U(n,r,i);return i(`shell`,0,0,t)+i(`ribbon`,303,-223,r)+H(2,e=>i(`stitch${e}`,-355,e?130:-130,n))}function Wr(){return H(2,e=>U(e?191:-191,-28,K(-44,-69,88,139,2,`linen`)+K(-48,-75,88,137,2,`sheet`)+W(`M-32 -44h40M-32 -19h56M-32 2h54M-32 23h33`,`fine`),1,e?8:-7))+H(14,e=>K(-249+e*36,121,29,42,3,e<5?`hatched`:e<9?`pine`:`empty`))}function Gr(){return W(`M0 46Q-55 29 -85 -7Q-79 -38 -53 -44Q-41 -73 0 -66Q37 -74 54 -44Q82 -37 86 -6Q46 33 0 46Z`,`paper`)+H(9,e=>U(0,43,W(`M0 0L-17 -92Q-5 -114 17 -92Z`,e<4?`wash`:e<6?`linen`:`bud`)+W(`M0 0V-90`,`fine`),1,e*14-56))+J(`needle`,W(`M-4 42L51 -35L5 44Z`,`pine`))+G(0,43,8,`wood`)}function Kr(e,t,n=``){return U(e,t,U(0,39,J(`arm ${n}`,K(-12,-87,24,98,4,`wood`)+W(`M-12 -76H12V-55H-12Z`,`teal`))+G(0,0,9,`wash`)))}function qr(e){return U(2,5,K(-80,-55,160,112,3,`linen`),1,4)+W(`M-82 -58H81V-9Q64 0 81 9V56H-82V9Q-63 0 -82 -9Z`,`sheet`)+W(`M-56 -40H56M-56 39H56`,`cool dashed`)+q(0,22,e,`digit cool`)}var Jr={prompt:`opening`,context:`bench`,caching:`edge`,harness:`enclosure`,definitions:`insert`,tools:`route`,skills:`fan`,disclosure:`index`,mcp:`bridge`,compaction:`edge`,permissions:`insert`,sandbox:`boundary`,delegates:`split`,hooks:`bench`,engineering:`still`,curation:`fan`,plans:`bench`,memory:`archive`,loops:`orbit`,verification:`fork`,graph:`map`,upstream:`panorama`,downstream:`panorama`,factories:`circuit`};function Yr(e,t){let n=e.clientWidth,r=e.clientHeight,i=n<r*1.14,a=Jr[t];e.dataset.form=a,e.classList.toggle(`portrait`,i);let o=e.querySelector(`.heading`),s=e.querySelector(`.gloss`),c=e.querySelector(`aside`),l=e.querySelector(`figcaption`),u=Math.min(r*.027,n*.022);function d(e,t,r,i,a=`left`,o=0){Object.assign(e.style,{width:`${n*i}px`,left:`${t*n}px`,top:`${r}px`,textAlign:a,justifyContent:a===`left`?`flex-start`:`center`,transform:`translateY(${-o*100}%)`})}function f(e,t,n,a=`left`,c=.5){d(o,e,t,n,a),d(s,e,t,n,a);let l=i?Math.min(11,r*.014):u,f=o.offsetHeight+l+s.offsetHeight;return o.style.top=`${t-c*f}px`,s.style.top=`${t-c*f+o.offsetHeight+l}px`,f}function p(t,o,s,c,l=800,u=620){let d=Math.min(n*s/l,c/u);return e.style.setProperty(`--light-x`,`${t*100}%`),e.style.setProperty(`--light-y`,`${o/r*100}%`),{camera:[n*t,o,d],w:n,h:r,portrait:i,form:a}}if(i){let e=[`edge`,`fan`,`archive`,`split`,`map`,`fork`].includes(a)||t===`downstream`,n=[`opening`,`enclosure`,`split`,`still`,`orbit`,`circuit`].includes(a),i=a===`enclosure`?.105:n?.025:0,o=r*.028,s=a===`enclosure`?.133*r:o,u=f(i,e?r-o:s,1-2*i,n?`center`:`left`,+!!e),m=[`edge`,`archive`,`map`].includes(a),h=a===`enclosure`?.1:0,g=m?o:r-s-(e?u+o:0);d(c,h,g,1-2*h,`left`,+!m);let _=m?o+c.offsetHeight:e?o/2:s+u,v=m?r-o-u:g-c.offsetHeight;d(l,0,0,1,`center`,.5);let y=l.offsetHeight+o,b=a===`fan`||a===`bridge`,x=v-_-y,S=_+x/2+(b?y:0),ee=a===`opening`?850:a===`circuit`?770:a===`enclosure`?445:590,te=p(.5,S,a===`enclosure`?1.04:1.025,Math.max(96,x-8),780,ee),ne=te.camera[2]*ee/2;return l.style.top=`${b?(_+S-ne)/2:(v+S+ne)/2}px`,te}let m=r<420,h=t===`downstream`;switch(a){case`opening`:return d(o,.02,r*.053,.31),d(s,.713,r*.067,.285),d(c,m?.655:.71,r*.952,m?.345:.29,`left`,1),d(l,.005,r*.885,.3,`center`,.5),p(.5,r*.5,.98,r*(m?.76:.88),1140,595);case`enclosure`:return f(.086,r*.386,.293),d(c,.086,r*.791,.293,`left`,1),d(l,.42,r*.786,.49,`center`,.5),p(.665,r*.47,.525,r*.57,575,375);case`bridge`:return f(.014,r*.06,.59,`left`,0),d(c,.375,r*.9,.287,`left`,1),d(l,.01,r*.935,.32,`center`,.5),p(.5,r*.538,1,r*.865,1130,600);case`route`:return d(o,0,r*.048,.58),d(s,.635,r*.06,.36),d(c,.65,r*.96,.35,`left`,1),d(l,.04,r*.895,.3,`center`,.5),p(.5,r*.515,1,r*.56,1070,455);case`split`:return f(.335,r*.452,.33,`center`),d(c,0,r*.974,.29,`left`,1),d(l,.71,r*.91,.29,`center`,.5),p(.5,r*.452,1,r*.83,1180,580);case`fan`:return f(.01,r*.902,.312,`left`,1),d(c,.71,r*.89,.28,`left`,1),d(l,.3,r*.941,.4,`center`,.5),p(.5,r*.44,.695,r*.77,820,590);case`still`:return f(.005,r*.4,.266),d(c,.748,r*.597,.252,`left`,.5),d(l,.27,r*.925,.46,`center`,.5),p(.505,r*.462,.46,r*.82);case`archive`:case`fork`:{let t=a===`archive`,i=p(.5,r*.5,1,r*.93,1160,684),o=i.camera[2];return e.style.setProperty(`--point`,`${o}px`),f(.5+(t?42:-202)*o/n,r*.5-(t?128:0)*o,412*o/n,`center`),d(c,.01,r*.065,.32),d(l,.005,r*.9,.35,`center`,.5),i}case`map`:return f(.005,r*.036,.356,`left`,0),d(c,.715,r*.946,.285,`left`,1),d(l,.008,r*.85,.3,`center`,.5),p(.5,r*.54,1,r*.88,1120,615);case`panorama`:return d(o,h?.42:0,r*.044,.58,h?`right`:`left`),d(s,h?0:.65,r*.067,.35),d(c,h?0:.7,r*.966,.3,`left`,1),d(l,h?.64:0,r*.914,.36,`center`,.5),p(.5,r*.55,.99,r*.58,h?770:690,455);case`orbit`:return f(.006,r*.13,.3,`left`,0),d(c,.008,r*.84,.28,`left`,1),d(l,.47,r*.936,.45,`center`,.5),p(.66,r*.452,.68,r*.84,862,610);default:{let e=[`edge`,`insert`,`circuit`].includes(a),t=[`edge`,`boundary`].includes(a),n=a===`insert`,i=e?.674:.015,o=e?.31:.69,s=m?.07:n?.16:.105,u=m?.93:n?.84:.895;f(i,r*(t?u:s),.313,`left`,+!!t),d(c,i,r*(t?s:u),.303,`left`,+!t),d(l,o-.305,r*.926,.61,`center`,.5);let h=n?.713:.828;return p(o,r*(n?.48:.45),n?.55:.633,r*h,780,a===`circuit`?550:590)}}}var Xr={context:1160,caching:840,harness:1260,definitions:940,tools:980,skills:960,disclosure:860,mcp:1220,compaction:1090,permissions:800,sandbox:1050,delegates:1240,hooks:1070,engineering:940,curation:880,plans:940,memory:1120,loops:1450,verification:980,graph:1060,upstream:1580,downstream:1550,factories:1480},Zr=`cubic-bezier(.45,0,.18,1)`,Qr=`cubic-bezier(.4,0,.48,1)`,$r=`cubic-bezier(.24,.58,.25,1)`,ei=([e,t,n,r=n])=>`translate(${e}px,${t}px) scale(${n},${r})`,ti=(e,t,n=.5)=>e.map((e,r)=>e+(t[r]-e)*n),ni=`:scope > article > *, :scope > aside, :scope > figure > figcaption`;function ri(e){let t=e.querySelector(`#lens`);for(let e of t.getAnimations())e.cancel();let n=e.classList.contains(`tall`),r=n?50:122,i=n?1.09:1.17,a=[[0,0,0,1],[.25,r,7,i],[.405,0,26,i],[.56,-r,4,i],[.68,-r,-7,i],[.85,17,-23,1.09],[1,0,0,1]];t.animate(a.map(([e,...t],n)=>({offset:e,transform:ei(t),easing:n===1||n===4?Qr:$r})),{duration:4300})}function ii(e,t){let n=matchMedia(`(prefers-reduced-motion: reduce)`),r=new Map,i=new Set,a;function o(e,t,n){let r=e.animate(t,n);i.add(r),r.onfinish=()=>i.delete(r)}function s(){for(let e of i)e.cancel();i.clear(),t.querySelector(`#lens`).getAnimations().forEach(e=>e.cancel()),e.querySelectorAll(`.departing`).forEach(e=>e.remove()),a=null}n.addEventListener(`change`,s);function c(o,c,l){for(let e of i){let t=e.effect.target;if(!r.has(t)||!e.effect.getKeyframes()[0].transform)continue;let n=new DOMMatrix(getComputedStyle(t).transform);r.set(t,[n.e,n.f,n.a,n.d])}let u=i.size>0;if(s(),t.classList.toggle(`skip`,!o||Math.abs(l)!==1),!o||n.matches)return;let d=l<0,f=Math.abs(l)===1?d?o:c:`cut`,p=Xr[f]||410,m=e.clientWidth,h=e.clientHeight,g=[...e.querySelectorAll(ni)],_=g.map(e=>e.getBoundingClientRect());if(!u&&f!==`cut`){let t=document.createElement(`div`);t.inert=!0,t.className=`departing`;for(let e of g){if(e.matches(`figcaption`))continue;let n=e.cloneNode(!0);n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.removeAttribute(`id`),n.style.font=getComputedStyle(e).font,n.querySelector(`h1`)&&(n.querySelector(`h1`).style.fontSize=getComputedStyle(e.querySelector(`h1`)).fontSize),t.append(n)}e.append(t);let n=[`mcp`,`caching`,`downstream`,`memory`].includes(f)?m*.045:0,r=`${d?n:-n}px ${n?0:d?16:-16}px`,i=t.animate([{opacity:1},{opacity:0,translate:r}],{duration:p*.19,easing:`ease-in`,fill:`forwards`});i.onfinish=()=>t.remove()}a={edge:f,back:d,duration:p,w:m,h,old:_},t.style.setProperty(`--flight`,`${p}ms`),t.style.setProperty(`--reveal`,`${p*.34}ms`)}function l(e,t=[0,0,1]){let n=[...t.slice(0,3),t[3]??t[2]],i=r.get(e);if(r.set(e,n),e.style.transform=ei(n),!a||!i)return;let{edge:s,back:c,duration:l,w:u,h:d}=a,f=e.id,[p,m]=c?[n,i]:[i,n],h=ti(p,m),g=(e,t,n=1)=>[h[0]+e,h[1]+t,h[2]*n,h[3]*n],_=[[0,p],[1,m]],v=Zr;if(s!==`cut`){if(f===`camera`&&([`memory`,`sandbox`,`caching`].includes(s)?_=[[0,p],[.5,g(0,d*(s===`memory`?-.13:.054),s===`memory`?1.1:.94)],[1,m]]:s===`loops`?_=[[0,p],[.17,p],[.48,g(-u*.035,0,.74)],[1,m]]:s===`downstream`||s===`factories`?_=[[0,p],[.47,g(0,-.033*d,s===`downstream`?.78:.67)],[1,m]]:s===`compaction`?_=[[0,p],[.41,g(-.12*u,.025*d,1.32)],[1,m]]:(s===`curation`||s===`skills`)&&(_=[[0,p],[.5,g(0,d*.115,.93)],[1,m]])),f===`machine`&&(s===`loops`&&(_=[[0,p],[.2,p],[.68,m],[1,m]]),s===`mcp`&&(_=[[0,p],[.48,g(0,-103,.89)],[1,m]]),s===`hooks`&&(_=[[0,p],[.46,[-80,0,.42,.42]],[1,m]])),s===`context`&&f===`receipt`&&(_=[[0,p],[.47,g(0,-90,1.16)],[1,m]]),s===`verification`&&f===`counter`&&(_=[[0,p],[.48,g(50,-64)],[1,m]]),s===`sandbox`&&f===`lever`&&(_=[[0,p],[.52,g(43,-12,1.38)],[1,m]]),s===`upstream`&&(f===`network`&&(_=[[0,p],[.08,p],[.6,m],[1,m]]),f===`world`&&(_=[[0,p],[.37,p],[1,m]]),f===`ridge`||f===`bank`)){let e=f===`ridge`?155:85;_=[[0,[m[0],e,1,1]],[.37,[m[0],e,1,1]],[1,m]]}if(s===`downstream`&&[`world`,`bank`,`ridge`].includes(f)&&(v=Qr),s===`factories`){let e=[`verify`,`deploy`,`observe`].indexOf(f);if(e>=0){let t=[214+e*94,48+e*162,.88,.88],n=[99-e*213,m[1]-88+e*90,.95,.95];_=[[0,p],[.42,t],[.71,n],[1,m]]}f===`world`&&(_=[[0,p],[.42,g(-65,-56)],[1,m]])}(_.length!==2||ei(p)!==ei(m))&&(_.length>2&&(v=`cubic-bezier(.46,0,.4,1)`),o(e,_.map(([e,t])=>({offset:e,transform:ei(t)})),{duration:l,easing:v,direction:c?`reverse`:`normal`}))}}function u(){if(!a)return;let{edge:n,back:r,duration:i,w:s,h:c,old:l}=a;a=null;let u=r?-1:1;if(n===`cut`)o(t,[{opacity:0},{opacity:1}],{duration:310});else{let e=(e,n)=>{o(t.querySelector(e),[{clipPath:n},{clipPath:`inset(-10%)`}],{duration:i*.71,delay:r?0:i*.17,direction:r?`reverse`:`normal`,fill:`backwards`,easing:Zr})};if(n===`harness`&&e(`#casework`,`inset(5% 9% 5% 60% round 45px)`),n===`caching`&&e(`#plate-caching`,`inset(-10% 99% -10% -10%)`),n===`mcp`&&e(`#plate-mcp`,`inset(-10% -10% -10% 99%)`),n===`graph`&&e(`#plate-graph`,`inset(-10% 89% -10% -10%)`),n===`downstream`||n===`factories`)for(let e of t.querySelectorAll(`.station,#upstream text,#downstream text`))o(e,[{opacity:1},{offset:.19,opacity:0},{offset:.77,opacity:0},{opacity:1}],{duration:i});if(n===`delegates`||n===`hooks`){let e=n===`delegates`,a=t.classList.contains(`tall`)?214:414,s=[[-a,-15,.88],[0,-98,.94],[a,0,1]];o(t.querySelector(`#partner`),s.map(e=>({transform:ei(e)})),{direction:e===r?`reverse`:`normal`,duration:i*.78,delay:e===r?0:i*.17,easing:Zr,fill:`backwards`})}}e.querySelectorAll(ni).forEach((e,a)=>{let d=e.getBoundingClientRect(),f=l[a],p=f.left-d.left+(f.width-d.width)/2,m=f.top-d.top+(f.height-d.height)/2,h=Math.max(1,Math.hypot(p,m)),g=Math.min(h*.19,s*.06,c*.09),_=p/h*g||0,v=m/h*g||u*12,y=n===`memory`&&!r&&!t.classList.contains(`tall`)&&e.closest(`article`),b=y?`0 ${c*.15}px`:[`downstream`,`mcp`].includes(n)?`${u*s*.095}px 0`:`${_}px ${v}px`,x=n===`cut`?.02:[`downstream`,`delegates`,`factories`].includes(n)?.55:.44,S=i*((y?.62:x)+[.1,0,.065,.12][a]);o(e,[{opacity:0,translate:b},{opacity:1,translate:`0 0`}],{duration:Math.min(510,i*.46),delay:S,easing:$r,fill:`backwards`})})}return{begin:c,move:l,finish:u,stop:s}}var ai=(e,t,n,r)=>H(32,n=>K(-330+n*20.7,162,18,31,2,n<t?`hatched`:n<e?`ink`:`empty`))+q(-163,232,n)+q(156,232,r,`cool`),oi=(e,t,n,r,i=`fine`)=>U(e,t,H(r,e=>W(`M${[0,16,16,32,16,0][e%6]} ${e*15}H${n*[1,.76,.94,.69,.88,.56][e%6]}`,i))),si=(e,t,n=0)=>U(e,t,K(-75,-94,150,188,3,`sheet`)+W(`M-56 -69h36`,`hot`)+oi(-56,-41,113,8),1,n);function ci(){return q(0,-215,`Token budget`,`name`)+q(-218,-132,`Worker`)+q(0,-132,`Prompt`,`warm`)+J(`place`,si(-223,-11,-7)+si(-216,-14,3))+J(`initial`,q(218,-132,`Reserved`,`cool`)+K(139,-106,160,188,3,`cool dashed`)+q(219,0,`Reply`,`script cool`))+J(`changed trace`,q(218,-132,`Trace`,`cool`)+U(219,-12,K(-80,-94,160,188,3,`sheet`)+Ir(-65,-72,130,20)+H(6,e=>K(-63,-42+e*20,[54,118,76,54,118,76][e],10,2,e%3==1?`teal`:`hatch`))+W(`M28 -55V78`,`cool dashed`)))+J(`initial`,ai(16,0,`Input`,`Reply space`))+J(`changed`,ai(25,0,`More input`,`Less room`))}function li(){let e=e=>K(-330,-44,660,88,7,`sheet`)+K(-321,-35,353,70,3,`hatched`)+Lr(-292,-22,102,44)+Lr(-157,-22,157,44)+(e?J(`changed`,K(-321,-35,353,70,3,`paper`)+W(`M-302 -19v38m10 -38v38m10 -38v38`,`hot`)+q(-117,9,`Rules edited`,`warm`)):``)+H(e?6:3,e=>J(e>2?`advance token${e}`:``,K(46+e*45,-35,37,70,3,e>2?`sun`:`ink`)));return J(`initial`,q(-147,-215,`Matching prefix`,`name`))+J(`changed`,q(-147,-215,`Changed prefix`,`name`))+q(177,-215,`Tail`,`name warm`)+U(0,-119,e(!1))+U(0,55,e(!0))+W(`M-320 -75V11M32 -75V11`,`cool`)+J(`initial`,q(-144,-23,`May reuse`,`cool`))+J(`changed`,q(-144,-23,`Match lost`,`warm`))+q(177,-23,`Next call ↓`)+J(`initial`,ai(31,17,`Same start`,`+ trace`))+J(`changed`,ai(31,0,`New start`,`+ trace`))}function ui(){let e=K(-323,-35,99,70,4,`hatched`)+Lr(-307,-20,67,40),t=H(24,e=>K(e*21,0,17,70,2,e%6?`stone`:`ink`));return q(0,-215,`Near capacity`,`name`)+U(0,-120,e+U(-214,-35,t))+J(`summary`,W(`M-214 -85V10H-20L284 -85Z`,`wash`)+W(`M-165 -85L-140 10M-28 -85L-96 10M109 -85L-62 10`,`fine`))+U(0,45,e)+U(-214,10,J(`fold`,t))+J(`summary`,K(-214,10,194,70,4,`teal`)+q(-117,54,`Summary`,`reverse`)+q(154,54,`Room to work`,`cool`))+J(`summary`,ai(14,5,`Same start`,`Less detail`))+J(`fold-meter`,ai(31,5,`Same start`,`Full trace`))}function di(){return W(`M-88 65V-61H-26L-13 -47H88V65Z`,`linen`)+J(`extract`,U(3,-8,K(-62,-86,124,137,2,`sheet`)+oi(-45,-65,92,5),1,7))+W(`M-90 -17H-15Q0 5 15 -17H90L84 65H-85Z`,`wash`)+W(`M-76 0L-72 53H72L76 0`,`cool dashed`)+W(`M-24 22h48`,`cool`)}function fi(){return q(0,-204,`Assemble context`,`cool`)+Y(`M-94 -28H158`,`out`)+X(73,-28)+q(-4,-64,`Ask`,`warm`)+U(187,-40,di(),.78)+q(187,66,`Read file`)+q(-176,66,`Model`)+H(20,e=>K(-249+e*25,111,19,22,2,e<7?`hatched`:e<13?`ink`:`empty`))}function pi(){let e=(e,t,n,r)=>U(e,-18,K(-123,-98,246,185,5,`shadow`)+K(-123,-101,246,181,5,`sheet`)+K(-123,-101,246,16,3,`hatched`)+q(0,-34,t,`name`)+W(`M-105 -18H105`,`fine`)+q(0,20,n)+q(0,55,r));return q(0,-200,`Stable input`,`name`)+J(`place`,e(-130,`System`,`No customer`,`data`)+e(130,`Tools`,`read(path)`,`test(name)`))+W(`M-266 109v17h532v-17`,`cool`)+q(0,216,`Guidance, not enforcement`)}function mi(){let e=e=>Y(`M-${e} -66Q-${e} -148 -154 -148H154Q${e} -148 ${e} -87V-50`,`out`)+Y(`M${e+54} 15q56 0 56 52V86q0 62 -62 62H-${e+36}q-62 0 -62 -62V67q0 -52 39 -52`,`second`)+q(-e,115,`01 Think`)+U(e,0,J(`feed`,di()))+q(e,110,`03 Run`);return J(`straight`,e(398))+J(`diagonal`,e(216))+X(94,-148)+X(-94,148,180)+q(0,-190,`02  read(worker)`,`warm`)+J(`return-slip`,K(-105,-46,210,92,3,`sheet`)+W(`M-84 -27H84M-84 27H84`,`dashed fine`)+q(0,9,`key = new()`,`cool`))+J(`loaded`,H(10,e=>K(-99+e*20,64,16,29,2,e<4?`hatch`:e<7?`ink`:`teal`)))+q(0,211,`04  Append result`,`cool`)}var hi={context:ci,caching:li,harness:fi,definitions:pi,tools:mi,compaction:ui};function gi(){return W(`M-9 -15L-6 0h6M6 -13L8 0h6`)+W(`M-19 -21L-45 -43L-31 -19L-12 -13Z`,`ink`)+W(`M-35 -25L7 -33L23 -22L10 -8H-9Z`,`sheet`)+W(`M-35 -25L-3 -12L9 -32Z`,`sun`)+W(`M-20 -23L-2 -19L4 -26`,`rim`)+J(`peek`,W(`M2 -28L10 -46L24 -47L33 -36L17 -19Z`,`sheet`)+W(`M33 -36L44 -31L29 -30Z`,`ink`)+W(`M10 -46L24 -47L12 -33Z`,`sun`)+G(23,-37,2.6,`solid`))}function _i(){let e=(e,t)=>K(-116,-69,232,151,3,`shadow`)+K(-116,-77,232,151,3,`sheet`)+q(0,-14,e,`name`)+W(`M-92 2H92`,`fine`)+q(0,48,t);return Y(`M-195 -62Q-195 -42 -164 -42H-95Q-67 -42 -67 -12`)+Y(`M195 -62Q195 -42 164 -42H95Q67 -42 67 -12`,`out`)+U(-195,-149,e(`Repo guide`,`Test layout`)+K(-116,-77,16,151,2,`cloth`)+G(0,-68,8,`wood`))+U(195,-149,J(`place`,e(`Skill`,`Fake timeout`)+W(`M67 -78v34l12 -9 12 9v-34Z`,`sun`)))+U(-105,-226,J(`perch`,gi()),.78)+q(-195,-259,`Pinned`)+q(195,-259,`On demand`,`warm`)}function vi(){let e=(e,t,n)=>U(-236,e,K(-131,-44,262,89,5,n?`ink`:`paper`)+q(0,10,t,n?`reverse`:``));return q(-236,-191,`Skill index`,`name`)+e(-100,`Seed data`)+e(100,`Clean up`)+e(0,`Timeout`,!0)+Y(`M-105 0Q-45 0 -45 -56V-121Q-45 -156 3 -156H137Q224 -156 224 -91`,`out`)+X(224,-118,90)+U(43,-156,J(`place`,K(-75,-92,150,186,3,`shadow`)+si(0,0)))+q(-236,217,`3 names`)+q(222,217,`1 recipe`,`warm`)}function yi(){let e=(e,t,n)=>U(222,e,K(-82,-43,224,95,14,`shadow`)+K(-82,-48,224,95,14,n?`wash`:`paper`)+K(-99,-31,39,62,7,`ink`)+W(`M-89 -10h14M-89 10h14`,`rim`)+q(34,10,t));return J(`host`,q(-209,190,`Host`,`name`)+q(-209,-161,`Client inside`)+W(`M-107 -151L-64 -109V-53`,`fine`))+J(`sockets`,q(235,-242,`Servers`,`name`)+W(`M32 -74Q32 -155 110 -155M32 74Q32 155 110 155`,`fine dashed`)+e(-155,`Tools`)+e(155,`Data`)+e(0,`Docs`,!0))+J(`straight`,Y(`M304 0H-216`))+J(`diagonal`,Y(`M124 0H-44`))+J(`host`,K(-62,-49,30,98,6,`wood`)+K(-34,-23,32,46,5,`ink`))+J(`sockets`,J(`plug`,K(58,-25,51,50,7,`wood`)+W(`M108 -11H124M108 11H124`,`cool`)+H(4,e=>W(`M${68+9*e} -15v30`,`fine`))))+q(41,68,`MCP`,`cool`)}function bi(){return q(0,-196,`Code rules`,`name`)+q(-216,-138,`Read tests`)+Y(`M-102 -147H157`)+X(138,-147)+Kr(0,-147,`open`)+q(244,-138,`Allow`,`cool`)+q(-216,-19,`Send mail`)+Y(`M-102 -28H-12`)+Kr(0,-28)+q(244,-19,`Deny`)+W(`M-308 37H308`,`fine`)+q(-220,138,`Edit fixture`)+Y(`M-106 130H119`,`out`)+U(0,130,Gr(),.65)+J(`changed`,Y(`M119 130H288`)+X(302,130))+q(0,220,`Risk estimate`,`warm`)+q(235,85,`Human`)+J(`initial`,q(245,143,`Ask`,`cool`))+J(`changed`,q(220,215,`Approved`,`cool`))}function xi(){return K(-366,-266,480,526,60,`boundary`)+K(-349,-249,446,492,46,`cool dashed`)+q(-135,-198,`Sandbox`,`name cool`)+W(`M-135 71v33`,`cool`)+U(-245,157,qr(`01`),.74)+q(-78,163,`Fake inbox`)+W(`M-135 104H-245v8`,`cool`)+Y(`M33 -53H92`,`out`)+W(`M169 -53H213`,`fine dashed`)+U(289,-53,qr(`00`),.93)+q(289,67,`Live mail`,`name`)+q(289,115,`Blocked`,`cool`)}function Si(){let e=Ur()+U(0,0,Hr(),.76)+Wr()+U(0,-28,Rr(.84)),t=e=>Y(`M-${e} -121V-134q0 -61 61 -61H${e-61}q61 0 61 61V-111`,`out`)+X(90,-195)+q(0,-241,`Find senders`,`warm`)+q(-e,169,`Parent`,`name`)+q(e,169,`Delegate`,`name`)+J(`initial`,q(e,222,`40 files`,`cool`))+J(`changed`,Y(`M${e} 187V196q0 41 -51 41H-${e-54}q-54 0 -54 -41V187`)+X(-e,195,-90));return J(`straight`,t(414))+J(`diagonal`,t(214))+`<g id="partner" class="layer">${U(0,0,e,.41)+U(0,-73,K(-106,-19,212,38,4,`sheet`)+H(40,e=>K(-99+5*e,-12,3,24,0,e===11||e===28?`teal`:`solid`)))}</g>`+J(`finding`,K(-97,204,194,65,4,`teal`)+q(0,245,`2 senders`,`reverse`)+U(58,204,`<g transform="scale(-1 1)">${J(`passenger`,gi())}</g>`,.86))}function Ci(){let e=(e,t,n,r)=>U(e,0,q(0,-185,t)+J(`press ${r}`,W(`M-33 -45C17 -95 -66 -101 -34 -141Q0 -168 34 -141C66 -101 -17 -95 33 -45Z`,`wood`)+K(-74,-51,148,31,5,`wood`)+K(-69,-21,138,11,2,`teal`))+U(0,61,K(-82,-18,164,44,2,`sheet`)+W(`M-57 4H57`,`cool dashed`),1,e<0?4:-4)+q(0,166,n,`name`));return Y(`M-314 21H314`)+X(-270,21)+X(0,21)+X(270,21)+e(-161,`After edit`,`Format`,``)+e(161,`Before commit`,`Scan`,`later`)}function wi(){let e=(e,t,n)=>U(e,t,J(`place`,W(`M-65 -53H65L54 9Q0 -5 -54 9Z`,`wash`)+Fr(0,-8,-4)),1,n);return e(0,-155,0)+e(0,165,180)+e(-209,0,-90)+e(209,0,90)+q(0,-244,`Fake inbox`,`name`)+q(0,275,`Fixed clock`,`name`)+q(-317,8,`Hooks`,`cool`)+q(322,8,`Policy`,`cool`)}function Ti(){return q(-262,-250,`Files`)+q(0,-250,`Contract`,`cool`)+q(262,-250,`Traces`)+U(-255,-146,si(-14,0,-12)+si(10,0,4),.73)+U(255,-146,si(15,0,12)+si(-10,0,-4),.73)+U(0,-149,si(0,0),.8)+W(`M-340 -42H-110L-60 0H60L110 -42H340`,`cool`)+J(`sift`,K(-79,-13,158,27,4,`wash`)+Lr(-61,-8,122,17))+q(236,3,`Excerpt`,`cool`)}function Ei(){return Y(`M145 0H42`)+X(56,0,180)+q(-175,211,`New session`,`name`)+U(224,0,K(-144,-196,288,412,9,`shadow`)+K(-144,-205,288,412,9,`sheet`)+H(8,e=>K(-116+e*32,-221,9,39,4,`ink`))+q(0,-125,`One delivery`,`name`)+W(`M-117 -92H117`,`fine`)+H(3,e=>U(0,-36+e*77,K(-118,-17,30,30,2,e?`paper`:`wash`)+q(21,7,[`Reproduce`,`Reuse key`,`Verify`][e],e===1?`warm`:``)))+W(`M-112 -38l8 8 19 -26`,`cool`)+J(`place`,W(`M144 19H124L104 41L124 62H144Z`,`sun`)))+q(224,268,`Saved plan`,`cool`)}function Di(){return J(`beetle`,W(`M-4 -12Q-6 -19 -11 -21M4 -12Q6 -19 11 -21M-16 -6L16 -6M-18 1H18M-15 13L-8 8H8L15 13`)+G(0,-9,7,`solid`)+W(`M0 -9C-17 -9 -18 17 0 17C17 17 16 -9 0 -9Z`,`pollen`)+W(`M0 -9V16`)+H(4,e=>G(e%2?6:-6,e<2?-1:8,2.6,`solid`)))}function Oi(){let e=H(4,e=>U(0,55+e*34,K(-139,-95,278,136,4,`paper`)+W(`M-108 -76h46M-43 -76h135`,`fine`))),t=q(-175,211,`Today`,`name`)+Y(`M155 -126Q72 -126 72 -55Q72 0 42 0`)+X(55,-3,155)+U(222,0,e+J(`lift`,K(-118,-243,236,252,3,`sheet`)+Ir(-98,-224,196,20)+q(0,-143,`One key`,`name`)+q(0,-97,`per receipt`,`script`)+oi(-92,-62,181,3)+U(87,-232,Di(),1.4,68))+K(-144,7,288,195,6,`wood`)+K(-94,48,188,63,4,`sheet`)+q(0,89,`Decisions`)+W(`M-52 142Q0 178 52 142`,`binding`))+q(222,267,`Past sessions`,`cool`),n=U(248,0,H(4,e=>K(-265,-26+e*23,530,191,6,`paper`))+J(`lift`,K(-245,-314,490,397,7,`sheet`)+Ir(-216,-284,432)+W(`M-213 17H213`,`fine dashed`)+U(187,-294,Di(),1,68))+K(-276,56,552,186,7,`shadow`)+K(-276,45,552,185,6,`wood`)+K(-180,73,360,80,3,`sheet`)+q(0,125,`One key per receipt`,`script`)+W(`M-62 181Q0 222 62 181`,`binding`)+q(0,289,`Past decisions`,`cool`));return J(`diagonal`,t)+J(`straight`,q(-317,246,`Today`,`name`)+Y(`M12 113H-37Q-86 113 -86 64V49H-136`)+X(-106,49,180)+n)}var ki={skills:_i,disclosure:vi,mcp:yi,permissions:bi,sandbox:xi,delegates:Si,hooks:Ci,engineering:wi,curation:Ti,plans:Ei,memory:Oi};function Ai(){return J(`duplicate`,qr(`02`))+J(`single`,qr(`01`))+J(`micro`,W(`M-42 -16v32M-22 -16v32M22 -16v32M42 -16v32`,`cool`))}function ji(){return Y(`M-208 -107Q-208 -204 -123 -204H126Q208 -204 208 -119V-65`,`out`)+X(100,-204)+q(0,-250,`Lose the first acknowledgement`)+q(-208,166,`Agent run`,`name`)+q(208,137,`Delivered`,`name`)+J(`initial`,q(16,4,`1 / 3`)+Y(`M320 0Q367 0 367 57V119Q367 223 264 223H-118Q-208 223 -208 184`,`second`)+X(-66,223,180)+q(0,278,`Two receipts · retry`,`warm`))+J(`changed`,q(16,4,`2 / 3`)+W(`M199 178h18v30h-18Z`,`teal`)+q(0,278,`One receipt · stop`,`cool`)+U(263,-83,J(`shoot`,W(`M0 0Q12 -30 -11 -57`,`hot`)+W(`M1 -25Q5 -62 50 -62Q48 -26 1 -25Z`,`sun`)+W(`M-4 -40Q-36 -35 -43 -73Q-3 -72 -4 -40Z`,`sun`)+W(`M4 -28L38 -53M-6 -43L-33 -65`,`rim`))))}function Mi(){let e=(e,t)=>Y(`M-${e-110} 0H${t-47}c61 0 7 -151 95 -151H-8`,`out`)+Y(`M-${e-110} 0H${t-47}c61 0 7 151 95 151H-8`,`out`)+X(t,-83,-76)+X(t,83,76)+q(-e,158,`Agent run`,`name`);return J(`regular`,e(248,-91))+J(`extended`,e(403,-153))}function Ni(){let e=q(47,-248,`Assertion`,`name`)+U(47,143,Gr())+q(47,278,`Model judge`,`name`)+q(264,-169,`Delivered`)+q(264,-124,`1 of 1`,`cool`)+q(264,128,`Realistic?`)+q(264,173,`Likely`,`warm`),t=Y(`M-297 0C-208 0 -302 -176 -176 -176H200`,`out`)+Y(`M-297 0C-208 0 -302 176 -176 176H200`,`out`)+X(-80,-176)+X(-80,176)+q(-424,170,`Agent run`,`name`)+U(274,176,Gr())+q(274,310,`Model judge`,`name`)+q(274,-278,`Assertion`,`name`)+q(463,-187,`Delivered`)+q(463,-146,`1 of 1`,`cool`)+q(463,160,`Realistic?`)+q(463,202,`Likely`,`warm`);return J(`diagonal`,e)+J(`straight`,t)}function Pi(){return U(1,3,K(-64,-72,128,146,2,`linen`),1,-9)+K(-61,-75,122,150,4,`sheet`)+oi(-45,-53,90,8)+J(`scan`,K(-71,-8,142,16,1,`teal`)+W(`M-63 0H63`,`rim`))}function Fi(){let e=K(-39,-12,78,24,6,`wash`)+W(`M-25 0H25`,`cool`);return q(47,-248,`Retry test`,`name`)+q(47,278,`Data scan`,`name`)+q(47,10,`Parallel`,`script`)+J(`regular`,Y(`M128 -151H231Q300 -151 300 -86V-51`,`second`)+Y(`M128 151H231Q300 151 300 86V51`,`second lower`))+J(`extended`,Y(`M128 -151H348Q417 -151 417 -86V-51`,`second`)+Y(`M128 151H348Q417 151 417 86V51`,`second lower`))+X(208,-151)+X(208,151)+U(47,151,Pi())+J(`join`,U(0,0,K(-72,-81,144,166,4,`linen`),1,-6)+K(-73,-80,146,160,4,`sheet`)+U(0,-58,J(`top-bolt`,e))+U(0,58,J(`bolt`,e))+J(`initial`,K(-65,-33,130,66,8,`teal`)+q(0,12,`2 / 2`,`reverse`)+q(-9,-211,`Join`,`name cool`))+J(`changed`,K(-65,-33,130,66,8,`paper`)+q(0,12,`1 / 2`)+q(-9,-211,`Waiting`,`name`)+q(-85,131,`Held`,`warm`)))}function Ii(){let e=W(`M-17 -5Q-6 -5 0 3Q4 -6 15 -8`,`hot`);return G(-213,-149,69,`pollen`)+W(`M-1700 24V-96L-1010 -139L-900 -88L-694 -175L-587 -122L-436 -182L-226 -49L-95 -99L53 -191L125 -158L267 -85L499 -163L599 -110L811 -142L963 -72L1700 -95V25Z`,`distant`)+W(`M-694 -175L-749 -117L-702 -133L-675 -124L-631 -144ZM53 -191L-18 -138L12 -145L40 -132L74 -147L116 -139L90 -174Z`,`ivory`)+U(302,-159,e)+U(348,-184,e,.72)+U(253,-185,e,.58)}function Li(){let e=W(`M0 0L-5 -23L-20 -26L-11 -44L-16 -43L-8 -64L-11 -64L2 -100L13 -61L9 -62L17 -40L11 -42L21 -22L5 -23Z`,`pine`)+W(`M0 -4L1 -81M0 -37L-9 -48M0 -52L9 -58`,`vein`),t=U(-29,0,e,.62,-3)+U(-7,-3,e,1)+U(23,0,e,.74,4);return W(`M-1900 0V-85C-710 -105 -712 -202 -414 -85S-155 -174 48 -103S286 -44 414 -112S689 -32 870 -98L1900 -101V0Z`,`hills`)+U(-647,-22,t,1.05)+U(-294,-19,t,.66)+U(-127,-55,t,1.05)+U(112,-4,t,.66)+U(304,-34,t,1.14)+U(514,-27,t,.66)+U(725,-13,t,1.3)+W(`M-1900 -23Q-676 -98 -393 -23C-233 27 -199 -106 -37 -62S158 -5 262 -52S458 -2 626 -51S981 14 1900 -50V43Q756 52 447 37T-292 42T-1900 26Z`,`meadow`)+W(`M-643 -28Q-425 11 -336 2M-298 -1Q-146 -62 -85 -43M123 7Q204 -17 274 -17M463 -3Q564 -17 697 -32`,`vein`)}function Ri(e,t=``){return J(`stream ${t}`,W(e,`water`)+W(e,`flow`)+`<path d="${e}" pathLength="1000" class="carrier"/>`)}function zi(){let e=`M-235 -140C-53 -167 60 -113 235 -140C316 -152 370 -69 365 0C358 93 323 137 235 140C74 146 -101 156 -235 140C-318 130 -372 90 -365 0S-318 -128 -235 -140Z`;return W(e,`island`)+U(0,0,W(e,`contour`),1.14)+U(0,0,W(e,`contour`),.82)+Ri(e,`round`)+X(-117,-148)+X(-117,149,180)+X(365,0,90)+X(-365,0,-90)}function Bi(){return Ri(`M-468 0C-391 48 -312 -23 -234 0S-86 19 0 0`)+X(-351,9,-12)+X(-117,16)+q(-468,182,`2 receipts`,`cool`)+q(-234,182,`1 on retry`)+q(0,182,`Acts I–V`,`warm`)}function Vi(){return J(`straight`,Ri(`M0 0C95 -29 103 36 190 0S310 31 380 0S481 33 570 0`)+X(95,3,12)+X(285,-2,13)+X(475,1,12)+q(0,182,`Patch`,`warm`)+q(190,182,`CI + evals`)+q(380,182,`Canary`,`cool`)+q(570,182,`Duplicates`,`cool`))+J(`diagonal`,Ri(`M0 87C95 87 95 -87 190 -87S285 87 380 87S475 -87 570 -87`)+X(95,0,-60)+X(285,0,60)+X(475,0,-60)+q(0,269,`Patch`,`warm`)+q(190,-242,`CI + evals`)+q(380,269,`Canary`,`cool`)+q(570,-242,`Duplicates`,`cool`))}var Hi=e=>q(0,132,e,`name station`);function Ui(){return W(`M-48 68${H(6,()=>`l8 -7 8 7`)}V-68H-48Z`,`sheet`)+Lr(-34,29,68,16)+W(`M-33 -20H33M-33 16H33`,`fine dashed`)+W(`M-33 -41h26`,`cool`)+q(0,7,`1042`)}function Wi(){return U(-29,-6,Ui(),1,-13)+U(23,1,J(`issue`,Ui()),1,8)+Hi(`Signal`)}function Gi(){return K(-59,-65,118,130,2,`sheet`)+q(0,28,`1`,`digit`)+Fr(0,-62,4)+Hi(`Spec`)}function Ki(){return U(1,1,K(-89,-64,178,128,5,`cloth`),1,4)+K(-86,-65,172,126,3,`sheet`)+Fr(0,-62,-3)+Hi(`Execution`)}function qi(){return U(0,0,qr(`01`),.92)+U(47,43,G(0,0,24,`teal`)+W(`M-12 0L-4 9L13 -11`,`check`),1,7)+Hi(`Verify`)}function Ji(){let e=W(`M-27 -6L-13 14L8 10L21 -6L7 -8L0 0Z`,`sheet`)+W(`M-13 14L-10 -14L-2 4Z`,`wash`)+G(10,-4,1.6,`solid`);return U(0,0,K(-71,-55,142,119,3,`sheet`)+H(6,t=>U(t%3*45-42,t<3?1:36,e,.76))+H(2,t=>U(t*45-42,-33,e,.76)),1,-4)+U(42,-49,J(`cohort`,W(`M-50 -10L-32 21L8 12L35 -18L15 -21L0 -4Z`,`pollen`)+W(`M-32 21L-34 -36L-3 2Z`,`wood`)+W(`M35 -18L45 -11L29 -10Z`,`ink`)+G(23,-14,3,`solid`)))+Hi(`Deploy`)}function Yi(){return U(1,2,K(-66,-72,132,144,1,`linen`),1,9)+K(-66,-74,132,148,2,`sheet`)+Ir(-56,-58,112,20)+H(5,e=>W(`M-55 ${e*21-34}h110`,`ghost`))+W(`M-55 -29H-31V-9H-12V-29H2V25H52`,`cool`)+G(52,25,5,`teal`)+W(`M-50 54H9`,`fine`)+Hi(`Observe`)}function Xi(e){let t=[G(-14,-13,8,`ink`)+W(`M-16 -2Q-22 -24 1 -23L13 -12Q-8 -15 -12 3Z`,`ink`),W(`M-16 -4Q-19 -27 8 -21L17 -12H-3L-10 1Z`,`ink`)+W(`M0 -8H12V-2H4Z`,`fine`),W(`M-20 7Q-23 -28 5 -20L13 -13Q1 -17 -3 -7L-7 10Z`,`ink`)];return G(1,3,34,`shadow`)+G(0,0,33,`sheet`)+G(0,0,29,`wash`)+W(`M-20 18Q-5 12 -9 0Q-16 -19 -2 -20Q10 -21 10 -10L16 -2L11 0Q12 8 7 7L3 7Q2 12 20 18Q2 37 -20 18Z`,`linen`)+t[e]+W(`M-21 18L-9 10Q0 16 6 11L20 18Q2 38 -21 18Z`,e===1?`teal`:`pine`)}function Zi(){return J(`initial`,q(0,13,`People approve changes`,`name`)+W(`M-297 0H-212M212 0H299`,`fine`))+J(`changed`,q(83,11,`People own policy &amp; incidents`,`script cool`))}var Qi={skills:[0,136,.51],disclosure:[222,28,.41],mcp:[-210,0,.43],sandbox:[-135,-53,.43],delegates:[-214,0,.41],engineering:[0,0,.55],curation:[0,151,.47],plans:[-175,0,.56],memory:[-175,0,.56],loops:[-208,0,.36],verification:[-248,0,.34],graph:[-248,0,.34]},$i={upstream:234,downstream:-285,factories:234},ea={context:[115,-169,208,275],caching:[-332,-2,377,115],compaction:[-226,-7,522,106],permissions:[105,55,195,176],loops:[80,-105,256,207],graph:[-52,58,198,188],factories:[-318,-50,636,100]},ta={prompt:`Instruction → model → text`,context:`Finite token budget`,caching:`Same beginning · different endings`,harness:`One call inside a runtime`,definitions:`Rules ≠ enforcement`,tools:`Request → run → append → repeat`,skills:`Standing guidance + a recipe`,disclosure:`Index first · detail later`,mcp:`One protocol · many connections`,compaction:`Older turns → shorter checkpoint`,permissions:`A prediction is not approval`,sandbox:`Network access blocked`,delegates:`Separate context · short return`,hooks:`Actions tied to events`,engineering:`Shape the environment`,curation:`Select → shorten → supply`,plans:`Read back after restart`,memory:`Retrieve when relevant`,loops:`Stop on pass or after 3 attempts`,verification:`Measured vs. estimated`,graph:`Branch → check → join`,upstream:`Before the first prompt`,downstream:`From patch to production`},Z=(e,t)=>`<g id="${e}" class="layer off">${t}</g>`;function na(e,t){let n={...ki,...hi,loops:ji,verification:Ni,graph:Fi};e.innerHTML=`<defs>
    <pattern id="weave" width="8" height="9" patternUnits="userSpaceOnUse"><rect width="8" height="9" fill="var(--forest)" stroke="none"/><path d="M2 0V9M0 3H8" stroke="var(--bud)" opacity=".21"/></pattern>
    <pattern id="grain" width="227" height="46" patternUnits="userSpaceOnUse"><rect width="227" height="46" fill="var(--cedar)" stroke="none"/><path d="M0 9C56 5 63 19 139 11S208 10 227 9M38 30Q89 22 114 31T200 29M64 38Q110 31 146 42M120 25q22 -7 36 0q-17 5 -36 0" stroke="var(--bark)" opacity=".22"/></pattern>
    <filter id="contact" x="-22%" y="-22%" width="150%" height="160%" color-interpolation-filters="sRGB">
      <feDropShadow dx="2" dy="7" stdDeviation="7" flood-color="var(--ink)" flood-opacity=".15"/>
    </filter>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="var(--cream)" stroke="none"/><path d="M0 0V8" class="fine"/></pattern>
    </defs>
    <g id="camera" class="layer"><g id="lens"><g id="world" class="layer">
      ${Z(`ridge`,Ii())+Z(`bank`,Li())}
      ${Z(`circuit`,zi())+Z(`upstream`,Bi())+Z(`downstream`,Vi())}
      ${Z(`signal`,Wi())+Z(`spec`,Gi())+Z(`execution`,Ki())}
      ${Z(`verify`,qi())+Z(`deploy`,Ji())+Z(`observe`,Yi())}
      ${Z(`control`,Zi())+Z(`review`,Xi(0))+Z(`audit`,Xi(1))+Z(`release`,Xi(2))}
      <g id="network" class="layer">
        ${Z(`fork`,Mi())}
        <g id="machine" class="layer">
          ${Z(`casework`,Ur(!0))+Z(`desk`,Hr())+Z(`dial`,zr())+Z(`call`,Vr())}
          ${Z(`receipt`,`<g>${Br()}</g>`)+Z(`slots`,Wr())+Z(`glyph`,Rr())}
        </g>
        <g id="inserts">${Object.entries(n).map(([e,t])=>Z(`plate-${e}`,t())).join(``)}</g>
        ${Z(`lever`,Kr(0,0,`approval`))}
        ${Z(`counter`,Ai())}
      </g>
    </g><rect id="handle" rx="16" aria-hidden="true"/></g></g>`;let r=e.closest(`.spread`),i=ii(r,e),a=t=>e.querySelector(`#`+t),o=a(`handle`);o.onclick=()=>t.querySelector(`button`)?.click();let s=matchMedia(`(prefers-reduced-motion: reduce)`);function c(e,t,n){let r=a(e);r.classList.toggle(`off`,!t),r.style.opacity=Number(t),i.move(r,n)}function l(n,r){t.innerHTML=`<button class="switch" aria-controls="stage"></button>`;let i=t.firstElementChild;function a(t,o=!1){i.textContent=n[Number(t)],e.classList.toggle(`active`,t),i.onclick=()=>a(!t,!0),r(t,o)}a(!1)}function u(t,n){l(t,t=>e.setAttribute(`aria-label`,n[Number(t)]))}function d(i){let{camera:s,w:l,h:u,portrait:d}=Yr(r,i),p=i===`factories`,m=d&&p,h=d&&i===`prompt`;e.classList.toggle(`tall`,d);let g=i in $i,_=g?`graph`:i,v=i===`prompt`,y=[`context`,`caching`,`compaction`].includes(i),b=v||y||i===`tools`,x=_ in Qi,S=m?183:140,ee=d?214:414,te=d?216:398,ne=!d&&_===`graph`;e.classList.toggle(`map`,ne),c(`camera`,1,s);let[C,re,w]=s,T=d||p||!g?1:Math.min(2.35,Math.max(1,(l/w-233)/(i===`upstream`?468:570)));c(`world`,1,g?[$i[i]*T,p?-S:0,1]:void 0);let E=d&&i===`downstream`?87:0;c(`network`,1,g?[0,E,ne?.153:.214]:void 0);let ie=!d&&i===`verification`;c(`fork`,d&&_===`verification`||_===`graph`),c(`counter`,[`loops`,`verification`,`graph`].includes(_),_===`loops`?[208,0,1.36]:ie?[274,-176,1]:[47,-151,1]);let D={...Qi,delegates:[-ee,0,.41]};ne&&(D.graph=[-403,0,.34]),ie&&(D.verification=[-424,0,.36]),d||(D.memory=[-317,49,.49]),d||(D.mcp=[-382,0,.43]),c(`machine`,1,D[_]),c(`partner`,1,[ee,0,1]),c(`lever`,i===`permissions`||i===`sandbox`,i===`sandbox`?[114,-53,1]:[153,130,1]);let ae=i===`harness`,O=ae?l/(750*w):1,k=ae?(d?.96:.9)*u/(572*w):1,A=Math.min(O,k);c(`casework`,!b,ae?[(l/2-C)/w,(.49*u-re)/w,1]:void 0);let j=286*(k/A-1);c(`shell`,1,[0,0,O,A]);for(let e of a(`shell`).children)e.style.y=`${Number(e.getAttribute(`y`))-j}px`,e.style.height=`${Number(e.getAttribute(`height`))+2*j}px`;c(`ribbon`,1,[303*O,(-223-j)*A,A]);for(let e=0;e<2;e++)c(`stitch${e}`,1,[-355*O,(e?130:-130)*k,O,A]);c(`desk`,y||x||[`harness`,`definitions`].includes(i),b?void 0:[0,0,.76,x?.76:.65]),c(`dial`,v),c(`call`,v,v?void 0:[0,0,.68]),c(`receipt`,v||i===`context`,h?[-259,-232,1.04]:v?[-438,0,1]:[0,-16,.76]);let M={prompt:[0,0,1],harness:[-176,-38,.57],tools:[-te,0,.61]};c(`slots`,x),c(`glyph`,x||i in M,x?[0,-28,.84]:M[i]||[0,-15,.24]);for(let e in n)c(`plate-${e}`,_===e);let oe=i===`upstream`||p,N=i===`downstream`||p,se=g&&!p,ce=se?$i[i]*T:0;c(`ridge`,se,[-ce*.55,0,1]),c(`bank`,se,[-ce*.16,0,1]),c(`execution`,g,[0,E,1]);for(let e of[`upstream`,`downstream`])c(e,i===e,[0,0,T,1]),a(e).style.setProperty(`--unfold`,1/T);if(c(`signal`,oe,[-468*T,0,1]),c(`spec`,oe,[-234*T,0,1]),c(`verify`,N,p?[0,S*2,1]:[190*T,-E,1]),c(`deploy`,N,p?[-234,S*2,1]:[380*T,E,1]),c(`observe`,N,p?[-468,S*2,1]:[570*T,-E,1]),c(`circuit`,p,[-234,S,1,S/140]),c(`control`,p,[-234,S,1]),p)f(S,e.classList.contains(`active`));else for(let e of[`review`,`audit`,`release`])c(e,!1);let le={...ea,tools:[te-105,-120,205,209],delegates:[ee-167,-126,333,254]},P=t.firstElementChild&&le[i];o.style.display=P?`inline`:`none`,P&&[`x`,`y`,`width`,`height`].forEach((e,t)=>o.setAttribute(e,P[t]))}function f(e,t){c(`review`,!0,t?[-490,e,1]:[-117,7,1]),c(`audit`,!0,t?[-438,e,1]:[131,e,1]),c(`release`,!0,t?[-386,e,1]:[-117,e*2+6,1])}function p(t,n){if(n){let n=[`review`,`audit`,`release`].map(a),r=n.map(e=>getComputedStyle(e).transform);f(e.classList.contains(`tall`)?183:140,t),s.matches||n.forEach((e,t)=>e.animate([{transform:r[t]},{transform:e.style.transform}],{duration:880,delay:t*68,fill:`backwards`,easing:`cubic-bezier(.55,0,.15,1)`}))}e.setAttribute(`aria-label`,t?`Dark factory: people oversee policy and incidents across the entire circuit.`:`Light factory: people approve the specification, review the diff and authorize release.`)}let m=r.clientWidth,h=r.clientHeight;new ResizeObserver(()=>{(m!==r.clientWidth||h!==r.clientHeight)&&(m=r.clientWidth,h=r.clientHeight,i.stop(),e.classList.add(`skip`),d(e.dataset.view))}).observe(r),document.fonts.ready.then(()=>d(e.dataset.view));let g;function _(n,r){g=r;let o=n===`factories`,c=e.dataset.view;e.classList.toggle(`folding`,c===`downstream`&&o||c===`factories`&&n===`downstream`),e.dataset.view=n,e.classList.remove(`active`),e.setAttribute(`aria-label`,`${ta[n]||`Approval on the line or supervision of the system`}. ${r}`),o?l([`Light factory · switch to dark`,`Dark factory · switch to light`],p):n===`context`?u([`Add a retry trace`,`Remove the trace`],[`Worker code and prompt share a fixed budget with the reply.`,`The trace uses more tokens, leaving less room for the reply.`]):n===`tools`&&!s.matches?(t.innerHTML=`<button class="switch" aria-controls="stage">Replay one turn</button>`,t.firstElementChild.onclick=()=>{ri(e);for(let e of[a(`glyph`),a(`plate-tools`)])for(let t of e.getAnimations({subtree:!0}))t instanceof CSSAnimation&&(t.currentTime=0)}):n===`caching`?u([`Edit the prefix`,`Restore matching prefix`],[`The matching rules and worker code may be reused. The tail grows.`,`The changed rules break reuse from the edit onward.`]):n===`compaction`?u([`Unfold full trace`,`Compact history`],[`A shorter summary replaces the trace, losing some detail.`,`Repeated traces nearly fill the window.`]):n===`permissions`?u([`Approve fixture edit`,`Reset approval`],[`Code permits reading tests but denies sending mail. A risk estimate sends the fixture edit to a person.`,`A person approved the fixture edit only. Live mail is still denied.`]):n===`delegates`?u([`Return summary`,`Repeat search`],[`A delegate searches forty files in a separate context.`,`Only the two sender locations reach the parent. Files remain with the delegate.`]):n===`loops`?u([`Retry with a stable key`,`Show failed attempt`],[`Attempt one of three: two deliveries. The test fails.`,`Attempt two: one delivery. The test passes and the loop stops.`]):n===`graph`?u([`Hold the data scan`,`Finish the scan`],[`The patch branches into two parallel checks. Both results have arrived for review.`,`Only the retry result has arrived. The join waits for the scan.`]):t.textContent=ta[n],d(n),i.finish(),n===`tools`&&!s.matches&&ri(e)}return s.addEventListener(`change`,()=>{e.dataset.view===`tools`&&_(`tools`,g)}),{begin:i.begin,render:_}}var Q=e=>document.querySelector(e),ra=na(Q(`#stage`),Q(`figcaption`)),ia=Q(`dialog`),aa=e=>V.findIndex(t=>t.id===e),oa=()=>Math.max(0,aa(location.hash.slice(1))),sa=Math.round(innerHeight*.77),$=-1;history.scrollRestoration=`manual`;function ca(e){ia.open&&ia.close(),e=Math.min(V.length-1,Math.max(0,e)),scrollTo(0,sa*e),ua(e)}function la(e,t,n,r){t.forEach((t,i)=>{let a=document.createElement(`button`);a.innerHTML=n(t,i),a.title=t.term||t.name,a.setAttribute(`aria-label`,a.title),a.onclick=()=>ca(r(t,i)),e.append(a)})}la(Q(`#altitude`),kr,(e,t)=>`<b>${Pr[t]}</b><span>${e.altitude}</span>`,e=>aa(e.steps[0])),la(Q(`#ticks`),V,e=>`<i class="${kr[e.act-1].steps[0]===e.id?`start`:``}"></i>`,(e,t)=>t),Q(`#case`).textContent=`1042 / ${Ar}`;function ua(e){if($===e)return;let t=e-$;ra.begin(V[$]?.id,V[e].id,t),$=e;let n=V[e];history.replaceState(null,``,`#${n.id}`),Q(`#chapter`).textContent=`Act ${Pr[n.act-1]}  —  ${n.chapter}`,Q(`#chapter`).dataset.short=`Act ${Pr[n.act-1]} / ${n.altitude}`;let r=n.term.split(/(?= & )|(?<=:) /,2),i=document.createElement(`em`);i.textContent=n.term.slice(r[0].length),Q(`h1`).replaceChildren(r[0],i),Q(`h1`).classList.toggle(`long`,n.term.length>19),Q(`#gloss`).textContent=n.gloss,Q(`figcaption`).dataset.plate=Nr(e+1),Q(`#story`).textContent=n.story,Q(`#count`).innerHTML=`${Nr(e+1)} <span>/ ${V.length}</span>`,Q(`#prev`).disabled=!e,Q(`#next`).innerHTML=e===V.length-1?`<span>Restart</span> ↺`:`<span>Next</span> →`;for(let[t,r]of[[`#altitude`,n.act-1],[`#ticks`,e]])Array.from(Q(t).children).forEach((e,t)=>e.setAttribute(`aria-current`,t===r?`step`:`false`));ra.render(n.id,n.story)}function da(){document.body.style.height=`${sa*(V.length-1)+innerHeight}px`}da(),ca(oa());var fa=innerWidth;window.addEventListener(`resize`,()=>{let e=sa;fa===innerWidth&&matchMedia(`(pointer: coarse)`).matches||(sa=Math.round(innerHeight*.77)),fa=innerWidth;let t=scrollY/e;da(),sa!==e&&scrollTo(0,t*sa)}),window.addEventListener(`hashchange`,()=>ca(oa())),window.addEventListener(`scroll`,()=>ua(Math.max(0,Math.min(V.length-1,Math.round(scrollY/sa))))),Q(`#home`).onclick=()=>ca(0),Q(`#prev`).onclick=()=>ca($-1),Q(`#next`).onclick=()=>ca(($+1)%V.length),window.addEventListener(`keydown`,e=>{if(ia.open||e.metaKey||e.ctrlKey||e.altKey||e.key===` `&&e.target.matches(`button:focus-visible`))return;let t={ArrowLeft:-1,ArrowUp:-1,PageUp:-1,ArrowRight:1,ArrowDown:1,PageDown:1," ":e.shiftKey?-1:1},n=e.key===`Home`?0:e.key===`End`?V.length-1:$+t[e.key];Number.isFinite(n)&&(e.preventDefault(),ca(n))});function pa(e){let t=document.createElement(`span`);return t.textContent=e,t.innerHTML}function ma(e){Q(`#panel`).innerHTML=e,ia.showModal(),ia.scrollTop=0}Q(`#index`).onclick=()=>{ma(`<h2 id="heading">Index</h2><div class="contents">${kr.map((e,t)=>`<section><h3>${Pr[t]} / ${pa(e.name)}</h3>${e.steps.map(e=>ha(aa(e))).join(``)}</section>`).join(``)}</div>`)};function ha(e){return`<button data-step="${e}" aria-current="${e===$?`step`:`false`}"><small>${Nr(e+1)}</small>${pa(V[e].term)}</button>`}Q(`#note`).onclick=()=>{let e=V[$];ma(`<h3>Field note / ${Nr($+1)}</h3><h2 id="heading">${pa(e.term)}</h2><p>${pa(e.nuance)}</p><h3>Related vocabulary</h3><p class="aliases">${pa(e.aliases.join(` · `))}</p>${e.relations.map(e=>`<h3>${pa(e.type.replaceAll(`_`,` `))}</h3>${ha(aa(e.target))}`).join(``)}`)},Q(`#panel`).onclick=e=>{let t=e.target.closest(`[data-step]`);t&&ca(Number(t.dataset.step))},Q(`#close`).onclick=()=>ia.close(),ia.onclick=e=>{e.target===ia&&ia.close()};