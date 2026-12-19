#!/usr/bin/env node
// Probe: fragt den Core-Server ab, welche Services laufen, und aktualisiert
// frontend/public/data/services.json (nur Status + updated-Datum).
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

// Host NUR aus Env — kein Default, damit keine Infra-Daten im Repo landen.
// Aufruf: PORTFOLIO_SERVER=user@host npm run probe  (oder PORTFOLIO_SERVER in .env, ist gitignored)
const HOST = process.env.PORTFOLIO_SERVER
if (!HOST) {
  console.error('FEHLER: PORTFOLIO_SERVER ist nicht gesetzt (Format: user@host).')
  console.error('Beispiel: PORTFOLIO_SERVER=du@dein-server npm run probe')
  process.exit(1)
}
const SERVICES_FILE = path.join(__dirname, '../../frontend/public/data/services.json')

// Service-ID -> Container-Präfixe auf dem Server
const CONTAINER_MAP = {
  ncc: [],
  simpleseccheck: ['SimpleSecCheck'],
  onpremai: ['onprem'],
  shiftplan: ['shiftplan'],
  noserverconvert: ['noserverconvert'],
}

let names = []
try {
  const out = execFileSync('ssh', ['-o', 'ConnectTimeout=6', HOST, 'docker ps --format "{{.Names}}"'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  })
  names = out.split('\n').map((l) => l.trim()).filter(Boolean)
} catch (e) {
  console.error(`Server ${HOST} nicht erreichbar — services.json bleibt unverändert.`)
  process.exit(1)
}

const data = JSON.parse(fs.readFileSync(SERVICES_FILE, 'utf8'))
let changed = 0

for (const service of data.services) {
  const prefixes = CONTAINER_MAP[service.id] || []
  const running = prefixes.length > 0 && prefixes.some((p) => names.some((n) => n.startsWith(p)))
  const next = prefixes.length === 0 ? 'internal' : running ? 'running' : 'stopped'
  if (service.status !== next) {
    console.log(`  ${service.id}: ${service.status} -> ${next}`)
    service.status = next
    changed++
  }
}

data.updated = new Date().toISOString().slice(0, 10)
fs.writeFileSync(SERVICES_FILE, JSON.stringify(data, null, 2) + '\n')
console.log(changed ? `✓ ${changed} Status(e) aktualisiert` : '✓ alle Status aktuell')