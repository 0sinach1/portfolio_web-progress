import { useState } from 'react'
import { ROUTES } from '../lib/router'
import { socials } from '../content'
import Link from './Link'
import Icon from './Icons'

export default function BottomNav({ current }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'day')
  const toggle = () => {
    const next = theme === 'day' ? 'night' : 'day'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* private mode: theme lasts for this visit */ }
    setTheme(next)
  }
  return (
    <nav className="bottom-nav" aria-label="Main">
      <ul className="nav-pages">
        {ROUTES.map((r) => (
          <li key={r.id}>
            <Link to={r.path} aria-current={current === r.id ? 'page' : undefined}>
              <Icon name={r.id} /><span>{r.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="nav-extras">
        {socials.map((s) => (
          <li key={s.id}>
            <a href={s.href} aria-label={s.label} title={s.label} {...(s.id === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })}>
              <Icon name={s.id} />
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={toggle} aria-label={theme === 'day' ? 'Switch to night theme' : 'Switch to day theme'}>
            <Icon name={theme === 'day' ? 'moon' : 'sun'} />
          </button>
        </li>
      </ul>
    </nav>
  )
}
