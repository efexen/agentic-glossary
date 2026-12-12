import { at, bars, box, chevron, circle, gauge, group, path, rail, repeat, ruler, tally, tape, text } from './ink.js'
import { lines } from './bench.js'

// The counter travels with the model from a retry to one leg of the fork.
export function counter() {
  return group('duplicate',tally('02'))+group('single',tally('01'))+
    group('micro',path('M-42 -16v32M-22 -16v32M22 -16v32M42 -16v32','cool'))
}
export function loop() {
  // The surrounding route controls whole runs, not individual reads.
  // Its editable labels vary with the trigger; the measured tally stays put.
  return text(0,-236,'','name trigger')+text(-208,-154,'','input')+text(208,-154,'','check-label cool')+
    rail('M-72 0H92','out pointed')+text(8,-30,'Check','warm')+
    text(208,143,'Delivered')+text(0,278,'','stop cool')+
    group('initial',text(-208,143,'','work')+
      path('M318 0Q366 0 366 55V147Q366 206 295 206H180','cool')+
      path('M-180 206H-310Q-368 206 -368 150V31Q-368 0 -347 0','cool return-tip')+
      text(0,215,'','repeat warm'))+
    group('changed',text(-208,143,'Agent run 2/3')+path('M318 0Q366 0 366 55V147Q366 206 295 206H198','cool return-tip')+
      text(0,215,'Count met → review','warm')+
      at(267,-66,group('shoot',path('M0 0Q12 -30 -11 -57','hot')+
        path('M1 -25Q5 -62 50 -62Q48 -26 1 -25Z','sun')+path('M-4 -40Q-36 -35 -43 -73Q-3 -72 -4 -40Z','sun')+
        path('M4 -28L38 -53M-6 -43L-33 -65','rim'))))
}

export function fork() {
  const branch = (x,elbow) => rail(`M-${x-110} 0H${elbow-47}c61 0 7 -151 95 -151H-8`,'out')+
    rail(`M-${x-110} 0H${elbow-47}c61 0 7 151 95 151H-8`,'out')+
    chevron(elbow,-83,-76)+chevron(elbow,83,76)+text(-x,158,'Agent run','name')
  return group('regular',branch(248,-91))+group('extended',branch(403,-153))
}
export function checks() {
  const narrow = text(47,-248,'Assertion','name')+at(47,143,gauge())+text(47,278,'Model judge','name')+
    text(264,-169,'Delivered')+text(264,-124,'1 of 1','cool')+text(264,128,'Realistic?')+text(264,173,'Likely','warm')
  const branches = rail('M-297 0C-208 0 -302 -176 -176 -176H200','out')+
    rail('M-297 0C-208 0 -302 176 -176 176H200','out')+
    chevron(-80,-176)+chevron(-80,176)+text(-424,170,'Agent run','name')+
    at(274,176,gauge())+text(274,310,'Model judge','name')+text(274,-278,'Assertion','name')+
    text(463,-187,'Delivered')+text(463,-146,'1 of 1','cool')+text(463,160,'Realistic?')+text(463,202,'Likely','warm')
  return group('diagonal',narrow)+group('straight',branches)
}
function scanner() {
  return at(1,3,box(-64,-72,128,146,2,'linen'),1,-9)+
    box(-61,-75,122,150,4,'sheet')+lines(-45,-53,90,8)+
    group('scan',box(-71,-8,142,16,1,'teal')+path('M-63 0H63','rim'))
}
export function graph() {
  // The join collects two slips. Holding the scan withdraws just one.
  const latch = box(-39,-12,78,24,6,'wash')+path('M-25 0H25','cool')
  return text(47,-248,'Retry test','name')+text(47,278,'Data scan','name')+
    text(47,10,'Parallel','script')+group('regular',rail('M128 -151H231Q300 -151 300 -86V-51','second')+
    rail('M128 151H231Q300 151 300 86V51','second lower'))+
    group('extended',rail('M128 -151H348Q417 -151 417 -86V-51','second')+
    rail('M128 151H348Q417 151 417 86V51','second lower'))+
    chevron(208,-151)+chevron(208,151)+at(47,151,scanner())+
    group('join',at(0,0,box(-72,-81,144,166,4,'linen'),1,-6)+
      box(-73,-80,146,160,4,'sheet')+at(0,-58,group('top-bolt',latch))+at(0,58,group('bolt',latch))+
      group('initial',box(-65,-33,130,66,8,'teal')+text(0,12,'2 / 2','reverse')+text(-9,-211,'Join','name cool'))+
      group('changed',box(-65,-33,130,66,8,'paper')+text(0,12,'1 / 2')+text(-9,-211,'Waiting','name')+text(-85,131,'Held','warm')))
}

