/*
 * Page turn, drawn as a sheet peeling along a slanted fold line:
 *   front  the part of the outgoing page still lying flat (clipped at the fold)
 *   flap   the part already lifted: mirrored across the fold, showing the paper's back
 *   cast   the shadow the curl throws on the incoming page, which is already rendered underneath
 */
export const FLIP_MS = 800
const FADE_MS = 220

const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2

function el(className, parent) {
  const node = document.createElement('div')
  node.className = className
  if (parent) parent.appendChild(node)
  return node
}

/* Take a static copy of the page as it looks right now. Call BEFORE the route changes. */
export function snapshot(source) {
  const copy = source.cloneNode(true)
  copy.removeAttribute('id')
  copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
  copy.classList.remove('resolving')
  return { copy, scrollY: window.scrollY, width: document.documentElement.clientWidth, height: window.innerHeight }
}

function pageCopy(snap) {
  const sheet = el('flip-page paper-surface')
  sheet.style.width = `${snap.width}px`
  sheet.style.height = `${snap.height}px`
  const content = snap.copy.cloneNode(true)
  content.style.transform = `translateY(${-snap.scrollY}px)`
  sheet.appendChild(content)
  return sheet
}

function makeStage() {
  const stage = el('flip-stage')
  stage.setAttribute('aria-hidden', 'true')
  stage.inert = true
  return stage
}

export function fade(snap) {
  const stage = makeStage()
  stage.appendChild(pageCopy(snap))
  document.body.appendChild(stage)
  const anim = stage.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: 'linear', fill: 'forwards' })
  let done
  const finished = new Promise((r) => (done = r))
  const end = () => { stage.remove(); done() }
  anim.onfinish = end
  return { finished, cancel: () => { anim.cancel(); end() } }
}

const polygon = (points) => `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`

/* dir 1: moving right in the nav, so the page turns toward the left. dir -1: the mirror. */
export function turn(snap, dir) {
  const { width: W, height: H } = snap
  const forward = dir === 1
  const mx = (x) => (forward ? x : W - x) // geometry is worked out for a leftward turn, then mirrored

  const stage = makeStage()
  const veil = el('flip-veil', stage)
  const cast = el('flip-strip flip-cast', stage)

  const front = el('flip-layer', stage)
  front.appendChild(pageCopy(snap))
  const crease = el('flip-strip flip-crease', front)

  const lift = el('flip-lift', stage) // unclipped wrapper, so its drop shadow follows the flap's outline
  const flap = el('flip-layer flip-flap paper-surface', lift)
  const ghost = el('flip-ghost', flap) // ink showing faintly through the back of the sheet
  ghost.appendChild(pageCopy(snap))
  const curl = el('flip-strip flip-curl', flap)

  document.body.appendChild(stage)

  function frame(t) {
    const e = ease(t)
    const arc = Math.sin(Math.PI * t)
    // The bottom corner leads, as if the page were picked up there.
    const slant = Math.min(W * 0.3, H * 0.32) * Math.pow(arc, 0.7)
    const middle = W + 2 - (W + 8) * e
    const top = mx(middle + slant / 2)
    const bottom = mx(middle - slant / 2)
    const near = mx(-W) // far past the spine side
    const far = forward ? Math.max(W, top, bottom) + 2 : Math.min(0, top, bottom) - 2

    front.style.clipPath = polygon([[near, 0], [top, 0], [bottom, H], [near, H]])
    flap.style.clipPath = polygon([[top, 0], [far, 0], [far, H], [bottom, H]])

    // Reflect the lifted part across the fold line (through (top,0), unit direction ux,uy).
    const length = Math.hypot(bottom - top, H)
    const ux = (bottom - top) / length
    const uy = H / length
    const a = 2 * ux * ux - 1
    const b = 2 * ux * uy
    const d = 2 * uy * uy - 1
    flap.style.transform = `matrix(${a}, ${b}, ${b}, ${d}, ${top - a * top}, ${-b * top})`

    // Shading strips lie along the fold and are as wide as the curl is open.
    const radius = 24 + Math.min(W * 0.2, 190) * arc
    const angle = Math.atan2(-ux, uy)
    const lay = (node, width, side) => {
      node.style.width = `${width}px`
      node.style.height = `${length + 120}px`
      node.style.transform = `translate(${top}px, 0) rotate(${angle}rad) scaleX(${side * dir})`
    }
    lay(curl, radius * 2.4, 1)
    lay(cast, radius * 1.8, 1)
    lay(crease, radius * 0.9, -1)

    const strength = Math.min(1, arc * 3)
    cast.style.opacity = crease.style.opacity = strength.toFixed(3)
    lift.style.filter = `drop-shadow(${-14 * dir}px 6px ${12 + 14 * arc}px rgba(35, 18, 4, ${(0.38 * strength).toFixed(3)}))`
    veil.style.opacity = (0.2 * (1 - e)).toFixed(3)
  }

  let raf = 0
  let start = null
  let done
  const finished = new Promise((r) => (done = r))
  const end = () => { cancelAnimationFrame(raf); stage.remove(); done() }
  frame(0)
  const tick = (now) => {
    start ??= now
    const t = Math.min(1, (now - start) / FLIP_MS)
    frame(t)
    if (t < 1) raf = requestAnimationFrame(tick)
    else end()
  }
  raf = requestAnimationFrame(tick)
  return { finished, cancel: end }
}
