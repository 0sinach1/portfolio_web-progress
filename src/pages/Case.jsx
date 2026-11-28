import { featured, projects } from '../content'
import Link from '../components/Link'
import ProjectArt from '../components/ProjectArt'
import { Underline } from '../components/Heading'

export default function Case({ slug }) {
  const i = featured.findIndex((f) => f.slug === slug)
  const f = featured[i]
  const next = featured[(i + 1) % featured.length]
  const listed = projects.find((p) => p.slug === slug)

  return (
    <article>
      <p><Link className="text-link" data-cursor="View" to="/projects">All projects</Link></p>
      <header className="page-head case-head">
        <h1 tabIndex="-1">{f.name}</h1>
        <Underline />
        <p className="lede">{f.kind}</p>
      </header>
      <div className={`plate-${f.tone} case-hero`}>
        <div className="case-art" data-morph={slug}><ProjectArt slug={slug} /></div>
      </div>
      <div className="case-body">
        <p className="lede">{f.body}</p>
        {f.story?.map((p) => <p key={p}>{p}</p>)}
        {listed && (
          <>
            <p className="stack">Stack: {listed.stack}</p>
            {listed.repo && <p><a className="text-link" data-cursor="View" href={listed.repo} target="_blank" rel="noreferrer">View code</a></p>}
          </>
        )}
      </div>
      {next !== f && (
        <p className="case-next" data-reveal>
          <span>Next project</span>
          <Link data-cursor="View" to={`/projects/${next.slug}`}>{next.name}</Link>
        </p>
      )}
    </article>
  )
}
