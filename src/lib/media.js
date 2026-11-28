/* Any picture dropped into src/media/ is picked up at build time. No list to maintain. */
const files = import.meta.glob('../media/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' })

// "02 sunset-over-the-field.jpg" becomes "Sunset over the field". Camera names such as IMG_2041 get no caption.
function caption(path) {
  const name = path.split('/').pop().replace(/\.\w+$/, '')
  if (/^(img|dsc|dcim|pxl|photo|image|whatsapp|screenshot)[\s_-]*\d/i.test(name) || /^[\d\s_-]+$/.test(name)) return ''
  const text = name.replace(/^\d+[\s_-]+/, '').replace(/[_-]+/g, ' ').trim()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function pictures(folder) {
  const prefix = `../media/${folder}/`
  return Object.keys(files)
    .filter((p) => p.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((p) => ({ src: files[p], caption: caption(p) }))
}
