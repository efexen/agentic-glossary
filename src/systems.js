import { at, bars, box, chevron, circle, gauge, group, path, rail, repeat, ruler, screw, text, wheels } from './ink.js'
import { lines } from './bench.js'

// The counter travels with the model from a retry to one leg of the fork.
export function counter() {
  return group('duplicate',wheels('02'))+group('single',wheels('01'))+
    group('micro',path('M-42 -16v32M-22 -16v32M22 -16v32M42 -16v32','rim'))
}
export function loop() {
  return rail('M-208 -107Q-208 -204 -123 -204H126Q208 -204 208 -119V-65','out')+
    chevron(100,-204)+text(0,-250,'Lose the first acknowledgement')+
    text(-208,166,'Agent run','name')+text(208,137,'Delivered','name')+
    group('initial',text(16,4,'1 / 3')+rail('M320 0Q367 0 367 57V119Q367 223 264 223H-118Q-208 223 -208 184','second')+
      chevron(-66,223,180)+text(0,278,'Two receipts · retry','warm'))+
    group('changed',text(16,4,'2 / 3')+path('M199 178h18v30h-18Z','teal')+text(0,278,'One receipt · stop','cool')+
      at(263,-83,group('shoot',path('M0 0Q12 -30 -11 -57','hot')+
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
  return box(-79,-58,158,132,10,'shadow')+box(-80,-65,160,130,10,'bevel')+
    box(-61,-75,122,150,4,'sheet')+lines(-45,-53,90,8)+
    group('scan',box(-82,-10,164,20,8,'teal')+path('M-66 0H66','rim'))
}
export function graph() {
  // The router waits on both inputs. A held scan mechanically withdraws the
  // lower bolt; the completed test stays in place.
  const latch = box(-39,-12,78,24,6,'wash')+path('M-25 0H25','cool')
  return text(47,-248,'Retry test','name')+text(47,278,'Data scan','name')+
    text(47,10,'Parallel','script')+group('regular',rail('M128 -151H231Q300 -151 300 -86V-51','second')+
    rail('M128 151H231Q300 151 300 86V51','second lower'))+
    group('extended',rail('M128 -151H348Q417 -151 417 -86V-51','second')+
    rail('M128 151H348Q417 151 417 86V51','second lower'))+
    chevron(208,-151)+chevron(208,151)+at(47,151,scanner())+
    group('join',box(-81,-84,162,179,22,'shadow')+box(-81,-89,162,178,22,'bevel')+
      box(-68,-77,136,154,16,'well')+at(0,-58,group('top-bolt',latch))+at(0,58,group('bolt',latch))+
      group('initial',box(-65,-33,130,66,8,'teal')+text(0,12,'2 / 2','reverse')+text(-9,-211,'Join','name cool'))+
      group('changed',box(-65,-33,130,66,8,'paper')+text(0,12,'1 / 2')+text(-9,-211,'Waiting','name')+text(-85,131,'Held','warm')))
}

// A conveyor under all six stations. The straight sections are exposed while
// panning. In the wide shot both ends are joined and the upper line feeds back.
function belt(d,kind='') {
  return group(`belt ${kind}`,at(0,5,path(d,'keel'))+path(d,'track')+path(d,'teeth')+path(d,'bed')+
    `<path d="${d}" pathLength="1000" class="carrier"/>`)
}
export function circuit() {
  return belt('M-234 -140H235Q365 -140 365 -10V10Q365 140 235 140H-235Q-365 140 -365 10V-10Q-365 -140 -234 -140Z','round')+
    chevron(-117,-140)+chevron(-117,140,180)+chevron(365,0,90)+chevron(-365,0,-90)
}
export function upstream() {
  return belt('M-468 0H0')+chevron(-351,0)+chevron(-117,0)+
    text(-468,182,'2 receipts','cool')+text(-234,182,'1 on retry')+text(0,182,'Acts I–V','warm')+
    path('M-468 -101V-182H-234V-101','fine')+circle(-468,-183,6,'teal')+circle(-234,-183,6,'teal')+
    text(-351,-217,'Report → requirement','script')
}
export function downstream() {
  return belt('M0 0H570')+chevron(97,0)+chevron(285,0)+chevron(475,0)+
    text(0,182,'Patch','warm')+text(190,182,'CI + evals')+text(380,182,'Canary','cool')+text(570,182,'Duplicates','cool')+
    path('M380 -87V-182H570V-87','fine')+circle(380,-182,6,'teal')+circle(570,-182,6,'teal')+
    text(475,-217,'Watch live counts','script cool')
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
  // The acceptance criterion is a gauge set to a single receipt.
  return box(-75,-50,150,118,13,'shadow')+box(-76,-57,152,117,13,'bevel')+
    box(-50,-64,100,122,2,'sheet')+text(0,28,'1','digit')+
    box(-83,-66,166,22,4,'wash')+ruler(-73,-63,146,20)+
    repeat(2,i=>at(i?52:-52,0,box(-10,-76,20,148,4,'paper')+screw(0,-56,7)+screw(0,52,7)))+label('Spec')
}
export function execution() {
  return box(-91,-59,182,134,22,'shadow')+box(-91,-70,182,137,22,'ink')+
    box(-86,-65,172,126,18,'paper')+label('Execution')
}
export function verify() {
  return at(0,-16,wheels('01'),.84)+box(-61,34,122,31,5,'wash')+
    repeat(6,i=>box(-51+18*i,42,12,15,2,'teal'))+label('Verify')
}
export function deploy() {
  // A small sector, not a fleet-wide release.
  return circle(0,5,76,'shadow')+circle(0,0,75,'bevel')+circle(0,0,68,'paper')+
    repeat(24,i=>at(0,0,group(i<3?'cohort':'',path('M-6 -62H6L2 -20H-2Z',i<3?'teal':'hatched')),1,i*15))+
    circle(0,0,13,'ink')+screw(0,0,8)+label('Deploy')
}
export function observe() {
  return box(-78,-56,156,124,10,'shadow')+box(-78,-62,156,124,10,'bevel')+
    box(-66,-78,132,154,2,'sheet')+ruler(-56,-65,112,20)+
    repeat(5,i=>path(`M-55 ${i*21-34}h110`,'ghost'))+
    path('M-55 -29H-31V-9H-12V-29H2V25H52','cool')+circle(52,25,5,'teal')+
    box(-74,51,148,15,7,'wash')+group('stylus',path('M51 25L64 -18H70L55 25Z','ink'))+label('Observe')
}

// Profile dies sit on the approval line. Changing mode physically moves the
// same dies to the policy bar; the next carrier no longer pauses at each one.
export function operator() {
  return circle(1,4,32,'shadow')+circle(0,0,32,'ink')+circle(0,0,28,'rim')+
    path('M-19 15Q-16 11 -10 10Q-5 9 -10 1Q-18 -18 -2 -20Q10 -21 10 -10L16 -2L11 0Q12 8 7 7L3 7Q2 12 16 16Q2 27 -19 15Z','ivory')+
    path('M-10 -4Q-4 -5 -1 -14Q5 -10 10 -10','fine')
}
export function control() {
  return group('initial',text(0,13,'People approve changes','name')+
    path('M-297 0H-212M212 0H299','fine'))+
    group('changed',box(-310,-43,620,86,43,'wash')+text(69,11,'People own policy &amp; incidents','script'))
}
