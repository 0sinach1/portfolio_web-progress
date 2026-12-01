import { useState } from 'react'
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

/* A click or tap opens a row and closes the others. Rows never move just because the pointer passed by. */
export default function AwayTabs() {
  const [open, setOpen] = useState(null)
  const [seen, setSeen] = useState({}) // pictures only download once their row has been opened

  const toggle = (id) => {
    setOpen((current) => (current === id ? null : id))
    setSeen((s) => ({ ...s, [id]: true }))
  }

  return (
    <ul className="card tabs">
      {away.map((a) => {
        const isOpen = open === a.id
        return (
          <li key={a.id} className={isOpen ? 'tab open' : 'tab'}>
            <h3>
              <button type="button" id={`tab-${a.id}`} aria-expanded={isOpen} aria-controls={`panel-${a.id}`} onClick={() => toggle(a.id)} data-cursor={isOpen ? undefined : 'View'} data-cursor-shape="pill">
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
