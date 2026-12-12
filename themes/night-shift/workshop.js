import { ink, navy, violet, blue, lilac, ice, cream, gold, mint, sea, red, wine, pink, orange } from './pixels.js'

// Sprites are drawn from the centre of their footprints, from back to front.
export function workshop(p,frame) {
  const { ctx, rect, line, stroke, poly, cut, oval, glow, star } = p
  const bob = [0,-1,-2,-2,-1,0,1,1][(frame>>1)%8]
  function put(sprite,x,y,value,scale=1,flip=false) {
    ctx.save()
    ctx.translate(Math.round(x),Math.round(y))
    ctx.scale(flip?-scale:scale,scale)
    sprite(value)
    ctx.restore()
  }
  function led(x,y,c) {
    rect(x-1,y-1,5,5,ink)
    rect(x,y,3,3,c)
    rect(x,y,2,1,cream)
    glow(x+1,y+1,5,c+'55')
  }
  function foot(r=27,c=mint) {
    oval(0,1,r+4,7,'#0b0a29aa')
    cut(-r,-10,r*2,14,4,ink)
    cut(-r+2,-9,r*2-4,11,3,blue)
    rect(-r+3,-6,r*2-6,7,navy)
    rect(-r+5,-3,r*2-10,2,c)
    cut(-r+4,-15,r*2-8,12,3,ink)
    cut(-r+6,-13,r*2-12,8,2,lilac)
    rect(-r+8,-10,r*2-16,4,violet)
    glow(0,-4,r,c+'24')
  }
  function envelope(x,y,c=cream) {
    cut(x-12,y-8,25,17,2,ink)
    rect(x-10,y-6,21,13,c)
    rect(x-10,y+5,21,2,orange)
    stroke([[x-10,y-5],[x,y+2],[x+9,y-5]],wine,2)
    rect(x-2,y,5,4,red)
  }
  function courier(carry=true) {
    oval(0,1,26,6,'#0b0a29a0')
    for (const x of [-14,5]) {
      cut(x,-15,13,17,3,ink)
      cut(x+2,-10,10,9,2,red)
      rect(x+2,-5,10,3,wine)
      rect(x+3,-9,5,1,pink)
    }
    ctx.translate(0,bob)
    // Backpack, suit and shoulder joints.
    cut(-24,-30,18,23,3,ink)
    rect(-22,-26,9,15,wine)
    rect(-22,-26,3,12,red)
    cut(-16,-32,33,24,4,ink)
    cut(-13,-30,27,19,3,wine)
    rect(-12,-27,24,12,red)
    rect(-4,-25,10,12,cream)
    rect(-1,-22,5,4,orange)
    cut(14,-26,10,15,3,ink)
    rect(16,-23,6,7,red)
    // Radio aerial and a deep enamel helmet, lit from the upper left.
    rect(-10,-59,3,12,ink)
    cut(-13,-62,9,8,2,ink)
    cut(-11,-61,5,5,1,gold)
    rect(-10,-60,2,2,cream)
    glow(-9,-59,9,'#ffb44d59')
    cut(-22,-53,45,30,7,ink)
    cut(-20,-51,41,26,6,wine)
    cut(-20,-51,39,21,6,red)
    rect(-14,-51,25,2,pink)
    rect(-14,-49,9,2,cream)
    rect(-17,-47,4,2,pink)
    cut(-13,-45,36,21,5,ink)
    cut(-11,-43,32,16,4,'#222445')
    cut(-9,-41,29,13,3,ink)
    rect(-7,-42,9,1,blue)
    rect(-9,-41,3,2,blue)
    for (const x of [-3,11]) {
      const blink=frame%64===44
      rect(x,blink?-34:-39,5,blink?2:9,gold)
      rect(x,blink?-34:-39,4,2,cream)
      if (!blink) glow(x+2,-35,8,'#ffca5752')
    }
    cut(-24,-42,12,14,3,ink)
    cut(-22,-40,8,10,2,wine)
    rect(-21,-39,5,7,red)
    rect(-20,-38,3,3,cream)
    if (carry) envelope(11,-15)
    for (const x of [-13,18]) {
      cut(x,-19,10,10,3,ink)
      cut(x+2,-17,6,6,1,orange)
      rect(x+3,-17,4,2,gold)
    }
  }
  function terminal(mode='model') {
    foot(33)
    // Cooling hoses loop around the housing.
    for (const sign of [1,-1]) {
      const hose = [[sign*28,-37],[sign*38,-30],[sign*38,-15],[sign*31,-6]]
      stroke(hose,ink,5)
      stroke(hose,blue,3)
      stroke(hose,lilac)
    }
    cut(-30,-23,60,17,3,ink)
    rect(-27,-20,54,11,blue)
    rect(-27,-20,49,10,lilac)
    rect(-23,-15,23,4,ink)
    rect(-21,-14,20,1,blue)
    led(8,-15,gold)
    led(15,-15,mint)
    cut(-34,-67,69,49,7,ink)
    cut(-32,-65,65,45,6,blue)
    cut(-32,-65,59,42,6,lilac)
    cut(-31,-65,57,39,5,ice)
    rect(-25,-65,44,2,'#fffefa')
    rect(27,-55,5,25,blue)
    for (let i=0;i<5;i++) rect(28,-49+4*i,4,2,navy)
    cut(-29,-60,52,35,5,blue)
    cut(-28,-59,51,34,4,ink)
    cut(-25,-56,45,28,4,'#104156')
    cut(-24,-55,43,25,4,'#102a47')
    for (let y=-51;y<-29;y+=3) rect(-23,y,41,1,'#123557')
    stroke([[-23,-48],[-23,-52],[-20,-54],[-13,-54]],sea)
    glow(-3,-42,22,'#27e8cf61')
    if (mode==='model') {
      // The four-point signal is the model call, not a tool executor.
      for (let d=-11;d<=11;d++) {
        const w = Math.round(10*(1-Math.abs(d)/11)**2)
        rect(-3-w,-42+d,2*w+1,1,mint)
      }
      star(-3,-42,4,cream)
      star(8,-49,2,ice)
      star(-14,-35,1,ice)
    } else if (mode==='empty') {
      rect(-17,-38,9,2,mint)
    } else if (mode==='check') tick(-4,-42,mint)
    else {
      stroke([[-18,-49],[-12,-43],[-18,-37]],mint,3)
      rect(-4,-39,13,3,mint)
    }
    rect(-21,-23,12,1,ice)
  }
  function tick(x,y,c) {
    stroke([[x-8,y],[x-3,y+5],[x+6,y-6]],c,3)
  }
  function page(mode='diff') {
    foot(23,mode==='off'?blue:gold)
    if (mode==='off') return
    ctx.translate(0,bob)
    if (mode==='stack') {
      cut(-23,-57,33,40,1,ink)
      rect(-21,-55,30,37,sea)
      cut(-20,-60,33,40,1,ink)
      rect(-18,-58,30,37,pink)
    }
    poly([[-17,-57],[10,-57],[20,-47],[20,-13],[-17,-13]],ink)
    poly([[-15,-55],[9,-55],[18,-46],[18,-15],[-15,-15]],cream)
    rect(-15,-19,33,4,'#ffcf8f')
    poly([[8,-55],[18,-45],[8,-45]],orange)
    rect(-10,-49,12,3,wine)
    for (let i=0;i<4;i++) {
      const y=-41+6*i
      const c=mode==='diff'?'#087475':violet
      rect(-2,y,13-i%2*4,2,c)
      if (mode==='diff') star(-8,y,2,c)
      else rect(-11,y-1,5,4,i===0?sea:lilac)
    }
    if (mode==='done') {
      oval(11,-20,12,12,ink)
      oval(11,-20,10,10,sea)
      tick(10,-21,cream)
    }
    if (mode==='diff') { star(23,-51,3,gold); star(-22,-40,2,ice) }
  }
  function inbox(count=1) {
    foot(25,gold)
    if (count) envelope(count===1?0:-6,count===1?-34:-46+bob)
    if (count>1) envelope(6,-31)
    cut(-22,-29,44,22,3,ink)
    cut(-20,-27,40,18,2,orange)
    rect(-19,-26,38,6,gold)
    rect(-18,-26,36,2,cream)
    rect(-14,-23,28,4,ink)
    rect(-6,-16,12,4,cream)
    rect(-4,-15,8,2,wine)
  }
  function clock(progress) {
    foot(23)
    rect(-6,-25,12,17,ink)
    rect(-3,-22,6,12,blue)
    oval(0,-35,23,23,ink)
    oval(0,-35,21,21,sea)
    oval(0,-36,19,19,mint)
    oval(0,-36,17,17,navy)
    for (let i=0;i<12;i++) {
      const t=i*Math.PI/6
      rect(14*Math.cos(t)-1,14*Math.sin(t)-37,2,2,ice)
    }
    const angle=Number(progress)*Math.PI
    line(0,-36,Math.round(12*Math.sin(angle)),-36-Math.round(12*Math.cos(angle)),gold,2)
    line(0,-36,-9,-41,ice,2)
    oval(0,-36,2,2,red)
  }
  function server(active=true) {
    const light=active?mint:blue
    foot(26,light)
    for (let i=0;i<3;i++) {
      const y=-25-14*i
      cut(-21,y,42,16,3,ink)
      cut(-19,y+1,38,12,2,lilac)
      rect(-19,y+5,38,8,blue)
      rect(-16,y+5,31,7,navy)
      for (let j=0;j<4;j++) rect(-14+4*j,y+7,2,3,light)
      led(9,y+7,(i+frame)%9?gold:light)
    }
    rect(-14,-52,28,2,ice)
  }
  function archive(active) {
    foot(27,active?mint:blue)
    for (let i=0;i<3;i++) {
      const y=-20-i*14
      oval(0,y+6,21,6,ink)
      rect(-21,y-1,43,8,ink)
      oval(0,y+4,19,6,blue)
      rect(-19,y-2,39,8,blue)
      rect(-14,y,4,7,lilac)
      oval(0,y-2,21,6,ink)
      oval(0,y-2,19,4,ice)
      oval(0,y-2,12,3,active?mint:lilac)
      led(5,y+5,active?mint:gold)
    }
  }
  function person() {
    oval(0,1,16,4,ink)
    rect(-10,-17,20,17,ink)
    for (const x of [-8,2]) rect(x,-14,6,11,blue)
    cut(-14,-31,28,21,4,ink)
    rect(-11,-27,22,14,sea)
    rect(-8,-27,3,14,mint)
    rect(4,-27,3,14,mint)
    rect(-11,-18,22,2,cream)
    cut(-13,-46,26,21,4,ink)
    cut(-11,-44,19,16,3,'#c97455')
    rect(-8,-41,14,9,'#ffa572')
    rect(-6,-37,2,3,ink)
    rect(2,-37,2,3,ink)
    cut(-15,-51,29,14,5,ink)
    cut(-13,-49,25,11,4,orange)
    rect(-4,-49,6,11,gold)
    rect(-17,-41,30,4,ink)
    rect(-16,-41,28,2,gold)
  }
  function gate(position) {
    const open=Number(position)===1
    foot(24,open?mint:red)
    rect(-21,-46,13,36,ink)
    rect(-19,-44,9,31,blue)
    rect(-18,-42,3,28,lilac)
    cut(-24,-53,19,23,3,ink)
    oval(-15,-42,6,6,open?mint:red)
    glow(-15,-42,12,open?'#58ffdd66':'#ff2d6288')
    rect(-14,-25,40,10,ink)
    if (!position) {
      rect(-11,-23,33,6,cream)
      for (let j=0;j<4;j++) line(-7+j*8,-23,-11+j*8,-19,red,2)
    } else if (!open) {
      // Swing the striped boom about its pin. The lamp stays red until clear.
      const angle=position*.87, dx=Math.cos(angle), dy=-Math.sin(angle)
      const point=(r,h)=>[-14+r*dx-h*dy,-20+r*dy+h*dx]
      rect(-14,-26,39,12,navy)
      line(...point(3,-5),...point(35,-5),ink,10)
      line(...point(3,-3),...point(34,-3),cream,6)
      for (let j=0;j<4;j++) line(...point(7+j*8,-3),...point(4+j*8,1),red,2)
    } else {
      rect(-14,-26,39,12,navy)
      line(-10,-23,12,-50,ink,10)
      line(-9,-21,14,-48,cream,6)
      for (let j=0;j<4;j++) line(-8+j*6,-22-j*7,-5+j*6,-18-j*7,red,3)
    }
    oval(-14,-20,5,5,ink)
    oval(-14,-20,3,3,ice)
  }
  function monitor(safe) {
    const signal=safe===null?gold:safe?mint:red
    foot(26,signal)
    cut(-23,-51,46,36,4,ink)
    cut(-21,-49,42,32,3,lilac)
    rect(-19,-46,38,25,navy)
    for (let j=0;j<4;j++) rect(-19,-43+j*6,38,1,violet)
    if (safe===null) {
      for (let i=0;i<3;i++) rect(-11+i*9,-35,4,4,signal)
    } else stroke([[-17,-31],[-11,-31],[-8,-37],[-4,-28],[0,-33],[6,-33],[10,safe?-31:-42],[16,safe?-32:-43]],signal,2)
    led(11,-20,gold)
  }
  function funnel() {
    foot(30)
    poly([[-30,-53],[30,-53],[30,-41],[9,-22],[9,-10],[-9,-10],[-9,-22],[-30,-41]],ink)
    poly([[-27,-50],[27,-50],[27,-42],[6,-23],[6,-12],[-6,-12],[-6,-23],[-27,-42]],sea)
    poly([[-24,-45],[-7,-45],[-2,-22],[-5,-22]],mint)
    oval(0,-50,30,6,ink)
    oval(0,-50,27,4,mint)
    oval(0,-50,22,3,navy)
    for (let i=0;i<4;i++) rect(-16+9*i,-58+(frame+3*i)%9,5,4,i%2?gold:ice)
  }
  function dome() {
    oval(0,-30,39,38,'#68ffdc30')
    for (let i=-38;i<=38;i++) {
      const h=Math.round(Math.sqrt(38**2-i*i))
      rect(i,-30-h,1,3,mint)
    }
    for (const x of [-38,38]) rect(x,-30,2,28,mint)
    stroke([[-24,-50],[-19,-55],[-15,-57]],ice,2)
    rect(-36,-3,74,3,mint)
  }
  return { put, foot, courier, terminal, page, inbox, clock, server, archive, person, gate, monitor, funnel, dome, led, envelope, tick }
}
