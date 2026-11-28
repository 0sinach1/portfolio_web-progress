/* The longer story behind a proposed project, folded away until asked for. */
export default function Concept({ name, concept }) {
  return (
    <details className="concept">
      <summary data-cursor="View">Read the concept<span className="sr-only"> for {name}</span></summary>
      <div className="card concept-body">
        <p className="concept-tagline">{concept.tagline}</p>
        <p>{concept.idea}</p>
        <ol className="concept-roles">
          {concept.roles.map((r) => <li key={r.who}><h3>{r.who}</h3><p>{r.what}</p></li>)}
        </ol>
        <p className="concept-question">{concept.question}</p>
        <h3>What I’m aiming for</h3>
        <ul className="concept-goals">{concept.goals.map((g) => <li key={g}>{g}</li>)}</ul>
        <h3>Five principles</h3>
        <dl className="concept-principles">
          {concept.principles.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.what}</dd></div>)}
        </dl>
      </div>
    </details>
  )
}
