#!/usr/bin/env node
// Onboarding: seeded alle fehlenden persönlichen Dateien aus der Demo (example/).
// Vorhandene Dateien werden NIE überschrieben — eigene Daten bleiben immer erhalten.
// Danach: cd frontend && pnpm generate && pnpm build
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '../..')

const SEEDS = [
  ['.env.example', '.env'],
  ['example/content', 'content'],
  ['example/data/images', 'content/data'],
  ['example/fake-os-structure.json', 'frontend/public/data/fake-os-structure.json'],
]

for (const [src, dst] of SEEDS) {
  const s = path.join(ROOT, src)
  const d = path.join(ROOT, dst)
  if (fs.existsSync(d)) {
    console.log(`= ${dst} existiert — bleibt wie es ist`)
    continue
  }
  fs.mkdirSync(path.dirname(d), { recursive: true })
  fs.cpSync(s, d, { recursive: true })
  console.log(`+ ${dst} aus ${src} geseedet`)
}

console.log('\nNächste Schritte:')
console.log('  1. .env befüllen (GITHUB_USERNAME, Terminal-Credentials, Flags)')
console.log('  2. content/ + content/data/ mit eigenen Inhalten ersetzen')
console.log('  3. cd frontend && pnpm generate && pnpm build')