import { useEffect, useRef, useState } from 'react'
import { calm } from '../lib/motion'
import ProjectArt from './ProjectArt'

/*
 * Over a project row that has a picture, a taped print trails the mouse and swings with its speed.
 * Mouse only: touch screens see the same picture inside the row.
 */
export default function Preview({ list }) {
  const [slug, setSlug] = useState(null)
  const box = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches) return
    const ul = list.current
    const goal = { x: 0, y: 0 }
    const at = { x: 0, y: 0 }
    let on = false
    let raf = 0
    let last = 0

    const step = (now) => {
      const k = calm() ? 1 : 1 - Math.exp(-Math.min(64, now - last) / 90)
      last = now
      const dx = (goal.x - at.x) * k
      at.x += dx
      at.y += (goal.y - at.y) * k
      // Stay clear of the bottom nav. Measured each frame because the picture has just changed.
      const floor = window.innerHeight - (box.current?.offsetHeight || 0) - 104
      const lean = calm() ? 0 : Math.max(-9, Math.min(9, dx * 0.45))
      if (box.current) box.current.style.transform = `translate3d(${at.x}px, ${Math.max(12, Math.min(floor, at.y))}px, 0) rotate(${lean}deg)`
      raf = on && Math.abs(goal.x - at.x) + Math.abs(goal.y - at.y) > 0.3 ? requestAnimationFrame(step) : 0
    }
    const hide = () => { on = false; box.current?.classList.remove('show') }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      const row = e.target.closest('[data-preview]')
      // Links keep the space to themselves, so the print never covers what you are about to click.
      if (!row || e.target.closest('a')) return hide()
      const w = box.current.offsetWidth
      goal.x = e.clientX + 56 + w > window.innerWidth - 12 ? e.clientX - 56 - w : e.clientX + 56
      goal.y = e.clientY - box.current.offsetHeight / 2
      if (!on) { at.x = goal.x; at.y = goal.y; on = true }
      setSlug(row.dataset.preview)
      box.current.classList.add('show')
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step) }
    }
    ul.addEventListener('pointermove', move, { passive: true })
    ul.addEventListener('pointerleave', hide)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ul.removeEventListener('pointermove', move)
      ul.removeEventListener('pointerleave', hide)
      window.removeEventListener('scroll', hide)
    }
  }, [list])

  return (
    <div ref={box} className="preview" aria-hidden="true">
      <div className="preview-print" data-morph={slug || undefined}>
        <span className="tape" />
        {slug && <ProjectArt slug={slug} />}
        <p className="preview-hint">click to open</p>
      </div>
    </div>
  )
}
