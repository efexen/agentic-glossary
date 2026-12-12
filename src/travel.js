// Journeys are edges, not entrance effects. Address an edge by its far end
// in reading order so backing up traverses the same waypoints in reverse.
const timing = {
  context:1160, caching:840, harness:1260, definitions:940, tools:980,
  skills:960, disclosure:860, mcp:1220, compaction:1090, permissions:800,
  sandbox:1050, delegates:1240, hooks:1070, engineering:940, curation:880,
  plans:940, memory:1120, loops:1450, verification:980, graph:1060,
  upstream:1580, downstream:1550, factories:1480
}
const ease = 'cubic-bezier(.45,0,.18,1)'
const coast = 'cubic-bezier(.4,0,.48,1)'
const glide = 'cubic-bezier(.24,.58,.25,1)'
const transform = ([x,y,s,t=s]) => `translate(${x}px,${y}px) scale(${s},${t})`
const mix = (a,b,p=.5) => a.map((n,i)=>n+(b[i]-n)*p)
const words = ':scope > article > *, :scope > aside, :scope > figure > figcaption'

// A small travelling lens follows one read. The relay's path and text remain
// legible at either extreme. This uses the same clock as the seekable shuttle.
export function follow(svg) {
  const lens = svg.querySelector('#lens')
  for (const a of lens.getAnimations()) a.cancel()
  const tall = svg.classList.contains('tall')
  const d = tall ? 50 : 122
  const z = tall ? 1.09 : 1.17
  const route = [
    [0,0,0,1], [.25,d,7,z], [.405,0,26,z], [.56,-d,4,z],
    [.68,-d,-7,z], [.85,17,-23,1.09], [1,0,0,1]
  ]
  lens.animate(route.map(([offset,...pose],i)=>({offset,transform:transform(pose),easing:i===1 || i===4 ? coast : glide})),{duration:4300})
}

