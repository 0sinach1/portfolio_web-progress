import { useState } from 'react'
import { projects } from '../content'

const LENSES = [['all', 'Everything'], ['software', 'Software'], ['data', 'Data and ML']]

export default function Projects() {
  const [lens, setLens] = useState('all')
  const list = projects.filter((p) => lens === 'all' || p.lens === lens)
  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">Projects</h1>
        <p className="lede">Each entry says where it stands, from live to still being written.</p>
        <div className="lenses" role="group" aria-label="Filter projects">
          {LENSES.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={lens === id} onClick={() => setLens(id)}>{label}</button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      </header>
      <ul className="index">
        {list.map((p) => (
          <li key={p.name} className={`entry lens-${p.lens}`}>
            <div className="entry-title">
              <h2>{p.name}</h2>
              <p className="status">{p.status}</p>
            </div>
            <div>
              <p>{p.body}</p>
              <p className="stack">Made with {p.stack}</p>
              {(p.href || p.repo) && (
                <p className="entry-links">
                  {p.href && <a className="text-link" href={p.href} target="_blank" rel="noreferrer">Visit site<span className="sr-only"> for {p.name}</span></a>}
                  {p.repo && <a className="text-link" href={p.repo} target="_blank" rel="noreferrer">View code<span className="sr-only"> for {p.name}</span></a>}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
