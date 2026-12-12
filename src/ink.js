// Drawing vocabulary shared by every scale. All coordinates are local to a group.
export const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('')
export const at = (x,y,body,scale=1,angle=0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`
export const path = (d,kind='') => `<path class="${kind}" d="${d}"/>`
export const circle = (x,y,r,kind='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${kind}"/>`
export const box = (x,y,w,h,r=0,kind='paper') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${kind}"/>`
export const text = (x,y,value,kind='') => `<text x="${x}" y="${y}" class="${kind}">${value}</text>`
export const group = (kind, body) => `<g class="${kind}">${body}</g>`
export const tape = (x,y,angle=0) => at(x,y,path('M-49 -13L-45 -8L-50 0L-47 6L-50 13L48 14L45 6L50 1L47 -5L50 -14Z','tape'),1,angle)
export const ruler = (x,y,width,n=40) => at(x,y,path(`M0 0h${width}`,'fine')+
  repeat(n+1,i=>path(`M${i*width/n} 0v${i%5?7:15}`,'fine')))
export const bars = (x,y,width,height) => at(x,y,repeat(31,i=>
  box(i*width/31,0,width/31*[.88,.36,.6,.24,.46][i%5],height,0,'solid')))

// A brush of ink follows the thread. The arrow remains when motion stops.
export function rail(d,kind='') {
  return group(`rail ${kind}`,path(d,'thread')+
    `<path d="${d}" pathLength="1000" class="shuttle"/>`)
}
export function chevron(x,y,angle=0) {
  return at(x,y,path('M-9 -10L10 0L-10 10L-5 0Z','solid'),1,angle)
}
// A two-colour woodcut. Leave a sliver of unprinted paper at each fold.
// The same silhouette must still read on the small page of the delegate.
export function rosette(r=1) {
  const leaf = path('M0 -9Q-53 -62 -7 -134Q53 -95 0 -9Z','pine')+
    path('M-7 -134Q53 -95 0 -9Q7 -79 -7 -134Z','moss')+
    path('M0 -20Q6 -86 -6 -127M1 -58L-14 -79M2 -78L13 -98','vein')
  const heart = path('M0 -12Q-40 -58 2 -91Q42 -50 0 -12Z','bud')+
    path('M2 -91Q42 -50 0 -12L5 -45Z','fern')+path('M1 -16L3 -76','vein')
  const whorl = (shape,offset) => repeat(9,i=>at(0,0,shape,[1,.92,1.04,.98,.96][i%5],offset+i*40))
  return at(0,0,group('bloom',whorl(leaf,6)+group('petals',whorl(heart,26)))+
    circle(0,0,27,'pine')+repeat(11,i=>at(0,0,circle(0,-18,2.7,'pollen'),1,i*360/11))+
    path('M-10 0Q0 0 0 -13Q0 0 10 0Q0 0 0 13Q0 0 -10 0Z','ivory'),r)
}
export function instrument() {
  return path('M-202 -32C-216 -121 -130 -237 -29 -241M23 -240C144 -232 213 -126 207 -39M204 35C176 175 104 234 11 241M-24 241Q-180 217 -202 39','ghost')+
    path('M-220 -50Q-182 -216 -46 -254M188 112Q132 218 65 239','ghost dashed')+
    text(0,-166,'Inference','script warm')+text(0,193,'Model','name')
}
export function receipt() {
  const slip = `M-95 122${repeat(10,()=> 'l9.5 -8 9.5 8')}V-125H-95Z`
  return at(4,8,path(slip,'shadow'))+path(slip,'sheet')+path('M-90 -58H90M-90 59H90','dashed fine')+
    text(0,-81,'#1042','warm')+text(0,-10,'Lose the ack.','script')+text(0,31,'Test the retry.','script')+bars(-68,75,136,22)
}
export function call() {
  return group('straight',rail('M-417 0H-113','out')+rail('M115 0H417','out second')+
    chevron(-265,0)+chevron(265,0)+text(-438,193,'Instruction','name'))+
    group('diagonal',rail('M-205 -192L-88 -82','out')+rail('M88 82L199 186','out second')+
      chevron(-114,-107,44)+chevron(122,114,44)+text(-259,-33,'Prompt','name'))+
    group('proof',
      at(0,0,box(-94,-110,190,238,2,'shadow')+box(-96,-116,190,236,2,'linen'),1,7)+
      path('M-94 -119L92 -122L94 84L54 121L-93 124Z','sheet')+path('M94 84L54 121L55 82Z','linen')+
      tape(3,-119,4)+group('print',text(0,-48,'+ test','warm')+text(0,-7,'+ retry','warm')+text(0,34,'+ assert','warm'))+
      path('M-62 62H62M-62 78H7','fine')+path('M19 78h14','hot')+text(0,193,'Text','name'))
}
export function workbench() {
  return at(0,6,box(-366,-247,732,512,5,'linen'),1,-1.3)+
    path('M-367 -264Q-84 -259 323 -264L366 -222L369 259Q71 251 -369 259Z','sheet')+
    path('M323 -264L366 -222L318 -215Z','shadow')+
    path('M323 -264L366 -222Q344 -225 321 -220Q325 -241 323 -264Z','paper')+
    box(-348,-185,696,302,3,'well')+ruler(-331,138,662)
}
export function casing(expandable=false) {
  const shell = box(-373,-262,750,548,19,'shadow')+box(-375,-276,750,553,18,'cloth')+
    box(-326,-257,688,518,7,'linen')+box(-330,-263,688,516,7,'paper')+
    box(-336,-267,689,513,6,'sheet')+box(-362,-263,19,527,2,'seam')
  const stitch = repeat(4,i=>at(0,i*47-69,circle(24,0,5,'solid')+path('M-21 3Q-4 -3 24 0','binding')))
  const tab = path('M-20 -45H20V44L0 28L-20 44Z','pine')+path('M-12 -32V29M12 -32V29','vein dashed')
  // The cloth and pages extend, but each run of binding thread keeps its size.
  const piece = (name,x,y,drawing) => expandable
    ? `<g id="${name}" class="layer">${drawing}</g>` : at(x,y,drawing)
  return piece('shell',0,0,shell)+piece('ribbon',303,-223,tab)+
    repeat(2,i=>piece(`stitch${i}`,-355,i?130:-130,stitch))
}

// At a distance keep the moving hub and token slots, not scaled-down type.
export function cassette() {
  return repeat(2,i=>at(i?191:-191,-28,box(-44,-69,88,139,2,'linen')+box(-48,-75,88,137,2,'sheet')+
    path('M-32 -44h40M-32 -19h56M-32 2h54M-32 23h33','fine'),1,i?8:-7))+
    repeat(14,i=>box(-249+i*36,121,29,42,3,i<5?'hatched':i<9?'pine':'empty'))
}

export function gauge() {
  return path('M0 46Q-55 29 -85 -7Q-79 -38 -53 -44Q-41 -73 0 -66Q37 -74 54 -44Q82 -37 86 -6Q46 33 0 46Z','paper')+
    repeat(9,i=>at(0,43,path('M0 0L-17 -92Q-5 -114 17 -92Z',i<4?'wash':i<6?'linen':'bud')+path('M0 0V-90','fine'),1,i*14-56))+
    group('needle',path('M-4 42L51 -35L5 44Z','pine'))+circle(0,43,8,'wood')
}

// A hinged rail stop; keyed approval has its own movement, not a green tick.
export function gate(x,y,kind='') {
  return at(x,y,at(0,39,group(`arm ${kind}`,box(-12,-87,24,98,4,'wood')+
    path('M-12 -76H12V-55H-12Z','teal'))+circle(0,0,9,'wash')))
}

// A delivery tally, printed on perforated stock.
export function tally(value) {
  return at(2,5,box(-80,-55,160,112,3,'linen'),1,4)+
    path('M-82 -58H81V-9Q64 0 81 9V56H-82V9Q-63 0 -82 -9Z','sheet')+
    path('M-56 -40H56M-56 39H56','cool dashed')+text(0,22,value,'digit cool')
}
