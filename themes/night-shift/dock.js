import { ink, navy, violet, blue, lilac, ice, cream, gold, mint, sea, pink, red, orange, seed, pixels } from './pixels.js'

// The cutaway roof has a different illuminated fascia in each district.
const accents=[mint,gold,pink,'#99caff','#be9eff',orange]
function platform(p,act,on) {
  const { rect, poly, stroke, line, cut, glow, oval, ctx } = p
  const tint=accents[act-1]
  const outline = [[8,108],[98,63],[222,63],[312,108],[312,115],[190,176],[130,176],[8,115],[8,108]]
  const layer = (z,c) => poly(outline.map(([x,y])=>[x,y+z]),c)
  glow(160,118,102,'#9680ff77')
  layer(21,ink)
  layer(18,navy)
  layer(14,violet)
  for (const right of [false,true]) {
    ctx.save()
    if (right) { ctx.translate(320,0); ctx.scale(-1,1) }
    for (let i=0;i<118;i+=2) {
      const x=10+i, y=118+i/2
      rect(x,y,2,15,right?'#282450':'#4b4584')
      rect(x,y+13,2,3,navy)
      if (i%30>=24) rect(x,y,2,17,ink)
      if (i%30<22) {
        rect(x,y+5,2,6,ink)
        if (i%6) rect(x,y+6,2,3,i%60<25?tint:blue)
      }
      rect(x,y+14,2,1,blue)
    }
    // A copper return pipe follows the slope of the wall.
    const pipe = [[27,130],[27,143],[33,149],[72,168],[78,168],[82,164],[82,157]]
    stroke(pipe,ink,5)
    stroke(pipe,orange,3)
    stroke(pipe,gold)
    for (const [x,y] of [[26,134],[81,161]]) {
      rect(x,y,6,3,navy)
      rect(x,y,5,1,lilac)
    }
    ctx.restore()
  }
  layer(6,ink)
  layer(4,blue)
  layer(2,lilac)
  layer(0,'#4c4784')
  // Diamond paving, rivet inlays and the sunken equipment bed.
  const floor = [[15,110],[103,66],[217,66],[305,110],[181,172],[139,172]]
  poly(floor,'#353665')
  for (let y=67;y<172;y++) {
    const edge = y<=110 ? 15+(110-y)*2 : 15+(y-110)*2
    for (let x=edge;x<320-edge;x+=2) {
      const u=(x+2*y)%40, v=(x-2*y+400)%40
      if (!u || !v) rect(x,y,2,1,navy)
      else if (u===2 || v===2) rect(x,y,2,1,'#4b4980')
    }
  }
  const dust=seed(1042)
  for (let i=0;i<120;i++) rect(67+dust(187),85+dust(46),dust(3)+1,1,i%2?'#5a5693':violet)
  for (const right of [false,true]) {
    ctx.save()
    if (right) { ctx.translate(320,0); ctx.scale(-1,1) }
    line(10,109,96,66,ice)
    for (let i=0;i<5;i++) {
      const x = 110+6*i,y=158+3*i
      line(x,y,x-6,y+3,ink,3)
      line(x,y+1,x-4,y+3,gold,2)
    }
    // Lazy cables between the corner beacons.
    stroke([[20,93],[27,98],[36,99],[55,93],[94,70],[104,49]],ink,2)
    for (const [x,y] of [[103,71],[20,111]]) {
      oval(x,y,7,3,ink)
      cut(x-4,y-6,9,7,2,blue)
      rect(x-2,y-24,5,20,ink)
      rect(x-1,y-22,1,17,lilac)
      rect(x-3,y-20,7,2,navy)
      rect(x-1,y-28,2,5,ink)
      cut(x-3,y-26,7,6,1,ink)
      rect(x-2,y-25,5,3,on?red:orange)
      rect(x-1,y-25,2,2,cream)
      glow(x,y-23,9,on?'#ff587993':'#ff587938')
    }
    ctx.restore()
  }
  cut(128,177,64,18,3,ink)
  cut(130,178,60,15,2,blue)
  cut(131,179,58,12,2,navy)
  for (let i=0;i<6;i++) {
    rect(136+9*i,182,6,6,i<act?tint:violet)
    rect(136+9*i,183,6,1,i<act?cream:blue)
  }
  for (const [x,y] of [[89,129],[230,129],[116,143],[203,143]]) {
    line(x-4,y,x,y+2,ink,2)
    line(x,y+2,x+4,y,ink,2)
    rect(x,y,2,2,tint)
  }
}

