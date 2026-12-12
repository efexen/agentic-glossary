// Measure the ink before the score changes. Each line keeps its own wrap and
// alignment in flight; never interpolate paragraph widths or scale the type.
const words = ':scope > article :is(.chapter,h1,.gloss), :scope > aside > *, :scope > figure > figcaption'
const blocks = spread => [...spread.querySelectorAll(words)]
const shift = (x,y) => `${x}px ${y}px`

export function impression(spread) {
  const origin = spread.getBoundingClientRect()
  return blocks(spread).map(node => {
    const rect = node.getBoundingClientRect()
    const style = getComputedStyle(node)
    const ink = node.cloneNode(true)
    ink.removeAttribute('id')
    ink.inert = true
    ink.classList.add('impression-copy')
    // The old form's typography will no longer match the spread's selectors.
    Object.assign(ink.style,{
      position:'absolute', margin:'0', transform:'none', translate:'none',
      left:`${rect.left-origin.left}px`, top:`${rect.top-origin.top}px`,
      width:`${rect.width}px`, height:`${rect.height}px`, textAlign:style.textAlign,
      font:style.font, lineHeight:style.lineHeight, textWrap:style.textWrap
    })
    return {ink,rect,opacity:Number(style.opacity),align:style.textAlign}
  })
}

export function register(spread,old,dir,play) {
  const nodes = blocks(spread)
  const layout = nodes.map(node=>node.getBoundingClientRect())
  nodes.forEach((node,i)=>{
    const {ink,rect,opacity,align} = old[i]
    const next = layout[i]
    const dx = rect.left-next.left, dy = rect.top-next.top
    const near = Math.abs(dx)<90 && Math.abs(dy)<130
    // The running case and act are real anchors, not two copies dissolving.
    if (near && node.matches('.case,.chapter') && ink.textContent===node.textContent && align===getComputedStyle(node).textAlign) {
      play(node,[{translate:shift(dx,dy),opacity},{translate:'0px 0px',opacity:1}])
      return
    }
    const x = near ? dx : Math.sign(dx)*Math.min(48,Math.abs(dx)*.15)
    const y = near ? dy+dir*12 : Math.sign(dy)*Math.min(64,Math.abs(dy)*.2)
    // Both impressions travel together. Only the ink changes hands, while
    // the original is still moving. Already departing ink can finish on a tap.
    if (opacity>0) {
      spread.append(ink)
      play(ink,[{translate:'0px 0px',opacity},{offset:.52,opacity:0},{translate:shift(-x,-y),opacity:0}])
    }
    play(node,[{translate:shift(x,y),opacity:0},{offset:.24,opacity:0},{offset:.78,opacity:1},{translate:'0px 0px',opacity:1}])
  })
}
