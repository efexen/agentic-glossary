// One logical pixel is one whole paint sample. Even diagonals stay on the grid.
export const ink = '#0a0b25', navy = '#1b1a42', violet = '#383475', blue = '#6154a2'
export const lilac = '#a69cd8', ice = '#dfdcff', cream = '#fff4ce', gold = '#ffce67'
export const mint = '#68ffdc', sea = '#239fb0', red = '#ff5758', wine = '#ab2951'
export const pink = '#ff92ad', orange = '#fa884e'

export function pixels(canvas) {
  const ctx = canvas.getContext('2d')
  const { round, abs } = Math
  function rect(x,y,w,h,color) {
    ctx.fillStyle = color
    ctx.fillRect(round(x),round(y),round(w),round(h))
  }
  function line(x,y,u,v,color,size=1) {
    const n = Math.max(abs(u-x),abs(v-y),1)
    for (let i=0;i<=n;i++) rect(x+(u-x)*i/n,y+(v-y)*i/n,size,size,color)
  }
  function stroke(points,color,size) {
    for (let i=1;i<points.length;i++) line(...points[i-1],...points[i],color,size)
  }
  function poly(points,color) {
    const rows = points.map(p=>p[1])
    for (let y=Math.min(...rows);y<Math.max(...rows);y++) {
      const columns = []
      points.forEach(([x1,y1],i)=>{
        const [x2,y2] = points[(i+1)%points.length]
        if (y>=Math.min(y1,y2) && y<Math.max(y1,y2)) columns.push(round(x1+(x2-x1)*(y-y1)/(y2-y1)))
      })
      columns.sort((a,b)=>a-b)
      for (let i=0;i<columns.length;i+=2) rect(columns[i],y,columns[i+1]-columns[i],1,color)
    }
  }
  function cut(x,y,w,h,r,color) {
    rect(x,y+r,w,h-r*2,color)
    for (let i=0;i<r;i++) {
      rect(x+r-i,y+i,w-2*(r-i),1,color)
      rect(x+r-i,y+h-1-i,w-2*(r-i),1,color)
    }
  }
  function oval(x,y,rx,ry,color) {
    for (let i=-ry;i<=ry;i++) {
      const d = round(rx*Math.sqrt(1-i*i/(ry+.3)**2))
      rect(x-d,y+i,d*2+1,1,color)
    }
  }
  function glow(x,y,r,color) {
    const light = ctx.createRadialGradient(x,y,0,x,y,r)
    light.addColorStop(0,color)
    light.addColorStop(1,color.slice(0,7)+'00')
    rect(x-r,y-r,r*2,r*2,light)
  }
  function star(x,y,r,color) {
    rect(x-r,y,2*r+1,1,color)
    rect(x,y-r,1,2*r+1,color)
    if (r>=3) rect(x-1,y-1,3,3,color)
  }
  return { ctx, rect, line, stroke, poly, cut, oval, glow, star }
}

export function seed(n) {
  return max => {
    n = (n * 16807) % 2147483647
    return Math.floor(n / 2147483647 * max)
  }
}
