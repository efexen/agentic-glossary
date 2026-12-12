import { pixels } from './pixels.js'
import { skyline } from './sky.js'
import { layout, paint } from './scenes.js'
import { ease, switchyard } from './switchyard.js'

// The canvas changes position as the heading wraps on a phone, or the row
// of loop controls appears. Start the new layout at its last *screen* position.
function camera(canvas,sky) {
  const picture=canvas.parentElement
  const tags=[...picture.querySelectorAll('.tags span')]
  const anchors=[sky,document.querySelector('.chapter'),document.querySelector('.case')]
  const route=document.querySelector('#route')
  const rect=el=>el.getBoundingClientRect()
  const selected=()=>route.querySelector('[aria-current=step]')
  const mid=r=>r.top+r.height/2
  function snapshot() {
    return {
      roof:rect(picture), tops:anchors.map(el=>rect(el).top), labels:tags.map(el=>el.textContent),
      stop:selected() && rect(selected())
    }
  }
  function reset() {
    picture.style.transform=''
    for (const el of anchors) el.style.transform=''
    for (const tag of tags) tag.style.opacity=''
    route.style.removeProperty('--transfer')
  }
  function frame(before,{dir,pull}) {
    reset()
    const after=snapshot()
    const scale=before.roof.width/after.roof.width
    const offset=mid(before.roof)-mid(after.roof)
    const dy=before.tops.map((top,i)=>top-after.tops[i])
    const pins=tags.filter((tag,i)=>before.labels[i]!==tag.textContent)
    return t=>{
      const travel=ease(0,1,t), lift=Math.sin(Math.PI*travel)*pull
      const settle=1-ease(0,.84,t)
      const k=1+(scale-1)*settle-lift
      const y=Math.round(offset*settle+dir*lift*after.roof.height*.25)
      picture.style.transform=`translateY(${y}px) scale(${k})`
      anchors.forEach((el,i)=>{
        if (dy[i]) el.style.transform=`translateY(${Math.round(dy[i]*settle)}px)`
      })
      for (const tag of pins) tag.style.opacity=ease(.58,.92,t)
      if (before.stop && after.stop) route.style.setProperty('--transfer',`${Math.round((before.stop.x-after.stop.x)*(1-travel))}px`)
    }
  }
  return {snapshot,frame,reset}
}

export function projection(canvas,sky) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const view=camera(canvas,sky), city=skyline(sky), p=pixels(canvas)
  let state, live, raf, idle, frame=0
  const moving=()=>!document.hidden && !motion.matches && !state.paused
  function render(plan) {
    live=plan
    paint(p,plan,frame)
  }
  function stop() {
    cancelAnimationFrame(raf)
    clearInterval(idle)
    view.reset()
  }
  // Ambient animation and in-lesson actions keep their original ten-frame
  // cadence. Neither dictates how quickly a navigation can finish.
  function settle(demo=false) {
    stop()
    city.travel(1)
    const {step,phase,variant}=state
    const playing=moving()
    let progress=demo && playing?0:1
    if (!playing) frame=0
    render(layout(step,phase,variant,progress))
    if (!playing) return
    idle=setInterval(()=>{
      frame=(frame+1)%192
      if (progress<1) {
        progress+=.125
        render(layout(step,phase,variant,progress))
      } else paint(p,live,frame)
    },100)
  }
  function show(next,before) {
    const old=state
    state=next
    const {step,phase,variant,index}=next
    const distance=old?index-old.index:0
    const demo=old?.step===step && old.phase!==phase && !before
    const exchange=old?.step===step && (old.variant!==variant || (demo && step.id==='factories'))
    city.select(step.act)
    if (!old || !moving() || (!distance && !exchange)) return settle(demo)
    const picture=before || view.snapshot()
    stop()
    const journey=switchyard(live,layout(step,phase,variant),distance)
    const move=view.frame(picture,journey)
    const start=performance.now(), origin=frame
    function advance() {
      const elapsed=performance.now()-start
      const t=elapsed/journey.duration
      if (t>=1) return settle()
      frame=(origin+Math.floor(elapsed/100))%192
      move(t)
      city.travel(ease(.04,.96,t),journey.dir)
      render(journey.at(t))
      raf=requestAnimationFrame(advance)
    }
    advance()
  }
  motion.addEventListener('change',()=>settle())
  document.addEventListener('visibilitychange',()=>settle())
  return {show,snapshot:view.snapshot}
}
