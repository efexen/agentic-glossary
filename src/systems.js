import { at, box, circle, flow, letter, page, path, person, repeat, text, ticks } from './ink.js'

export function loop() {
  return flow('M-178 -112V-138Q-178 -201 -105 -201H108Q194 -201 194 -111','hot')+
    flow('M194 103V135Q194 204 124 204H-107Q-178 204 -178 115','cool')+
    text(0,-236,'01  Run the change','warm')+text(0,249,'03  Retry on failure','cool')+
    circle(194,0,98,'sheet')+letter(180,-12)+letter(204,11)+text(194,144,'02  Test')+
    text(-178,143,'Agent run')+text(0,5,'× 2','name')+text(0,46,'of 3','small')
}
export function checks() {
  return flow('M-138 0H-35Q0 0 0 -35V-133H124','cool')+flow('M-35 0Q0 0 0 35V133H124','cool')+
    at(210,-133,circle(0,0,84,'wash')+letter(0,-21,.84)+text(0,43,'1 / 1'))+
    at(210,133,circle(0,0,84,'sheet')+ticks(72,40)+path('M0 0L33 -36','hot')+circle(0,0,7,'sun')+text(0,38,'Likely','warm'))+
    text(210,-249,'Assertion','name')+text(210,260,'Model judge','name')+text(-236,132,'One patch')+
    text(0,-181,'Count')+text(0,197,'Realism?')
}
export function graph() {
  const fork = y => flow(`M-130 0H-115Q-65 0 -65 ${y/2}T-15 ${y}H18`,'cool')+
    flow(`M160 ${y}H178Q220 ${y} 220 ${y/2}T262 0H276`,'cool')
  return fork(-135)+fork(135)+text(-240,129,'Agent run')+
    at(90,-135,circle(0,0,69,'wash')+letter(0,0)+text(0,-99,'Retry test'))+
    at(90,135,circle(0,0,69,'wash')+path('M-25 -29H25V29H-25ZM-43 0H43M-15 -14H11M-15 14H7','cool')+text(0,111,'Data scan'))+
    path('M272 0l49 -49 49 49 -49 49Z','ink')+text(321,7,'&amp;','reverse')+text(321,94,'Join')+
    text(90,5,'Parallel','small')
}

const wave = path('M-71 0H-43L-30 -27L-8 38L5 -14L19 0H71','cool')
const largeLabel = (label,sub) => text(0,153,label,'system')+text(0,198,sub,'sub')
export function upstream() {
  return flow('M-481 0H-384','cool')+flow('M-208 0H-119','cool')+
    at(-564,0,circle(0,0,85,'wash')+letter(-12,-12)+letter(12,12)+largeLabel('Signal','Two receipts'))+
    at(-295,0,page(0,0,['Retry once','Send once'])+largeLabel('Spec','One delivery'))
}
export function execution() {
  return box(-119,-91,238,182,35,'stone')+text(0,153,'Execution','system')+text(0,198,'Acts I – V','sub')
}
export function downstream() {
  return flow('M119 0H213','cool')+flow('M378 0H463','cool')+flow('M631 0H712','cool')+
    at(295,0,circle(0,0,81,'wash')+path('M-36 0L-11 25L34 -27','cool')+largeLabel('Verify','CI + evals'))+
    at(546,0,circle(0,0,80,'sheet')+repeat(25,i=>circle(-42+(i%5)*21,-42+Math.floor(i/5)*21,7,i<3?'teal':'ghost'))+largeLabel('Deploy','Canary'))+
    at(798,0,circle(0,0,84,'wash')+wave+largeLabel('Observe','Deliveries'))
}
export function feedback() {
  return flow('M798 89V263Q798 352 709 352H-475Q-564 352 -564 263V91','cool')+
    text(117,421,'Production evidence returns to triage','system')
}
export function oversight(dark) {
  const gate = (x,label) => at(x,-245,person(0,0)+path('M0 40V139','dashed')+text(0,-75,label,'system'))
  return dark ? at(117,-294,person(0,0)+text(0,-77,'People own policy &amp; incidents','system')+path('M-633 105V65H633V105M0 65V35','cool')) :
    gate(-295,'Approve spec')+gate(0,'Review diff')+gate(546,'Release')
}
