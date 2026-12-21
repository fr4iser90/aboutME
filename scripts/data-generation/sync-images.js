#!/usr/bin/env node
// Content-Pipeline: content/data/** → frontend/public/images/**
// Unterordner (z. B. Jonny/, Kira/, Angeln/) werden rekursiv gelesen und
// flach abgelegt (Basename); Namenskonflikte bekommen den Ordner-Praefix.
// Die Web-Kopien (gesized) sind gitignored und landen im Docker-Build auf der Seite.
const fs = require('fs')
const path = require('path')
const { createRequire } = require('module')

const ROOT = path.join(__dirname, '../..')
const SRC = path.join(ROOT, 'content/data')
const DEST = path.join(ROOT, 'frontend/public/images')

const requireFromFrontend = createRequire(path.join(ROOT, 'frontend/package.json'))
let sharp
try {
  sharp = requireFromFrontend('sharp')
} catch {
  console.error('FEHLER: sharp fehlt — `pnpm install` in frontend/ ausführen')
  process.exit(1)
}

const IMG_RE = /\.(jpe?g|png|webp)$/i
const sanitize = (s) => s.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '')

function walk(dir, folder = null) {
  const out = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'de'))) {
    const p = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walk(p, sanitize(ent.name)))
    else if (IMG_RE.test(ent.name)) out.push({ src: p, name: ent.name, folder })
  }
  return out
}

async function main() {
  if (!fs.existsSync(SRC)) {
    console.error(`FEHLER: ${SRC} fehlt`)
    process.exit(1)
  }
  // alte Web-Kopien entfernen — public/images spiegelt exakt content/data
  fs.rmSync(DEST, { recursive: true, force: true })
  fs.mkdirSync(DEST, { recursive: true })

  const entries = walk(SRC)
  const counts = new Map()
  for (const e of entries) counts.set(e.name, (counts.get(e.name) || 0) + 1)

  let copied = 0
  for (const e of entries) {
    let name = e.name
    if ((counts.get(name) || 0) > 1 && e.folder) name = `${e.folder}-${name}`
    const dest = path.join(DEST, name)
    // .rotate() ohne Argument wendet die EXIF-Orientierung an — sonst stehen
    // Handypes-Fotos (orientation 6) quer auf der Seite
    const base = sharp(e.src, { limitInputBytes: 64 * 1024 * 1024 }).rotate()
    if (/\.png$/i.test(e.name)) {
      // Transparenz bleibt erhalten (Cutouts für die Collage)
      await base.resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9, effort: 7 }).toFile(dest)
    } else if (/\.webp$/i.test(e.name)) {
      // WebP aus ingest.mjs: Alpha bleibt erhalten (Cutouts), opaque bleibt
      // WebP — kein jpeg-Re-encode, sonst fließt Qualität verloren
      await base.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 90 }).toFile(dest)
    } else {
      await base.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(dest)
    }
    copied++
  }
  console.log(`✓ images: ${copied} Dateien (rekursiv) content/data → frontend/public/images`)
}

main().catch((e) => {
  console.error('FEHLER:', e.message)
  process.exit(1)
})