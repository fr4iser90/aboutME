#!/usr/bin/env node
// Content-Pipeline: content/data/** → frontend/public/images/**
// Die Quellen sind gitignored (privat); die Web-Kopien (gesized) stehen im Repo
// und landen über den Docker-Build-Kontext ./frontend auf der Seite.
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

async function main() {
  if (!fs.existsSync(SRC)) {
    console.error(`FEHLER: ${SRC} fehlt`)
    process.exit(1)
  }
  fs.mkdirSync(DEST, { recursive: true })
  const files = fs.readdirSync(SRC).filter((f) => IMG_RE.test(f)).sort()
  let copied = 0
  for (const f of files) {
    const src = path.join(SRC, f)
    const dest = path.join(DEST, f)
    const base = sharp(src, { limitInputBytes: 64 * 1024 * 1024 })
    if (/\.png$/i.test(f)) {
      // Transparenz bleibt erhalten (Cutouts für die Collage)
      await base.resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9, effort: 7 }).toFile(dest)
    } else {
      await base.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(dest)
    }
    copied++
  }
  console.log(`✓ images: ${copied} Dateien content/data → frontend/public/images`)
}

main().catch((e) => {
  console.error('FEHLER:', e.message)
  process.exit(1)
})