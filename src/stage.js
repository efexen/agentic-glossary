import './plate.css'
import { call, casing, cassette, instrument, receipt, spindle, workbench } from './ink.js'
import { details } from './details.js'
import { bench } from './bench.js'
import * as systems from './systems.js'

// Camera stops in plate space: x, y, scale. A smaller scale reveals more machinery.
const stops = {
  skills:[0,136,.51], disclosure:[222,28,.41], mcp:[-210,0,.43],
  sandbox:[-135,-53,.43], delegates:[-214,0,.41], engineering:[0,0,.55],
  curation:[0,151,.47], plans:[-175,0,.52], memory:[-175,0,.52],
  loops:[-178,0,.35], verification:[-236,0,.30], graph:[-240,0,.29]
}
const lenses = { upstream:[249,-46,.91], downstream:[-293,-36,.72], factories:[-54,0,.475] }
const portrait = matchMedia('(max-aspect-ratio: 9/10)')
const captions = {
  prompt:'Instruction → model → text', context:'Finite token budget', caching:'Same beginning · different endings',
  harness:'One call inside a runtime', definitions:'Rules ≠ enforcement', tools:'Request → run → append → repeat',
  skills:'Standing guidance + a recipe', disclosure:'Index first · detail later', mcp:'One protocol · many connections',
  compaction:'Older turns → shorter checkpoint', permissions:'A prediction is not approval', sandbox:'Network access blocked',
  delegates:'Separate context · short return', hooks:'Actions tied to events', engineering:'Shape the environment',
  curation:'Select → shorten → supply', plans:'Read back after restart', memory:'Retrieve when relevant',
  loops:'Stop on pass or after 3 attempts', verification:'Measured vs. estimated', graph:'Branch → check → join',
  upstream:'Before the first prompt', downstream:'From patch to production'
}
const layer = (name, body) => `<g id="${name}" class="layer off">${body}</g>`
export function createStage(svg, caption) {
  const extras = { ...details, ...bench, loops:systems.loop, verification:systems.checks, graph:systems.graph }
  svg.innerHTML = `<defs>
    <linearGradient id="bevel" x2="0" y2="1"><stop stop-color="var(--sheet)"/><stop offset=".52" stop-color="var(--cream)"/><stop offset="1" stop-color="var(--muted)" stop-opacity=".42"/></linearGradient>
    <linearGradient id="recess" x2="0" y2="1"><stop stop-color="var(--ink)" stop-opacity=".15"/><stop offset=".055" stop-color="var(--cream)"/><stop offset="1" stop-color="var(--paper)"/></linearGradient>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="var(--cream)" stroke="none"/><path d="M0 0V8" class="fine"/></pattern>
    <marker id="head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" class="ink"/></marker>
    </defs>
    <g id="world" class="layer">
      ${layer('left',systems.upstream())+layer('right',systems.downstream())+layer('execution',systems.execution())}
      ${layer('feedback',systems.feedback())+layer('light',systems.oversight(false))+layer('dark',systems.oversight(true))}
      ${layer('folded',systems.downstream(true))+layer('return',systems.foldedFeedback())}
      ${layer('review',systems.foldedOversight(false))+layer('policy',systems.foldedOversight(true))}
      <g id="network" class="layer">
        <g id="machine" class="layer">
          ${layer('casework',casing())+layer('desk',workbench())+layer('dial',instrument())+layer('call',call())}
          ${layer('receipt',`<g>${receipt()}</g>`)+layer('slots',cassette())+layer('glyph',spindle())}
        </g>
        <g id="inserts">${Object.entries(extras).map(([name,draw])=>layer(`plate-${name}`,draw())).join('')}</g>
      </g>
    </g>`
  const find = name => svg.querySelector('#'+name)
  function set(name, alpha, [x,y,s,sy=s]=[0,0,1]) {
    const node = find(name)
    node.classList.toggle('off', !alpha)
    node.style.opacity = Number(alpha)
    node.style.transform = `translate(${x}px,${y}px) scale(${s},${sy})`
  }
  function switcher(labels,change) {
    caption.innerHTML = '<button class="switch"></button>'
    const toggle = caption.firstElementChild
    function render(active) {
      toggle.textContent = labels[Number(active)]
      toggle.setAttribute('aria-pressed',String(active))
      toggle.onclick = () => render(!active)
      change(active)
    }
    render(false)
  }
  return (id, story) => {
    const final = id === 'factories'
    const fold = portrait.matches && final
    svg.setAttribute('viewBox',fold ? '-400 -425 800 850' : '-400 -310 800 620')
    svg.dataset.view = id
    svg.classList.remove('edited','passed','active')
    const factory = id in lenses
    const view = factory ? 'graph' : id
    const first = id === 'prompt'
    const desk = ['context','caching','compaction'].includes(id)
    const bare = first || desk
    const mini = view in stops
    set('world',1,fold ? [224,-182,.79] : lenses[id])
    set('network',1,factory ? [0,0,.278] : undefined)
    set('machine',1,stops[view])
    set('casework',!bare,bare ? [0,0,1.32] : undefined)
    set('desk',desk || mini || ['harness','definitions'].includes(id),bare ? undefined : [0,0,.76,mini ? .76 : .65])
    set('dial',first)
    set('call',first,first ? undefined : [0,0,.68])
    set('receipt',first || id==='context',first ? [-274,0,1] : [0,-16,.76])
    const rotors = { prompt:[0,0,1], harness:[-176,-38,.57], tools:[-216,0,.61] }
    set('slots',mini)
    set('glyph',mini || id in rotors,mini ? [0,-28,.84] : rotors[id] || [0,-15,.24])
    for (const name in extras) set(`plate-${name}`,view === name,view === name ? undefined : [0,14,.94])
    set('execution',factory)
    set('left',factory && id !== 'downstream')
    set('right',!fold && (id === 'downstream' || final))
    set('feedback',final && !fold)
    set('folded',fold)
    set('return',fold)
    for (const name of ['light','dark','review','policy']) set(name,false)
    svg.setAttribute('aria-label',`${captions[id] || 'Approval on the line or supervision of the system'}. ${story}`)
    if (final) {
      switcher(['Light factory · switch to dark','Dark factory · switch to light'],dark => {
        set(fold ? 'review' : 'light',!dark)
        set(fold ? 'policy' : 'dark',dark)
        svg.setAttribute('aria-label',dark ? 'Dark factory: people oversee policy and incidents across the entire circuit.' : 'Light factory: people approve the specification, review the diff and authorize release.')
      })
    } else if (id === 'caching') {
      switcher(['Edit the prefix','Restore matching prefix'],edited => {
        svg.classList.toggle('active',edited)
        svg.setAttribute('aria-label',edited ? 'The changed rules break reuse from the edit onward.' : 'The matching rules and worker code may be reused. The tail grows.')
      })
    } else if (id === 'compaction') {
      switcher(['Unfold full trace','Compact history'],full => {
        svg.classList.toggle('active',full)
        svg.setAttribute('aria-label',full ? 'Repeated traces nearly fill the window.' : 'A shorter summary replaces the trace, losing some detail.')
      })
    } else if (id === 'permissions') {
      switcher(['Approve fixture edit','Reset approval'],approved => {
        svg.classList.toggle('active',approved)
        svg.setAttribute('aria-label',approved ? 'A person approved the fixture edit only. Live mail is still denied.' : 'Code permits reading tests but denies sending mail. A risk estimate sends the fixture edit to a person.')
      })
    } else if (id === 'delegates') {
      switcher(['Return summary','Repeat search'],returned => {
        svg.classList.toggle('active',returned)
        svg.setAttribute('aria-label',returned ? 'Only the two sender locations reach the parent. Files remain with the delegate.' : 'A delegate searches forty files in a separate context.')
      })
    } else if (id === 'loops') {
      switcher(['Retry with a stable key','Show failed attempt'],passed => {
        svg.classList.toggle('passed',passed)
        svg.setAttribute('aria-label',passed ? 'Attempt two: one delivery. The test passes and the loop stops.' : 'Attempt one of three: two deliveries. The test fails.')
      })
    } else caption.textContent = captions[id]
  }
}
