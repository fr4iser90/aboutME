import { test, expect } from '@playwright/test'

test('home: alle Sektionen rendern mit Live-Daten', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Patrick')
  await expect(page.locator('.plate')).toHaveCount(6)
  await expect(page.locator('.rack-row')).toHaveCount(5)
  expect(await page.locator('.arch-row').count()).toBeGreaterThan(20)
  await expect(page.locator('.jrow')).toHaveCount(1)
  await page.locator('.ticket').scrollIntoViewIfNeeded()
  await expect(page.locator('.ticket')).toBeVisible()
  await expect(page.locator('.hero-strip')).toContainText('45')
})

test('keine wiederholten Medien: genau 1x note, 1x polaroid, 1x stamp, 1x ticket', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.note')).toHaveCount(1)
  await expect(page.locator('.polaroid')).toHaveCount(1)
  await expect(page.locator('.stamp')).toHaveCount(1)
  await expect(page.locator('.ticket')).toHaveCount(1)
  await expect(page.locator('.rack')).toHaveCount(1)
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
  await page.locator('.terminal-close-btn').click()
  await expect(page.locator('.terminal')).toBeHidden()
})

test('about + journal: MDX aus content/ gerendert', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('.mdx').getByText('Was ich mache')).toBeVisible()
  await page.goto('/about/en')
  await expect(page.locator('.mdx').getByText('What I do')).toBeVisible()
  await page.goto('/journal/became-a-techy')
  await expect(page.locator('h1')).toContainText('Becoming a tech')
})