import { useEffect, useRef } from 'react'

const LINE_WIDTHS = [94, 88, 97, 61, 92, 83, 44]
const LINE_MS = 360

// Word-shaped cursive scribbles: reads as handwriting without pretending to be real words.
function scribble(seed) {
  let s = seed * 9301 + 49297
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  let x = 2, d = ''
  while (x < 590) {
    const letters = 2 + Math.floor(r() * 7)
    d += `M${x} 15`
    for (let i = 0; i < letters && x < 590; i++) {
      const step = 8 + r() * 4
      const tall = r() > 0.8
      const top = tall ? 1 : 8 + r() * 2
      // A slanted loop per "letter", like joined-up handwriting.
      d += `C${x + step * 1.25} ${top + 3} ${x + step * 0.8} ${top - 2} ${x + step * 0.45} ${top + 2}S${x + step * 0.45} 18 ${x + step} 15`
      x += step
    }
    x += 13
  }
  return d
}
const PATHS = LINE_WIDTHS.map((_, i) => scribble(i + 3))

export default function InkLoader() {
  const lines = useRef([])
  const caret = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lines.current.forEach((n) => n && (n.style.clipPath = 'none'))
      return
    }
    let raf, start
    const cycle = LINE_MS * LINE_WIDTHS.length + 600
    const tick = (now) => {
      start ??= now
      const t = (now - start) % cycle // a slow network just starts a fresh page
      const active = Math.min(LINE_WIDTHS.length - 1, Math.floor(t / LINE_MS))
      const p = Math.min(1, (t - active * LINE_MS) / LINE_MS)
      lines.current.forEach((n, i) => {
        const shown = i < active ? 1 : i === active ? p : 0
        if (n) n.style.clipPath = `inset(0 ${(1 - shown) * 100}% 0 0)`
      })
      const line = lines.current[active]
      if (line && caret.current) {
        caret.current.style.transform = `translate(${line.offsetLeft + line.offsetWidth * p}px, ${line.offsetTop}px)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="ink-loader shell" role="status">
      <span className="sr-only">Loading page</span>
      <svg className="ink-heading" viewBox="0 0 520 90" aria-hidden="true">
        <path className="blot" d="M40 22c14-7 22 3 33 6 13 3 17 15 6 22-9 6-6 19-20 21-13 2-17-11-29-13-13-3-22-14-13-23 8-8 11-8 23-13z" />
        <circle className="blot" cx="94" cy="66" r="5" /><circle className="blot" cx="104" cy="19" r="2.500" /><circle className="blot" cx="9" cy="62" r="3" />
        <path className="quill" pathLength="1" d="M62 56C150 20 205 78 292 48S420 26 474 44c20 7 30 0 38-12" />
      </svg>
      <div className="ink-lines" aria-hidden="true">
        {LINE_WIDTHS.map((w, i) => (
          <svg key={i} ref={(n) => (lines.current[i] = n)} className="ink-line" style={{ width: `${w}%` }} viewBox="0 0 600 22" preserveAspectRatio="none">
            <path d={PATHS[i]} />
          </svg>
        ))}
        <span ref={caret} className="ink-caret" />
      </div>
    </div>
  )
}
