import { Underline } from '../components/Heading'
import { useLayoutEffect, useRef, useState } from 'react'
import { instagramUrl } from '../content'
import { pictures } from '../lib/media'
import { calm, spring } from '../lib/motion'

const SHAPES = ['4 / 5', '1 / 1', '3 / 4', '4 / 3', '4 / 5', '1 / 1']

export default function Photos() {
  const photos = pictures('gallery')
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const image = useRef(null)
  const origin = useRef(null)
  const thumbs = useRef([])

  const open = (i) => {
    origin.current = thumbs.current[i].getBoundingClientRect()
    setIndex(i)
  }
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length)
  const close = () => dialog.current.close()

  useLayoutEffect(() => {
    if (index !== null && !dialog.current.open) dialog.current.showModal()
  }, [index])

  // The thumbnail grows into the large picture.
  const grow = () => {
    const from = origin.current
    origin.current = null
    if (!from || calm()) return
    const to = image.current.getBoundingClientRect()
    if (!to.width) return
    image.current.animate([
      { transform: `translate(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px) scale(${from.width / to.width})` },
      { transform: 'none' },
    ], { duration: 620, easing: spring() })
  }

  const keys = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  // Pick the print up: pull it down to put it away, or sideways for the next one.
  const held = useRef(null)
  const drag = {
    onPointerDown: (e) => {
      if (!e.isPrimary || e.button !== 0) return
      held.current = { x: e.clientX, y: e.clientY }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove: (e) => {
      if (!held.current) return
      const dx = e.clientX - held.current.x
      const dy = e.clientY - held.current.y
      e.currentTarget.style.translate = `${dx}px ${dy}px`
      e.currentTarget.style.rotate = `${dx / 40}deg`
    },
    onPointerUp: (e) => {
      if (!held.current) return
      const dx = e.clientX - held.current.x
      const dy = e.clientY - held.current.y
      settle(e.currentTarget)
      if (dy > 110 && dy > Math.abs(dx)) close()
      else if (Math.abs(dx) > 70 && photos.length > 1) step(dx < 0 ? 1 : -1)
    },
    onPointerCancel: (e) => settle(e.currentTarget),
  }
  const settle = (img) => { held.current = null; img.style.translate = ''; img.style.rotate = '' }

  return (
    <>
      <header className="page-head">
        <h1 tabIndex="-1">Photos</h1>
        <Underline />
        <p className="lede">Pictures I take, kept here where they get some room.</p>
        {instagramUrl && <p className="actions"><a className="button" href={instagramUrl} target="_blank" rel="noreferrer">See more on Instagram</a></p>}
      </header>

      {photos.length === 0 ? (
        <>
          <p className="gallery-note">The first prints are still on their way.</p>
          <ul className="gallery" aria-hidden="true">
            {SHAPES.map((ratio, i) => <li key={i} data-reveal><div className="frame-empty" style={{ aspectRatio: ratio }}>Your photo goes here</div></li>)}
          </ul>
        </>
      ) : (
        <ul className="gallery">
          {photos.map((p, i) => (
            <li key={p.src} data-reveal>
              <button type="button" onClick={() => open(i)} data-cursor={`View|${p.caption || 'See it larger.'}`}>
                <img ref={(n) => (thumbs.current[i] = n)} src={p.src} alt={p.caption || `Photo ${i + 1}`} loading="lazy" decoding="async" />
                {p.caption && <span>{p.caption}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Native dialog: focus stays inside, Escape closes, focus returns to the thumbnail. */}
      <dialog ref={dialog} className="lightbox" onClose={() => setIndex(null)} onKeyDown={keys} onClick={(e) => e.target === e.currentTarget && close()} aria-label="Photo viewer">
        {index !== null && photos[index] && (
          <>
            <figure>
              <img ref={image} src={photos[index].src} alt={photos[index].caption || `Photo ${index + 1}`} onLoad={grow} draggable="false" {...drag} />
              <figcaption aria-live="polite">{photos[index].caption || `Photo ${index + 1}`} ({index + 1} of {photos.length})</figcaption>
            </figure>
            <div className="lightbox-controls">
              {photos.length > 1 && <button type="button" onClick={() => step(-1)}>Previous</button>}
              <button type="button" onClick={close} autoFocus>Close</button>
              {photos.length > 1 && <button type="button" onClick={() => step(1)}>Next</button>}
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
