import { home, featured, figures, audiences, offers } from '../content'
import Link from '../components/Link'
import Portrait from '../components/Portrait'
import CountUp from '../components/CountUp'
import { Ledger, Sieve } from '../components/Art'
import { tilt } from '../lib/motion'

const ART = { ledger: Ledger, sieve: Sieve }

export default function Home() {
  return (
    <>
      <header className="hero">
        <div>
          <h1 tabIndex="-1">{home.title}</h1>
          <p className="lede">{home.intro}</p>
          <p className="actions">
            <Link className="button" to="/projects" data-cursor="Projects|Open the work, one entry at a time.">See my projects</Link>
            <Link className="text-link" to="/contact" data-cursor="Contact|I’d like to hear from you.">Write to me</Link>
          </p>
        </div>
        <Portrait />
      </header>

      <section aria-labelledby="featured-h">
        <h2 id="featured-h" data-reveal>Selected work</h2>
        {featured.map((f) => {
          const Art = ART[f.art]
          return (
            <article key={f.name} className={`plate plate-${f.tone}`} data-reveal {...tilt}>
              <div className="plate-text">
                <h3>{f.name}</h3>
                <p className="kind">{f.kind}</p>
                <p>{f.body}</p>
              </div>
              <div className="plate-art"><Art /></div>
            </article>
          )
        })}
      </section>

      <section aria-labelledby="figures-h">
        <h2 id="figures-h" data-reveal>A few honest numbers</h2>
        <dl className="figures" data-reveal>
          {figures.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd><CountUp value={f.value} /></dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="who-h" className="who">
        <h2 id="who-h" data-reveal>Who can I help?</h2>
        <ul>
          {audiences.map((a) => <li key={a.who} data-reveal><h3>{a.who}</h3><p>{a.what}</p></li>)}
        </ul>
      </section>

      <section aria-labelledby="ways-h">
        <h2 id="ways-h" data-reveal>Ways to work together</h2>
        <div className="card table-wrap" role="region" aria-labelledby="ways-h" tabIndex="0" data-reveal>
          <table>
            <thead><tr><td />{offers.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {offers.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((c, i) => <td key={i} data-col={offers.columns[i]}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
