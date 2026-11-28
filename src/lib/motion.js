/* Small motion helpers. Every one of them stands down when the visitor prefers reduced motion. */
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A damped spring sampled into CSS linear(), shared by CSS and the Web Animations API.
const SPRING = 'linear(0, 0.09 5%, 0.3 10.5%, 0.57 17%, 0.8 24%, 0.95 31%, 1.03 39%, 1.05 46%, 1.035 55%, 1.01 66%, 0.998 77%, 0.999 88%, 1)'
export const spring = () => (window.CSS?.supports?.('animation-timing-function', SPRING) ? SPRING : 'cubic-bezier(0.22, 1.2, 0.36, 1)')
export const installSpring = () => document.documentElement.style.setProperty('--spring', spring())

/* Blocks below the first screen rise into place as you reach them. */
export function reveal(root) {
  if (!root || calm() || !('IntersectionObserver' in window)) return () => {}
  const nodes = [...root.querySelectorAll('[data-reveal]')].filter((n) => n.getBoundingClientRect().top > window.innerHeight * 0.9)
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${i * 70}ms`
      e.target.classList.add('revealed')
      seen.unobserve(e.target)
    })
  }, { rootMargin: '0px 0px -8% 0px' })
  nodes.forEach((n) => { n.classList.add('will-reveal'); seen.observe(n) })
  return () => { seen.disconnect(); nodes.forEach((n) => n.classList.remove('will-reveal', 'revealed')) }
}

/* Buttons lean a little towards a mouse pointer. */
export function magnetic() {
  let held = null
  const release = () => { if (held) held.style.translate = ''; held = null }
  const move = (e) => {
    if (e.pointerType !== 'mouse' || calm()) return release()
    const el = e.target.closest?.('.button, [data-magnet]')
    if (el !== held) release()
    if (!el) return
    held = el
    const r = el.getBoundingClientRect()
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.16}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`
  }
  window.addEventListener('pointermove', move, { passive: true })
  document.documentElement.addEventListener('pointerleave', release)
  return () => { release(); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', release) }
}

/* Cards tip towards the pointer, like a sheet picked up at one corner. */
export const tilt = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse' || calm()) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--tx', `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`)
    e.currentTarget.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 6}deg`)
  },
  onPointerLeave: (e) => { e.currentTarget.style.removeProperty('--tx'); e.currentTarget.style.removeProperty('--ty') },
}
