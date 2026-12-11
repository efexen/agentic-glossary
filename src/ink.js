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
export const group = (kind, body) => `<g class="${kind}">${body}</g>`
export const screw = (x,y,r=9) => at(x,y,circle(0,1,10,'shadow')+circle(0,0,9,'paper')+path('M-4 4L4 -4'),r/9)
export const ruler = (x,y,width,n=40) => at(x,y,path(`M0 0h${width}`,'fine')+
  repeat(n+1,i=>path(`M${i*width/n} 0v${i%5?7:15}`,'fine')))
export const bars = (x,y,width,height) => at(x,y,repeat(31,i=>
  box(i*width/31,0,width/31*[.88,.36,.6,.24,.46][i%5],height,0,'solid')))

// A solid shuttle runs inside a double-edged channel. Per-plate delay classes
// let a request reach its destination before a result starts travelling back.
export function rail(d,kind='') {
  return group(`rail ${kind}`,path(d,'flange')+path(d,'channel')+
    `<path d="${d}" pathLength="1000" class="shuttle"/>`)
}
export function chevron(x,y,angle=0) {
  return at(x,y,path('M-6 -9L6 0L-6 9Z','ink'),1,angle)
}
export function spindle(r=1) {
  // Enamel bezel, lathe cuts, overlapping vanes and a small off-centre index.
  const vanes = repeat(36,i=>at(0,0,path('M-23 -18Q-39 -72 0 -107Q50 -79 33 -4L26 -5Q36 -68 0 -107Q-26 -75 -17 -22Z',i%3?'blade':'blade amber'),1,i*10))
  return at(0,0,circle(1,7,131,'shadow')+circle(0,0,131,'ink')+circle(0,0,126,'rim')+
    group('knurl',ticks(122,72))+circle(0,0,110,'sun')+circle(0,0,101,'rim')+
    group('spindle',vanes+circle(0,-111,6,'sheet'))+
    circle(0,0,42,'ink')+circle(0,0,36,'rim')+circle(0,0,28,'sun')+
    path('M-12 0Q0 0 0 -15Q0 0 12 0Q0 0 0 15Q0 0 -12 0Z','ivory'),r)
}
export function instrument() {
  return circle(0,0,258,'ghost')+circle(0,0,239,'ghost dashed')+ticks(258,120)+
    path('M0 -274V-219M0 219V274M-380 0H380','fine')+circle(0,-258,5,'ink')+circle(0,258,5,'ink')+
    text(0,-166,'Inference','script')+text(0,193,'Model','name')
}
export function receipt() {
  const slip = `M-95 122${repeat(10,()=> 'l9.5 -8 9.5 8')}V-125H-95Z`
  return at(4,8,path(slip,'shadow'))+path(slip,'sheet')+path('M-90 -58H90M-90 59H90','dashed fine')+
    text(0,-81,'#1042','warm')+text(0,-10,'Lose the ack.','script')+text(0,31,'Test the retry.','script')+bars(-68,75,136,22)
}
export function call() {
  return rail('M-228 0H-113','out')+rail('M115 0H234','out second')+
    chevron(-155,0)+chevron(155,0)+at(274,0,
      box(-94,-126,188,242,8,'shadow')+box(-96,-134,192,239,6,'paper')+
      box(-102,-113,204,26,10,'ink')+box(-86,-101,172,224,2,'sheet')+
      repeat(2,i=>at(i?-92:92,0,repeat(8,j=>circle(0,-65+j*21,3,'fine'))))+
      group('print',text(0,-46,'+ test','cool')+text(0,-5,'+ retry','cool')+text(0,36,'+ assert','cool'))+
      path('M-66 62H66M-66 78H20','fine')+path('M33 78h14','hot'))+
    text(-274,193,'Prompt','name')+text(274,193,'Text','name')
}
export function workbench() {
  return box(-370,-253,740,530,26,'shadow')+box(-370,-259,740,526,26,'hatch')+
    box(-370,-265,740,520,26,'paper')+box(-350,-187,700,304,12,'well')+
    ruler(-331,138,662)+[-1,1].map(d=>screw(d*334,-226)+screw(d*334,218)).join('')
}
export function casing() {
  return box(-375,-256,750,552,77,'shadow')+box(-375,-263,750,548,76,'ink')+
    box(-375,-276,750,548,76,'bevel')+box(-360,-261,720,518,63,'stone')+
    box(-345,-246,690,488,50,'paper fine')+
    repeat(4,i=>screw(i%2?318:-318,i<2?-217:213,14))+
    repeat(2,i=>at(i?353:-353,0,box(-13,-78,26,156,11,'ink')+repeat(7,j=>path(`M-7 ${j*19-57}h14`,'rim'))))
}

// At a distance keep the moving hub and token slots, not scaled-down type.
export function cassette() {
  return repeat(2,i=>at(i?191:-191,-28,box(-40,-89,80,178,9,'ink')+
    repeat(6,j=>box(-31,j*27-76,62,17,4,j<3?'bevel':'paper'))))+
    repeat(14,i=>box(-249+i*36,121,29,42,3,i<5?'hatched':i<9?'ink':'empty'))
}

export function gauge() {
  return circle(0,5,78,'shadow')+circle(0,0,77,'bevel')+circle(0,0,68,'sheet')+
    path('M-54 14A56 56 0 0 1 0 -56','cool')+path('M0 -56A56 56 0 0 1 54 14','hot')+
    repeat(17,i=>at(0,0,path(`M0 -50v${i%4?5:11}`),1,i*13-104))+
    path('M-25 37H25M-16 45H16','fine')+group('needle',path('M-4 0L34 -39L4 5Z','ink'))+circle(0,0,9,'sun')
}

// A hinged rail stop; keyed approval has its own movement, not a green tick.
export function gate(x,y,kind='') {
  return at(x,y,box(-17,-47,34,18,6,'ink')+box(-17,26,34,29,6,'bevel')+
    at(0,39,group(`arm ${kind}`,box(-10,-86,20,96,9,'wash')+
      repeat(4,i=>path(`M-9 ${-67+i*15}l18 -10`,'cool')))+screw(0,0,11)))
}

// Number wheels are reused at test, join and production scales.
export function wheels(value) {
  return box(-83,-57,166,121,14,'shadow')+box(-83,-61,166,116,14,'bevel')+
    box(-74,-51,148,96,9,'ink')+repeat(2,i=>at(i?34:-34,0,
      text(0,22,value[i],'digit reverse')+path('M-26 -43h52M-26 37h52','rim fine')))+
    path('M0 -51V45','rim fine')
}
