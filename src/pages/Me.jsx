import { about, headed, interests, skills, detours } from '../content'
import AwayTabs from '../components/AwayTabs'

export default function Me() {
  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">{about.title}</h1>
        {about.paragraphs.map((p) => <p key={p} className="lede">{p}</p>)}
      </header>

      <section aria-labelledby="now-h">
        <h2 id="now-h" data-reveal>On my desk right now</h2>
        <ul className="now">{about.now.map((n) => <li key={n} data-reveal>{n}</li>)}</ul>
      </section>

      <section aria-labelledby="headed-h" className="headed" data-reveal>
        <svg className="flight" viewBox="0 0 400 90" aria-hidden="true">
          <path className="trail" d="M4 78C80 84 96 20 170 30s70 52 130 28c26-10 40-26 62-36" />
          <path className="craft" d="m362 22 30-12-14 29-4-13z" />
        </svg>
        <h2 id="headed-h">{headed.title}</h2>
        {headed.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <ol className="route">
          {headed.steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ol>
        <p className="fine">{headed.disclaimer}</p>
      </section>

      <section aria-labelledby="pull-h">
        <h2 id="pull-h" data-reveal>Everything that pulls at me</h2>
        <ul className="interests">
          {interests.map((i) => <li key={i.name} data-reveal><h3>{i.name}</h3><p>{i.why}</p></li>)}
        </ul>
      </section>

      <section aria-labelledby="so-far-h">
        <h2 id="so-far-h" data-reveal>So far</h2>
        <ol className="timeline">
          {about.timeline.map((t) => (
            <li key={t.what} data-reveal>
              <p className="when">{t.when}</p>
              <div><h3>{t.what}</h3><p>{t.more}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills-h">
        <h2 id="skills-h" data-reveal>Skills and tools</h2>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group} data-reveal>
              <h3>{s.group}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <aside className="detours" aria-labelledby="detours-h" data-reveal>
          <h3 id="detours-h">Detour skills</h3>
          <p className="disclaimer"><strong>Disclaimer:</strong> {detours.note}</p>
          <ul>{detours.items.map((d) => <li key={d.name}><span>{d.name}</span><span>{d.level}</span></li>)}</ul>
        </aside>
      </section>

      <section aria-labelledby="away-h">
        <h2 id="away-h" data-reveal>Away from the editor</h2>
        <div data-reveal><AwayTabs /></div>
      </section>
    </>
  )
}
