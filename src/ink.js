// Drawing vocabulary shared by every scale. All coordinates are local to a group.
export const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('')
export const at = (x,y,body,scale=1,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`
export const path = (d,kind='') => `<path class="${kind}" d="${d}"/>`
export const circle = (x,y,r,kind='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${kind}"/>`
export const box = (x,y,w,h,r=0,kind='paper') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${kind}"/>`
export const text = (x,y,value,kind='') => `<text x="${x}" y="${y}" class="${kind}">${value}</text>`
export const flow = (d,kind='') => path(d,`route ${kind}`)+path(d,`train ${kind}`)
export const ticks = (r,n) => repeat(n,i => at(0,0,path(`M0 -${r}v${i%5?5:13}`,'fine'),1,360*i/n))
export function person(x,y) {
  return at(x,y,circle(0,0,35,'sheet')+circle(0,-8,8)+path('M-17 16a17 17 0 0 1 34 0'))
}
export function letter(x,y,s=1) {
  return at(x,y,box(-40,-27,80,54,3,'sheet')+path('M-40 -26L0 4L40 -26M-40 27L-9 -3M40 27L9 -3'),s)
}
export function page(x,y,lines,angle=0) {
  return at(x,y,path('M-71 -79H43L71 -51V79H-71Z','sheet')+path('M43 -79V-51H71')+
    path('M-49 -51h24','hot')+lines.map((line,i)=>text(0,-12+i*28,line,'small')).join(''),1,angle)
}
export function spindle(r=1) {
  return at(0,0,`<g class="spindle">${repeat(22,i=>`<ellipse rx="50" ry="105" transform="rotate(${i*180/22})"/>`)}</g>`+
    circle(0,0,39,'sun')+circle(0,0,27,'light')+path('M-12 0H12M0 -12V12','light'),r)
}
export function instrument() {
  return circle(0,0,249,'ghost')+circle(0,0,229,'ghost dashed')+ticks(248,120)+
    path('M-332 0H332M0 -267V267','ghost')+circle(0,-249,5,'ink')+circle(0,249,5,'ink')+
    text(0,-173,'01  /  INFERENCE','small')+text(0,185,'Model','name')
}
export function receipt() {
  const edge = repeat(10,()=> 'l8 -7 8 7')
  return path(`M-80 94${edge}V-94H-80Z`,'sheet')+path('M-62 -66H62M-62 54H62','dashed fine')+
    text(0,-37,'#1042','warm')+text(0,-3,'Recreate','script')+text(0,26,'the retry.','script')+repeat(21,i=>path(`M${-53+i*5} 65v11`,i%3?'fine':''))
}
export function call() {
  return flow('M-199 0H-109','hot')+flow('M107 0H190','hot')+spindle()+
    at(277,0,page(0,0,[],5)+at(0,0,text(0,-10,'+ test','cool')+text(0,19,'+ retry()','cool')+path('M-46 43H37','fine'),1,5))+
    text(-275,145,'Prompt','name')+text(276,145,'Reply','name')
}
export function workbench() {
  return box(-365,-226,730,468,21,'shadow')+box(-365,-237,730,468,21)+
    path('M-364 -166H364M-364 142H364','fine')+text(0,-193,'CONTEXT WINDOW')+
    `<g class="budget">${repeat(32,i=>box(-331+i*20.8,169,16,32,2,i<7?'ink':i<17?'sun':i<23?'hatch':'blank'))}</g>`
}
export function casing() {
  return box(-374,-269,748,558,80,'shadow')+box(-374,-279,748,558,80,'stone')+
    box(-361,-266,722,532,70,'blank')+repeat(4,i=>at(i%2?322:-322,i<2?-220:220,circle(0,0,10)+path('M-5 5L5 -5')))+
    text(0,-213,'HARNESS','wide')+text(0,236,'ASSEMBLE   /   RUN   /   RETURN')
}
