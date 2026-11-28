/* Draws a seamless tile of paper fibres and flecks once, then exposes it to CSS. */
const SIZE = 480

function seeded(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
}

function tile(colors, seed) {
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const g = c.getContext('2d')
  if (!g) return 'none'
  const r = seeded(seed)
  // Draw each mark 9 times (offset by one tile) so strokes wrap across the edges.
  const wrapped = (draw) => {
    for (const dx of [-SIZE, 0, SIZE]) for (const dy of [-SIZE, 0, SIZE]) {
      g.save(); g.translate(dx, dy); draw(); g.restore()
    }
  }
  g.lineCap = 'round'
  for (let i = 0; i < 520; i++) {
    const x = r() * SIZE, y = r() * SIZE, a = r() * Math.PI * 2, len = 4 + r() * 22
    const bx = (r() - 0.5) * 10, by = (r() - 0.5) * 10
    const color = colors[Math.floor(r() * colors.length)]
    const alpha = 0.07 + r() * 0.2, lw = 0.35 + r() * 0.75
    wrapped(() => {
      g.globalAlpha = alpha; g.strokeStyle = color; g.lineWidth = lw
      g.beginPath(); g.moveTo(x, y)
      g.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + bx, y + Math.sin(a) * len * 0.5 + by, x + Math.cos(a) * len, y + Math.sin(a) * len)
      g.stroke()
    })
  }
  for (let i = 0; i < 380; i++) {
    const x = r() * SIZE, y = r() * SIZE, s = 0.3 + r() * 1.1, alpha = 0.1 + r() * 0.25
    g.globalAlpha = alpha; g.fillStyle = colors[0]
    g.beginPath(); g.arc(x, y, s, 0, Math.PI * 2); g.fill()
  }
  return `url(${c.toDataURL('image/png')})`
}

export function installPaper() {
  const root = document.documentElement.style
  root.setProperty('--fibres-day', tile(['#6e4f2c', '#8c6a40', '#fffaf0', '#fffaf0', '#4d3b2a'], 7))
  root.setProperty('--fibres-night', tile(['#d9c29c', '#a98d68', '#000000', '#000000'], 11))
}
