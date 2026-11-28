// Drawn illustrations, so the site needs no screenshots to look finished. Swap in real captures when ready.
export function Ledger() {
  const rows = [['Rice, 2 bags', 'paid'], ['Palm oil, 5 litres', 'owing'], ['Garri, 10 measures', 'paid'], ['Tomato paste, 1 carton', 'paid']]
  return (
    <figure className="art-card ledger">
      <p className="ledger-head"><span>Today’s book</span><span className="chip">Saved on this phone</span></p>
      <ul>{rows.map(([a, b]) => <li key={a}><span>{a}</span><span className={`mark ${b}`}>{b}</span></li>)}</ul>
      <figcaption>Illustration with made-up entries</figcaption>
    </figure>
  )
}

export function Sieve() {
  const flagged = new Set([17, 52, 83])
  return (
    <figure className="art-card sieve">
      <svg viewBox="0 0 240 160" role="img" aria-label="A grid of transactions with a few circled as suspicious">
        {Array.from({ length: 96 }, (_, i) => {
          const x = 15 + (i % 12) * 19, y = 15 + Math.floor(i / 12) * 18.500
          return (
            <g key={i}>
              <circle className={flagged.has(i) ? 'hit' : 'ok'} cx={x} cy={y} r="3.500" />
              {flagged.has(i) && <ellipse className="ring" cx={x} cy={y} rx="10" ry="8.500" transform={`rotate(-14 ${x} ${y})`} />}
            </g>
          )
        })}
      </svg>
      <figcaption>Illustration: rare cases among ordinary ones</figcaption>
    </figure>
  )
}
