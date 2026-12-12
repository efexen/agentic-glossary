import './themes.css'

export const night = new URLSearchParams(location.search).get('theme') === 'night-shift'

export function themeMenu() {
  const nav = document.createElement('nav')
  nav.id = 'themes'
  nav.setAttribute('aria-label', 'Theme')
  nav.textContent = 'Theme'
  for (const [name, selected] of [['Original (default)', !night], ['Night Shift', night]]) {
    const item = document.createElement(selected ? 'span' : 'a')
    item.textContent = name
    if (selected) item.setAttribute('aria-current', 'true')
    else {
      const url = new URL(location.href)
      if (night) url.searchParams.delete('theme')
      else url.searchParams.set('theme', 'night-shift')
      item.href = url.href
    }
    nav.append(item)
  }
  return nav
}
