import { useEffect, useRef } from 'react'
import { calm } from '../lib/motion'

/* Counts the leading number up once it scrolls into view. Screen readers get the final value. */
export default function CountUp({ value }) {
  const node = useRef(null)
  useEffect(() => {
    const match = /^(\d+)(.*)$/.exec(value)
    if (!match || calm() || !('IntersectionObserver' in window)) return
    const [, digits, rest] = match
    let raf = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      let start
      const tick = (now) => {
        start ??= now
        const t = Math.min(1, (now - start) / 900)
        node.current.textContent = `${Math.round(Number(digits) * (1 - Math.pow(1 - t, 3)))}${rest}`
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(node.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [value])
  return <><span ref={node} aria-hidden="true">{value}</span><span className="sr-only">{value}</span></>
}
