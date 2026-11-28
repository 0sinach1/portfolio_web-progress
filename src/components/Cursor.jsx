import { useEffect, useRef, useState } from 'react'

/*
 * The system cursor stays as it is. Over anything marked data-cursor="View", it opens into a
 * rounded label with that word. On roomy targets the label sits on the pointer. On small ones
 * (nav, buttons, text links) it floats just above, so it never hides what you are about to click.
 */
const ROOMY = { width: 160, height: 56 }

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const anchor = useRef(null)
  const pill = useRef(null)
  const word = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const calmQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const target = { x: -100, y: -100 }
    const pos = { x: -100, y: -100 }
    const size = { w: 0, h: 0 }
    let active = null
    let text = ''
    let compact = false
    let raf = 0
    let last = performance.now()
    let inside = false

    const close = () => {
      active = null
      text = ''
      anchor.current?.classList.remove('open')
      delete document.documentElement.dataset.pointer
    }

    const inspect = (node) => {
      const found = inside ? node?.closest?.('[data-cursor]') : null
      if (!found) { if (active) close(); return }
      if (found === active && found.dataset.cursor === text) return
      const fresh = !active
      active = found
      text = found.dataset.cursor
      word.current.textContent = text
      // Measure the word so the pill can grow from a dot to exactly this size.
      size.w = Math.max(76, word.current.offsetWidth + 36)
      size.h = 40
      pill.current.style.setProperty('--w', `${size.w}px`)
      const box = found.getBoundingClientRect()
      compact = box.width < ROOMY.width || box.height < ROOMY.height
      if (fresh) { pos.x = target.x; pos.y = target.y }
      anchor.current.classList.toggle('compact', compact)
      anchor.current.classList.add('open')
      // Floating above a small target, the normal cursor stays. On a roomy one, the pill becomes the cursor.
      if (compact) delete document.documentElement.dataset.pointer
      else document.documentElement.dataset.pointer = 'expanded'
    }

    const loop = (now) => {
      const k = calmQuery.matches ? 1 : 1 - Math.exp(-Math.min(64, now - last) / 55)
      last = now
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      if (anchor.current) {
        let y = pos.y - size.h / 2
        if (compact) y = pos.y - size.h - 14 < 8 ? pos.y + 26 : pos.y - size.h - 14
        const x = Math.max(8, Math.min(window.innerWidth - size.w - 8, pos.x - size.w / 2))
        // The wrapper moves to the centre; the pill grows outwards from it.
        pill.current.parentElement.style.transform = `translate3d(${x + size.w / 2}px, ${y + size.h / 2}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    const move = (e) => {
      if (e.pointerType === 'touch') return
      inside = true
      target.x = e.clientX
      target.y = e.clientY
      inspect(e.target)
    }
    // Content can change under a still pointer (scrolling, page turns, filters), so look again.
    const recheck = () => inspect(document.elementFromPoint(target.x, target.y))
    const later = () => setTimeout(recheck, 30)
    const timer = setInterval(recheck, 300)
    const leave = () => { inside = false; close() }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', recheck, { passive: true })
    window.addEventListener('click', later)
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(timer)
      close()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', recheck)
      window.removeEventListener('click', later)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={anchor} className="cursor" aria-hidden="true">
      <div className="cursor-spot">
        <div ref={pill} className="cursor-pill"><span ref={word} /></div>
      </div>
    </div>
  )
}
