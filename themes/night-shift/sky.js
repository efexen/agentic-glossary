import { pixels, seed, gold, pink, ice, cream, mint } from './pixels.js'

// Paint the districts only on arrival or resize. Keep the windows separate
// from the moon so that near roofs can travel faster than distant lights.
function districtLayers(w,h,small,district) {
  const layers=[]
  function layer() {
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    layers.push(canvas)
    return pixels(canvas)
  }
  let { ctx, rect, oval, glow, star, line, poly } = layer()
  const sky = ctx.createLinearGradient(0,0,0,h)
  ;['#10102a','#191743','#393074','#83589f','#282557'].forEach((color,i)=>sky.addColorStop(i/4,color))
  rect(0,0,w,h,sky)

  const random = seed(1042+district)
  const left = small ? 0 : Math.floor(w*.39)
  const moonX = Math.round(w*(small ? .88 : .925)), moonY = Math.round(h*(small ? .077 : .144))
  const radius = Math.round(Math.min(w*.035,h*(small ? .052 : .075)))
  glow(moonX,moonY,radius*3,'#ebb6fe46')
  oval(moonX,moonY,radius,radius,cream)
  // Warm craters cut into the trailing limb.
  for (const [x,y,r] of [[-.55,.32,.26],[-.24,.59,.15],[-.68,-.08,.1],[.35,-.54,.17],[.62,-.36,.09],[.52,.55,.18]]) {
    const d = Math.round(radius*r)
    oval(moonX+Math.round(radius*x),moonY+Math.round(radius*y),d,d,'#ffdf99')
  }
  for (let i=0;i<w*.43;i++) {
    const x=random(w), y=random(h*.62)
    if (Math.hypot(x-moonX,y-moonY)<radius+4) continue
    const c = [ice,'#7d77ac','#7368ac','#4b497c',gold][random(5)]
    if (i%16===0) star(x,y,1+random(2),c)
    else rect(x,y,1,1,c)
  }
  for (let i=0;i<12;i++) {
    const x = i ? left+random(w-left) : moonX-8, y = i ? random(h*.38)+Math.round(h*.22) : moonY+Math.round(radius*.7)
    const c = i ? '#534485' : '#98709d'
    rect(x-24,y,56,1,c)
    rect(x-18,y-2,29,2,c)
    rect(x-7,y-3,11,1,c)
    rect(x+24,y+2,15,1,c)
  }
  // Three depths of buildings, with service lights and rooftop relay masts.
  function row(base,range,min,spread,wall,side,lit) {
    for (let x=-8;x<w;) {
      const width = min+random(spread), y = Math.round(h*base)-random(h*range)
      const ledge = Math.floor(width*.3)
      rect(x+1,y-2,width-3,2,wall)
      if (random(2)) rect(x+3,y-5,Math.floor(width/3),5,wall)
      if (!random(4)) {
        const peak = y-10-random(12)
        rect(x+4,peak,1,y-peak,wall)
        rect(x+4,peak,1,1,pink)
        rect(x+2,peak+6,5,1,wall)
        line(x+4,peak+7,x+8,y,wall)
        line(x+4,peak+7,x,y,wall)
      }
      rect(x,y,width,h-y,wall)
      rect(x+width-ledge,y,ledge,h-y,side)
      for (let j=y+3;j<h;j+=5) {
        for (let k=x+2;k<x+width-ledge-2;k+=4) {
          if (random(3)) rect(k,j,2,2,lit[random(lit.length)])
        }
      }
      if (!random(5)) rect(x+width-3,y+2,1,random(24)+4,lit[0])
      x+=width+random(4)
    }
  }
  ;({rect,oval,line,poly}=layer())
  row(.71,.24,7,17,'#514382','#443977',['#aa6695','#675790','#675790'])
  // Landmarks behind the neighbouring roofs, at the edge of the stage.
  const wall='#2e285a', trim='#7866a4'
  if (!small) {
    const x=Math.round(w*.966), y=Math.round(h*.45)
    rect(x-12,y,24,h-y,wall)
    rect(x-12,y,3,h-y,'#473378')
    for (let j=0;j<7;j++) rect(x-10,y+4+j*6,17,2,j%3?trim:'#f5a198')
    if (district===1) {
      oval(x,y-4,11,11,wall)
      line(x-2,y-7,x-16,y-21,wall,5)
      line(x-16,y-16,x-11,y-21,trim,2)
      rect(x-13,y-3,26,2,trim)
    } else if (district===2 || district===3) {
      rect(x-1,y-30,2,30,wall)
      rect(x-1,y-31,2,2,pink)
      poly([[x-9,y],[x,y-26],[x+10,y]],wall)
      for (let i=0;i<district;i++) {
        rect(x-11,y-19+8*i,22,6,wall)
        rect(x-10,y-17+8*i,18,1,mint)
      }
    } else if (district===4) {
      line(x-8,y,x+8,y-19,wall,2)
      line(x+8,y,x-8,y-19,wall,2)
      rect(x-9,y-26,18,17,wall)
      rect(x-9,y-16,18,2,trim)
      poly([[x-12,y-26],[x,y-32],[x+12,y-26]],wall)
    } else if (district===5) {
      rect(x-12,y-22,24,24,wall)
      oval(x,y-11,8,8,trim)
      line(x,y-11,x+4,y-11,gold); line(x,y-11,x,y-17,gold)
      poly([[x-14,y-22],[x,y-33],[x+14,y-22]],wall)
    } else {
      for (let i=0;i<3;i++) {
        rect(x-10+i*8,y-21-i*4,5,32,wall)
        rect(x-10+i*8,y-17-i*4,5,3,pink)
      }
    }
  }
  ;({rect,line}=layer())
  row(.84,.28,13,26,'#312964','#272258',['#dd8b9d','#5d508a','#7f659e','#7665ac'])
  ;({rect,line}=layer())
  row(1,.37,18,35,'#19183e','#12112e',[mint,gold,'#534995','#403980','#423881','#443779'])
  ;({ctx,rect}=layer())
  const veil = ctx.createLinearGradient(0,0,w,0)
  veil.addColorStop(0,'#10102aec')
  veil.addColorStop(.33,'#11112bd4')
  veil.addColorStop(.5,'#1612384a')
  veil.addColorStop(.66,'#1612381a')
  if (!small) rect(0,0,w,h,veil)
  const fade = ctx.createLinearGradient(0,0,0,h)
  fade.addColorStop(0,'#10102a')
  fade.addColorStop(small ? .047 : .09,'#10102a00')
  fade.addColorStop(.65,'#10102a00')
  fade.addColorStop(small ? .96 : 1,'#10102a')
  rect(0,0,w,h,fade)
  return layers
}

