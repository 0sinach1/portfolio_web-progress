import { Underline } from '../components/Heading'
import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../content'
import { calm, spring } from '../lib/motion'
import Link, { NavContext } from '../components/Link'
import ProjectArt, { hasArt } from '../components/ProjectArt'
import Preview from '../components/Preview'
import Concept from '../components/Concept'

const LENSES = [
  ['built', 'Built and building', 'Work that exists or is under way.'],
  ['software', 'Software', 'Apps, tools and back ends.'],
  ['data', 'Data and ML', 'Models and notebooks.'],
  ['idea', 'On my mind', 'Proposed projects that aren’t built yet.'],
]
const matches = (lens, p) => (lens === 'built' ? p.lens !== 'idea' : p.lens === lens)

export default function Projects() {
  const [lens, setLens] = useState('built')
  const list = projects.filter((p) => matches(lens, p))
  const bar = useRef(null)
  const pill = useRef(null)
  const ul = useRef(null)
  const before = useRef(null)
  const navigate = useContext(NavContext)

  // While a row's print is showing, clicking the row opens it, so the print itself can grow.
  // Keyboard and touch use the "Case study" link.
  const openRow = (slug) => (e) => {
    if (e.target.closest('a') || !document.querySelector('.preview.show') || String(window.getSelection())) return
    navigate(`/projects/${slug}`)
  }

  const choose = (id) => {
    if (id === lens) return
    before.current = new Map([...ul.current.children].map((li) => [li.dataset.key, li.getBoundingClientRect().top]))
    setLens(id)
  }

  // Entries that stay glide to their new place; new ones rise in.
  useLayoutEffect(() => {
    const old = before.current
    before.current = null
    if (!old || calm()) return
    let order = 0
    ;[...ul.current.children].forEach((li) => {
      const from = old.get(li.dataset.key)
      const to = li.getBoundingClientRect().top
      if (to > window.innerHeight) return
      if (from !== undefined && Math.abs(from - to) < window.innerHeight) {
        li.animate([{ transform: `translateY(${from - to}px)` }, { transform: 'none' }], { duration: 650, easing: spring() })
      } else {
        li.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 60 * order++, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'backwards' })
      }
    })
  }, [lens])

  useLayoutEffect(() => {
    const place = () => {
      const b = bar.current.querySelector('[aria-pressed="true"]')
      Object.assign(pill.current.style, { width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px`, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(bar.current)
    document.fonts?.ready.then(() => bar.current && place())
    return () => ro.disconnect()
  }, [lens])

  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">Projects</h1>
        <Underline />
        <p className="lede">Each entry says where it stands, from live to still only an idea.</p>
        <div className="lenses" role="group" aria-label="Filter projects" ref={bar}>
          <span className="lens-pill" ref={pill} aria-hidden="true" />
          {LENSES.map(([id, label, note]) => (
            <button key={id} type="button" aria-pressed={lens === id} onClick={() => choose(id)} data-cursor={`${label}|${note}`}>{label}</button>
          ))}
        </div>
        {lens === 'idea' && <p className="idea-note">None of these is finished. They’re projects I propose to build or have in mind.</p>}
        <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      </header>
      <ul className="index" ref={ul}>
        {list.map((p) => (
          <li key={p.name} data-key={p.name} data-preview={hasArt(p.slug) ? p.slug : undefined} className={`entry lens-${p.lens}`} onClick={hasArt(p.slug) ? openRow(p.slug) : undefined}>
            <div className="entry-title">
              <h2>{p.name}</h2>
              <p className="status">{p.status}</p>
            </div>
            <div>
              {hasArt(p.slug) && <div className="entry-thumb" data-morph={p.slug}><ProjectArt slug={p.slug} /></div>}
              <p>{p.body}</p>
              <p className="stack">Stack: {p.stack}</p>
              {(p.href || p.repo || p.slug) && (
                <p className="entry-links">
                  {p.slug && <Link className="text-link" to={`/projects/${p.slug}`}>Case study<span className="sr-only"> for {p.name}</span></Link>}
                  {p.href && <a className="text-link" href={p.href} target="_blank" rel="noreferrer" data-cursor={`Open ${p.name}|The live version, in a new tab.`}>Visit site<span className="sr-only"> for {p.name}</span></a>}
                  {p.repo && <a className="text-link" href={p.repo} target="_blank" rel="noreferrer" data-cursor="Source code|Opens on GitHub in a new tab.">View code<span className="sr-only"> for {p.name}</span></a>}
                </p>
              )}
            </div>
            {p.concept && <Concept name={p.name} concept={p.concept} />}
          </li>
        ))}
      </ul>
      <Preview list={ul} />
    </>
  )
}
