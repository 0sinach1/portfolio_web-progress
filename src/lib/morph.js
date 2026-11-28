/*
 * Shared-element transition between a project picture and its case study (View Transitions API).
 * Browsers without it, and visitors who prefer reduced motion, get the usual turn or fade.
 */
import { calm } from './motion'

const LISTS = ['home', 'projects']

export const canMorph = (a, b) =>
  Boolean(document.startViewTransition) && !calm() &&
  ((a.id === 'case' && LISTS.includes(b.id)) || (b.id === 'case' && LISTS.includes(a.id)))

// The copy of this project's picture that is actually on screen, if any.
function visible(root, slug) {
  return [...root.querySelectorAll(`[data-morph="${slug}"]`)].find((n) => {
    const r = n.getBoundingClientRect()
    if (!r.width || r.bottom <= 0 || r.top >= window.innerHeight) return false
    return n.checkVisibility ? n.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true
  })
}

export function morph(root, slug, render) {
  const html = document.documentElement
  const named = []
  const name = (node) => { if (node) { node.style.viewTransitionName = 'project-art'; named.push(node) } }
  const clear = () => named.splice(0).forEach((n) => (n.style.viewTransitionName = ''))

  html.classList.add('morphing')
  name(visible(root, slug))
  const transition = document.startViewTransition(() => {
    clear()
    render()
    // Whatever is on screen at the new scroll position must be there for the snapshot.
    root.querySelectorAll('.will-reveal').forEach((n) => {
      if (n.getBoundingClientRect().top < window.innerHeight) n.classList.remove('will-reveal')
    })
    name(visible(root, slug))
  })
  transition.ready.catch(() => {})
  const finished = transition.finished.catch(() => {}).then(() => { clear(); html.classList.remove('morphing') })
  return { finished, cancel: () => transition.skipTransition() }
}
