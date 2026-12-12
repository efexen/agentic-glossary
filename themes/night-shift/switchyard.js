// The roof is one place. Keep machines with the same job on deck; exchange
// everything else through the floor. The later stop names a move in BOTH
// directions. A long jump takes the express lift, never a queue of short trips.
const moves={
  context:'unfold', caching:'duplicate', harness:'district',
  definitions:'shuttle', tools:'shuttle', skills:'shuttle',
  disclosure:'shelf', mcp:'shelf', compaction:'district',
  permissions:'unfold', sandbox:'perimeter', delegates:'fan', hooks:'fan',
  engineering:'clock', curation:'district', plans:'shelf', memory:'shelf',
  loops:'orbit', verification:'count', graph:'fork', upstream:'district',
  downstream:'release', factories:'wide'
}
const mix=(a,b,t)=>a+(b-a)*t
const roundMix=(a,b,t)=>Math.round(mix(a,b,t))
export function ease(start,end,t) {
  const u=Math.max(0,Math.min(1,(t-start)/(end-start)))
  return u*u*(3-2*u)
}

// Retarget from the last painted coordinates, including partially raised lifts.
function pairs(before,after) {
  const rest=new Map(before.map(part=>[part.key,part]))
  const matched=after.map(part=>{
    const source=rest.get(part.key)
    rest.delete(part.key)
    return [source,part]
  })
  for (const part of rest.values()) matched.push([part,null])
  return matched
}

function glide(a,b,t,move) {
  // Clear the middle track just ahead of the CRT. On the return trip
  // the server waits for the model to move out of its berth.
  const shuttle=move==='shuttle' && a.type==='server'
  const u=shuttle ? (a.x<b.x?ease(0,.78,t):ease(.22,1,t)) : ease(.06,.91,t)
  const arc=4*u*(1-u)
  const piece={...(u<.5?a:b),
    x:roundMix(a.x,b.x,u), y:roundMix(a.y,b.y,u),
    scale:mix(a.scale,b.scale,u), lift:mix(a.lift,1,u)
  }
  const across=Math.abs(b.x-a.x)
  // Distinct depth lanes keep the courier in front of the equipment, and
  // the release sheet travelling around (not through) the central server.
  if (piece.type==='courier' && across>10) {
    piece.y+=Math.round(16*arc-5*Math.abs(Math.sin(2*Math.PI*u)))
    piece.scale*=1-.12*arc
  } else if (piece.type==='page' && across>40) {
    piece.y+=Math.round((move==='release'?42:32)*arc)
    piece.scale*=1-.26*arc
  } else if (piece.type==='terminal' && across>10) {
    piece.y-=Math.round(14*arc)
  } else if (piece.type==='monitor' && move==='fork') {
    piece.y+=Math.round(13*arc)
  } else if (piece.type==='inbox' && move==='count') {
    piece.y+=Math.round(25*arc)
    piece.scale+=.13*arc
  }
  if (piece.type==='terminal' && move==='orbit') piece.scale*=1-.3*arc
  if (piece.type==='gate' && move==='controls') {
    // The monitor reports first; only then can the join open.
    const opening=b.value?ease(.49,.95,t):ease(.04,.48,t)
    piece.value=mix(Number(a.value),Number(b.value),opening)
  }
  if (piece.type==='page' && move==='shelf' && a.value!==b.value) piece.y-=Math.round(9*arc)
  if (piece.type==='bank' && a.value.id!==b.value.id) {
    piece.value={...b.value,prior:a.value,scan:ease(.13,.7,t),reverse:b.value.id==='context'}
  }
  if (across>35 && ['terminal','inbox','server','monitor'].includes(piece.type)) {
    piece.skid={start:a.x,end:b.x,arc}
  }
  return piece
}

