import './plate.css'
import { call, casing, cassette, gate, instrument, receipt, rosette, workbench } from './ink.js'
import { compose } from './composition.js'
import { director, follow } from './travel.js'
import { details } from './details.js'
import { bench } from './bench.js'
import * as systems from './systems.js'

// Camera stops in plate space: x, y, scale. A smaller scale reveals more machinery.
const stops = {
  skills:[0,136,.51], disclosure:[222,28,.41], mcp:[-244,0,.35],
  sandbox:[-135,-53,.43], delegates:[-214,0,.41], engineering:[-199,0,.41],
  curation:[0,151,.47], plans:[-175,0,.56], memory:[-175,0,.56],
  loops:[-208,0,.36], verification:[-248,0,.34], graph:[-248,0,.34]
}
const offsets = { upstream:234, downstream:-285, factories:234 }

// Direct manipulation and the keyboard-accessible caption share one action.
// Bounds are in plate space, outside the nested camera transforms.
const handles = {
  context:[115,-169,208,275], caching:[-332,-2,377,115],
  compaction:[-226,-7,522,106], permissions:[134,74,182,162], engineering:[115,-224,185,182],
  loops:[80,-105,256,207], graph:[-52,58,198,188], factories:[-318,-50,636,100]
}
const captions = {
  prompt:'Instruction → model → text', context:'Finite token budget', caching:'Same beginning · different endings',
  harness:'One call inside a runtime', definitions:'An instruction and a tool menu', tools:'Request → read file → add code to context',
  skills:'Standing guidance + a recipe', disclosure:'Index first · detail later', mcp:'One protocol for the exchange',
  compaction:'Older turns → shorter checkpoint', permissions:'A prediction is not approval', sandbox:'Network access blocked',
  delegates:'Separate context · short return', hooks:'Actions tied to events', engineering:'Shape the environment',
  curation:'Select → shorten → supply', plans:'Read back after restart', memory:'Retrieve when relevant',
  loops:'A bounded outer loop', verification:'Measured vs. estimated', graph:'Branch → check → join',
  upstream:'Before the first prompt', downstream:'From patch to production'
}
const layer = (name, body) => `<g id="${name}" class="layer off">${body}</g>`
export function createStage(svg, caption) {
  const extras = { ...details, ...bench, loops:systems.loop, verification:systems.checks, graph:systems.graph }
  svg.innerHTML = `<defs>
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
      ${layer('ridge',systems.ridge())+layer('bank',systems.bank())}
      ${layer('circuit',systems.circuit())+layer('upstream',systems.upstream())+layer('downstream',systems.downstream())}
      ${layer('signal',systems.signal())+layer('spec',systems.spec())+layer('execution',systems.execution())}
      ${layer('verify',systems.verify())+layer('deploy',systems.deploy())+layer('observe',systems.observe())}
      ${layer('control',systems.control())+layer('review',systems.operator(0))+layer('audit',systems.operator(1))+layer('release',systems.operator(2))}
      <g id="network" class="layer">
        ${layer('fork',systems.fork())}
        <g id="machine" class="layer">
          ${layer('casework',casing(true))+layer('desk',workbench())+layer('dial',instrument())+layer('call',call())}
          ${layer('receipt',`<g>${receipt()}</g>`)+layer('slots',cassette())+layer('glyph',rosette())}
        </g>
        <g id="inserts">${Object.entries(extras).map(([name,draw])=>layer(`plate-${name}`,draw())).join('')}</g>
        ${layer('lever',gate(0,0,'approval'))}
        ${layer('counter',systems.counter())}
      </g>
    </g><rect id="handle" rx="16" aria-hidden="true"/></g></g>`
  const spread = svg.closest('.spread')
  const travel = director(spread,svg)
  const find = name => svg.querySelector('#'+name)
  const handle = find('handle')
  handle.onclick = () => caption.querySelector('.switch')?.click()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  function set(name,alpha,pose) {
    travel.move(find(name),pose,Number(alpha))
  }
  function switcher(labels,change) {
    caption.innerHTML = '<button class="switch" aria-controls="stage"></button>'
    const toggle = caption.firstElementChild
    function render(active,interacted=false) {
      toggle.textContent = labels[Number(active)]
      svg.classList.toggle('active',active)
      const id = svg.dataset.view
      find(id==='factories' ? 'control' : `plate-${id}`).classList.toggle('engaged',active)
      toggle.onclick = () => render(!active,true)
      change(active,interacted)
    }
    render(false)
  }
  function compare(labels,descriptions) {
    switcher(labels,active => svg.setAttribute('aria-label',descriptions[Number(active)]))
  }
  function approval() {
    const plate = find('plate-permissions')
    caption.innerHTML = '<button class="switch" aria-controls="stage"></button><button class="variant" aria-controls="stage"></button>'
    const [human,estimate] = caption.children
    function show(low,approved) {
      plate.classList.toggle('low',low)
      plate.classList.toggle('engaged',approved)
      find('lever').classList.toggle('engaged',low || approved)
      human.disabled = low
      human.textContent = approved ? 'Reset edit' : 'Approve edit'
      estimate.textContent = low ? 'Try uncertain' : 'Try low risk'
      human.onclick = () => show(false,!approved)
      estimate.onclick = () => show(!low,false)
      const outcome = low ? 'Low risk: policy automatically allows the fixture edit.' : approved ?
        'A human approved only this edit.' : 'Uncertain risk: policy asks a human to approve the fixture edit.'
      svg.setAttribute('aria-label',`Rules allow reading tests and deny sending mail. Optional auto mode uses a separate model. ${outcome}`)
    }
    show(false,false)
  }
  function loops({patterns,story}) {
    const plate = find('plate-loops')
    const chooser = document.createElement('div')
    chooser.className = 'patterns'
    chooser.setAttribute('role','group')
    chooser.setAttribute('aria-label','Loop type')
    const choices = patterns.map((pattern,i)=>{
      const button = document.createElement('button')
      button.textContent = pattern.name
      button.setAttribute('aria-controls','stage story')
      button.onclick = () => select(i)
      chooser.append(button)
      return button
    })
    function select(index) {
      const pattern = patterns[index]
      const goal = index===0
      handle.style.display = goal ? 'inline' : 'none'
      choices.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
      for (const key of ['trigger','input','work','check','repeat','stop']) {
        plate.querySelector(key==='check' ? '.check-label' : `.${key}`).textContent = pattern[key]
      }
      const storyText = pattern.example || story
      spread.querySelector('#story').textContent = storyText
      const action = document.createElement(goal?'button':'span')
      if (caption.contains(chooser)) chooser.nextElementSibling.replaceWith(action)
      else caption.replaceChildren(chooser,action)
      if (goal) {
        action.className = 'switch'
        action.setAttribute('aria-controls','stage')
        action.onclick = () => attempt(!plate.classList.contains('engaged'))
      } else action.textContent = pattern.caption
      function attempt(retried) {
        svg.classList.toggle('active',retried)
        plate.classList.toggle('engaged',retried)
        find('counter').classList.toggle('failed',!retried)
        if (goal) action.textContent = retried ? 'Show failed attempt' : 'Retry with stable key'
        const outcome = retried ? 'Run two: one delivery. Stop for review.' : `Two deliveries. ${pattern.repeat}.`
        svg.setAttribute('aria-label',`${pattern.name}: ${pattern.trigger}. ${storyText} ${outcome} ${pattern.stop}.`)
      }
      attempt(false)
    }
    select(0)
  }
  function arrange(id) {
    const {camera,w,h,portrait} = compose(spread,id)
    const final = id === 'factories'
    const fold = portrait && final
    const tall = portrait && id === 'prompt'
    svg.classList.toggle('tall',portrait)
    const factory = id in offsets
    const view = factory ? 'graph' : id
    const first = id === 'prompt'
    const desk = ['context','caching','compaction'].includes(id)
    const bare = first || desk
    const mini = view in stops
    const half = fold ? 183 : 140
    const wing = portrait ? 214 : 414
    const tool = portrait ? 216 : 398
    const map = !portrait && view === 'graph'
    svg.classList.toggle('map',!portrait)

    set('camera',1,camera)
    set('lens',1)
    const [cx,cy,s] = camera
    const reach = portrait || final || !factory ? 1 : Math.min(2.35,Math.max(1,(w/s-233)/(id==='upstream'?468:570)))
    set('world',1,factory ? [offsets[id]*reach,final ? -half : 0,1] : undefined)
    const bend = portrait && id==='downstream' ? 87 : 0
    set('network',1,factory ? [0,bend,map ? .153 : .214] : undefined)
    const checks = !portrait && id === 'verification'
    set('fork',portrait && view === 'verification' || view === 'graph')
    set('counter',['loops','verification','graph'].includes(view),view === 'loops' ? [208,0,1.36] : checks ? [274,-176,1] : [47,-151,1])
    const positions = { ...stops, delegates:[-wing,0,.41] }
    if (map) positions.graph = [-403,0,.34]
    if (checks) positions.verification = [-424,0,.36]
    if (!portrait) positions.memory = [-317,49,.49]
    if (!portrait) positions.mcp = [-382,0,.43]
    set('machine',1,positions[view])
    set('partner',1,[wing,0,1])
    if (id==='sandbox') find('lever').classList.remove('engaged')
    set('lever',id === 'permissions' || id === 'sandbox',id === 'sandbox' ? [114,-53,1] : [49,135,1])
    const wide = id === 'harness'
    const sx = wide ? w/(750*s) : id==='tools' && !portrait ? 1.4 : 1
    const sy = wide ? (portrait ? .96 : .90)*h/(572*s) : 1
    const hardware = Math.min(sx,sy)
    set('casework',!bare,wide ? [(w/2-cx)/s,(.49*h-cy)/s,1] : undefined)
    const extra = 286*(sy/hardware-1)
    set('shell',1,[0,0,sx,hardware])
    for (const rect of find('shell').children) {
      rect.style.y = `${Number(rect.getAttribute('y'))-extra}px`
      rect.style.height = `${Number(rect.getAttribute('height'))+2*extra}px`
    }
    set('ribbon',1,[303*sx,(-223-extra)*hardware,hardware])
    for (let i=0;i<2;i++) set(`stitch${i}`,1,[-355*sx,(i?130:-130)*sy,sx,hardware])
    set('desk',desk || mini || ['harness','definitions'].includes(id),bare ? undefined : [0,0,.76,mini ? .76 : .65])
    set('dial',first)
    set('call',first,first ? undefined : [0,0,.68])
    set('receipt',first || id==='context',tall ? [-259,-232,1.04] : first ? [-438,0,1] : [0,-16,.76])
    const blooms = { prompt:[0,0,1], harness:[-176,-38,.57], tools:[-tool,0,.61] }
    set('slots',mini)
    set('glyph',mini || id in blooms,mini ? [0,-28,.84] : blooms[id] || [0,-15,.24])
    for (const name in extras) set(`plate-${name}`,view === name)
    // Keep Execution at the origin of the route. Move the distant ridge less
    // than the near bank, then look down on the same stops in the last fold.
    const left = id === 'upstream' || final
    const right = id === 'downstream' || final
    const span = factory && !final
    const offset = span ? offsets[id]*reach : 0
    const depth = bend ? .38 : span
    set('ridge',depth,[-offset*.55,0,1])
    set('bank',depth,[-offset*.16,0,1])
    set('execution',factory,[0,bend,1])

    for (const name of ['upstream','downstream']) {
      set(name,id === name,[0,0,reach,1])
      find(name).style.setProperty('--unfold',1/reach)
    }
    set('signal',left,[-468*reach,0,1])
    set('spec',left,[-234*reach,0,1])
    set('verify',right,final ? [0,half*2,1] : [190*reach,-bend,1])
    set('deploy',right,final ? [-234,half*2,1] : [380*reach,bend,1])
    set('observe',right,final ? [-468,half*2,1] : [570*reach,-bend,1])
    set('circuit',final,[-234,half,1,half/140])
    set('control',final,[-234,half,1])
    if (final) operators(half,svg.classList.contains('active'))
    else for (const name of ['review','audit','release']) set(name,false)
    const targets = { ...handles, tools:[tool-105,-120,205,209], delegates:[wing-167,-126,333,254] }
    const bounds = caption.querySelector('.switch') && targets[id]
    handle.style.display = bounds ? 'inline' : 'none'
    if (bounds) ['x','y','width','height'].forEach((key,i)=>handle.setAttribute(key,bounds[i]))
  }
  function operators(half,dark) {
    set('review',true,dark ? [-490,half,1] : [-117,7,1])
    set('audit',true,dark ? [-438,half,1] : [131,half,1])
    set('release',true,dark ? [-386,half,1] : [-117,half*2+6,1])
  }
  function policy(dark,interacted) {
    if (interacted) {
      const dies = ['review','audit','release'].map(find)
      const start = dies.map(el=>getComputedStyle(el).transform)
      operators(svg.classList.contains('tall') ? 183 : 140,dark)
      if (!motion.matches) dies.forEach((el,i)=>el.animate([{transform:start[i]},{transform:el.style.transform}],
        {duration:880,delay:i*68,fill:'backwards',easing:'cubic-bezier(.55,0,.15,1)'}))
    }
    svg.setAttribute('aria-label',dark ? 'Dark factory: people oversee policy and incidents across the entire circuit.' : 'Light factory: people approve the intent, review the diff and authorize release.')
  }
  let width = spread.clientWidth, height = spread.clientHeight
  new ResizeObserver(()=>{
    if (width===spread.clientWidth && height===spread.clientHeight) return
    width = spread.clientWidth
    height = spread.clientHeight
    arrange(svg.dataset.view)
  }).observe(spread)
  document.fonts.ready.then(()=>arrange(svg.dataset.view))
  let currentStep
  function render(step) {
    currentStep = step
    const {id,story} = step
    const final = id === 'factories'
    svg.dataset.view = id
    svg.classList.remove('active')
    if (id!=='loops') find('counter').classList.remove('failed')
    svg.setAttribute('aria-label',`${captions[id] || 'Approval on the line or supervision of the system'}. ${story}`)
    if (final) {
      switcher(['Light factory · switch to dark','Dark factory · switch to light'],policy)
    } else if (id === 'context') {
      compare(['Add a retry trace','Remove the trace'],[
        'Receipt service code and prompt share a fixed budget with the reply.',
        'The trace uses more tokens, leaving less room for the reply.'])
    } else if (id === 'tools' && !motion.matches) {
      caption.innerHTML = '<button class="switch" aria-controls="stage">Follow one read</button>'
      caption.firstElementChild.onclick = () => {
        find('plate-tools').classList.add('replay')
        follow(svg)
        for (const animation of find('plate-tools').getAnimations({subtree:true})) {
          if (animation instanceof CSSAnimation) animation.currentTime = 0
        }
      }
    } else if (id === 'caching') {
      compare(['Edit the prefix','Restore matching prefix'],[
        'The matching rules and receipt service code may be reused. The tail grows.',
        'The changed rules break reuse from the edit onward.'])
    } else if (id === 'compaction') {
      compare(['Unfold full trace','Compact history'],[
        'A shorter summary replaces the trace, losing some detail.',
        'Repeated traces nearly fill the window.'])
    } else if (id === 'permissions') {
      approval()
    } else if (id === 'engineering') {
      compare(['Advance test clock 30 s','Reset test clock'],[
        'One receipt in the fake inbox. The test clock is paused before the timeout.',
        'The timeout triggers a retry. Two receipts in the fake inbox expose the duplicate without sending real mail.'])
    } else if (id === 'delegates') {
      compare(['Return summary','Repeat search'],[
        'A delegate searches forty files in a separate context.',
        'Only the two sender locations reach the parent. Files remain with the delegate.'])
    } else if (id === 'loops') {
      loops(step)
    } else if (id === 'graph') {
      compare(['Hold the data scan','Finish the scan'],[
        'The patch branches into two parallel checks. Both results have arrived for review.',
        'Only the retry result has arrived. The join waits for the scan.'])
    } else caption.textContent = captions[id]
    arrange(id)
    travel.finish()
  }
  motion.addEventListener('change',()=>{
    if (svg.dataset.view==='tools') render(currentStep)
  })
  return {begin:travel.begin,render}
}
