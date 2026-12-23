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
  // R17: Notizbuch = EIN Frame-Sequenz-Bild aus einem 3D-Modell (Blender),
  // kein composited Flip — Ruhezustand ist Frame 1 derselben Sequenz
  await expect(page.locator('.c-notebook .nb-seq-img')).toHaveCount(1)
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

test('notebook-open: Buch wird selbst groß, Skills auf den Seiten, kein Sheet-Panel', async ({ page }) => {
  await page.goto('/')
  await page.waitForSelector('.c-notebook .nb-seq-img')
  // src ist Property (der Player schreibt direkt auf el.src), nicht Attribut
  const frame = () =>
    page.$eval('.c-notebook .nb-seq-img', (el) => (el as HTMLImageElement).src.split('/').pop())
  expect(await frame()).toBe('frame_0001.png')
  const rest = await page.locator('.c-notebook').boundingBox()
  await page.locator('.c-notebook').click()
  // 800 ms Sequenz + Puffer: Endzustand = Frame 25 (aufgeschlagen, Band liegt
  // hinter dem Buch) — dasselbe Modell in jeder Phase, keine Detail-Änderung
  await page.waitForTimeout(1300)
  expect(await frame()).toBe('frame_0025.png')
  // Owner-Regel R18: das Buch selbst wird groß, KEIN Sheet-Overlay
  const big = await page.locator('.c-notebook').boundingBox()
  expect(big!.width).toBeGreaterThan(rest!.width * 1.8)
  expect(big!.width).toBeLessThan(rest!.width * 3.2)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  // Skills stehen als Handschrift-Zeilen auf dem Block des vergrößerten Buchs
  await expect(page.locator('.c-notebook .nb-skills')).toBeVisible()
  await expect(page.locator('.c-notebook .nb-skills li')).toHaveCount(9)
  await expect(page.locator('.c-notebook .nb-skills')).toContainText('TypeScript')
  await page.keyboard.press('Escape')
  // zweiter Weg zurück: Buch fährt ein, Sequenz läuft rückwärts auf Frame 1
  await page.waitForTimeout(1000)
  expect(await frame()).toBe('frame_0001.png')
  await expect(page.locator('.c-notebook .nb-skills')).toBeHidden()
  const back = await page.locator('.c-notebook').boundingBox()
  // zurück auf Ruhe-Größe (Toleranz: Settle-Intro/Rotation machen den AABB
  // nicht pixel-exakt reproduzierbar — entscheidend ist „nicht mehr groß")
  expect(back!.width).toBeGreaterThan(rest!.width * 0.9)
  expect(back!.width).toBeLessThan(rest!.width * 1.1)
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