// Behind the route, two depths of cut paper. Leave bare stock underneath
// for station names. Neither plane carries any of the graph's information.
export function ridge() {
  const flight = path('M-17 -5Q-6 -5 0 3Q4 -6 15 -8','hot')
  return circle(-213,-149,69,'pollen')+
    path('M-1700 24V-96L-1010 -139L-900 -88L-694 -175L-587 -122L-436 -182L-226 -49L-95 -99L53 -191L125 -158L267 -85L499 -163L599 -110L811 -142L963 -72L1700 -95V25Z','distant')+
    path('M-694 -175L-749 -117L-702 -133L-675 -124L-631 -144ZM53 -191L-18 -138L12 -145L40 -132L74 -147L116 -139L90 -174Z','ivory')+
    at(302,-159,flight)+at(348,-184,flight,.72)+at(253,-185,flight,.58)
}
export function bank() {
  const pine = path('M0 0L-5 -23L-20 -26L-11 -44L-16 -43L-8 -64L-11 -64L2 -100L13 -61L9 -62L17 -40L11 -42L21 -22L5 -23Z','pine')+
    path('M0 -4L1 -81M0 -37L-9 -48M0 -52L9 -58','vein')
  const grove = at(-29,0,pine,.62,-3)+at(-7,-3,pine,1)+at(23,0,pine,.74,4)
  return path('M-1900 0V-85C-710 -105 -712 -202 -414 -85S-155 -174 48 -103S286 -44 414 -112S689 -32 870 -98L1900 -101V0Z','hills')+
    at(-647,-22,grove,1.05)+at(-294,-19,grove,.66)+at(-127,-55,grove,1.05)+
    at(112,-4,grove,.66)+at(304,-34,grove,1.14)+at(514,-27,grove,.66)+at(725,-13,grove,1.3)+
    path('M-1900 -23Q-676 -98 -393 -23C-233 27 -199 -106 -37 -62S158 -5 262 -52S458 -2 626 -51S981 14 1900 -50V43Q756 52 447 37T-292 42T-1900 26Z','meadow')+
    path('M-643 -28Q-425 11 -336 2M-298 -1Q-146 -62 -85 -43M123 7Q204 -17 274 -17M463 -3Q564 -17 697 -32','vein')
}
function stream(d,kind='') {
  return group(`stream ${kind}`,path(d,'water')+path(d,'flow')+
    `<path d="${d}" pathLength="1000" class="carrier"/>`)
}
export function circuit() {
  const island = 'M-235 -140C-53 -167 60 -113 235 -140C316 -152 370 -69 365 0C358 93 323 137 235 140C74 146 -101 156 -235 140C-318 130 -372 90 -365 0S-318 -128 -235 -140Z'
  return path(island,'island')+at(0,0,path(island,'contour'),1.14)+at(0,0,path(island,'contour'),.82)+
    stream(island,'round')+chevron(-117,-148)+chevron(-117,149,180)+chevron(365,0,90)+chevron(-365,0,-90)
}
export function upstream() {
  return stream('M-468 0C-391 48 -312 -23 -234 0S-86 19 0 0')+chevron(-351,9,-12)+chevron(-117,16)+
    text(-468,182,'2 receipts','cool')+text(-234,182,'1 on retry')+text(0,182,'Acts I–V','warm')
}
export function downstream() {
  // In portrait follow the bends rather than squeezing four drawings abreast.
  return group('straight',stream('M0 0C95 -29 103 36 190 0S310 31 380 0S481 33 570 0')+
    chevron(95,3,12)+chevron(285,-2,13)+chevron(475,1,12)+
    text(0,182,'Patch','warm')+text(190,182,'CI + evals')+text(380,182,'Canary','cool')+text(570,182,'Duplicates','cool'))+
    group('diagonal',stream('M0 87C95 87 95 -87 190 -87S285 87 380 87S475 -87 570 -87')+
      chevron(95,0,-60)+chevron(285,0,60)+chevron(475,0,-60)+
      text(0,269,'Patch','warm')+text(190,-242,'CI + evals')+text(380,269,'Canary','cool')+text(570,-242,'Duplicates','cool'))
}
const label = name => text(0,132,name,'name station')
function ticket() {
  const edge = repeat(6,()=> 'l8 -7 8 7')
  return path(`M-48 68${edge}V-68H-48Z`,'sheet')+bars(-34,29,68,16)+
    path('M-33 -20H33M-33 16H33','fine dashed')+path('M-33 -41h26','cool')+text(0,7,'1042')
}
export function signal() {
  return at(-29,-6,ticket(),1,-13)+at(23,1,group('issue',ticket()),1,8)+label('Signal')
}
export function spec() {
  return box(-59,-65,118,130,2,'sheet')+text(0,28,'1','digit')+tape(0,-62,4)+label('Intent')
}
export function execution() {
  return at(1,1,box(-89,-64,178,128,5,'cloth'),1,4)+box(-86,-65,172,126,3,'sheet')+
    tape(0,-62,-3)+label('Execution')
}
export function verify() {
  return at(0,0,tally('01'),.92)+at(47,43,circle(0,0,24,'teal')+path('M-12 0L-4 9L13 -11','check'),1,7)+label('Verify')
}
export function deploy() {
  // Just one folded canary leaves the flock.
  const bird = path('M-27 -6L-13 14L8 10L21 -6L7 -8L0 0Z','sheet')+
    path('M-13 14L-10 -14L-2 4Z','wash')+circle(10,-4,1.6,'solid')
  return at(0,0,box(-71,-55,142,119,3,'sheet')+repeat(6,i=>at(i%3*45-42,i<3?1:36,bird,.76))+
    repeat(2,i=>at(i*45-42,-33,bird,.76)),1,-4)+
    at(42,-49,group('cohort',path('M-50 -10L-32 21L8 12L35 -18L15 -21L0 -4Z','pollen')+
      path('M-32 21L-34 -36L-3 2Z','wood')+path('M35 -18L45 -11L29 -10Z','ink')+circle(23,-14,3,'solid')))+label('Deploy')
}
export function observe() {
  return at(1,2,box(-66,-72,132,144,1,'linen'),1,9)+box(-66,-74,132,148,2,'sheet')+ruler(-56,-58,112,20)+
    repeat(5,i=>path(`M-55 ${i*21-34}h110`,'ghost'))+
    path('M-55 -29H-31V-9H-12V-29H2V25H52','cool')+circle(52,25,5,'teal')+
    path('M-50 54H9','fine')+label('Observe')
}

