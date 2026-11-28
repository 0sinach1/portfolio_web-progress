import { useEffect, useRef, useState } from 'react'

const INTERACTIVE = 'a, button, [role="button"], summary, label, select'
const TEXTUAL = 'input:not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'

export default function Cursor() {
  const bubble = useRef(null)
  const dot = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    // Mouse and trackpad only. Touch screens keep native behaviour.
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0, s: 1 }
    let scale = 1, seen = false, raf = 0, last = performance.now()

    const loop = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      // Frame-rate independent easing, so the lag feels the same at 60Hz and 120Hz.
      const k = calm.matches ? 1 : 1 - Math.exp(-dt / 70)
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      pos.s += (scale - pos.s) * k
      if (bubble.current) bubble.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${pos.s})`
      raf = requestAnimationFrame(loop)
    }
    const move = (e) => {
      if (e.pointerType === 'touch' || !bubble.current || !dot.current) return
      target.x = e.clientX; target.y = e.clientY
      if (!seen) { seen = true; pos.x = target.x; pos.y = target.y }
      const textual = e.target.closest?.(TEXTUAL)
      const hot = !textual && e.target.closest?.(INTERACTIVE)
      scale = hot ? 1.65 : 1
      bubble.current.dataset.hot = hot ? 'true' : 'false'
      document.documentElement.dataset.pointer = textual ? 'text' : 'on'
      dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
    }
    const down = () => (scale *= 0.82)
    const up = () => (scale /= 0.82)
    const leave = () => { document.documentElement.dataset.pointer = 'off'; seen = false }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
      delete document.documentElement.dataset.pointer
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden="true">
      <div ref={bubble} className="cursor-bubble"><span /></div>
      {/* The dot has no lag, so clicking stays precise. */}
      <div ref={dot} className="cursor-dot" />
    </div>
  )
}
