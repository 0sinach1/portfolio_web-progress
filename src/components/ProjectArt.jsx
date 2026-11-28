import { featured } from '../content'
import { pictures } from '../lib/media'
import { Ledger, Sieve } from './Art'

const DRAWN = { ledger: Ledger, sieve: Sieve }
const entry = (slug) => featured.find((f) => f.slug === slug)

export const hasArt = (slug) => Boolean(slug && (pictures(`projects/${slug}`)[0] || DRAWN[entry(slug)?.art]))

/* A real screenshot if there is one, otherwise the labelled illustration. */
export default function ProjectArt({ slug }) {
  const shot = pictures(`projects/${slug}`)[0]
  if (shot) {
    return (
      <figure className="art-card shot">
        <img src={shot.src} alt={shot.caption || `Screenshot of ${entry(slug)?.name || slug}`} loading="lazy" decoding="async" />
        {shot.caption && <figcaption>{shot.caption}</figcaption>}
      </figure>
    )
  }
  const Art = DRAWN[entry(slug)?.art]
  return Art ? <Art /> : null
}
