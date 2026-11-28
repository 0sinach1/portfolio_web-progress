// Array order is the "book order": it decides which way a page turns.
export const ROUTES = [
  { path: '/', id: 'home', label: 'Home' },
  { path: '/projects', id: 'projects', label: 'Projects' },
  { path: '/me', id: 'me', label: 'Me' },
  { path: '/photos', id: 'photos', label: 'Photos' },
  { path: '/contact', id: 'contact', label: 'Contact' },
]

const ALIASES = { '/about': '/me' }

export function resolve(pathname) {
  let p = pathname.replace(/\/+$/, '') || '/'
  p = ALIASES[p] || p
  const index = ROUTES.findIndex((r) => r.path === p)
  return index === -1 ? { path: p, id: 'missing', label: 'Page not found', index: ROUTES.length } : { ...ROUTES[index], index }
}
