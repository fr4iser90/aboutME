import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

// Die Tests lesen die lokale Wahrheit (user.json, services.json,
// terminal-user-info.json) und prüfen, dass die Seite sie spiegelt —
// funktioniert für die Demo-Persona genauso wie für echte Inhalte.
const user = JSON.parse(readFileSync('public/data/user.json', 'utf8'))
const services: { name: string }[] = JSON.parse(
  readFileSync('public/data/services.json', 'utf8')
).services
const aboutProbe =
  (user.aboutMe?.content ?? '')
    .split('\n')
    .map((l: string) => l.trim())
    .filter((l: string) => l.length > 20 && !l.startsWith('#'))[0]
    ?.slice(0, 40) ?? ''
const serviceSlug = services[0]?.name.toLowerCase().replace(/\s+/g, '-') ?? ''
const story = JSON.parse(readFileSync('public/data/stories.json', 'utf8')).stories[0]

test('home: Collage-Wand rendert mit Live-Daten, env blendet blog/contact aus', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.signame')).toContainText(user.name)
  await expect(page.locator('.plate')).toHaveCount(6)
  await expect(page.locator('.rack-row')).toHaveCount(5)
  expect(await page.locator('.arch-row').count()).toBeGreaterThan(20)
  // env ist die Wahrheit: ENABLE_BLOG=false / ENABLE_CONTACT=false
  await expect(page.locator('.jrow')).toHaveCount(0)
  await expect(page.locator('.ticket')).toHaveCount(0)
  // Desk-Objekte der Hero-Zone (je 1x, kein Terminal-Fenster auf der Seite)
  await expect(page.locator('.badge-lanyard')).toHaveCount(1)
  await expect(page.locator('.c-letter')).toHaveCount(1)
  await expect(page.locator('.c-works')).toHaveCount(1)
  await expect(page.locator('.c-notebook')).toHaveCount(1)
  await expect(page.locator('.c-laptop')).toHaveCount(1)
  await expect(page.locator('.c-envelope')).toHaveCount(1)
  await expect(page.locator('.vinylcard')).toHaveCount(1)
  await expect(page.locator('.d-motto')).toHaveCount(1)
  await expect(page.locator('.terminal')).toHaveCount(0)
  await expect(page.locator('.monoline')).toContainText(String(user.publicRepos))
  await expect(page.locator('.regmark')).toHaveCount(4)
})

test('Element-Budget: jedes Objekt ≤ 2x, keine Marquees, Polaroids nur als eine Gruppe', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.note')).toHaveCount(1)
  await expect(page.locator('.polaroid')).toHaveCount(1)
  await expect(page.locator('.polaroid-mini')).toHaveCount(3)
  await expect(page.locator('.marquee')).toHaveCount(0)
  await expect(page.locator('.stamp')).toHaveCount(0)
  await expect(page.locator('.rack')).toHaveCount(1)
  await expect(page.locator('.badge-lanyard')).toHaveCount(1)
  await expect(page.locator('.d-motto')).toHaveCount(1)
  // Halter-Trinität: zwei washis als HTML-Halter; der Bügelclip lebt seit R12
  // im Foto-Cutout der Mappe, das Gummiband im Foto des Sketchbooks
  await expect(page.locator('.washi')).toHaveCount(2)
  await expect(page.locator('.folder-photo')).toHaveCount(1)
  // R16: Notizbuch-Ruhezustand = Draufsicht-Deckel (Flip-Vorderseite)
  await expect(page.locator('.c-notebook .nb-front')).toHaveCount(1)
  // V5.1: drei Hunde-Cutouts (je ein Unikat-Bild, keine Wiederholung)
  await expect(page.locator('.cutout')).toHaveCount(3)
})

test('terminal-gimmick: versteckt, Login am emulierten NixOS-System', async ({ page }) => {
  const cred = JSON.parse(
    (await import('node:fs')).readFileSync('public/data/terminal-user-info.json', 'utf8')
  )
  await page.goto('/')
  const ghost = page.locator('.footer-terminal-btn')
  await expect(ghost).toBeAttached()
  await ghost.scrollIntoViewIfNeeded()
  await ghost.click()
  await expect(page.locator('.terminal-output')).toContainText(`${cred.hostname} login`, { timeout: 8000 })
  const inp = page.locator('.terminal-input-inside-field')
  await inp.fill(cred.username)
  await inp.press('Enter')
  await expect(page.locator('.terminal-output')).toContainText('Password:', { timeout: 8000 })
  await inp.fill(cred.password)
  await inp.press('Enter')
  await expect(page.locator('.terminal-output')).toContainText(`@${cred.hostname}`, { timeout: 8000 })
  // versteckte about-Datei spiegelt den Website-Text (aus user.json abgeleitet)
  if (aboutProbe) {
    await inp.fill('cat .about.md')
    await inp.press('Enter')
    await expect(page.locator('.terminal-output')).toContainText(aboutProbe, { timeout: 8000 })
  }
  // ps -a spiegelt die echten Services aus services.json
  await inp.fill('ps -a')
  await inp.press('Enter')
  await expect(page.locator('.terminal-output')).toContainText(serviceSlug, { timeout: 8000 })
  await page.locator('.terminal-close-btn').click()
  await expect(page.locator('.terminal')).toBeHidden()
})

test('desk-sheet: Dev-Route hinter Env-Flag — 404 ohne ENABLE_DESK_SHEET', async ({ page }) => {
  const res = await page.goto('/desk-sheet')
  expect(res?.status()).toBe(404)
})

test('notebook-open: Blockkante sitzt am Scharnier (keine Spalt-naht)', async ({ page }) => {
  await page.goto('/')
  await page.waitForSelector('.c-notebook')
  // Referenz im Ruhezustand: der untransformierte Deckel-Box-Linkskante ist die
  // Scharnier-Linie. Die projizierte Box des gedrehten Deckels ist als Referenz
  // zu verrauscht (Perspektive), die Ruhe-Box nicht.
  const rest = await page.locator('.c-notebook .nb-front').boundingBox()
  if (!rest) throw new Error('Deckel fehlt')
  await page.locator('.c-notebook').click()
  // Offener Zustand: die Blockkante (links) muss auf der Scharnier-Linie
  // aufliegen und dieselbe Breite wie der Deckel haben, sonst zeigt der Tisch
  // durch den Spalt zwischen Deckel und Block ("aufgebrochener Rücken").
  await page.waitForTimeout(1200)
  const block = await page.locator('.c-notebook .nb-interior img').boundingBox()
  if (!block) throw new Error('Block fehlt')
  // Bug-Geometrie (Block breiter als Deckel, zentriert): Naht ~4–6 px und
  // Breiten-Diff ~8–11 px → die engen Toleranzen unten machen genau das rot.
  expect(Math.abs(block.x - rest.x)).toBeLessThanOrEqual(3)
  expect(Math.abs(block.width - rest.width)).toBeLessThanOrEqual(4)
  await page.keyboard.press('Escape')
})

test('sheet-overlay: mappedes Objekt öffnet Dialog, Esc schließt', async ({ page }) => {
  await page.goto('/')
  await page.locator('[data-lift="letter"]').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('Über mich')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('about + journal: MDX aus content/ gerendert', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('.mdx')).toContainText(aboutProbe)
  await page.goto('/about/en')
  await expect(page.locator('.mdx')).toBeVisible()
  await page.goto(`/journal/${story.slug}`)
  await expect(page.locator('h1')).toContainText(story.title)
})