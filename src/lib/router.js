// Array order is the "book order": it decides which way a page turns.
export const ROUTES = [
  { path: '/', id: 'home', label: 'Home' },
  { path: '/projects', id: 'projects', label: 'Projects' },
  { path: '/me', id: 'me', label: 'Me' },
  { path: '/photos', id: 'photos', label: 'Photos' },
  { path: '/contact', id: 'contact', label: 'Contact' },
]

const ALIASES = { '/about': '/me' }

// Case study pages. Keep in step with the slugs in `featured` (content.js).
const CASES = { ojabrain: 'OjaBrain', 'fraud-detection': 'Fraud detection model' }

export function resolve(pathname) {
  let p = pathname.replace(/\/+$/, '') || '/'
  p = ALIASES[p] || p
  const slug = p.startsWith('/projects/') ? p.slice('/projects/'.length) : ''
  // A case study sits between Projects and Me in book order, and keeps the Projects tab lit.
  if (Object.hasOwn(CASES, slug)) return { path: p, id: 'case', slug, label: CASES[slug], index: 1.5, section: 'projects' }
  const index = ROUTES.findIndex((r) => r.path === p)
  return index === -1 ? { path: p, id: 'missing', label: 'Page not found', index: ROUTES.length } : { ...ROUTES[index], index }
}
