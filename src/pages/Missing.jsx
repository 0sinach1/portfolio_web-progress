import Link from '../components/Link'

export default function Missing() {
  return (
    <header className="page-head">
      <h1 tabIndex="-1">This page was never written.</h1>
      <p className="lede">The address may be mistyped, or the page has moved.</p>
      <p><Link className="button" to="/">Go to the home page</Link></p>
    </header>
  )
}
