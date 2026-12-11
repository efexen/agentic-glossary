import { parse } from 'yaml'
import spine from '../narrative/spine.yaml?raw'

export const { acts, title } = parse(spine)
const sources = import.meta.glob('../concepts/*.md', { query: '?raw', import: 'default', eager: true })
const library = new Map()
for (const source of Object.values(sources)) {
  const [, header, body] = source.replaceAll('\r', '').split(/^---$/m)
  const meta = parse(header)
  const [, story, nuance] = body.split(/^## (?:In the Running Story|Nuance)$/m)
  library.set(meta.id, { ...meta, story: story.trim(), nuance: nuance.trim() })
}
export const steps = acts.flatMap((act, index) => act.steps.map(id => ({
  ...library.get(id), act: index + 1, altitude: act.altitude, chapter: act.name
})))
export const number = n => String(n).padStart(2, '0')
export const roman = ['I','II','III','IV','V','VI']
