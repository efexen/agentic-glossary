import '@fontsource/silkscreen/latin-400.css'
import './night.css'
import { acts, steps, title, number, roman } from '../../src/score.js'
import { themeMenu } from '../../src/themes.js'
import { projection } from './projection.js'
import { legend, nextPhase } from './lessons.js'

const $ = s => document.querySelector(s)
const locate = id => steps.findIndex(s => s.id===id)
const dialog = $('dialog')
const home = $('#home'), byline = $('.byline')
const arrow = '<svg aria-hidden="true" viewBox="0 0 20 16"><path fill="currentColor" d="M0 6h12V3H9V0h5v3h3v3h3v4h-3v3h-3v3H9v-3h3v-3H0z"/></svg>'
const play = '<svg aria-hidden="true" viewBox="0 0 14 14"><path fill="currentColor" d="M1 0h3v2h3v2h3v2h3v2h-3v2H7v2H4v2H1z"/></svg>'
const note = '<svg aria-hidden="true" viewBox="0 0 18 20"><path fill="currentColor" fill-rule="evenodd" d="M2 0h14v2h2v16h-2v2H2v-2H0V2h2zm1 2v16h12V2zm2 3h8v2H5zm0 4h8v2H5zm0 4h5v2H5z"/></svg>'
const logo = `<svg aria-hidden="true" viewBox="0 0 40 28">
  <path fill="#ffcb5e" d="M0 4h8v3H0zm3 7h5v3H3zm3 7h2v3H6zM10 3h3V0h24v3h3v20h-3v3H13v-3h-3z"/>
  <path fill="#fff2cd" d="M13 3h24v17H13z"/>
  <path fill="#161334" d="M13 4h3v3h4v3h10V7h4V4h3v4h-3v3h-4v3H20v-3h-4V8h-3z"/>
  <path fill="#fb5364" d="M21 10h8v7h-8z"/></svg>`
const brand = home.textContent
home.innerHTML = logo
home.append(brand)
$('meta[name="theme-color"]').content='#10102a'
$('main').innerHTML = `
  <header>
    <div class="shift">Night Shift</div>
    <button id="pause" aria-label="Pause animation" title="Pause animation"><span></span></button>
    <button id="index" aria-haspopup="dialog">Index <i></i></button>
  </header>
  <div class="world">
    <article>
      <section class="intro" aria-live="polite" aria-atomic="true">
        <div class="chapter"><b></b><span></span></div>
        <h1></h1><p id="gloss"></p>
      </section>
      <section class="case">
        <h2>${note} <span>Case 1042</span> <span id="case-name"></span></h2>
        <p id="story"></p>
      </section>
    </article>
    <figure>
      <div class="exhibit">
        <canvas id="sky" aria-hidden="true"></canvas>
        <div class="picture">
          <canvas id="scene" width="320" height="204" role="img"></canvas>
          <div class="tags" aria-hidden="true"><span></span><span></span><span></span></div>
        </div>
      </div>
      <figcaption>
        <div id="patterns" role="group" aria-label="Outer loop trigger" hidden></div>
        <div class="actions">
          <button id="action" aria-controls="scene outcome">${play}<span></span></button>
          <button id="variant" aria-controls="scene outcome" hidden></button>
        </div>
        <p id="outcome" role="status"></p>
      </figcaption>
    </figure>
  </div>
  <footer>
    <button id="prev" class="key" aria-label="Previous concept">${arrow}</button>
    <div class="meter"><b></b> / ${steps.length}</div>
    <nav id="route" aria-label="Concepts by act"></nav>
    <button id="note" aria-haspopup="dialog">${note} Field note</button>
    <button id="next" class="key"><span>Next</span>${arrow}</button>
  </footer>`
$('header').prepend(home,byline)
$('#case-name').textContent=title
$('main').hidden=false
history.scrollRestoration='manual'
const project=projection($('#scene'),$('#sky'))
const labelsOnDeck=document.querySelectorAll('.tags span')

