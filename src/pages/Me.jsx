import { about, headed, interests, skills, detours, courses } from '../content'
import AwayTabs from '../components/AwayTabs'
import Heading, { Underline } from '../components/Heading'

const TRAIL = 'M4 78C80 84 96 20 170 30s70 52 130 28c26-10 40-26 62-36'

export default function Me() {
  return (
    <>
      <div className="me-intro">
        <header className="page-head">
          <h1 tabIndex="-1">{about.title}</h1>
          <Underline />
          {about.paragraphs.map((p) => <p key={p} className="lede">{p}</p>)}
        </header>

        <aside className="desk" aria-labelledby="now-h">
          <h2 id="now-h">On my desk right now</h2>
          <ul className="pins">
            {about.now.map((n, i) => <li key={n} style={{ '--i': i }}><span className="pin" aria-hidden="true" />{n}</li>)}
          </ul>
        </aside>
      </div>

      <section aria-labelledby="headed-h" className="headed" data-reveal>
        <svg className="flight" viewBox="0 0 400 90" aria-hidden="true">
          {/* A solid stroke used as a mask draws the dashed trail on. */}
          <mask id="trail-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="90">
            <path className="trail-reveal" pathLength="1" d={TRAIL} />
          </mask>
          <path className="trail" mask="url(#trail-ink)" d={TRAIL} />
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
        <Heading id="pull-h">Everything that pulls at me</Heading>
        <ul className="interests">
          {interests.map((i) => <li key={i.name} data-reveal><h3>{i.name}</h3><p>{i.why}</p></li>)}
        </ul>
      </section>

      <section aria-labelledby="so-far-h">
        <Heading id="so-far-h">So far</Heading>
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
        <Heading id="skills-h">Skills and tools</Heading>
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
          <div className="detour-groups">
            {detours.groups.map((g) => (
              <div key={g.group}>
                <h4>{g.group}</h4>
                <ul>{g.items.map((d) => <li key={d.name}><span>{d.name}</span><span>{d.level}</span></li>)}</ul>
              </div>
            ))}
          </div>
        </aside>
        <div className="courses" data-reveal>
          <h3>Courses I’ve finished</h3>
          <ul>{courses.map((c) => <li key={c.name}><span>{c.name}</span><span>{c.by}</span></li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="away-h">
        <Heading id="away-h">Away from the editor</Heading>
        <div data-reveal><AwayTabs /></div>
      </section>
    </>
  )
}
