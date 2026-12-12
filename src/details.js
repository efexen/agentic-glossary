import { at, box, casing, cassette, chevron, circle, gate, gauge, group, path, rail, repeat, ruler, rosette, tally, text, workbench } from './ink.js'
import { file, lines } from './bench.js'

// The local machine stays on stage. Each fitting either touches a port or
// remains physically outside the case (the saved plan and longer-term record).
// A folded scrap, perched by its two staples. It stows away on the finding.
function wren() {
  return path('M-9 -15L-6 0h6M6 -13L8 0h6')+
    path('M-19 -21L-45 -43L-31 -19L-12 -13Z','ink')+
    path('M-35 -25L7 -33L23 -22L10 -8H-9Z','sheet')+
    path('M-35 -25L-3 -12L9 -32Z','sun')+path('M-20 -23L-2 -19L4 -26','rim')+
    group('peek',path('M2 -28L10 -46L24 -47L33 -36L17 -19Z','sheet')+
      path('M33 -36L44 -31L29 -30Z','ink')+path('M10 -46L24 -47L12 -33Z','sun')+circle(23,-37,2.6,'solid'))
}
function skills() {
  const guide = (title,detail) => box(-116,-69,232,151,3,'shadow')+box(-116,-77,232,151,3,'sheet')+
    text(0,-14,title,'name')+path('M-92 2H92','fine')+text(0,48,detail)
  return rail('M-195 -62Q-195 -42 -164 -42H-95Q-67 -42 -67 -12')+
    rail('M195 -62Q195 -42 164 -42H95Q67 -42 67 -12','out')+
    at(-195,-149,guide('AGENTS.md','Test layout')+box(-116,-77,16,151,2,'cloth')+circle(0,-68,8,'wood'))+
    at(195,-149,guide('SKILL.md','Fake timeout')+path('M67 -78v34l12 -9 12 9v-34Z','sun'))+
    at(-105,-226,group('perch',wren()),.78)+
    text(-209,-259,'Always on')+text(195,-259,'On demand','warm')
}
function disclosure() {
  const tab = (y,label,active) => at(-236,y,box(-131,-44,262,89,5,active?'ink':'paper')+text(0,10,label,active?'reverse':''))
  return text(-236,-191,'Skill index','name')+tab(-100,'Seed data')+tab(100,'Clean up')+tab(0,'Timeout',true)+
    rail('M-105 0Q-45 0 -45 -56V-121Q-45 -156 3 -156H173Q222 -156 222 -126V-89','out pointed')+
    at(43,-156,group('place',box(-75,-92,150,186,3,'shadow')+file(0,0)))+
    text(-236,217,'3 names')+text(222,217,'1 recipe','warm')
}
function mcp() {
  const document = at(6,6,box(-95,-107,190,214,3,'linen'),1,6)+
    path('M-96 -109H57L96 -70V109H-96Z','sheet')+path('M57 -109L96 -70H56Z','linen')+
    path('M-69 -78H18M-69 67H65M-69 83H6','fine')+
    text(0,-14,'Reuse','script warm')+text(0,27,'the key','script warm')
  const exchange = (x,port) => text(-x,-161,'Harness','name')+text(x,-161,'Docs server','name')+
    text(-x,184,'Client')+text(x,184,'Retry rules')+at(x,0,document)+
    rail(`M${port} -45H${x-109}`,'out pointed')+text(0,-78,'Request','warm')+
    text(0,13,'MCP','name')+rail(`M${x-97} 45H${port+10}`,'second pointed')+text(0,98,'Excerpt','cool')
  return group('straight',exchange(382,-220))+group('diagonal',exchange(244,-112))
}
function permissions() {
  return text(0,-215,'Fixed rules','name')+
    text(-216,-145,'Read tests')+rail('M-102 -154H184','pointed')+gate(0,-154,'open')+text(244,-145,'Allow','cool')+
    text(-216,-45,'Send mail')+rail('M-102 -54H-12')+gate(0,-54)+text(244,-45,'Deny')+
    path('M-302 5H302','fine')+text(0,51,'Optional auto · edit fixture','warm')+
    at(-214,133,gauge(),.74)+rail('M-148 135H28','out pointed')+
    text(-214,219,'Small model')+text(49,219,'Policy')+
    group('manual',text(-61,110,'Unsure','warm')+text(226,219,'Human')+
      group('initial',text(226,144,'Ask','cool'))+group('changed',text(226,144,'Approved','cool')))+
    group('automatic',text(-61,110,'Low risk','warm')+text(226,144,'Allowed','cool')+text(226,219,'Auto'))
}
function sandbox() {
  return box(-366,-266,480,526,60,'boundary')+box(-349,-249,446,492,46,'cool dashed')+
    text(-135,-198,'Sandbox','name cool')+path('M-135 71v33','cool')+
    at(-245,157,tally('01'),.74)+text(-78,163,'Fake inbox')+path('M-135 104H-245v8','cool')+
    rail('M33 -53H92','out')+path('M169 -53H213','fine dashed')+
    at(289,-53,tally('00'),.93)+text(289,67,'Live mail','name')+text(289,115,'Blocked','cool')
}
function delegates() {
  const other = casing()+at(0,0,workbench(),.76)+cassette()+at(0,-28,rosette(.84))
  const fork = x => rail(`M-${x} -121V-134q0 -61 61 -61H${x-61}q61 0 61 61V-111`,'out')+
    chevron(90,-195)+text(0,-241,'Find senders','warm')+
    text(-x,169,'Parent','name')+text(x,169,'Delegate','name')+
    group('initial',text(x,222,'40 files','cool'))+
    group('changed',rail(`M${x} 187V196q0 41 -51 41H-${x-54}q-54 0 -54 -41V187`)+chevron(-x,195,-90))
  return group('straight',fork(414))+group('diagonal',fork(214))+
    `<g id="partner" class="layer">${at(0,0,other,.41)+
      at(0,-73,box(-106,-19,212,38,4,'sheet')+repeat(40,i=>box(-99+5*i,-12,3,24,0,i===11||i===28?'teal':'solid')))}</g>`+
    group('finding',box(-97,204,194,65,4,'teal')+text(0,245,'2 senders','reverse')+
      at(58,204,`<g transform="scale(-1 1)">${group('passenger',wren())}</g>`,.86))
}
// Flutes cut into a single cedar grip. Let the shoulder flare into the foot.
function handStamp(ink) {
  return path('M-34 -54C20 -95 -61 -94 -47 -130Q-42 -145 -23 -146Q0 -161 23 -146Q42 -145 47 -130C61 -94 -20 -95 34 -54Z','cedar')+
    path('M-23 -146C-49 -115 -9 -104 -9 -82Q-9 -67 -22 -57L-12 -57C12 -93 -32 -123 -8 -152Z','shaving')+
    path('M23 -146C53 -112 -11 -99 21 -57L34 -54C-20 -95 61 -94 47 -130Q42 -145 23 -146Z','shadow')+
    path('M-23 -146C-49 -115 -9 -104 -9 -82M23 -146C53 -112 -11 -99 21 -57M5 -145Q14 -128 5 -103','fine')+
    path('M-36 -134Q-41 -126 -36 -117','rim')+
    path('M-38 -49Q-38 -62 -26 -62H26Q38 -62 38 -49Z','linen')+
    box(-67,-26,134,16,3,ink)+
    path('M-75 -24V-40Q-75 -51 -63 -51H63Q75 -51 75 -40V-24Z','wood')+
    path('M-75 -33H75V-24H-75Z','shadow')+path('M-66 -43H59','rim')
}
function hooks() {
  const format = path('M-49 -11H34M-36 0H49M-49 11H6','hot')
  const scan = path('M-39 -12H-51V12H-39M39 -12H51V12H39M-27 -9V9M-10 -9V9M4 -9V9M11 -9V9M27 -9V9','cool')+
    path('M-21 -10H-15V10H-21ZM16 -10H22V10H16Z','teal')
  const press = (x,name,label,ink,mark) => at(x,0,text(0,-185,name)+
    group(x>0?'later':'',at(0,66,box(-86,-23,172,53,2,'shadow')+box(-87,-26,174,52,2,'sheet')+
      group('impression',mark),1,x<0?4:-4)+group('press',handStamp(ink)))+text(0,166,label,'name'))
  return rail('M-314 21H314')+chevron(-270,21)+chevron(0,21)+chevron(270,21)+
    press(-161,'After edit','Format','pine',format)+press(161,'Before commit','Scan','teal',scan)
}
function engineering() {
  const clock = circle(3,6,80,'shadow')+circle(0,0,80,'wood')+circle(0,0,66,'sheet')+
    repeat(12,i=>at(0,0,path('M0 -58V-49',i%3?'fine':'hot'),1,i*30))+
    group('seconds',path('M-3 8L0 -46L3 8Z','pine'))+circle(0,0,6,'wood')
  const envelope = path('M-76 -44L0 6L76 -44V49H-76Z','linen')+
    path('M-76 -44H76L0 9Z','sheet')+path('M-76 49L-16 -2M76 49L16 -2','fine')+circle(0,10,9,'pine')
  const inbox = path('M-111 40L-94 -29H95L112 40Z','linen')+at(-9,-17,envelope,1,-8)+
    group('second-mail',at(16,-25,envelope,1,8))+
    path('M-111 26H-36Q-29 46 0 46Q29 46 36 26H112V73H-111Z','wood')+path('M-95 62H95','rim')
  return text(-199,-159,'Agent','name')+text(206,-245,'Test clock','name')+
    rail('M-48 -48Q-12 -48 -12 -95Q-12 -136 37 -136H112','out pointed')+
    text(19,-177,'+30 s','warm')+at(206,-136,clock)+
    rail('M206 -49V35','pointed')+at(206,124,inbox)+text(206,263,'Fake inbox','name')+
    rail('M94 157H44Q0 157 0 116V98Q0 68 -25 68H-40','pointed')+
    group('initial',text(-156,207,'1 delivered','cool'))+group('changed',text(-156,207,'2 delivered','cool'))
}
function curation() {
  // The folds narrow from a broad rim to the width of one selected passage.
  const pleat = path('M-339 -46Q-219 -50 -146 -38','cool')+
    path('M-159 -41Q-137 -59 -103 -47L-35 7Q-90 2 -159 -41Z','wash')+
    path('M-117 -45Q-96 -64 -61 -50L-24 8L-41 6Z','linen')+
    path('M-78 -49Q-54 -68 -18 -51L-9 10L-30 7Z','bud')+
    path('M-140 -43L-81 -13M-96 -47L-53 -9M-55 -49L-31 -12','fine')
  const passage = path('M-40 -6H-21M-13 -6H35','hot')+path('M-40 5H15','cool')
  const slip = 'M-52 -17H52V5L40 17H-52Z'
  const excerpt = at(2,4,path(slip,'shadow'))+path(slip,'sheet')+path('M40 17V5H52Z','linen')+passage
  return text(-262,-250,'Files')+text(0,-250,'Contract','cool')+text(262,-250,'Traces')+
    at(-255,-146,file(-14,0,-12)+file(10,0,4),.73)+at(255,-146,file(15,0,12)+file(-10,0,-4),.73)+
    at(0,-149,file(0,0),.8)+at(0,-139,box(-50,-20,100,37,1,'ivory')+passage)+
    pleat+`<g transform="scale(-1 1)">${pleat}</g>`+
    path('M-34 -51Q0 -71 34 -51L12 10H-12Z','paper')+path('M0 -54V-12','fine')+
    group('sift',at(0,15,excerpt))+
    path('M67 8L118 -2H164','fine')+text(236,6,'Excerpt','cool')
}
function plans() {
  return rail('M145 0H42')+chevron(56,0,180)+text(-175,211,'New session','name')+
    at(224,0,box(-144,-196,288,412,9,'shadow')+box(-144,-205,288,412,9,'sheet')+
      repeat(8,i=>box(-116+i*32,-221,9,39,4,'ink'))+text(0,-125,'One delivery','name')+
      path('M-117 -92H117','fine')+repeat(3,i=>at(0,-36+i*77,box(-118,-17,30,30,2,i?'paper':'wash')+
        text(21,7,['Reproduce','Reuse key','Verify'][i],i===1?'warm':'')))+
      path('M-112 -38l8 8 19 -26','cool')+group('place',path('M144 19H124L104 41L124 62H144Z','sun')))+
    text(224,268,'Saved plan','cool')
}
// A tiny reader tries to keep its place on the moving slip.
function beetle() {
  return group('beetle',path('M-4 -12Q-6 -19 -11 -21M4 -12Q6 -19 11 -21M-16 -6L16 -6M-18 1H18M-15 13L-8 8H8L15 13')+
    circle(0,-9,7,'solid')+path('M0 -9C-17 -9 -18 17 0 17C17 17 16 -9 0 -9Z','pollen')+
    path('M0 -9V16')+repeat(4,i=>circle(i%2?6:-6,i<2?-1:8,2.6,'solid')))
}
function memory() {
  const leaves = repeat(4,i=>at(0,55+i*34,box(-139,-95,278,136,4,'paper')+path('M-108 -76h46M-43 -76h135','fine')))
  const small = text(-175,211,'Today','name')+rail('M155 -126Q72 -126 72 -55Q72 0 42 0')+chevron(55,-3,155)+
    at(222,0,leaves+group('lift',box(-118,-243,236,252,3,'sheet')+ruler(-98,-224,196,20)+
      text(0,-143,'One key','name')+text(0,-97,'per receipt','script')+lines(-92,-62,181,3)+at(87,-232,beetle(),1.4,68))+
      box(-144,7,288,195,6,'wood')+box(-94,48,188,63,4,'sheet')+text(0,89,'Decisions')+
      path('M-52 142Q0 178 52 142','binding'))+text(222,267,'Past sessions','cool')
  // On the broad sheet the live HTML definition rises on the retrieved slip.
  const drawer = at(248,0,repeat(4,i=>box(-265,-26+i*23,530,191,6,'paper'))+
    group('lift',box(-245,-314,490,397,7,'sheet')+ruler(-216,-284,432)+path('M-213 17H213','fine dashed')+at(187,-294,beetle(),1,68))+
    box(-276,56,552,186,7,'shadow')+box(-276,45,552,185,6,'wood')+
    box(-180,73,360,80,3,'sheet')+text(0,125,'One key per receipt','script')+
    path('M-62 181Q0 222 62 181','binding')+text(0,289,'Past decisions','cool'))
  return group('diagonal',small)+group('straight',text(-317,246,'Today','name')+
    rail('M12 113H-37Q-86 113 -86 64V49H-136')+chevron(-106,49,180)+drawer)
}
export const details = { skills, disclosure, mcp, permissions, sandbox, delegates, hooks, engineering, curation, plans, memory }
