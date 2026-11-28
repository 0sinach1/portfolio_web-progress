/* npm run photos
   Reads originals from photos-inbox/<folder>/ and writes small copies to src/media/<folder>/.
   The copies carry no EXIF data, so GPS location in the original is not published. */
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const FROM = 'photos-inbox'
const TO = 'src/media'
let count = 0
let failed = 0

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) { await walk(full); continue }
    if (entry.name.startsWith('.')) continue
    const rel = path.relative(FROM, full)
    const out = path.join(TO, rel.replace(/\.\w+$/, '.webp'))
    try {
      await mkdir(path.dirname(out), { recursive: true })
      await sharp(full).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(out)
      count++
      console.log('ok     ', rel)
    } catch (error) {
      failed++
      console.log('skipped', rel, `(${error.message.split('\n')[0]}). Export it as JPG and try again.`)
    }
  }
}

await mkdir(FROM, { recursive: true })
await walk(FROM)
console.log(`${count} prepared, ${failed} skipped.`)
