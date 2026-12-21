import { test, expect } from '@playwright/test'
import { SCENE } from '../src/lib/desk-scene'

/* R1-Gate (DESIGN-CONCEPT §9.2): misst die Sichtbarkeit jedes Desk-Objekts
   per Hit-Test-Sampling (25×25-Punktraster via elementFromPoint) auf allen
   Ziel-Viewports. Regeln:
   I   Identity-Zone ≥ 95 % sichtbar (Informationsträger des Objekts)
   II  Gesamtfläche interaktiver Objekte ≥ 55 % sichtbar
   III jede Überlappung > 2 % ist als Tuck deklariert (verdecktes Objekt listet den Verdecker)
   Die Matrix wird geloggt — Basis für die erwarteten Sicht-Anteile (R3). */

const VIEWPORTS: Array<[number, number]> = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
]

type Sample = { id: string; area: number; identity: number | null }
type Rect = { id: string; x: number; y: number; w: number; h: number; z: number }

for (const [vw, vh] of VIEWPORTS) {
  test(`desk-sichtbarkeit @${vw}×${vh}: Identity/Fläche/Tucks`, async ({ page }) => {
    await page.setViewportSize({ width: vw, height: vh })
    // Settle-Intro überspringen: Messung braucht die finale Ruhe-Position
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForSelector('.desk-stage .obj')

    const { samples, rects } = await page.evaluate((scene) => {
      const sample = (rect: DOMRect, root: Element) => {
        const N = 25
        let vis = 0
        let total = 0
        for (let i = 0; i < N; i++)
          for (let j = 0; j < N; j++) {
            const x = rect.left + ((i + 0.5) / N) * rect.width
            const y = rect.top + ((j + 0.5) / N) * rect.height
            const el = document.elementFromPoint(x, y)
            const inRoot = !!el && (root === el || root.contains(el))
            // null = unter dem Viewport → verdeckt. Treffer ohne .obj-
            // ancestry (nackte Stage/Chrome) liegen außerhalb der rotierten
            // Form → nicht zählen. Alles andere außerhalb des Roots = Okklusion.
            if (!el) {
              total++
              continue
            }
            if (!inRoot && !el.closest('.obj')) continue
            total++
            if (inRoot) vis++
          }
        return { vis, total }
      }
      const samples: Sample[] = []
      const rects: Rect[] = []
      for (const o of scene) {
        const el = document.querySelector('.c-' + o.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        rects.push({ id: o.id, x: rect.left, y: rect.top, w: rect.width, h: rect.height, z: o.geom.z })
        if (o.role === 'deco') continue
        const area = sample(rect, el)
        let identity: number | null = null
        if (o.identity) {
          // Identität = Vereinigungs-Rect der Parts; sichtbar = das OBJEKT ist
          // oben drüber (leere Text-Flächen treffen das Objekt selbst und zählen
          // sichtbar — verdecken darf nur ein anderes Element)
          let u: DOMRect | null = null
          el.querySelectorAll(o.identity).forEach((part) => {
            const r = part.getBoundingClientRect()
            u = u
              ? new DOMRect(
                  Math.min(u.x, r.x),
                  Math.min(u.y, r.y),
                  Math.max(u.x + u.width, r.x + r.width) - Math.min(u.x, r.x),
                  Math.max(u.y + u.height, r.y + r.height) - Math.min(u.y, r.y)
                )
              : r
          })
          if (u) {
            const s = sample(u, el)
            identity = s.vis / s.total
          } else {
            identity = 1
          }
        }
        samples.push({ id: o.id, area: area.vis / area.total, identity })
      }
      return { samples, rects }
    }, SCENE)

    const areaViol = samples
      .filter((s) => s.area < 0.55)
      .map((s) => `${s.id}=${(s.area * 100).toFixed(0)}%`)
    const identViol = samples
      .filter((s) => s.identity !== null && s.identity < 0.95)
      .map((s) => `${s.id}=${(s.identity! * 100).toFixed(1)}%`)
    const tuckViol: string[] = []
    for (const a of rects)
      for (const b of rects) {
        if (a.id === b.id || a.z <= b.z) continue
        const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
        const oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
        if (ox * oy < 0.02 * b.w * b.h) continue
        const decl = SCENE.find((o) => o.id === b.id)?.tucks ?? []
        if (!decl.includes(a.id))
          tuckViol.push(`${a.id}→${b.id}@${((ox * oy) / (b.w * b.h)) * 100 > 0 ? (((ox * oy) / (b.w * b.h)) * 100).toFixed(0) : '?'}%`)
      }

    console.log(
      `@${vw}×${vh} matrix:`,
      samples.map((s) => `${s.id} a=${(s.area * 100).toFixed(0)} i=${s.identity === null ? '-' : (s.identity * 100).toFixed(1)}`).join(' | ')
    )
    expect(areaViol, `Fläche < 55%: ${areaViol.join(', ')}`).toEqual([])
    expect(identViol, `Identity < 95%: ${identViol.join(', ')}`).toEqual([])
    expect(tuckViol, `undeklararierte Tucks: ${tuckViol.join(', ')}`).toEqual([])
  })
}