import { pixels, seed, gold, pink, ice, cream, mint } from './pixels.js'

// The city is a separate, still layer. Don't repaint windows on animation ticks.
export function skyline(canvas) {
  const small = canvas.clientWidth < 861
  const unit = Math.max(2,Math.round(canvas.clientWidth/550))
  const w = canvas.width = Math.round(canvas.clientWidth/unit)
  const h = canvas.height = Math.round(canvas.clientHeight/unit)
  if (!w || !h) return
  const { ctx, rect, oval, glow, star, line } = pixels(canvas)
  const sky = ctx.createLinearGradient(0,0,0,h)
  ;['#10102a','#191743','#393074','#83589f','#282557'].forEach((color,i)=>sky.addColorStop(i/4,color))
  rect(0,0,w,h,sky)
  const random = seed(1042)
  const left = small ? 0 : Math.floor(w*.39)
  const moonX = Math.round(w*.891), moonY = Math.round(h*.15), radius = Math.round(Math.min(w*.036,h*.075))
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
  row(.71,.24,7,17,'#514382','#443977',['#aa6695','#675790','#675790'])
  row(.84,.28,13,26,'#312964','#272258',['#dd8b9d','#5d508a','#7f659e','#7665ac'])
  row(1,.3,18,35,'#19183e','#12112e',[mint,gold,'#534995','#403980','#423881','#443779'])
  const veil = ctx.createLinearGradient(0,0,w,0)
  veil.addColorStop(0,'#10102aec')
  veil.addColorStop(.33,'#11112be6')
  veil.addColorStop(.66,'#1612381a')
  if (!small) rect(0,0,w,h,veil)
  const fade = ctx.createLinearGradient(0,0,0,h)
  fade.addColorStop(0,'#10102a')
  fade.addColorStop(small ? .14 : .09,'#10102a00')
  fade.addColorStop(.65,'#10102a00')
  fade.addColorStop(small ? .96 : 1,'#10102a')
  rect(0,0,w,h,fade)
}