export function director(spread,svg) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const poses = new Map()
  const moving = new Set()
  let flight
  function play(node,frames,options) {
    const animation = node.animate(frames,options)
    moving.add(animation)
    animation.onfinish = () => moving.delete(animation)
  }
  function stop() {
    for (const a of moving) a.cancel()
    moving.clear()
    svg.querySelector('#lens').getAnimations().forEach(a=>a.cancel())
    spread.querySelectorAll('.departing').forEach(el=>el.remove())
    flight = null
  }
  motion.addEventListener('change',stop)

  function begin(previous,id,delta) {
    // Sample a flight in progress before replacing it. No input lock, queue,
    // or late timers that can reopen a view after the reader has moved on.
    for (const a of moving) {
      const el = a.effect.target
      if (!poses.has(el) || !a.effect.getKeyframes()[0].transform) continue
      const m = new DOMMatrix(getComputedStyle(el).transform)
      poses.set(el,[m.e,m.f,m.a,m.d])
    }
    const interrupted = moving.size>0
    stop()
    svg.classList.toggle('skip',!previous || Math.abs(delta)!==1)
    if (!previous || motion.matches) return
    const back = delta < 0
    const edge = Math.abs(delta) === 1 ? (back?previous:id) : 'cut'
    const duration = timing[edge] || 410
    const w = spread.clientWidth, h = spread.clientHeight
    const copy = [...spread.querySelectorAll(words)]
    const old = copy.map(node=>node.getBoundingClientRect())
    if (!interrupted && edge!=='cut') {
      const page = document.createElement('div')
      page.inert = true
      page.className = 'departing'
      for (const node of copy) {
        if (node.matches('figcaption')) continue
        const clone = node.cloneNode(true)
        clone.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
        clone.removeAttribute('id')
        clone.style.font = getComputedStyle(node).font
        if (clone.querySelector('h1')) clone.querySelector('h1').style.fontSize = getComputedStyle(node.querySelector('h1')).fontSize
        page.append(clone)
      }
      spread.append(page)
      const x = ['mcp','caching','downstream','memory'].includes(edge) ? w*.045 : 0
      const shift = `${back?x:-x}px ${x?0:(back?16:-16)}px`
      const exit = page.animate([{opacity:1},{opacity:0,translate:shift}],{duration:duration*.19,easing:'ease-in',fill:'forwards'})
      exit.onfinish = () => page.remove()
    }
    flight = {edge,back,duration,w,h,old}
    svg.style.setProperty('--flight',`${duration}ms`)
    svg.style.setProperty('--reveal',`${duration*.34}ms`)
  }

  function move(node,pose=[0,0,1]) {
    const end = [...pose.slice(0,3),pose[3]??pose[2]]
    const start = poses.get(node)
    poses.set(node,end)
    node.style.transform = transform(end)
    if (!flight || !start) return
    const {edge,back,duration,w,h} = flight
    const name = node.id
    const [a,b] = back ? [end,start] : [start,end]
    const mid = mix(a,b)
    const between = (dx,dy,zoom=1) => [mid[0]+dx,mid[1]+dy,mid[2]*zoom,mid[3]*zoom]
    // Waypoints are local to the travelling object. An arc here never tilts
    // type, and the parent camera can still move independently underneath it.
    let frames = [[0,a],[1,b]]
    let easing = ease
    if (edge === 'cut') return
    if (name === 'camera') {
      if (['memory','sandbox','caching'].includes(edge)) {
        frames = [[0,a],[.5,between(0,h*(edge==='memory'?-.13:.054),edge==='memory'?1.1:.94)],[1,b]]
      } else if (edge==='loops') {
        frames = [[0,a],[.17,a],[.48,between(-w*.035,0,.74)],[1,b]]
      } else if (edge==='downstream' || edge==='factories') {
        // At the midpoint the line extends in *both* directions from Execution.
        frames = [[0,a],[.47,between(0,-.033*h,edge==='downstream' ? .78 : .67)],[1,b]]
      } else if (edge==='compaction') {
        frames = [[0,a],[.41,between(-.12*w,.025*h,1.32)],[1,b]]
      } else if (edge==='curation' || edge==='skills') {
        frames = [[0,a],[.5,between(0,h*.115,.93)],[1,b]]
      }
    }
    if (name==='machine') {
      if (edge==='loops') frames = [[0,a],[.2,a],[.68,b],[1,b]]
      if (edge==='mcp') frames = [[0,a],[.48,between(0,-103,.89)],[1,b]]
      if (edge==='hooks') frames = [[0,a],[.46,[-80,0,.42,.42]],[1,b]]
    }
    if (edge==='context' && name==='receipt') frames = [[0,a],[.47,between(0,-90,1.16)],[1,b]]
    if (edge==='verification' && name==='counter') frames = [[0,a],[.48,between(50,-64)],[1,b]]
    if (edge==='sandbox' && name==='lever') frames = [[0,a],[.52,between(43,-12,1.38)],[1,b]]
    if (edge==='upstream') {
      if (name==='network') frames = [[0,a],[.08,a],[.6,b],[1,b]]
      if (name==='world') frames = [[0,a],[.37,a],[1,b]]
      if (name==='ridge' || name==='bank') {
        const rise = name==='ridge' ? 155 : 85
        frames = [[0,[b[0],rise,1,1]],[.37,[b[0],rise,1,1]],[1,b]]
      }
    }
    if (edge==='downstream' && ['world','bank','ridge'].includes(name)) easing = coast
    if (edge==='factories') {
      // Fan the three leaves around Execution in separate lanes. The last
      // moves furthest, past the others on the outside of the bend.
      const lane = ['verify','deploy','observe'].indexOf(name)
      if (lane>=0) {
        const turn = [214+lane*94,48+lane*162,.88,.88]
        const land = [99-lane*213,b[1]-88+lane*90,.95,.95]
        frames = [[0,a],[.42,turn],[.71,land],[1,b]]
      }
      if (name==='world') frames = [[0,a],[.42,between(-65,-56)],[1,b]]
    }
    if (frames.length===2 && transform(a)===transform(b)) return
    if (frames.length>2) easing = 'cubic-bezier(.46,0,.4,1)'
    play(node,frames.map(([offset,value])=>({offset,transform:transform(value)})),
      {duration,easing,direction:back?'reverse':'normal'})
  }

  function finish() {
    if (!flight) return
    const {edge,back,duration,w,h,old} = flight
    flight = null
    const dir = back ? -1 : 1
    if (edge==='cut') {
      play(svg,[{opacity:0},{opacity:1}],{duration:310})
    } else {
      const reveal = (selector,clip) => {
        const node = svg.querySelector(selector)
        play(node,[{clipPath:clip},{clipPath:'inset(-10%)'}],
          {duration:duration*.71,delay:back?0:duration*.17,direction:back?'reverse':'normal',fill:'backwards',easing:ease})
      }
      if (edge==='harness') reveal('#casework','inset(5% 9% 5% 60% round 45px)')
      if (edge==='caching') reveal('#plate-caching','inset(-10% 99% -10% -10%)')
      if (edge==='mcp') reveal('#plate-mcp','inset(-10% -10% -10% 99%)')
      if (edge==='graph') reveal('#plate-graph','inset(-10% 89% -10% -10%)')
      if (edge==='downstream' || edge==='factories') {
        // Start afresh even on immediate reversal. A shared CSS animation
        // would already be finished when the same edge is traversed twice.
        for (const label of svg.querySelectorAll('.station,#upstream text,#downstream text')) {
          play(label,[{opacity:1},{offset:.19,opacity:0},{offset:.77,opacity:0},{opacity:1}],{duration})
        }
      }
      if (edge==='delegates' || edge==='hooks') {
        const out = edge==='delegates'
        const wing = svg.classList.contains('tall') ? 214 : 414
        const poses = [[-wing,-15,.88],[0,-98,.94],[wing,0,1]]
        play(svg.querySelector('#partner'),poses.map(p=>({transform:transform(p)})),{
          direction:out!==back?'normal':'reverse',duration:duration*.78,delay:out!==back?duration*.17:0,easing:ease,fill:'backwards'})
      }
    }
    // Type trails the move, rather than sliding a paragraph across the plate.
    // Its origin is the previous block, limited to a short optical distance.
    spread.querySelectorAll(words).forEach((el,i)=>{
      const rect = el.getBoundingClientRect(), from = old[i]
      const dx = from.left-rect.left+(from.width-rect.width)/2
      const dy = from.top-rect.top+(from.height-rect.height)/2
      const r = Math.max(1,Math.hypot(dx,dy))
      const step = Math.min(r*.19,w*.06,h*.09)
      const x = dx/r*step || 0, y = dy/r*step || dir*12
      const filing = edge==='memory' && !back && !svg.classList.contains('tall') && el.closest('article')
      const shift = filing ? `0 ${h*.15}px` : ['downstream','mcp'].includes(edge) ? `${dir*w*.095}px 0` : `${x}px ${y}px`
      const lead = edge==='cut' ? .02 : ['downstream','delegates','factories'].includes(edge) ? .55 : .44
      const delay = duration*((filing ? .62 : lead)+[.1,0,.065,.12][i])
      play(el,[{opacity:0,translate:shift},{opacity:1,translate:'0 0'}],
        {duration:Math.min(510,duration*.46),delay,easing:glide,fill:'backwards'})
    })
  }
  return {begin,move,finish,stop}
}