// Camera moves run at display cadence. Don't rasterize the whole tiled floor
// at that rate: only the two beacon states differ within a district.
const roofs=new Map()
function roof(act,on) {
  const key=`${act}:${on}`
  if (!roofs.has(key)) {
    const layer=document.createElement('canvas')
    layer.width=320
    layer.height=204
    platform(pixels(layer),act,on)
    roofs.set(key,layer)
  }
  return roofs.get(key)
}

// During a change of district the route light travels along the copper
// edge of the roof, relighting its windows and the act counter as it passes.
function relay({ctx,rect,glow,star},on,{from,to,t}) {
  const dir=Math.sign(to-from), tip=Math.round(346*(dir>0?t:1-t))-(dir<0?26:0)
  const edge=Math.min(320,Math.max(0,tip))
  const old=roof(from,on), next=roof(to,on)
  const left=dir>0?next:old, right=dir>0?old:next
  if (edge>0) ctx.drawImage(left,0,0,edge,204,0,0,edge,204)
  if (edge<320) ctx.drawImage(right,edge,0,320-edge,204,edge,0,320-edge,204)
  for (let i=26;i>=0;i--) {
    const x=tip-i*dir
    if (x<9 || x>310) continue
    const y=175-Math.max(0,Math.abs(x-160)-30)*.5
    if (!i) {
      glow(x,y,13,'#ffe8aa99')
      star(x,y,4,cream)
    } else if (i<14 || i%4<2) rect(x,y,2,i<10?3:2,i<8?cream:accents[to-1])
  }
}

export function dock(p,frame,act,transfer) {
  const {ctx,oval,star}=p
  const on=frame%24<18
  if (transfer) relay(p,on,transfer)
  else ctx.drawImage(roof(act,on),0,0)
  for (let j=0;j<3;j++) {
    const n=(frame+8*j)%26
    const x = 212+Math.round(Math.sin(n*.27)*3)
    oval(x,62-n,1+Math.floor(n/7),1+Math.floor(n/11),'#dbd6ff46')
  }
  for (const [x,y] of [[107,33],[291,58],[32,69],[204,24]]) {
    if ((frame+x)%32<8) star(x,y,2,cream)
  }
}

// A conveyor with a visible direction even at frame zero. A held belt is dark.
export function belt(p,points,frame,color=mint,held=false,reach=1) {
  const { rect, stroke, glow } = p
  if (reach<1) {
    const position=reach*(points.length-1), i=Math.floor(position)
    const [x,y]=points[i], [u,v]=points[i+1]
    points=[...points.slice(0,i+1),[Math.round(x+(u-x)*(position-i)),Math.round(y+(v-y)*(position-i))]]
  }
  const path = n => points.map(([x,y])=>[x-n,y-n])
  stroke(path(5),ink,11)
  stroke(path(3),held?violet:sea,7)
  stroke(path(2),navy,5)
  if (reach<1) {
    const [x,y]=points.at(-1)
    rect(x-3,y-3,7,7,held?blue:color)
    rect(x-1,y-1,3,3,cream)
    return
  }
  for (let j=1;j<points.length;j++) {
    const [x,y]=points[j-1], [u,v]=points[j]
    const length = Math.hypot(u-x,v-y), dx=(u-x)/length, dy=(v-y)/length
    for (let i=8;i<length-3;i+=12) {
      const a=x+i*dx, b=y+i*dy
      for (const s of [-2,2]) p.line(a-dx*2+dy*s,b-dy*2-dx*s,a,b,held?blue:color,2)
    }
    if (held) continue
    const t=(frame%24)/24
    const a=x+(u-x)*t, b=y+(v-y)*t
    glow(a,b,8,color+'80')
    rect(a-2,b-2,5,5,color)
    rect(a-1,b-2,3,2,cream)
  }
}
