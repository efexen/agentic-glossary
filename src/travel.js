import { impression, register } from './lettering.js'

// Journeys are edges, not entrance effects. Address an edge by its far end
// in reading order so backing up traverses the same waypoints in reverse.
const timing = {
  context:1160, caching:840, harness:1260, definitions:940, tools:980,
  skills:960, disclosure:860, mcp:1220, compaction:1090, permissions:800,
  sandbox:1050, delegates:1240, hooks:1070, engineering:940, curation:880,
  plans:940, memory:1120, loops:1450, verification:980, graph:1060,
  upstream:1580, downstream:1550, factories:1480
}
const ease = 'cubic-bezier(.38,0,.32,1)'
const coast = 'cubic-bezier(.4,0,.48,1)'
const glide = 'cubic-bezier(.24,.58,.25,1)'
const transform = ([x,y,s,t=s]) => `translate(${x}px,${y}px) scale(${s},${t})`
const mix = (a,b,p) => a.map((n,i)=>n+(b[i]-n)*p)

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
  const machine = svg.querySelector('#machine')
  const stations = [...svg.querySelectorAll('.station,#upstream text,#downstream text')]
  let flight
  function play(node,frames,options={duration:flight.duration,easing:ease}) {
    const animation = node.animate(frames,options)
    moving.add(animation)
    animation.onfinish = () => {
      moving.delete(animation)
      if (node.classList.contains('impression-copy')) node.remove()
      if (node.style.opacity==='0') node.classList.add('off')
    }
  }
  // The policy switch can be touched while the valley is still folding.
  // Retarget just the portraits, leaving their visibility and camera intact.
  function regroup(people,place) {
    if (motion.matches) return place()
    const start = people.map(node=>getComputedStyle(node).transform)
    for (const a of moving) {
      if (!people.includes(a.effect.target) || !a.effect.getKeyframes()[0].transform) continue
      a.cancel()
      moving.delete(a)
    }
    place()
    people.forEach((node,i)=>play(node,[{transform:start[i]},{transform:node.style.transform}],
      {duration:880,delay:i*68,fill:'backwards',easing:ease}))
  }
  function stop(resume=false) {
    for (const a of moving) {
      const node = a.effect.target
      if (resume && node.classList.contains('impression-copy')) continue
      a.onfinish = null
      a.cancel()
      moving.delete(a)
      if (node.classList.contains('impression-copy')) node.remove()
      if (!resume && node.style.opacity==='0') node.classList.add('off')
    }
    flight = null
  }
  motion.addEventListener('change',()=>{
    stop()
    svg.querySelector('#lens').getAnimations().forEach(a=>a.cancel())
  })

  function begin(previous,id,delta) {
    // Sample a flight in progress before replacing it. No input lock, queue,
    // or late timers that can reopen a view after the reader has moved on.
    if (!previous || motion.matches) return
    const old = impression(spread)
    const lens = svg.querySelector('#lens')
    const panorama = ['upstream','downstream','factories']
    const crossing = panorama.includes(previous) && panorama.includes(id)
    const labels = crossing ? stations.map(label=>Number(getComputedStyle(label).opacity)) : null
    for (const a of [...moving,...lens.getAnimations()]) {
      const el = a.effect.target
      if (!poses.has(el)) continue
      const style = getComputedStyle(el)
      const m = new DOMMatrix(style.transform)
      poses.set(el,{pose:[m.e,m.f,m.a,m.d],alpha:Number(style.opacity)})
    }
    const interrupted = moving.size>0
    stop(true)
    lens.getAnimations().forEach(a=>a.cancel())
    const back = delta<0
    const edge = !interrupted && Math.abs(delta)===1 ? (back?previous:id) : 'direct'
    const duration = timing[edge] || 680
    flight = {edge,back,duration,old,labels,origin:poses.get(machine).pose}
    spread.style.setProperty('--flight',`${duration}ms`)
  }

  function move(node,pose=[0,0,1],alpha=1) {
    const end = [...pose.slice(0,3),pose[3]??pose[2]]
    const prior = poses.get(node)
    poses.set(node,{pose:end,alpha})
    node.style.transform = transform(end)
    node.style.opacity = alpha
    // Dynamic browser chrome can resize the stage mid-turn. Keep the clock
    // and adjust the destination instead of cutting to the new composition.
    if (!flight && prior && moving.size) {
      if (!alpha && !prior.alpha) return
      if (transform(prior.pose)!==transform(end)) {
        for (const a of moving) {
          if (a.effect.target!==node) continue
          const frames = a.effect.getKeyframes()
          if (!frames[0].transform) continue
          frames.at(-1).transform = transform(end)
          a.effect.setKeyframes(frames)
        }
      }
    }
    const visible = alpha || (flight && prior?.alpha)
    node.classList.toggle('off',!visible)
    if (visible) node.classList.add('seen')
    if (!flight || !visible) return
    const {edge,back} = flight
    const name = node.id
    let start = prior.pose, target = end
    const insert = name.startsWith('plate-')
    // Register both sets of annotations to the same moving book. In book
    // space the arrows keep touching their ports throughout a pan or zoom.
    if (insert && (!prior.alpha || !alpha)) {
      const dest = poses.get(machine).pose
      const origin = flight.origin
      const slide = transform(dest)===transform(origin) ? (back?26:-26) : 0
      if (!prior.alpha) start = relativeTo(end,dest,origin,-slide)
      else target = relativeTo(start,origin,dest,slide)
    }
    if (name==='partner') {
      if (edge==='delegates' && !back || edge==='hooks' && back) start = [-end[0],0,.86,.86]
      if (edge==='delegates' && back || edge==='hooks' && !back) target = [-end[0],0,.86,.86]
    }
    const frames = trajectory(name,start,target,edge)
    if (frames.length>2 || transform(start)!==transform(target)) play(node,frames)
    if (prior.alpha!==alpha) {
      const from = {opacity:prior.alpha}, to = {opacity:alpha}
      // Shared surfaces never disappear. Only the changing ink crosses over.
      const overlap = insert ? .71 : .82
      play(node,alpha>prior.alpha ? [from,{...from,offset:1-overlap},to] : [from,{...to,offset:overlap},to])
    }
  }

  function finish() {
    if (!flight) return
    const {labels,back,old} = flight
    // A reversal can catch a half-cleared label over a crossing station.
    labels?.forEach((opacity,i)=>play(stations[i],[
      {opacity},{offset:.23,opacity:0},{offset:.76,opacity:0},{opacity:1}
    ]))
    register(spread,old,back?-1:1,play)
    flight = null
  }
  return {begin,move,finish,regroup}
}

