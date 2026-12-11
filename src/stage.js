import './plate.css'
import { call, casing, instrument, workbench } from './ink.js'
import { details } from './details.js'
import * as systems from './systems.js'

// Camera stops in plate space: x, y, scale. A smaller scale reveals more machinery.
const stops = {
  skills:[0,106,.58], disclosure:[245,0,.36], mcp:[-221,0,.37],
  sandbox:[-96,-29,.47], delegates:[-218,0,.39], engineering:[0,0,.56],
  curation:[0,150,.49], plans:[-185,0,.49], memory:[-192,0,.48],
  loops:[-178,0,.35], verification:[-236,0,.30], graph:[-240,0,.29]
}
const lenses = { upstream:[249,0,.92], downstream:[-312,0,.76], factories:[-62,0,.525] }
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
      <g id="network" class="layer">
        <g id="machine" class="layer">
          ${layer('casework',casing())+layer('desk',workbench())+layer('dial',instrument())+layer('call',call())}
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
  function mode(dark) {
    set('light',!dark)
    set('dark',dark)
    caption.innerHTML = `<button class="switch" aria-pressed="${dark}">${dark?'Dark':'Light'} factory · switch to ${dark?'light':'dark'}</button>`
    const toggle = caption.firstElementChild
    toggle.onclick = () => { mode(!dark); caption.firstElementChild.focus({preventScroll:true}) }
  }
  return (id, story) => {
    const factory = id in lenses
    const view = factory ? 'graph' : id
    const first = id === 'prompt'
    const desk = ['context','caching','compaction'].includes(id)
    const bare = first || desk
    const dim = ['tools','permissions','hooks'].includes(id)
    const hidden = ['context','caching','definitions','compaction'].includes(id) || dim
    set('world',1,lenses[id])
    set('network',1,factory ? [0,0,.278] : undefined)
    set('machine',dim ? .12 : 1,stops[view])
    set('casework',!bare,bare ? [0,0,1.32] : undefined)
    set('desk',!first, bare ? [0,0,1] : [0,0,.76])
    set('dial',first)
    set('call',!hidden,first ? [0,0,1] : bare ? [0,0,.78] : [0,0,.535])
    for (const name in extras) set(`plate-${name}`,view === name,view === name ? undefined : [0,14,.94])
    set('execution',factory)
    set('left',factory)
    set('right',factory && id !== 'upstream')
    set('feedback',id==='factories')
    set('light',false)
    set('dark',false)
    svg.setAttribute('aria-label',`${captions[id] || 'Approval on the line or supervision of the system'}. ${story}`)
    if (id === 'factories') mode(false)
    else caption.textContent = captions[id]
  }
}
