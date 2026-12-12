import { pixels } from './pixels.js'
import { skyline } from './sky.js'
import { layout, paint } from './scenes.js'
import { ease, switchyard } from './switchyard.js'

// The canvas changes position as the heading wraps on a phone, or the row
// of loop controls appears. Start the new layout at its last *screen* position.
function camera(canvas,sky) {
  const picture=canvas.parentElement
  const tags=[...picture.querySelectorAll('.tags span')]
  const intro=document.querySelector('.intro'), story=document.querySelector('.case')
  const anchors=[sky,intro,story]
  const gloss=document.querySelector('#gloss'), controls=document.querySelector('figcaption')
  const route=document.querySelector('#route')
  const rect=el=>el.getBoundingClientRect()
  const selected=()=>route.querySelector('[aria-current=step]')
  const mid=r=>r.top+r.height/2
  function snapshot() {
    return {
      roof:rect(picture), tops:anchors.map(el=>rect(el).top), labels:tags.map(el=>el.textContent),
      stop:selected() && rect(selected()).x+(parseFloat(route.style.getPropertyValue('--transfer'))||0)
    }
  }
  function reset() {
    picture.style.transform=''
    for (const el of anchors) el.style.transform=''
    for (const tag of tags) {
      tag.style.opacity=''
      tag.style.translate=''
    }
    picture.style.clipPath=''
    intro.style.removeProperty('--ink-in')
    story.style.removeProperty('--ink-in')
    route.style.removeProperty('--transfer')
  }
  function frame(before,{dir,pull},navigation) {
    reset()
    const after=snapshot()
    const scale=before.roof.width/after.roof.width
    const offset=mid(before.roof)-mid(after.roof)
    const dy=before.tops.map((top,i)=>top-after.tops[i])
    const pins=tags.map(tag=>before.labels.indexOf(tag.textContent))
    // The heading and district stamp are one unit. Never push a longer
    // definition into the case or let the roof obscure newly available keys.
    const mobile=rect(gloss).bottom<=after.roof.top
    const clearance=rect(controls).top-after.roof.bottom
    if (mobile) {
      dy[1]=Math.min(dy[1],before.roof.top-rect(gloss).bottom-4)
      dy[2]=Math.max(dy[2],rect(controls).bottom-rect(story).top+4)
    } else dy[1]=Math.min(dy[1],before.tops[2]-rect(gloss).bottom-8)
    return t=>{
      const travel=ease(0,1,t), lift=Math.sin(Math.PI*travel)*pull
      const settle=1-ease(0,.84,t)
      const k=1+(scale-1)*settle-lift
      const y=Math.round(offset*settle+dir*lift*after.roof.height*.25)
      picture.style.transform=`translateY(${y}px) scale(${k})`
      const overlap=y+(k-1)*after.roof.height/2-clearance
      picture.style.clipPath=overlap>0?`inset(-10% -10% ${Math.ceil(overlap/k)}px)`:''
      anchors.forEach((el,i)=>{
        if (dy[i]) el.style.transform=`translateY(${Math.round(dy[i]*settle)}px)`
      })
      if (navigation) {
        intro.style.setProperty('--ink-in',.56+.44*ease(0,.27,t))
        story.style.setProperty('--ink-in',.5+.5*ease(.04,.36,t))
      }
      // A travelling nameplate follows its machine (e.g. Model); only
      // genuinely new legends pin down, in the order the lifts reach deck.
      pins.forEach((from,i)=>{
        const tag=tags[i]
        if (from===i) return
        if (from<0) {
          const delay=.5+(i-1)*dir*.08, u=ease(delay,delay+.31,t)
          tag.style.opacity=u
          tag.style.translate=`0 ${Math.round((u-1)*8)}px`
        } else {
          const u=1-ease(.06,.91,t)
          const rise=(Number(i===1)-Number(from===1))*.14
          tag.style.translate=`${Math.round((from-i)*.32*after.roof.width*u)}px ${Math.round(rise*after.roof.height*u)}px`
        }
      })
      if (before.stop!=null && after.stop!=null) route.style.setProperty('--transfer',`${Math.round((before.stop-after.stop)*(1-travel))}px`)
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
    const move=view.frame(picture,journey,!!distance)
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