// Paper-cut profiles. Keep the outline legible even where the cameos overlap.
export function operator(index) {
  const profiles = [
    // High knot and a long sweep down to the nape.
    path('M-11 12C-2 6 -9 2 -13 -4Q-17 -9 -14 -15C-24 -17 -18 -30 -9 -23L-7 -20C3 -25 13 -19 12 -10L16 -4L12 -3L11 0Q12 5 7 5L3 5Q2 10 8 14Z','solid')+
      path('M-12 -14Q-6 -22 4 -18Q-5 -19 -12 -14Z','ivory'),
    // Short curls.
    path('M-12 12Q-5 6 -11 -2Q-16 -3 -15 -8Q-20 -12 -15 -15Q-15 -21 -9 -20Q-6 -25 0 -22Q6 -25 9 -20Q16 -20 14 -14L11 -13L12 -9L17 -3L13 -2L12 2Q12 6 8 6L3 6Q3 10 8 14Z','solid')+
      path('M-13 -12Q-14 -18 -8 -17Q-5 -22 1 -18Q-5 -19 -7 -15Q-11 -16 -13 -12Z','ivory'),
    // A bob, turned out just above the collar.
    path('M-20 7C-13 1 -22 -18 -5 -22Q11 -26 16 -11L11 -11Q11 -8 16 -4L12 -3Q12 0 11 1Q11 6 6 5L3 5Q2 10 8 14L-11 13L-7 9Q-14 10 -20 7Z','solid')+
      path('M5 -19C-9 -18 -8 0 -15 4C-10 -3 -12 -20 5 -19Z','ivory')
  ]
  return circle(1,3,33,'shadow')+circle(0,0,32,'sheet')+profiles[index]+
    path('M-22 18Q-19 14 -10 10Q-2 15 6 11Q16 12 22 18A28.5 28.5 0 0 1 -22 18Z',['pine','teal','moss'][index])+
    path('M-10 10Q-2 15 6 11','vein')
}
export function control() {
  return group('initial',text(0,13,'People approve changes','name')+
    path('M-297 0H-212M212 0H299','fine'))+
    group('changed',text(83,11,'People own policy &amp; incidents','script cool'))
}
