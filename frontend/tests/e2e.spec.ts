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

test('terminal-gimmick: versteckt, per ghost erreichbar, CTF complete', async ({ page }) => {
  await page.goto('/')
  const ghost = page.locator('.footer-terminal-btn')
  await expect(ghost).toBeAttached()
  await ghost.scrollIntoViewIfNeeded()
  await ghost.click()
  await expect(page.locator('.term')).toBeVisible()
  const inp = page.locator('.term-in input')
  const type = async (cmd: string) => {
    await inp.fill(cmd)
    await inp.press('Enter')
  }
  await type('ls -a')
  await expect(page.locator('.term-out')).toContainText('.archive')
  await type('cat .archive/key.txt')
  await expect(page.locator('.term-out')).toContainText('sudo passwort')
  await type('sudo cat /root/flag.txt')
  await expect(page.locator('.term-out')).toContainText('passwort für')
  await type('nixos')
  await expect(page.locator('.term-out')).toContainText('CTF{')
  await page.keyboard.press('Escape')
  await expect(page.locator('.term')).toBeHidden()
})

test('about + journal: MDX aus content/ gerendert', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('.mdx').getByText('Was ich mache')).toBeVisible()
  await page.goto('/about/en')
  await expect(page.locator('.mdx').getByText('What I do')).toBeVisible()
  await page.goto('/journal/became-a-techy')
  await expect(page.locator('h1')).toContainText('Becoming a tech')
})