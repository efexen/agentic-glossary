import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '../themes/canonical-japandi/tokens.css'
import './style.css'
import { steps, acts, roman, number, title } from './score.js'
import { createStage } from './stage.js'

const $ = s => document.querySelector(s)
const stage = createStage($('#stage'), $('figcaption'))
const dialog = $('dialog')
const locate = id => steps.findIndex(step => step.id === id)
const linked = () => Math.max(0, locate(location.hash.slice(1)))
let stride = Math.round(innerHeight * .77)
let index = -1
history.scrollRestoration = 'manual'

function jump(i) {
  if (dialog.open) dialog.close()
  i = Math.min(steps.length - 1, Math.max(0, i))
  scrollTo(0, stride * i)
  display(i)
}
function buttons(parent, list, label, target) {
  list.forEach((item, i) => {
    const b = document.createElement('button')
    b.innerHTML = label(item, i)
    b.title = item.term || item.name
    b.setAttribute('aria-label', b.title)
    b.onclick = () => jump(target(item, i))
    parent.append(b)
  })
}
buttons($('#altitude'), acts, (a,i) => `<b>${roman[i]}</b><span>${a.altitude}</span>`, a => locate(a.steps[0]))
buttons($('#ticks'), steps, s => `<i class="${acts[s.act-1].steps[0] === s.id ? 'start' : ''}"></i>`, (_,i) => i)
$('#case').textContent = `1042 / ${title}`
function display(i) {
  if (index === i) return
  index = i
  const step = steps[i]
  history.replaceState(null, '', `#${step.id}`)
  $('#chapter').textContent = `Act ${roman[step.act-1]}  —  ${step.chapter}`
  $('#chapter').dataset.short = `Act ${roman[step.act-1]} / ${step.altitude}`
  // Keep the title a single, editable plain-text term in the score.
  const parts = step.term.split(/(?= & )|(?<=:) /,2)
  const emphasis = document.createElement('em')
  emphasis.textContent = step.term.slice(parts[0].length)
  $('h1').replaceChildren(parts[0],emphasis)
  $('h1').classList.toggle('long', step.term.length > 19)
  $('#gloss').textContent = step.gloss
  $('figcaption').dataset.plate = number(i+1)
  $('#story').textContent = step.story
  $('#count').innerHTML = `${number(i+1)} <span>/ ${steps.length}</span>`
  $('#prev').disabled = !i
  $('#next').innerHTML = i === steps.length - 1 ? '<span>Restart</span> ↺' : '<span>Next</span> →'
  for (const [nav, current] of [['#altitude', step.act - 1], ['#ticks', i]]) {
    Array.from($(nav).children).forEach((b,j) => b.setAttribute('aria-current', j === current ? 'step' : 'false'))
  }
  stage(step.id, step.story)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const el of [$('article'), $('#story')]) el.animate([{ opacity: .15, transform:'translateY(6px)' }, {}], {duration:330})
  }
}
function resize() {
  document.body.style.height = `${stride * (steps.length - 1) + innerHeight}px`
}
resize()
jump(linked())
let width = innerWidth
window.addEventListener('resize', () => {
  // Keep scroll progress as the mobile browser chrome hides and reappears.
  const previous = stride
  if (width !== innerWidth || !matchMedia('(pointer: coarse)').matches) stride = Math.round(innerHeight * .77)
  width = innerWidth
  const progress = scrollY / previous
  resize()
  if (stride !== previous) scrollTo(0,progress * stride)
})
matchMedia('(max-aspect-ratio: 9/10)').addEventListener('change', () => stage(steps[index].id, steps[index].story))
window.addEventListener('hashchange', () => jump(linked()))
window.addEventListener('scroll', () => display(Math.max(0, Math.min(steps.length-1, Math.round(scrollY/stride)))))
$('#home').onclick = () => jump(0)
$('#prev').onclick = () => jump(index-1)
$('#next').onclick = () => jump((index+1) % steps.length)
window.addEventListener('keydown', e => {
  if (dialog.open || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === ' ' && e.target.matches('button:focus-visible')) return
  const delta = {ArrowLeft:-1, ArrowUp:-1, PageUp:-1, ArrowRight:1, ArrowDown:1, PageDown:1, ' ':e.shiftKey ? -1 : 1}
  const n = e.key === 'Home' ? 0 : e.key === 'End' ? steps.length-1 : index + delta[e.key]
  if (Number.isFinite(n)) { e.preventDefault(); jump(n) }
})

// Editorial copy is plain text, even if it contains markup.
function escape(text) {
  const node = document.createElement('span')
  node.textContent = text
  return node.innerHTML
}
function open(content) {
  $('#panel').innerHTML = content
  dialog.showModal()
  dialog.scrollTop = 0
}
$('#index').onclick = () => {
  open(`<h2 id="heading">Index</h2><div class="contents">${acts.map((a,i) => `<section><h3>${roman[i]} / ${escape(a.name)}</h3>${a.steps.map(id => link(locate(id))).join('')}</section>`).join('')}</div>`)
}
function link(i) {
  return `<button data-step="${i}" aria-current="${i === index ? 'step' : 'false'}"><small>${number(i+1)}</small>${escape(steps[i].term)}</button>`
}
$('#note').onclick = () => {
  const s = steps[index]
  open(`<h3>Field note / ${number(index+1)}</h3><h2 id="heading">${escape(s.term)}</h2><p>${escape(s.nuance)}</p><h3>Related vocabulary</h3><p class="aliases">${escape(s.aliases.join(' · '))}</p>${s.relations.map(r => `<h3>${escape(r.type.replaceAll('_', ' '))}</h3>${link(locate(r.target))}`).join('')}`)
}
$('#panel').onclick = e => {
  const b = e.target.closest('[data-step]')
  if (b) jump(Number(b.dataset.step))
}
$('#close').onclick = () => dialog.close()
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