function relativeTo([x,y,s],from,to,slide) {
  const scale = to[2]/from[2]
  return [to[0]+(x-from[0])*scale,to[1]+(y-from[1])*scale+slide,s*scale,s*scale]
}

// Sample continuous arcs, not a sequence of eased legs. Reversing the end
// points traces the same curve. No stationary lead-in or second landing.
function trajectory(name,start,end,edge) {
  let lift = 0, zoom = 0, bow = 0
  if (name==='receipt' && edge==='context') lift = -70
  if (name==='counter' && edge==='verification') lift = -56
  if (name==='partner' && ['delegates','hooks'].includes(edge)) lift = -90
  if (name==='camera' && ['downstream','factories'].includes(edge)) zoom = edge==='downstream' ? -.22 : -.33
  if (edge==='factories') {
    const lane = ['verify','deploy','observe'].indexOf(name)
    if (lane>=0) { bow = 112+lane*85; lift = -83+lane*104 }
  }
  if (!lift && !zoom && !bow) return [start,end].map(pose=>({transform:transform(pose)}))
  return Array.from({length:17},(_,i)=>{
    const t = i/16, arc = 4*t*(1-t)
    const [x,y,s] = mix(start,end,t)
    return {transform:transform([x+bow*arc,y+lift*arc,s*(1+zoom*arc)])}
  })
}
