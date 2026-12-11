import { at, box, circle, flow, letter, page, path, person, repeat, spindle, text, ticks } from './ink.js'

// The call, desk and casing persist underneath these moving parts.
const badge = (x,y,label,kind='paper',w=172) => at(x,y,box(-w/2,-28,w,56,28,kind)+text(0,6,label))
const strip = (y,count) => at(0,y,box(-325,-39,650,78,6,'sheet')+
  `<g class="prefix">${box(-315,-29,343,58,3,'hatch')+text(-143,6,'Rules + worker')}</g>`+
  repeat(count,i=>box(40+i*47,-29,38,58,3,'sun')))
const slips = (x,y,n) => at(x,y,repeat(n,i=>at(0,0,box(-47,-67,94,134,3,'sheet')+
  path('M-28 -40H10M-28 -24H28M-28 -8H14M-28 8H28M-28 24H7','fine'),1,(i-(n-1)/2)*9)))
const rise = body => `<g class="rise">${body}</g>`
const spotlight = (x,y,body) => at(x,y,circle(0,0,87,'paper')+circle(0,0,79,'cool dashed')+body)
const trace = (x,y,n) => at(x,y,repeat(n,i=>box(i*21,0,17,49,2,i<4?'hatch':'stone')))

export const details = {
  context: () => text(-201,-79,'Worker code')+text(0,-79,'Prompt','warm')+text(205,-79,'Trace')+
    at(-201,5,slips(0,0,3),.81)+
    at(205,5,path('M-61 0H-35L-22 -36L-5 29L13 -18L27 0H61','cool'))+
    text(-166,279,'Input used')+text(190,279,'Room for reply','cool')+path('M-325 242v8h448v-8M150 242v8h176v-8','fine'),
  caching: () => strip(-92,2)+rise(strip(60,5))+path('M28 -155V121','cool dashed')+
    `<g class="revision">${box(-315,31,343,58,3,'stone')+text(-143,66,'Edited rules + worker','warm')}</g>`+
    text(-143,-145,'Matching prefix','cool')+text(175,-145,'New work','warm')+
    `<g class="match">${text(-137,-8,'Reuse if eligible','small')}</g><g class="revision">${text(-137,-8,'No match from edit','small')}</g>`+text(172,-8,'Next turn ↓','small'),
  definitions: () => box(-267,-122,534,218,12,'sheet')+text(0,-84,'STABLE INPUT','small')+
    path('M0 -60V67','fine')+rise(text(-133,-23,'System','name')+text(-133,26,'No real data')+
    text(133,-23,'Tools','name')+text(133,26,'read(path)')),
  tools: () => flow('M-164 -72Q0 -235 164 -72','hot')+flow('M164 72Q0 235 -164 72','cool')+
    spotlight(-211,0,spindle(.58))+spotlight(211,0,text(0,7,'read()'))+
    text(0,-186,'01   Request file','warm')+text(0,205,'03   Append result','cool')+
    text(-211,123,'Next call')+text(211,123,'02  Execute'),
  skills: () => path('M-172 -103L-65 23','fine')+flow('M170 -104L65 23','hot')+
    page(-194,-163,['Test','layout'],-4)+rise(page(194,-163,['Fake a','timeout'],4))+
    text(-194,-266,'Always in scope')+text(194,-266,'On demand','warm')+
    circle(-196,-221,7,'ink')+text(0,-141,'+','name'),
  disclosure: () => slips(-239,0,7)+text(-239,144,'Index')+flow('M-158 0H-86','hot')+
    rise(page(0,0,['Timeout','recipe']))+flow('M80 0H154','hot')+text(0,144,'One skill','warm')+text(245,144,'In use'),
  mcp: () => flow('M-83 0H-21V-157H159','cool')+flow('M-83 0H159','cool')+flow('M-21 0V157H159','cool')+
    box(-100,-32,35,64,4,'wash')+path('M-64 -12h19M-64 12h19','cool')+text(-31,-206,'Client')+
    ['Docs','Tools','Data'].map((l,i)=>at(226,157*(i-1),circle(0,0,64,i?'paper':'wash')+text(0,6,l)+box(-85,-22,20,44,3,'stone'))).join('')+
    text(226,264,'Servers','cool')+text(-215,180,'Host')+text(47,49,'MCP','cool'),
  compaction: () => box(-343,-158,686,286,14,'sheet')+trace(-302,-114,29)+text(0,-130,'Near the limit · before the next call','small')+
    path('M-210 -51L-192 19H-63L296 -51','cool dashed')+trace(-302,42,4)+
    `<g class="fold">${trace(-218,42,25)}</g><g class="summary">${box(-218,42,160,49,4,'wash')+text(-138,73,'Summary')+text(127,73,'Space reclaimed','cool')}</g>`+
    text(0,278,'Same start · rewritten history','small'),
  permissions: () => path('M-252 -105V65M0 -105V65M252 -105V65','dashed')+
    text(0,-206,'Proposed actions','name')+['Code rule','Classifier','Person'].map((label,i)=>at((i-1)*250,0,
      text(0,-131,['Send mail','Edit fixture','Review edit'][i])+circle(0,0,76,'sheet')+
      [path('M-31 -31H31V31H-31ZM-31 31L31 -31','cool'),ticks(56,30)+path('M-3 0L30 -26','hot')+circle(0,0,7,'sun'),person(0,0)][i]+
      text(0,124,label,'name')+text(0,166,['Deny','May be risky','Approve?'][i],i===1?'warm':'cool'))).join('')+
    flow('M82 0H170','cool'),
  sandbox: () => box(-348,-245,504,490,88,'boundary')+box(-330,-227,468,454,72,'dashed blank')+
    text(-96,-166,'Sandbox','cool')+text(-96,187,'Fake inbox')+letter(-96,129,.82)+path('M132 0H231','dashed')+
    path('M188 -12l24 24m-24 0l24 -24','cool')+letter(299,0)+text(299,73,'Live mail'),
  delegates: () => flow('M-72 -63Q30 -179 151 -86','hot')+flow('M151 92Q20 211 -92 64','cool')+
    text(11,-178,'Find senders')+text(22,215,'2 entry points','cool')+slips(228,-148,5)+
    spotlight(228,0,spindle(.52))+text(228,129,'Delegate')+text(-218,164,'Parent')+text(228,-261,'40 files'),
  hooks: () => flow('M-322 0H322','cool')+[-84,211].map((x,i)=>at(x,0,
    path('M0 -107V107','cool')+circle(0,0,32,'wash')+path('M-12 0l9 10 16 -22','cool')+
    text(0,-139,i?'Before commit':'After edit')+text(0,152,i?'Scan':'Format','name'))).join('')+badge(-235,0,'Edit file'),
  engineering: () => repeat(4,i=>at(0,0,path('M-35 -215V-178H35V-215','cool')+circle(0,-178,8,'wash'),1,90*i))+
    badge(0,-235,'Fake inbox','wash')+badge(0,235,'Fixed clock','wash')+badge(-265,0,'Hooks')+badge(265,0,'Policy'),
  curation: () => slips(-243,-157,5)+page(0,-157,['Contract'])+slips(243,-157,3)+
    path('M-331 -63L-81 9H81L331 -63','cool')+text(-243,-273,'Files')+text(243,-273,'Traces')+
    flow('M0 -75V38','hot')+text(207,45,'One excerpt','cool'),
  plans: () => flow('M112 0H-30','cool')+at(229,0,box(-127,-205,254,410,6,'sheet')+text(0,-141,'Goal: one send')+
    repeat(3,i=>at(0,-51+i*75,box(-100,-17,29,29,2,i?'blank':'wash')+text(23,5,['Reproduce','Reuse key','Verify'][i],i===1?'warm':'')))+
    path('M-95 -5l10 10 18 -26','cool')+path('M-103 -103H103','fine'))+text(229,251,'Saved plan','cool')+text(-186,179,'New session'),
  memory: () => repeat(4,i=>at(227,8-i*28,box(-109,-33,218,206,5,'paper')+text(0,6,'Decision 0'+(4-i),'small')))+
    rise(page(190,-113,['One key','per receipt'],-8))+flow('M95 -89Q12 -89 -37 -24','cool')+
    text(225,231,'Past sessions')+text(-192,182,'Recall','cool')
}
