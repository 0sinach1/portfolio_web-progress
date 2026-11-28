import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { resolve } from './lib/router'
import { snapshot, turn, fade } from './lib/pageFlip'
import { load, getReady, prefetch } from './lib/pages'
import { reveal, magnetic } from './lib/motion'
import { NavContext } from './components/Link'
import BottomNav from './components/BottomNav'
import Cursor from './components/Cursor'
import InkLoader from './components/InkLoader'
import { person } from './content'

function PageBody({ id }) {
  const [, rerender] = useState(0)
  const [failed, setFailed] = useState(false)
  const [resolving, setResolving] = useState(false)
  const Page = getReady(id)
  const waited = useRef(!Page)
  const body = useRef(null)

  useEffect(() => (Page ? reveal(body.current) : undefined), [Page])

  useEffect(() => {
    if (getReady(id)) return
    let live = true
    load(id).then(() => live && rerender((n) => n + 1)).catch(() => live && setFailed(true))
    return () => { live = false }
  }, [id])

  useEffect(() => {
    if (!Page) return
    prefetch()
    if (!waited.current) return
    setResolving(true) // the ink "dries" into the real text
    const t = setTimeout(() => setResolving(false), 1400)
    return () => clearTimeout(t)
  }, [Page])

  if (failed) {
    return (
      <div className="shell page-head" role="alert">
        <h1>This page didn’t load.</h1>
        <p className="lede">Check your connection, then reload.</p>
        <button type="button" className="button" onClick={() => window.location.reload()}>Reload page</button>
      </div>
    )
  }
  if (!Page) return <InkLoader />
  return <div ref={body} className={`shell${resolving ? ' resolving' : ''}`}><Page /></div>
}

export default function App() {
  const [route, setRoute] = useState(() => resolve(window.location.pathname))
  const routeRef = useRef(route)
  const sheet = useRef(null)
  const flight = useRef(null)
  const moved = useRef(false)

  const go = useCallback((next) => {
    const prev = routeRef.current
    if (next.path === prev.path) return
    flight.current?.cancel() // a second click mid-turn finishes the first one
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const snap = snapshot(sheet.current)
    const run = calm ? fade(snap) : turn(snap, next.index > prev.index ? 1 : -1)
    routeRef.current = next
    moved.current = true
    flushSync(() => setRoute(next)) // render the new page under the turning sheet
    window.scrollTo({ top: 0, behavior: 'instant' })
    flight.current = run
    run.finished.then(() => {
      if (flight.current !== run) return
      flight.current = null
      sheet.current.querySelector('h1')?.focus({ preventScroll: true })
    })
  }, [])

  const navigate = useCallback((to) => {
    const next = resolve(to)
    if (next.path === routeRef.current.path) { window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    window.history.pushState({}, '', to)
    go(next)
  }, [go])

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const pop = () => go(resolve(window.location.pathname))
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [go])

  useEffect(() => magnetic(), [])

  // The flip stage is sized once, so end the turn if the window changes shape.
  useEffect(() => {
    let w = window.innerWidth
    const resize = () => { if (window.innerWidth !== w) { w = window.innerWidth; flight.current?.cancel() } }
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  useEffect(() => {
    document.title = route.id === 'home' ? person.name : `${route.label} | ${person.name}`
  }, [route])

  return (
    <NavContext.Provider value={navigate}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="paper-bg paper-surface" aria-hidden="true" />
      <div className="sheet" ref={sheet}>
        <main id="main" tabIndex="-1">
          <PageBody key={route.path} id={route.id} />
        </main>
      </div>
      <BottomNav current={route.id} />
      <Cursor />
    </NavContext.Provider>
  )
}
