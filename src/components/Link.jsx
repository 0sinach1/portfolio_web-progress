import { createContext, useContext } from 'react'

export const NavContext = createContext(() => {})

export default function Link({ to, children, onClick, ...rest }) {
  const navigate = useContext(NavContext)
  const handle = (e) => {
    onClick?.(e)
    // Let the browser handle new-tab and modified clicks.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handle} {...rest}>{children}</a>
}
