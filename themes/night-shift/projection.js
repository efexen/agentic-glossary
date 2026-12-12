import { pixels } from './pixels.js'
import { skyline } from './sky.js'
import { layout, paint } from './scenes.js'
import { ease, switchyard } from './switchyard.js'

// Swapping an instrument or throwing a switch uses the short lift. The
// other demonstrations have their own steps (parcels, trace, clock, etc.).
const switches=new Set(['definitions','sandbox','hooks','loops','verification','graph','upstream','downstream','factories'])

// The canvas changes position as the heading wraps on a phone, or the row
// of loop controls appears. Start the new layout at its last *screen* position.
function camera(canvas,sky) {
  const picture=canvas.parentElement
  const rack=picture.querySelector('.tags')
  const tags=[...rack.children]
  let departing
  const intro=document.querySelector('.intro'), story=document.querySelector('.case')
  const gloss=document.querySelector('#gloss'), controls=document.querySelector('figcaption')
  const anchors=[sky,intro,story,controls]
  const header=document.querySelector('header')
  const route=document.querySelector('#route')
  const rect=el=>el.getBoundingClientRect()
  const selected=()=>route.querySelector('[aria-current=step]')
  const mid=r=>r.top+r.height/2
  function snapshot() {
    return {
      roof:rect(picture), tops:anchors.map(el=>rect(el).top),
      labels:tags.map(el=>({name:el.textContent,opacity:Number(el.style.opacity||1),box:rect(el)})),
      stop:selected() && rect(selected()).x+(parseFloat(route.style.getPropertyValue('--transfer'))||0)
    }
  }
  function reset() {
    departing?.remove()
    departing=null
    picture.style.transform=''
    for (const el of anchors) el.style.transform=''
    for (const tag of tags) {
      tag.style.opacity=''
      tag.style.translate=''
    }
    intro.style.removeProperty('--ink-in')
    story.style.removeProperty('--ink-in')
    route.style.removeProperty('--transfer')
  }
  function frame(before,{dir,pull},navigation) {
    const after=snapshot()
    const scale=before.roof.width/after.roof.width
    let offset=mid(before.roof)-mid(after.roof)
    const dy=before.tops.map((top,i)=>top-after.tops[i])
    // Preserve the whole ledge, even as the trigger strip appears on a phone.
    // Controls follow the floor, not its zoom. Neither is ever disabled.
    const phone=rect(gloss).bottom<=after.roof.top
    const limit=(phone?before.roof.top:before.tops[2])-rect(gloss).bottom-8
    dy[1]=Math.max(rect(header).bottom+8-after.tops[1],Math.min(dy[1],limit))
    if (phone) {
      const room=Math.max(0,dy[1]-limit)
      offset+=room
      dy[0]+=room
      dy[3]+=room
      dy[2]=Math.max(dy[2],rect(controls).bottom+dy[3]-rect(story).top+8)
    } else dy[2]=Math.max(dy[2],rect(gloss).bottom+dy[1]-rect(story).top+8)
    const pins=after.labels.map(tag=>before.labels.find(old=>old.name===tag.name))
    // Only the paint layer has old names. The accessible description and
    // controls already describe the destination when the command returns.
    if (navigation) {
      departing=rack.cloneNode(true)
      departing.classList.add('departing')
      before.labels.forEach((old,i)=>{
        const tag=departing.children[i]
        tag.textContent=old.name
        if (pins.includes(old) || old.opacity<1) tag.hidden=true
      })
      picture.append(departing)
    }
    return t=>{
      const travel=ease(0,1,t), lift=Math.sin(Math.PI*travel)*pull
      const settle=1-ease(0,.84,t)
      const k=1+(scale-1)*settle-lift
      const y=Math.round(offset*settle+dir*lift*after.roof.height*.25)
      picture.style.transform=`translateY(${y}px) scale(${k})`
      anchors.forEach((el,i)=>{
        if (dy[i]) el.style.transform=`translateY(${Math.round(dy[i]*settle)}px)`
      })
      if (navigation) {
        intro.style.setProperty('--ink-in',.56+.44*ease(0,.27,t))
        story.style.setProperty('--ink-in',.5+.5*ease(.04,.36,t))
        const out=ease(0,.24,t)
        if (out===1) departing.remove()
        else {
          departing.style.opacity=1-out
          departing.style.translate=`0 ${Math.round(12*out)}px`
        }
      }
      // A travelling nameplate follows its machine (e.g. Model); only
      // genuinely new legends pin down, in the order the lifts reach deck.
      pins.forEach((from,i)=>{
        const tag=tags[i]
        if (!from) {
          const delay=.5+(i-1)*dir*.08, u=ease(delay,delay+.31,t)
          tag.style.opacity=u
          tag.style.translate=`0 ${Math.round((u-1)*8)}px`
        } else {
          const u=1-ease(.06,.91,t)
          const to=after.labels[i].box
          const dx=(from.box.x+from.box.width/2-before.roof.x)/scale-(to.x+to.width/2-after.roof.x)
          const rise=(from.box.bottom-before.roof.top)/scale-(to.bottom-after.roof.top)
          tag.style.translate=`${Math.round(dx*u)}px ${Math.round(rise*u)}px`
          tag.style.opacity=1-(1-from.opacity)*u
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
  // Ambient animation and stepped examples keep their original ten-frame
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
  function show(next,before,demo=false) {
    const old=state
    state=next
    const {step,phase,variant,index}=next
    const distance=old?index-old.index:0
    const exchange=old?.step===step && (old.variant!==variant || (demo && switches.has(step.id)))
    city.select(step.act)
    if (!old || !moving() || (!distance && !exchange)) return settle(demo)
    stop()
    const journey=switchyard(live,layout(step,phase,variant),distance)
    const move=view.frame(before,journey,!!distance)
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
