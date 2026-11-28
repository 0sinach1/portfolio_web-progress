import { about, skills } from '../content'

export default function Me() {
  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">{about.title}</h1>
        {about.paragraphs.map((p) => <p key={p} className="lede">{p}</p>)}
      </header>
      <section aria-labelledby="so-far-h">
        <h2 id="so-far-h">So far</h2>
        <ol className="timeline">
          {about.timeline.map((t) => (
            <li key={t.what}>
              <p className="when">{t.when}</p>
              <div><h3>{t.what}</h3><p>{t.more}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="skills-h">
        <h2 id="skills-h">Skills and tools</h2>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <h3>{s.group}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section aria-labelledby="away-h">
        <h2 id="away-h">Away from the editor</h2>
        <ul className="card away">{about.away.map((a) => <li key={a}>{a}</li>)}</ul>
      </section>
    </>
  )
}
