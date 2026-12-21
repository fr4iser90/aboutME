import { test, expect } from '@playwright/test'
import { SCENE, DESK_META } from '../src/lib/desk-scene'

/* R9-Gate (DESIGN-CONCEPT §9.6): die realen Proportionen halten.
   Gemessen wird offsetWidth/Height (rotationssicher, wie im Roster) gegen
   den physikalischen Sollwert: ow/oh (cm × scale) × (Stage-Breite / desk.widthCm).
   Toleranz ±3 px (offsetWidth rundet). Zusätzlich zwei Plausibilitäts-Paare:
   der Laptop ist gezeichnet größer als der Klebezettel, die LP größer als
   der Kontakt-Tag — falls jemand die JSON vertauscht, wird rot. */

const VIEWPORTS: Array<[number, number]> = [
  [1920, 1080],
  [1440, 900],
  [1280, 720],
]

for (const [vw, vh] of VIEWPORTS) {
  test(`desk-physics @${vw}×${vh}: echte CM-Maße gezeichnet`, async ({ page }) => {
    await page.setViewportSize({ width: vw, height: vh })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForSelector('.desk-stage .obj')
    // Cutouts/Inhalte erst nach Bild-Load final
    await page.waitForTimeout(800)

    const measured = await page.evaluate(() => {
      const out: Record<string, { w: number; h: number }> = {}
      document.querySelectorAll('.desk-stage .obj').forEach((el) => {
        const el2 = el as HTMLElement
        const id = el2.dataset.lift || el2.dataset.obj
        if (!id) return
        out[id] = { w: (el as HTMLElement).offsetWidth, h: (el as HTMLElement).offsetHeight }
      })
      return out
    })

    const pxPerCm = vw / DESK_META.widthCm
    for (const o of SCENE) {
      const m = measured[o.id]
      expect(m, `Box fehlt: ${o.id}`).toBeTruthy()
      expect(Math.abs(m.w - o.ow * pxPerCm), `breite ${o.id}`).toBeLessThanOrEqual(3)
      if (o.oh !== undefined) {
        expect(Math.abs(m.h - o.oh * pxPerCm), `höhe ${o.id}`).toBeLessThanOrEqual(3)
      }
    }

    expect(measured.laptop.w).toBeGreaterThan(measured.motto.w)
    expect(measured.vinyl.w).toBeGreaterThan(measured.tag.w)
  })
}