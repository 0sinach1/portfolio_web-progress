import { useState } from 'react'
import { contact, person, socials } from '../content'
import Icon from '../components/Icons'

export default function Contact() {
  const [message, setMessage] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setMessage('Email address copied') }
    catch { setMessage('Couldn’t copy. Select the address above and copy it by hand.') }
  }
  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">{contact.title}</h1>
        <p className="lede">{contact.intro}</p>
      </header>
      <div className="card letter">
        <p className="address"><a href={`mailto:${person.email}`}>{person.email}</a></p>
        <p className="actions">
          <a className="button" href={`mailto:${person.email}`}>Send an email</a>
          <button type="button" className="text-link" onClick={copy}>Copy address</button>
        </p>
        <p role="status">{message}</p>
      </div>
      <ul className="elsewhere">
        {socials.filter((s) => s.id !== 'email').map((s) => (
          <li key={s.id}><a href={s.href} target="_blank" rel="noreferrer"><Icon name={s.id} />{s.label}</a></li>
        ))}
      </ul>
    </>
  )
}
