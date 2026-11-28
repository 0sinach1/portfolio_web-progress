import { useEffect, useRef, useState } from 'react'

// A pen line with a slight wobble. pathLength="1" lets CSS draw it from start to end.
function Stroke() {
  return (
    <svg className="stroke" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M3 11C52 5 104 4 158 7s96 5 139-3" />
    </svg>
  )
}

export const Underline = () => <span className="title-line"><Stroke /></span>

/* Section heading whose underline is drawn once, the first time you reach it. */
export default function Heading({ id, children }) {
  const node = useRef(null)
  const [drawn, setDrawn] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setDrawn(true)
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setDrawn(true)
      seen.disconnect()
    }, { rootMargin: '0px 0px -18% 0px' })
    seen.observe(node.current)
    return () => seen.disconnect()
  }, [])
  // The class sits on the wrapper so React never overwrites the reveal classes on the h2.
  return (
    <div ref={node} className={drawn ? 'heading drawn' : 'heading'}>
      <h2 id={id} data-reveal><span>{children}<Stroke /></span></h2>
    </div>
  )
}
