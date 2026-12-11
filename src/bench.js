import { at, bars, box, chevron, circle, group, path, rail, repeat, ruler, screw, text } from './ink.js'

// Same working width, same right stop. These are illustrative proportions,
// not token counts. A cached token still takes up space on the bed.
const capacity = (used, fixed, label, space) =>
  repeat(32,i=>box(-330+i*20.7,162,18,31,2,i<fixed?'hatched':i<used?'ink':'empty'))+
  text(-163,232,label)+text(156,232,space,'cool')

export const lines = (x,y,width,n,kind='fine') => at(x,y,repeat(n,i=>{
  const left = [0,16,16,32,16,0][i%6]
  return path(`M${left} ${i*15}H${width*[1,.76,.94,.69,.88,.56][i%6]}`,kind)
}))
export const file = (x,y,angle=0) => at(x,y,box(-75,-94,150,188,3,'sheet')+
  path('M-56 -69h36','hot')+lines(-56,-41,113,8),1,angle)

function context() {
  return text(0,-215,'Token budget','name')+
    text(-218,-132,'Worker')+text(0,-132,'Prompt','warm')+
    group('place',file(-223,-11,-7)+file(-216,-14,3))+
    group('initial',text(218,-132,'Reserved','cool')+box(139,-106,160,188,3,'cool dashed')+text(219,0,'Reply','script cool'))+
    group('changed trace',text(218,-132,'Trace','cool')+at(219,-12,box(-80,-94,160,188,3,'sheet')+ruler(-65,-72,130,20)+
      repeat(6,i=>box(-63,-42+i*20,[54,118,76,54,118,76][i],10,2,i%3===1?'teal':'hatch'))+
      path('M28 -55V78','cool dashed')))+
    group('initial',capacity(16,0,'Input','Reply space'))+
    group('changed',capacity(25,0,'More input','Less room'))
}

function caching() {
  const strip = next => box(-330,-44,660,88,7,'sheet')+
    box(-321,-35,353,70,3,'hatched')+bars(-292,-22,102,44)+bars(-157,-22,157,44)+
    (next ? group('changed',box(-321,-35,353,70,3,'paper')+path('M-302 -19v38m10 -38v38m10 -38v38','hot')+text(-117,9,'Rules edited','warm')) : '')+
    repeat(next?6:3,i=>group(i>2?`advance token${i}`:'',box(46+i*45,-35,37,70,3,i>2?'sun':'ink')))
  return group('initial',text(-147,-215,'Matching prefix','name'))+group('changed',text(-147,-215,'Changed prefix','name'))+text(177,-215,'Tail','name warm')+
    at(0,-119,strip(false))+at(0,55,strip(true))+
    path('M-320 -75V11M32 -75V11','cool')+
    group('initial',text(-144,-23,'May reuse','cool'))+group('changed',text(-144,-23,'Match lost','warm'))+
    text(177,-23,'Next call ↓')+
    group('initial',capacity(31,17,'Same start','+ trace'))+
    group('changed',capacity(31,0,'New start','+ trace'))
}

function compaction() {
  const spine = box(-323,-35,99,70,4,'hatched')+bars(-307,-20,67,40)
  const old = repeat(24,i=>box(i*21,0,17,70,2,i%6?'stone':'ink'))
  return text(0,-215,'Near capacity','name')+at(0,-120,spine+at(-214,-35,old))+
    group('summary',path('M-214 -85V10H-20L284 -85Z','wash')+
      path('M-165 -85L-140 10M-28 -85L-96 10M109 -85L-62 10','fine'))+
    at(0,45,spine)+at(-214,10,group('fold',old))+
    group('summary',box(-214,10,194,70,4,'teal')+text(-117,54,'Summary','reverse')+
      text(154,54,'Room to work','cool'))+
    group('summary',capacity(14,5,'Same start','Less detail'))+group('fold-meter',capacity(31,5,'Same start','Full trace'))
}

// The casing and rotor are persistent layers. These are the fitted parts
// between them: a request is not the same thing as an executed operation.
export function reader() {
  return box(-88,-46,176,123,17,'shadow')+box(-88,-53,176,119,17,'bevel')+
    box(-77,-37,154,61,10,'ink')+box(-64,-93,128,100,3,'sheet')+lines(-46,-74,92,5)+
    box(-72,-9,144,22,9,'wash')+repeat(15,i=>path(`M${i*9-63} -6v15`,'fine'))+
    screw(-60,44)+screw(60,44)+circle(0,43,9,'teal')
}
function harness() {
  return text(0,-204,'Assemble context','cool')+
    rail('M-94 -28H158','out')+chevron(73,-28)+text(-4,-64,'Ask','warm')+
    at(187,-40,reader(),.78)+text(187,66,'Read file')+text(-176,66,'Model')+
    repeat(20,i=>box(-249+i*25,111,19,22,2,i<7?'hatched':i<13?'ink':'empty'))
}
function definitions() {
  const insert = (x,name,a,b) => at(x,-18,box(-123,-98,246,185,5,'shadow')+box(-123,-101,246,181,5,'sheet')+
    box(-123,-101,246,16,3,'hatched')+text(0,-34,name,'name')+path('M-105 -18H105','fine')+
    text(0,20,a)+text(0,55,b))
  return text(0,-200,'Stable input','name')+group('place',insert(-130,'System','No customer','data')+insert(130,'Tools','read(path)','test(name)'))+
    path('M-266 109v17h532v-17','cool')+text(0,216,'Guidance, not enforcement')
}
function tools() {
  const run = x =>
    rail(`M-${x} -87Q-${x} -148 -154 -148H154Q${x} -148 ${x} -87V-50`,'out')+
    rail(`M${x+54} 15q44 0 44 52V86q0 62 -62 62H-${x+36}q-62 0 -62 -62V67q0 -52 13 -52`,'second')+
    text(-x,115,'01 Think')+at(x,0,group('feed',reader()))+text(x,110,'03 Run')
  return group('straight',run(398))+group('diagonal',run(216))+
    chevron(94,-148)+chevron(-94,148,180)+
    text(0,-190,'02  read(worker)','warm')+
    group('return-slip',box(-105,-46,210,92,3,'sheet')+path('M-84 -27H84M-84 27H84','dashed fine')+text(0,9,'key = new()','cool'))+
    group('loaded',repeat(10,i=>box(-99+i*20,64,16,29,2,i<4?'hatch':i<7?'ink':'teal')))+
    text(0,211,'04  Append result','cool')
}
export const bench = { context, caching, harness, definitions, tools, compaction }
