import { Underline } from '../components/Heading'
import { Fragment, useEffect, useRef, useState } from 'react'
import { contact, person, socials } from '../content'
import Icon from '../components/Icons'

export default function Contact() {
  const [state, setState] = useState('idle')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(person.email); setState('copied') }
    catch { setState('failed') }
    timer.current = setTimeout(() => setState('idle'), 3500)
  }

  const rows = contact.rows.map((r) => ({ ...r, href: socials.find((s) => s.id === r.id)?.href })).filter((r) => r.href)

  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">{contact.title}</h1>
        <Underline />
        <p className="lede">{contact.intro}</p>
      </header>
      <ul className="card post">
        {rows.map((r, i) => (
          <li key={r.id} className={`post-row ${i % 2 ? 'plum' : 'green'}`} style={{ '--i': i }}>
            <a href={r.href} {...(r.id === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })} data-cursor={`${r.name}|${r.id === 'email' ? 'Opens your mail app.' : 'Opens in a new tab.'}`}>
              <span className="stamp" aria-hidden="true"><span><Icon name={r.id} /></span></span>
              <span className="post-name">{r.name}</span>
              {/* Long handles may break before @ or after a slash, not mid-word. */}
              <span className="post-handle">{r.handle.split(/(?=@)|(?<=\/)/).map((part, n) => <Fragment key={n}>{n > 0 && <wbr />}{part}</Fragment>)}</span>
              <span className="post-note">{r.note}</span>
              <svg className="post-arrow" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 14c10-3 22-3 34-2m-9-8 10 8-11 7" /></svg>
            </a>
            {r.id === 'email' && (
              <button type="button" className="copy" onClick={copy} data-cursor="Copy|Puts my address on your clipboard.">
                {state === 'copied' ? 'Copied' : 'Copy address'}
              </button>
            )}
          </li>
        ))}
      </ul>
      <p role="status" className="copy-status">
        {state === 'copied' && <span className="sr-only">Email address copied</span>}
        {state === 'failed' && `Couldn’t copy. Select ${person.email} and copy it by hand.`}
      </p>
    </>
  )
}
