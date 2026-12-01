import { useEffect, useRef, useState } from 'react'

/*
 * The system cursor stays as it is. Over anything marked data-cursor="Title|A short note", a purple
 * dot opens into a card that carries the note. Elements with data-cursor-shape="pill" (the closed
 * "Away from the editor" rows) get a rounded label instead. Nothing depends on these extras.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const anchor = useRef(null)
  const card = useRef(null)
  const title = useRef(null)
  const note = useRef(null)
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
    let active = null
    let text = ''
    let raf = 0
    let last = performance.now()
    let inside = false
    let isPill = false
    let pillWidth = 0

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
      isPill = found.dataset.cursorShape === 'pill'
      anchor.current.classList.toggle('as-pill', isPill)
      if (isPill) {
        word.current.textContent = text
        pillWidth = Math.max(76, word.current.offsetWidth + 36)
        pill.current.style.setProperty('--w', `${pillWidth}px`)
      } else {
        const [head, body = ''] = text.split('|')
        title.current.textContent = head
        note.current.textContent = body
        note.current.hidden = !body
        // Measure the content so the card can grow from a dot to exactly this size.
        const content = card.current.firstChild
        card.current.style.setProperty('--w', `${content.offsetWidth}px`)
        card.current.style.setProperty('--h', `${content.offsetHeight}px`)
      }
      if (fresh) { pos.x = target.x; pos.y = target.y }
      anchor.current.classList.add('open')
      document.documentElement.dataset.pointer = 'expanded'
    }

    const loop = (now) => {
      const k = calmQuery.matches ? 1 : 1 - Math.exp(-Math.min(64, now - last) / 60)
      last = now
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      if (anchor.current) {
        anchor.current.firstChild.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
        const w = card.current.firstChild.offsetWidth
        const h = card.current.firstChild.offsetHeight
        // Open towards whichever side has room.
        const x = pos.x + 14 + w > window.innerWidth - 8 ? pos.x - 14 - w : pos.x + 14
        const y = pos.y + 18 + h > window.innerHeight - 8 ? pos.y - 14 - h : pos.y + 18
        card.current.style.transform = `translate3d(${Math.max(8, x)}px, ${Math.max(8, y)}px, 0)`
        // The pill sits centred on the pointer, held inside the window.
        const half = pillWidth / 2
        const px = Math.max(8 + half, Math.min(window.innerWidth - 8 - half, pos.x))
        pill.current.parentElement.style.transform = `translate3d(${px}px, ${pos.y}px, 0)`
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
      <div className="cursor-dot" />
      <div ref={card} className="cursor-card">
        <div className="cursor-content">
          <strong ref={title} />
          <span ref={note} />
        </div>
      </div>
      <div className="cursor-spot">
        <div ref={pill} className="cursor-pill"><span ref={word} /></div>
      </div>
    </div>
  )
}
