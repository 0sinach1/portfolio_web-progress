import { useEffect, useRef } from 'react'
import { home } from '../content'
import { pictures } from '../lib/media'
import { calm } from '../lib/motion'

/*
 * The photo moves opposite to the pointer. The further the pointer is from the photo,
 * the further it travels the other way, levelling off so it never leaves its space.
 */
const MAX_SHIFT = 46
const REACH = 520 // px of pointer distance at which about 76% of the travel is used

export default function Portrait() {
  const slot = useRef(null)
  const frame = useRef(null)
  const photo = pictures('portrait')[0]

  useEffect(() => {
    if (calm()) return
    const goal = { x: 0, y: 0 }
    const now = { x: 0, y: 0, vx: 0, vy: 0 }
    let raf = 0

    const step = () => {
      // Spring: pull towards the goal, with damping.
      now.vx = (now.vx + (goal.x - now.x) * 0.06) * 0.78
      now.vy = (now.vy + (goal.y - now.y) * 0.06) * 0.78
      now.x += now.vx
      now.y += now.vy
      if (frame.current) {
        const shift = Math.min(MAX_SHIFT, window.innerWidth * 0.06)
        frame.current.style.transform =
          `translate3d(${now.x * shift}px, ${now.y * shift}px, 0) rotateY(${now.x * 11}deg) rotateX(${now.y * -11}deg) rotate(${-3 + now.x * 3}deg)`
      }
      const moving = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) + Math.abs(now.vx) + Math.abs(now.vy) > 0.002
      raf = moving ? requestAnimationFrame(step) : 0
    }
    const aim = (x, y) => {
      const r = slot.current?.getBoundingClientRect()
      if (!r) return
      const dx = x - (r.left + r.width / 2)
      const dy = y - (r.top + r.height / 2)
      const distance = Math.hypot(dx, dy)
      const strength = Math.tanh(distance / REACH)
      goal.x = distance ? (-dx / distance) * strength : 0
      goal.y = distance ? (-dy / distance) * strength : 0
      if (!raf) raf = requestAnimationFrame(step)
    }
    const pointer = (e) => aim(e.clientX, e.clientY)
    const touch = (e) => aim(e.touches[0].clientX, e.touches[0].clientY)
    const rest = () => { goal.x = 0; goal.y = 0; if (!raf) raf = requestAnimationFrame(step) }
    window.addEventListener('pointermove', pointer, { passive: true })
    window.addEventListener('touchmove', touch, { passive: true })
    window.addEventListener('touchend', rest)
    document.documentElement.addEventListener('pointerleave', rest)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('touchmove', touch)
      window.removeEventListener('touchend', rest)
      document.documentElement.removeEventListener('pointerleave', rest)
    }
  }, [])

  return (
    <div ref={slot} className="portrait-slot">
      <figure ref={frame} className="portrait" data-cursor="Catch me|It slides away from your pointer.">
        <span className="tape" aria-hidden="true" />
        {photo ? (
          <img src={photo.src} alt="Portrait of Ifeanyi" />
        ) : (
          <div className="portrait-empty" role="img" aria-label="Space for Ifeanyi’s photo">
            <svg viewBox="0 0 120 130" aria-hidden="true">
              <path d="M60 22c16 0 25 12 25 28S75 80 60 80 35 66 35 50s9-28 25-28zM14 128c3-25 20-38 46-38s43 13 46 38" />
            </svg>
            <span>Your photo goes here</span>
          </div>
        )}
        <figcaption>{home.portraitCaption}</figcaption>
      </figure>
    </div>
  )
}
