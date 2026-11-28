/* Each page is its own chunk. The loader shows while a chunk (and, once, the fonts) is on its way. */
const IMPORTS = {
  home: () => import('../pages/Home.jsx'),
  projects: () => import('../pages/Projects.jsx'),
  case: () => import('../pages/Case.jsx'),
  me: () => import('../pages/Me.jsx'),
  photos: () => import('../pages/Photos.jsx'),
  contact: () => import('../pages/Contact.jsx'),
  missing: () => import('../pages/Missing.jsx'),
}
const FIRST_VISIT_MIN_MS = 900 // long enough to read as writing rather than a flicker

const ready = new Map()
const pending = new Map()
let first = true

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Add ?ink=4000 to any URL to hold the loader for 4s while you style it.
const demo = Math.min(15000, Number(new URLSearchParams(window.location.search).get('ink')) || 0)

export const getReady = (id) => ready.get(id)

export function load(id) {
  if (ready.has(id)) return Promise.resolve(ready.get(id))
  if (!pending.has(id)) {
    const jobs = [IMPORTS[id]()]
    if (first) {
      // Cap the font wait so a stalled font never blocks the site.
      jobs.push(Promise.race([document.fonts?.ready, wait(3000)]), wait(FIRST_VISIT_MIN_MS))
      first = false
    }
    if (demo) jobs.push(wait(demo))
    pending.set(id, Promise.all(jobs).then(([mod]) => { ready.set(id, mod.default); return mod.default })
      .finally(() => pending.delete(id)))
  }
  return pending.get(id)
}

// After the first page is up, fetch the rest quietly, unless the visitor asked to save data.
export function prefetch() {
  const c = navigator.connection
  if (c?.saveData || /2g/.test(c?.effectiveType || '') || demo) return
  Object.keys(IMPORTS).forEach((id) => id !== 'missing' && load(id).catch(() => {}))
}