let index=-1, phase=0, variant=0, paused=false
function button(label,select) {
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=select
  return b
}
function show(before,demo=false) {
  const step=steps[index]
  const pattern=step.patterns?.[variant]
  const { labels, outcome, action }=legend(step,phase,variant)
  $('#story').textContent=pattern?.example || step.story
  $('#outcome').textContent=outcome
  $('#scene').setAttribute('aria-label',`Illustration: ${labels.join(' · ')}. ${outcome}`)
  labelsOnDeck.forEach((node,i)=>node.textContent=labels[i])
  $('#action').hidden=!action
  $('#action span').textContent=action
  $('#variant').hidden=!(step.id==='permissions' || (pattern && !variant))
  $('#variant').textContent=pattern ? (phase===2?'Compare success':'Try a stuck run') : (phase===2?'Test mail ban':'Try low risk')
  document.querySelectorAll('#patterns button').forEach((b,i)=>b.setAttribute('aria-pressed',i===variant))
  project.show({step,phase,variant,index,paused},before,demo)
}
function jump(i) {
  if (dialog.open) dialog.close()
  // Scroll is a reading position, not part of the lift's travel distance.
  window.scrollTo(0,0)
  const before=index>=0 && project.snapshot()
  index=Math.max(0,Math.min(steps.length-1,i))
  phase=variant=0
  const step=steps[index]

  history.replaceState(null,'',`#${step.id}`)
  $('.chapter b').textContent=`Act ${roman[step.act-1]}`
  $('.chapter span').textContent=step.chapter
  $('h1').textContent=step.term
  $('h1').className=step.term.length>19?'long':step.term.length>10?'medium':''
  $('#gloss').textContent=step.gloss
  $('.meter b').textContent=number(index+1)
  $('#prev').disabled=index===0
  $('#next span').textContent=index===steps.length-1?'Restart':'Next'
  // Keep the route one Tab stop; arrows move focus along with the lesson.
  const inRoute=$('#route').contains(document.activeElement)
  document.querySelectorAll('#route button').forEach((b,j)=>{
    b.setAttribute('aria-current',j===index?'step':'false')
    b.tabIndex=j===index?0:-1
    if (inRoute && j===index) b.focus({preventScroll:true})
  })
  $('#patterns').hidden=!step.patterns
  $('#patterns').replaceChildren(...(step.patterns || []).map((pattern,j)=>button(pattern.name,()=>{
    const start=project.snapshot()
    variant=j
    phase=0
    show(start)
  })))
  show(before)
}
for (const act of acts) {
  const group=document.createElement('div')
  group.dataset.name=act.altitude
  group.style.flexGrow=act.steps.length
  for (const id of act.steps) {
    const i=locate(id)
    const b=button('',()=>jump(i))
    b.title=`${number(i+1)} · ${steps[i].term}`
    b.setAttribute('aria-label',b.title)
    group.append(b)
  }
  $('#route').append(group)
}
$('#action').onclick=()=>{
  phase=nextPhase(steps[index],phase)
  show(project.snapshot(),true)
}
$('#variant').onclick=()=>{
  phase=phase===2 ? (steps[index].patterns?1:3) : 2
  show(project.snapshot(),true)
}
$('#pause').onclick=()=>{
  paused=!paused
  const b=$('#pause')
  b.title=paused?'Resume animation':'Pause animation'
  b.setAttribute('aria-label',b.title)
  b.innerHTML=paused?play:'<span></span>'
  project.show({step:steps[index],phase,variant,index,paused})
}
$('#prev').onclick=()=>jump(index-1)
$('#next').onclick=()=>jump((index+1)%steps.length)
home.onclick=()=>jump(0)
window.addEventListener('keydown',e=>{
  if (dialog.open || e.metaKey || e.altKey || e.ctrlKey) return
  if (e.key===' ' && e.target.closest('button,a')) return
  const delta={ArrowRight:1,ArrowLeft:-1,PageUp:-1,PageDown:1,' ':e.shiftKey?-1:1}
  const n=e.key==='Home'?0:e.key==='End'?steps.length-1:index+delta[e.key]
  if (Number.isFinite(n)) { e.preventDefault(); jump(n) }
})
let start
$('.picture').addEventListener('touchstart',e=>{ start=e.touches.length===1?e.touches[0]:null },{passive:true})
$('.picture').addEventListener('touchend',e=>{
  if (!start) return
  const dx=start.clientX-e.changedTouches[0].clientX, dy=start.clientY-e.changedTouches[0].clientY
  if (Math.abs(dx)>Math.max(54,Math.abs(dy)*2)) jump(index+Math.sign(dx))
  start=null
},{passive:true})

// Native dialogs keep focus in the menu and Escape returns it to the opener.
function node(tag,text) {
  const n=document.createElement(tag)
  n.textContent=text
  return n
}
function link(id) {
  const i=locate(id)
  const b=button(steps[i].term,()=>jump(i))
  b.setAttribute('aria-current',i===index?'step':'false')
  b.prepend(node('small',number(i+1)))
  return b
}
function open(heading,...entries) {
  const h=node('h2',heading)
  h.id='heading'
  $('#panel').replaceChildren(h,...entries)
  dialog.showModal()
  dialog.scrollTop=0
}
$('#index').onclick=()=>{
  const list=node('div','')
  list.className='contents'
  acts.forEach((a,i)=>{
    const section=node('section','')
    section.append(node('h3',`${roman[i]} / ${a.name}`),...a.steps.map(link))
    list.append(section)
  })
  const credit=byline.cloneNode(true)
  credit.prepend('Agentic Visual Glossary · ')
  open('Index',themeMenu(),list,credit)
}
$('#note').onclick=()=>{
  const step=steps[index]
  const entries=[node('p',step.nuance)]
  if (step.patterns) {
    const pattern=step.patterns[variant]
    entries.push(node('h3',pattern.caption || 'Goal loop'))
    const list=node('dl','')
    for (const k of ['trigger','input','work','check','repeat','stop']) list.append(node('dt',k),node('dd',pattern[k]))
    entries.push(list)
  }
  entries.push(node('h3','Related vocabulary'),node('p',step.aliases.join(' · ')))
  for (const { type,target } of step.relations) entries.push(node('h3',type.replaceAll('_',' ')),link(target))
  entries.push(node('h3','About the example'),node('p','Order 1042 is fictional. These illustrations don’t call a model, access files or send mail.'))
  open(step.term,...entries)
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{ if (e.target===dialog) dialog.close() }
window.addEventListener('hashchange',()=>jump(locate(location.hash.slice(1))))
jump(locate(location.hash.slice(1)))
