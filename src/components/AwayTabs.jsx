import { useRef, useState } from 'react'
import { away } from '../content'
import { pictures } from '../lib/media'

function Prints({ id, title }) {
  const photos = pictures(`away/${id}`)
  const items = photos.length ? photos.slice(0, 4) : [null, null, null]
  return (
    <ul className="prints">
      {items.map((p, i) => (
        <li key={p ? p.src : i} style={{ '--i': i }}>
          {p ? (
            <figure>
              <img src={p.src} alt={p.caption || `${title}, photo ${i + 1}`} loading="lazy" decoding="async" />
              {p.caption && <figcaption>{p.caption}</figcaption>}
            </figure>
          ) : (
            <div className="print-empty">Picture to come</div>
          )}
        </li>
      ))}
    </ul>
  )
}

/* Opens on hover with a mouse; on click, tap or keyboard everywhere. One row at a time. */
export default function AwayTabs() {
  const [open, setOpen] = useState(null)
  const [seen, setSeen] = useState({}) // pictures only download once their row has been opened
  const intent = useRef(0)
  const pointer = useRef('')

  const show = (id) => { setOpen(id); setSeen((s) => ({ ...s, [id]: true })) }
  const enter = (id) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(intent.current)
    // A short pause stops rows flapping when the pointer only passes through.
    intent.current = setTimeout(() => show(id), 160)
  }
  const leave = () => clearTimeout(intent.current)
  const click = (id) => (e) => {
    clearTimeout(intent.current)
    // With a mouse the row is opened by hovering, so a click never snaps it shut.
    const mouse = e.detail > 0 && pointer.current === 'mouse'
    if (open !== id || mouse) show(id)
    else setOpen(null)
  }

  return (
    <ul className="card tabs" onPointerLeave={(e) => { leave(); if (e.pointerType === 'mouse') setOpen(null) }}>
      {away.map((a) => {
        const isOpen = open === a.id
        return (
          <li key={a.id} className={isOpen ? 'tab open' : 'tab'} onPointerEnter={enter(a.id)} onPointerLeave={leave}>
            <h3>
              <button type="button" id={`tab-${a.id}`} aria-expanded={isOpen} aria-controls={`panel-${a.id}`} onPointerDown={(e) => { pointer.current = e.pointerType }} onClick={click(a.id)}>
                <span>{a.title}</span><span className="plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="panel" id={`panel-${a.id}`} role="region" aria-labelledby={`tab-${a.id}`} inert={!isOpen}>
              <div>
                <p>{a.body}</p>
                {seen[a.id] && <Prints id={a.id} title={a.title} />}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
