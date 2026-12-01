import { home, featured, figures, audiences, offers } from '../content'
import Link from '../components/Link'
import Portrait from '../components/Portrait'
import CountUp from '../components/CountUp'
import ProjectArt from '../components/ProjectArt'
import Heading, { Underline } from '../components/Heading'
import { tilt } from '../lib/motion'

export default function Home() {
  return (
    <>
      <header className="hero">
        <div>
          <h1 tabIndex="-1">{home.title}</h1>
          <Underline />
          <p className="lede">{home.intro}</p>
          <p className="actions">
            <Link className="button" to="/projects" data-cursor="Projects|Open the work, one entry at a time.">See my projects</Link>
            <Link className="text-link" to="/contact" data-cursor="Contact|I’d like to hear from you.">Write to me</Link>
          </p>
        </div>
        <Portrait />
      </header>

      <section aria-labelledby="featured-h">
        <Heading id="featured-h">Selected work</Heading>
        {featured.map((f) => {
          return (
            <article key={f.name} className={`plate plate-${f.tone}`} data-reveal {...tilt}>
              <div className="plate-text">
                <h3>{f.name}</h3>
                <p className="kind">{f.kind}</p>
                <p>{f.body}</p>
                <p><Link className="text-link" to={`/projects/${f.slug}`}>Open the case study<span className="sr-only"> for {f.name}</span></Link></p>
              </div>
              <Link className="plate-art" data-morph={f.slug} to={`/projects/${f.slug}`} tabIndex={-1} aria-hidden="true"><ProjectArt slug={f.slug} /></Link>
            </article>
          )
        })}
      </section>

      <section aria-labelledby="figures-h">
        <Heading id="figures-h">A few honest numbers</Heading>
        <dl className="figures" data-reveal>
          {figures.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd><CountUp value={f.value} /></dd></div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="who-h" className="who">
        <Heading id="who-h">Who can I help?</Heading>
        <ul>
          {audiences.map((a) => <li key={a.who} data-reveal><h3>{a.who}</h3><p>{a.what}</p></li>)}
        </ul>
      </section>

      <section aria-labelledby="ways-h">
        <Heading id="ways-h">Ways to work together</Heading>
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
