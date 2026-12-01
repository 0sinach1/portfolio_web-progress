import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ROUTES } from '../lib/router'
import { socials } from '../content'
import { calm } from '../lib/motion'
import Link from './Link'
import Icon from './Icons'

const NOTES = {
  home: 'Home|Back to the first page.',
  projects: 'Projects|Built, building and on my mind.',
  me: 'Me|The long version, and where I’m headed.',
  photos: 'Photos|Pictures I take.',
  contact: 'Contact|Every way to reach me.',
  whatsapp: 'WhatsApp|Say hi.',
  x: 'X|@elvisflowai',
  instagram: 'Instagram|@cantbe_elvis',
  email: 'Email|Best for detail.',
  github: 'GitHub|Read the code.',
  linkedin: 'LinkedIn|The work side.',
  youtube: 'YouTube|Data Driven Dev',
}

export default function BottomNav({ current }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'day')
  const list = useRef(null)
  const pill = useRef(null)

  // One highlight slides between tabs instead of blinking from place to place.
  useLayoutEffect(() => {
    const place = () => {
      const link = list.current.querySelector('[aria-current="page"]')
      pill.current.style.opacity = link ? 1 : 0
      if (!link) return
      const item = link.parentElement
      pill.current.style.width = `${item.offsetWidth}px`
      pill.current.style.height = `${item.offsetHeight}px`
      pill.current.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop}px)`
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(list.current)
    document.fonts?.ready.then(() => list.current && place())
    return () => ro.disconnect()
  }, [current])

  useEffect(() => {
    const id = requestAnimationFrame(() => pill.current?.classList.add('ready'))
    return () => cancelAnimationFrame(id)
  }, [])

  const toggle = (e) => {
    const next = theme === 'day' ? 'night' : 'day'
    const apply = () => {
      document.documentElement.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch { /* private mode: theme lasts for this visit */ }
      setTheme(next)
    }
    if (!document.startViewTransition || calm()) return apply()
    // The new theme spreads out from the button like ink.
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(() => flushSync(apply))
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => {})
  }

  return (
    <nav className="bottom-nav" aria-label="Main">
      <ul className="nav-pages" ref={list}>
        <li className="nav-pill" ref={pill} aria-hidden="true" role="presentation" />
        {ROUTES.map((r) => (
          <li key={r.id}>
            <Link to={r.path} aria-current={current === r.id ? 'page' : undefined} data-cursor={NOTES[r.id]}>
              <Icon name={r.id} /><span>{r.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="nav-extras">
        {socials.map((s) => (
          <li key={s.id}>
            <a href={s.href} aria-label={s.label} data-cursor={NOTES[s.id]} {...(s.id === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })}>
              <Icon name={s.id} />
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={toggle} aria-label={theme === 'day' ? 'Switch to night theme' : 'Switch to day theme'}
            data-cursor={theme === 'day' ? 'Night|Read by lamplight.' : 'Day|Back to daylight paper.'}>
            <span key={theme} className="spin-in"><Icon name={theme === 'day' ? 'moon' : 'sun'} /></span>
          </button>
        </li>
      </ul>
    </nav>
  )
}
