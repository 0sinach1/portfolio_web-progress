import { home, featured, figures, audiences, offers } from '../content'
import Link from '../components/Link'
import { Ledger, Sieve } from '../components/Art'

const ART = { ledger: Ledger, sieve: Sieve }

export default function Home() {
  return (
    <>
      <header className="hero">
        <h1 tabIndex="-1">{home.title}</h1>
        <div className="hero-foot">
          <div>
            <p className="lede">{home.intro}</p>
            <p className="actions">
              <Link className="button" to="/projects">See my projects</Link>
              <Link className="text-link" to="/contact">Write to me</Link>
            </p>
          </div>
          <p className="margin-note">
            <svg viewBox="0 0 70 40" aria-hidden="true"><path d="M66 6C45 2 18 10 8 31m0 0 1-12m-1 12 11-5" /></svg>
            {home.note}
          </p>
        </div>
      </header>

      <section aria-labelledby="featured-h">
        <h2 id="featured-h">Selected work</h2>
        {featured.map((f) => {
          const Art = ART[f.art]
          return (
            <article key={f.name} className={`plate plate-${f.tone}`}>
              <div className="plate-text">
                <h3>{f.name}</h3>
                <p className="kind">{f.kind}</p>
                <p>{f.body}</p>
              </div>
              <Art />
            </article>
          )
        })}
      </section>

      <section aria-labelledby="figures-h">
        <h2 id="figures-h">A few honest numbers</h2>
        <dl className="figures">
          {figures.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="who-h" className="who">
        <h2 id="who-h">Who can I help?</h2>
        <ul>
          {audiences.map((a) => <li key={a.who}><h3>{a.who}</h3><p>{a.what}</p></li>)}
        </ul>
      </section>

      <section aria-labelledby="ways-h">
        <h2 id="ways-h">Ways to work together</h2>
        <div className="card table-wrap" role="region" aria-labelledby="ways-h" tabIndex="0">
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
