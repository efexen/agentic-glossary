import './plate.css'
import { call, casing, instrument, receipt, spindle, workbench } from './ink.js'
import { details } from './details.js'
import * as systems from './systems.js'

// Camera stops in plate space: x, y, scale. A smaller scale reveals more machinery.
const stops = {
  skills:[0,106,.58], disclosure:[245,0,.36], mcp:[-221,0,.37],
  sandbox:[-96,-29,.47], delegates:[-218,0,.39], engineering:[0,0,.56],
  curation:[0,150,.49], plans:[-185,0,.49], memory:[-192,0,.48],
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
  const extras = { ...details, loops:systems.loop, verification:systems.checks, graph:systems.graph }
  svg.innerHTML = `<defs>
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
          ${layer('receipt',`<g>${receipt()}</g>`)+layer('glyph',spindle(1.15))}
        </g>
        <g id="inserts">${Object.entries(extras).map(([name,draw])=>layer(`plate-${name}`,draw())).join('')}</g>
      </g>
    </g>`
  const find = name => svg.querySelector('#'+name)
  function set(name, alpha, [x,y,s]=[0,0,1]) {
    const node = find(name)
    node.classList.toggle('off', !alpha)
    node.style.opacity = Number(alpha)
    node.style.transform = `translate(${x}px,${y}px) scale(${s})`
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
    svg.classList.remove('edited','passed')
    const factory = id in lenses
    const view = factory ? 'graph' : id
    const first = id === 'prompt'
    const desk = ['context','caching','compaction'].includes(id)
    const bare = first || desk
    const dim = ['tools','permissions','hooks'].includes(id)
    const hidden = ['context','caching','definitions','compaction'].includes(id) || dim
    const mini = view in stops
    set('world',1,fold ? [224,-182,.79] : lenses[id])
    set('network',1,factory ? [0,0,.278] : undefined)
    set('machine',dim ? .12 : 1,stops[view])
    set('casework',!bare,bare ? [0,0,1.32] : undefined)
    set('desk',first ? 0 : mini ? .47 : 1, bare ? [0,0,1] : [0,0,.76])
    set('dial',first)
    set('call',!hidden && !mini,first ? [0,0,1] : bare ? [0,0,.78] : [0,0,.535])
    set('receipt',(!hidden && !mini) || id==='context',first ? [-277,0,1] : bare ? [0,6,.70] : [-148,0,.535])
    set('glyph',mini)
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
        svg.classList.toggle('edited',edited)
        svg.setAttribute('aria-label',edited ? 'The changed rules break reuse from the edit onward.' : 'The matching rules and worker code may be reused. The tail grows.')
      })
    } else if (id === 'loops') {
      switcher(['Retry with a stable key','Show failed attempt'],passed => {
        svg.classList.toggle('passed',passed)
        svg.setAttribute('aria-label',passed ? 'Attempt two: one delivery. The test passes and the loop stops.' : 'Attempt one of three: two deliveries. The test fails.')
      })
    } else caption.textContent = captions[id]
  }
}