export function skyline(canvas) {
  const ctx=canvas.getContext('2d')
  let district,current,previous,interrupted
  function size() {
    const unit=Math.max(2,Math.round(canvas.clientWidth/550))
    const w=Math.round(canvas.clientWidth/unit), h=Math.round(canvas.clientHeight/unit)
    if (!district || !w || !h || (current && w===canvas.width && h===canvas.height)) return
    canvas.width=w
    canvas.height=h
    current=districtLayers(w,h,canvas.clientWidth<861,district)
    paint(1)
  }
  function paint(t,dir=1) {
    if (!current) return
    if (!previous || t===1) {
      for (const layer of current) ctx.drawImage(layer,0,0)
      interrupted=previous=null
      return
    }
    ctx.drawImage(previous[0],0,0)
    ctx.globalAlpha=t
    ctx.drawImage(current[0],0,0)
    for (let i=1;i<=3;i++) {
      const distance=dir*canvas.width*.042*i
      ctx.globalAlpha=1-t
      ctx.drawImage(previous[i],Math.round(-distance*t),0)
      ctx.globalAlpha=t
      ctx.drawImage(current[i],Math.round(distance*(1-t)),0)
    }
    ctx.globalAlpha=1
    ctx.drawImage(current[4],0,0)
    if (interrupted) {
      ctx.globalAlpha=1-t
      ctx.drawImage(interrupted,0,0)
      ctx.globalAlpha=1
    }
  }
  new ResizeObserver(size).observe(canvas)
  return {
    select(act) {
      // A second click partway through a district move starts with the
      // actual horizon, not the previous district all over again.
      if (previous) {
        interrupted=canvas.cloneNode()
        interrupted.getContext('2d').drawImage(canvas,0,0)
      }
      if (district===act) return
      district=act
      if (!current) return size()
      previous=current
      current=districtLayers(canvas.width,canvas.height,canvas.clientWidth<861,act)
    },
    travel(t,dir) { if (previous) paint(t,dir) }
  }
}
