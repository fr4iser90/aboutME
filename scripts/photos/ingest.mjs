#!/usr/bin/env node
// Foto-Ingest (DESIGN-CONCEPT §10): Handy-Fotos aus content/data/raw-photos/
// werden zu Web-Assets: EXIF-Orientierung angewendet (sharp .rotate() ohne
// Argument), lange Seite max. --max (Default 1600), WebP q82; optional
// --cutout: rembg-Freisteller (Alpha-Kanal) als zweites Asset.
// Ergebnis landet in content/data/photos/ (privat, gitignored) und wird per
// sync-images.js nach frontend/public/images/ gespiegelt. Die Dateinamen kommen
// als Einträge nach frontend/src/lib/photo-manifest.json, die lib/images.ts in
// die IMG-Map mergt — images.ts selbst wird nie von Hand gefasst.
//
//   node scripts/photos/ingest.mjs [--cutout] [--model u2net|birefnet-general]
//                                   [--max 1600] [--only <dateiname-Teil>]
// --only begrenzt den Lauf auf Bilderwhose Dateiname den Teil enthält —
// wichtig für --cutout: rembg am Stück dauert Minuten pro Bild.
//
// rembg läuft in ~/.venvs/rembg; auf NixOS braucht dessen Import libstdc++ aus
// einem gcc-lib im Nix-Store — das Script setzt LD_LIBRARY_PATH selbst.

import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '../..')
const SRC = path.join(ROOT, 'content/data/raw-photos')
const DEST = path.join(ROOT, 'content/data/photos')
const MANIFEST = path.join(ROOT, 'frontend/src/lib/photo-manifest.json')
const SYNC = path.join(ROOT, 'scripts/data-generation/sync-images.js')
const PY = path.join(process.env.HOME, '.venvs/rembg/bin/python')

const argv = process.argv.slice(2)
const flag = (name) => argv.includes(`--${name}`)
const opt = (name, dflt) => {
  const i = argv.indexOf(`--${name}`)
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt
}
const CUTOUT = flag('cutout')
const MODEL = opt('model', 'u2net')
const MAX = Number(opt('max', 1600))

const IMG_RE = /\.(jpe?g|png|webp)$/i
const sanitize = (s) =>
  s
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '')
    .toLowerCase()

const requireFromFrontend = createRequire(path.join(ROOT, 'frontend/package.json'))
const sharp = requireFromFrontend('sharp')

/* NixOS: rembg-Wheels linken gegen libstdc++ eines gcc-Pakets im Store */
function nixLibstdcxx() {
  try {
    for (const d of fs.readdirSync('/nix/store')) {
      if (!/gcc.*-lib$/.test(d)) continue
      const p = `/nix/store/${d}/lib`
      if (fs.existsSync(path.join(p, 'libstdc++.so.6'))) return p
    }
  } catch {
    /* kein NixOS — rembg-Import läuft normal */
  }
  return null
}

const PY_CUTOUT = `
import io, json, sys
from rembg import remove, new_session
payload = json.loads(sys.stdin.read())
session = new_session(payload['model'])
for job in payload['jobs']:
    with open(job['src'], 'rb') as f:
        data = f.read()
    out = remove(data, session=session)
    if payload.get('clean'):
        # Morphologische Öffnung auf dem Alpha: dünne Kabel-Splitter
        # verschwinden, Object-Body und Stecker überleben die Runde.
        # Radius 8 (Filter 17): Splitter sind nach Rescale <=16 px breit
        from PIL import Image, ImageFilter
        im = Image.open(io.BytesIO(out)).convert('RGBA')
        a = im.getchannel('A')
        a = a.filter(ImageFilter.MinFilter(17)).filter(ImageFilter.MaxFilter(17))
        im.putalpha(a)
        buf = io.BytesIO()
        im.save(buf, 'PNG')
        out = buf.getvalue()
    with open(job['dst'], 'wb') as f:
        f.write(out)
print('cutouts:', len(payload['jobs']))
`

function runRembg(jobs) {
  const env = { ...process.env }
  const lib = nixLibstdcxx()
  if (lib) env.LD_LIBRARY_PATH = env.LD_LIBRARY_PATH ? `${lib}:${env.LD_LIBRARY_PATH}` : lib
  execFileSync(PY, ['-c', PY_CUTOUT], {
    input: JSON.stringify({ model: MODEL, jobs, clean: flag('clean') }),
    env,
    stdio: ['pipe', 'inherit', 'inherit'],
  })
}

async function main() {
  if (!fs.existsSync(SRC)) {
    console.error(`FEHLER: ${SRC} fehlt — Handy-Fotos dort ablegen und erneut laufen.`)
    process.exit(1)
  }
  const ONLY = opt('only', '')
  const files = fs
    .readdirSync(SRC)
    .filter((f) => IMG_RE.test(f))
    .filter((f) => !ONLY || path.parse(f).name.toLowerCase().includes(ONLY.toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'de'))
  if (!files.length) {
    console.error(`FEHLER: keine Bilder in ${SRC}`)
    process.exit(1)
  }
  fs.mkdirSync(DEST, { recursive: true })

  const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {}
  const cutJobs = []

  for (const file of files) {
    const slug = sanitize(path.parse(file).name)
    const photoName = `${slug}.webp`
    const srcPath = path.join(SRC, file)
    await sharp(srcPath)
      .rotate()
      .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(path.join(DEST, photoName))
    console.log('ok', photoName)
    manifest[slug] = photoName
    if (CUTOUT) {
      /* rembg sieht die Quelle in --max: das Alpha erbt die Zielauflösung
         (kein 4096-Asset im Web) und die Alpha-Öffnung rechnet in derselben
         Skala wie die Splitter-Breite */
      const tmp = path.join(DEST, `${slug}-cut-src.png`)
      await sharp(srcPath)
        .rotate()
        .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
        .png()
        .toFile(tmp)
      cutJobs.push({
        src: tmp,
        dst: path.join(DEST, `${slug}-cut.png`),
        webp: path.join(DEST, `${slug}-cutout.webp`),
        key: `${slug}-cutout`,
        tmp,
      })
    }
  }

  if (cutJobs.length) {
    runRembg(cutJobs)
    for (const job of cutJobs) {
      await sharp(job.dst).webp({ quality: 82 }).toFile(job.webp)
      console.log('ok', path.basename(job.webp))
      fs.rmSync(job.dst, { force: true })
      fs.rmSync(job.tmp, { force: true })
      manifest[job.key] = path.basename(job.webp)
    }
  }

  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  execFileSync(process.execPath, [SYNC], { stdio: 'inherit' })

  console.log(`\ningest: ${files.length} Foto(s)${cutJobs.length ? ' + Cutouts' : ''} → content/data/photos/`)
  console.log('manifest: frontend/src/lib/photo-manifest.json (IMG-Map mergt automatisch)')
}

main().catch((e) => {
  console.error('FEHLER:', e.message)
  process.exit(1)
})