function exchange(piece,t,move,dir) {
  // t runs backwards for an outgoing piece. The lift order reverses with it.
  const across=(piece.x-160)/204*dir
  const {key,type}=piece
  let start=.4+.24*across, end=.89+.17*across
  // A district transfer relays from one side to the other; don't empty the
  // entire stage at the midpoint, even between unrelated pieces of kit.
  if (move==='district' || move==='express' || move==='unfold') {
    start=.39+.55*across
    end=.79+.34*across
  }
  if (type==='blocked' || type==='beacon') { start=.71; end=.97 }
  if (type==='bank') { start=.19; end=.87 }
  if (type==='dome') { start=.53; end=.99 }
  if (move==='shelf') { start=.33-.19*across; end=.88-.19*across }
  if (move==='clock' && type==='clock') { start=.27; end=.78 }
  if (move==='perimeter' && type==='inbox') { start=.27; end=.76 }
  if (move==='wide' && type==='person') { start=.56+.1*across; end=.95+.07*across }
  const item={...piece,lift:piece.lift*ease(start,end,t)}
  if (key==='bank:copy' && move==='duplicate') {
    // First raise the existing rack, then draw the second call out beneath it.
    item.y=roundMix(98,piece.y,ease(.38,.91,t))
    item.lift=piece.lift*ease(.43,.82,t)
  }
  if (key.startsWith('page:file')) {
    const delay=move==='fan'?Math.abs(piece.x-160)/500:0
    item.x=roundMix(160,piece.x,ease(.36+delay,.9+delay,t))
    item.lift=piece.lift*ease(.21+delay,.71+delay,t)
  }
  if (type==='server' && move==='wide') item.x=roundMix(160,piece.x,ease(.21,.89,t))
  return item
}

function reroute(a,b,t,move) {
  if (!a || !b) {
    const rail=a||b, u=b?t:1-t
    const circuit=rail.key==='return' && move==='orbit'
    return {...rail,reach:rail.reach*ease(circuit ? .15 : .27,.88,u)}
  }
  const u=ease(.14,.85,t)
  // Keep the physical belt in place when the data flow reverses. The join
  // has a two-segment top run but just a single segment from scan to gate.
  const reversed=(a.points.at(-1)[0]-a.points[0][0])*(b.points.at(-1)[0]-b.points[0][0])<0
  const start=reversed?[...a.points].reverse():a.points
  const end=b.points
  function vertices(list,other) {
    if (list.length===other.length || list.length!==2) return list
    const [[x,y],[v,w]]=list
    return [[x,y],[(x+v)/2,(y+w)/2],[v,w]]
  }
  const first=vertices(start,end), last=vertices(end,start)
  const points=first.map(([x,y],i)=>[roundMix(x,last[i][0],u),roundMix(y,last[i][1],u)])
  if (reversed && u<.5) points.reverse()
  return {...(u<.5?a:b),points,reach:mix(a.reach,1,u)}
}

export function switchyard(from,to,distance) {
  const dir=Math.sign(distance)||1
  const move=distance===0?'controls':Math.abs(distance)>1?'express':moves[(dir>0?to:from).step.id]
  const district=from.step.act!==to.step.act
  const pull=move==='express' ? .26 : move==='wide' ? .18 : district ? .15 : move==='fork' ? .075 : 0
  const duration=move==='controls'?420:move==='express'?670:district?790:move==='shelf'?510:650
  const machines=pairs(from.pieces,to.pieces), belts=pairs(from.rails,to.rails)
  function at(t) {
    if (t<=0) return from
    if (t>=1) return to
    const pieces=machines.map(([a,b])=>a && b ? glide(a,b,t,move) :
      exchange(a||b,b?t:1-t,move,b?dir:-dir)).filter(piece=>piece.lift>0)
    // Sort only moving poses. The two stacks of a rack and the dome stay
    // above their contents; a carried parcel is always in the foreground.
    const depth=piece=>piece.type==='envelope'?200:piece.y
    pieces.sort((a,b)=>depth(a)-depth(b))
    const rails=belts.map(([a,b])=>reroute(a,b,t,move)).filter(rail=>rail.reach>0)
    const transfer=district && {from:from.step.act,to:to.step.act,t:ease(.02,.96,t)}
    return {step:t<.5?from.step:to.step,pieces,rails,transfer}
  }
  return {duration,dir,pull,at}
}
