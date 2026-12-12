import { blue, cream, gold, ice, ink, lilac, mint, navy, pink, red, pixels } from './pixels.js'
import { belt, dock } from './dock.js'
import { workshop } from './workshop.js'

// One row per call. The pale, hollow bays are unused, not extra capacity.
function bays(p,id,phase,frame,progress) {
  const { rect, cut, stroke, glow, line } = p
  const cache=id==='caching', compact=id==='compaction'
  const rows = cache ? [99,139] : [126]
  for (const [j,y] of rows.entries()) {
    cut(36,y-34,248,43,6,ink)
    cut(38,y-32,244,38,5,blue)
    cut(40,y-30,240,32,4,navy)
    for (let i=0;i<10;i++) {
      const x=46+i*23
      let c
      if (cache) {
        if (i<7) c=j && phase && !i ? red : i<2 ? gold : mint
        else if (j) c=pink
      } else if (compact) {
        if (i<2) c=mint
        else if (i<(phase?9-Math.round(progress*5):9)) c=phase?gold:pink
      } else if (i<2) c=pink
      else if (i<6) c=mint
      else if (phase && i<6+Math.round(progress*3)) c=gold
      cut(x,y-27,21,27,2,ink)
      cut(x+2,y-25,17,23,1,c || blue)
      if (c) {
        rect(x+2,y-23,17,2,cream)
        rect(x+2,y-6,17,4,'#22183c66')
        for (let k=0;k<4;k++) rect(x+5,y-17+2*k,10-k%2*3,1,navy)
        if (cache && j && !phase && i<7) {
          line(x+8,y-41,x+8,y-34,mint,2)
          line(x+11,y-41,x+11,y-34,mint,2)
        }
      } else {
        rect(x+3,y-24,15,21,navy)
        rect(x+7,y-15,7,2,lilac)
        rect(x+10,y-18,1,8,lilac)
      }
    }
    rect(46,y+4,228,1,ink)
    if (cache) rect(46,y+4,phase ? 3 : 160,1,phase ? red : mint)
  }
  if (cache) {
    if (phase) {
      stroke([[47,61],[55,53],[63,61]],red,3)
      stroke([[47,53],[55,61],[63,53]],red,3)
    }
    return
  }
  for (const [x,w,c] of [[46,44,pink],[92,90,mint],[184,90,phase?gold:lilac]]) {
    stroke([[x,93],[x,89],[x+w,89],[x+w,93]],compact?ice:c,2)
  }
  // The moving head presses a trace down to a short checkpoint.
  if (compact) {
    cut(125,41,70,23,4,ink)
    rect(128,43,64,16,blue)
    rect(130,44,60,3,ice)
    const y = 65+(phase?Math.round(progress*11):0)
    rect(143,60,34,y-57,ink)
    rect(146,60,28,y-60,lilac)
    cut(108,y,104,11,3,ink)
    rect(112,y+2,96,6,gold)
    for (let i=0;i<8;i++) line(118+i*11,y+2,114+i*11,y+6,navy,2)
  } else {
    glow(160,66,25,'#86fff976')
    rect(143,60,34,17,ink)
    rect(146,62,28,13,blue)
    rect(150,64,20,9,mint)
    rect(154+(frame%4),66,9,5,navy)
  }
}

function draw(p,step,phase,variant,frame,progress) {
  const { ctx, rect, cut, line, oval, stroke } = p
  const { put, courier, terminal, page, inbox, clock, server, archive, person, gate, monitor, funnel, dome, envelope, led, tick } = workshop(p,frame)
  ctx.clearRect(0,0,320,204)
  dock(p,frame,step.act)
  const on=phase!==0
  const l = [58,119], m = [160,97], r = [262,119]
  const left = (sprite,value,scale=1) => put(sprite,...l,value,scale)
  const centre = (sprite,value,scale=1.08) => put(sprite,...m,value,scale)
  const right = (sprite,value,scale=1,flip=false) => put(sprite,...r,value,scale,flip)
  const run = (points,c=mint,held=false) => belt(p,points,frame,c,held)
  const a = [l,[106,119],m], b = [m,[214,119],r]
  function forward(first=true,second=true) {
    run(a,mint,!first)
    run(b,gold,!second)
  }
  function back(first=true,second=true) {
    run(b.reverse(),gold,!first)
    run(a.reverse(),mint,!second)
  }
  function loopBack(active) {
    run([r,[192,154],[128,154],l],pink,!active)
  }
  function blocked(x,y) {
    cut(x-9,y-10,20,20,4,ink)
    line(x-4,y-5,x+4,y+4,red,3)
    line(x-4,y+4,x+4,y-5,red,3)
  }
  function helper() { put(courier,157,153,false,.62) }
  function parcel(from,to) {
    if (progress===1) return
    const x=from[0]+(to[0]-from[0])*progress
    const y=from[1]+(to[1]-from[1])*progress-19-13*Math.sin(progress*Math.PI)
    envelope(x,y)
  }
  function beacon(x,y,pass) {
    oval(x,y,10,10,ink)
    if (pass) put(()=>tick(-1,-1,mint),x,y,null,.8)
    else rect(x-5,y-1,11,3,gold)
  }
  switch (step.id) {
    case 'prompt':
      forward(true,!on)
      left(courier,!on,1.04)
      centre(terminal,'model',1.1)
      right(page,on?'off':'diff',1.08)
      if (on) parcel(l,m)
      else parcel(m,r)
      // Sockets and a coiled power cable on the near edge of the terminal.
      for (const c of [ink,blue]) {
        stroke([[144,98],[120,110],[120,125],[144,137],[174,137],[192,146]],c,c===ink?5:2)
      }
      cut(185,142,18,11,3,ink)
      led(188,146,mint); led(195,146,gold)
      break
    case 'context': case 'caching': case 'compaction':
      if (step.id==='context') {
        put(courier,60,95,true,.7)
        put(page,260,95,'diff',.7)
      } else if (step.id==='caching') put(archive,160,70,!on,.78)
      bays(p,step.id,phase,frame,progress)
      break
    case 'harness': case 'tools': {
      const allowed=on, result=phase===(step.id==='tools'?2:1)
      if (result) back()
      else forward(!on,allowed)
      loopBack(false)
      left(terminal,result?'code':'model',.89)
      centre(server,allowed,1.21)
      right(page,allowed?'stack':'plain')
      beacon(204,110,allowed)
      if (result) parcel(r,l)
      else if (allowed) parcel(m,r)
      else parcel(l,m)
      break
    }
    case 'definitions':
      run(a); run(on?b:b.reverse(),gold)
      left(page,'plain'); centre(terminal,on?'code':'model'); right(on?page:server,'plain')
      helper()
      break
    case 'skills': case 'disclosure': {
      const skills=step.id==='skills'
      run(a); run(b.reverse(),gold,!on)
      left(page,skills?'plain':'stack'); centre(terminal,on?'code':'model')
      right(skills?archive:page,skills?on:on?'plain':'off')
      if (on) parcel(r,m)
      helper()
      break
    }
    case 'mcp':
      if (on) back(); else forward()
      left(server); centre(terminal,'code'); right(archive,true)
      if (on) { put(page,106,125,'plain',.61); parcel(r,l) }
      else { helper(); parcel(l,r) }
      break
    case 'permissions': {
      const pass=phase===1 || phase===2
      forward(true,pass)
      left(courier); centre(gate,pass,1.24); right(page,pass?'done':'off')
      if (!pass) blocked(211,118)
      if (pass) parcel(m,r)
      if (phase===2) put(terminal,138,150,'model',.64)
      else if (phase===3) put(inbox,135,148,0,.8)
      else put(person,135,148,null,.84)
      break
    }
    case 'sandbox':
      forward(true,false)
      left(terminal,'code',.87); centre(inbox,1); centre(dome,null,1.07)
      right(server,false)
      if (on) blocked(212,118)
      else beacon(109,115,true)
      helper()
      break
    case 'delegates':
      if (on) run([r,[185,151],[135,151],l],gold)
      else { run(a); run(b.reverse(),mint) }
      left(terminal,'code',.84)
      for (let j=0;j<5;j++) put(page,116+j*22,92+Math.abs(2-j)*6,'stack',.72)
      right(courier,!on,1,true)
      if (on) {
        put(page,122,150,'plain',.6)
        parcel(r,l)
      }
      break
    case 'hooks':
      forward(true,phase===2)
      left(page,'plain'); centre(on?monitor:terminal,on?phase===2:'code'); right(gate,phase===2)
      if (phase===1) blocked(209,116)
      helper()
      break
    case 'engineering':
      forward(on,on)
      loopBack(false)
      left(clock,on?Math.min(1,progress*2):0); centre(courier,on); right(inbox,on && progress===1?2:1)
      if (on) parcel(m,r)
      blocked(167,153)
      break
    case 'curation':
      forward(true,on)
      left(page,'stack'); centre(funnel); right(page,on?'plain':'off')
      if (on) parcel(m,r)
      helper()
      break
    case 'plans': case 'memory': {
      const plan=step.id==='plans'
      run(a,mint,!on)
      run(plan?b:b.reverse(),gold,!on)
      left(plan?page:archive,plan?'done':on)
      centre(terminal,on?'check':'empty')
      right(page,plan&&!on?'off':'plain')
      if (on) parcel(l,m)
      else helper()
      break
    }
    case 'loops': {
      const pass=!variant && phase===1, stopped=on&&!variant
      forward(!stopped,!stopped)
      loopBack(!variant && !stopped)
      if (!variant) left(page,pass?'done':'stack')
      if (variant===1) left(person,null,1.16)
      if (variant===2) left(clock,true)
      if (variant===3) left(monitor,false)
      centre(terminal,pass?'check':'model')
      if (variant) right(server)
      else right(inbox,pass?1:2)
      if (phase===2) blocked(160,153)
      if (variant) beacon(160,153,false)
      if (pass) put(person,160,155,null,.86)
      break
    }
    case 'verification':
      forward(true,on)
      left(clock,true); centre(inbox,1,1.28); right(on?terminal:monitor,on?'model':true,.89)
      beacon(163,112,true)
      helper()
      break
    case 'graph':
      run([l,[162,68],r]); run([l,[150,156]],gold); run([[150,156],r],gold,!on)
      left(page,'diff'); put(inbox,161,73,1,.83); put(monitor,158,156,on?true:null,.97); right(gate,on)
      beacon(205,87,true); beacon(210,134,on)
      break
    case 'upstream':
      forward(true,on)
      left(on?clock:person,on,1.05); centre(on?server:inbox,on?true:2,1.2); right(on?inbox:page,on?1:'stack')
      helper()
      break
    case 'downstream':
      forward(!on,!on); loopBack(on)
      left(on?gate:page,on?false:'done'); centre(server,!on,1.2); right(monitor,!on)
      if (on) put(person,151,150,null,.8)
      else beacon(208,117,true)
      break
    case 'factories':
      forward(); loopBack(true)
      for (const x of [113,204]) put(server,x,81,true,.68)
      centre(terminal,'code',.91)
      left(page,'plain',.96); right(monitor,true)
      if (on) {
        put(monitor,175,144,true,.68)
        put(person,143,145,null,.95)
      } else {
        for (const [x,y] of [[89,136],[157,138],[227,136]]) put(person,x,y,null,.86)
      }
      break
  }
}

export function projection(canvas) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const p=pixels(canvas)
  let scene, frame=0, timer, paused, progress=1
  function paint() {
    draw(p,...scene,frame,progress)
    progress=Math.min(1,progress+.125)
    frame=(frame+1)%192
  }
  function play(change=false) {
    clearInterval(timer)
    if (!scene) return
    // Background tabs still need a complete illustration, but no clock.
    const animate=!document.hidden && !motion.matches && !paused
    frame=0
    progress=change && animate ? 0 : 1
    paint()
    if (animate) timer=setInterval(paint,100)
  }
  motion.addEventListener('change',()=>play())
  document.addEventListener('visibilitychange',()=>play())
  return (step,phase,variant,still)=>{
    const change=scene?.[0]===step && scene[1]!==phase
    scene=[step,phase,variant]
    paused=still
    play(change)
  }
}
