import { test, expect } from '@playwright/test'

/* R5-Gate (DESIGN-CONCEPT §8.4/§7.1.2, §9.6): die Viewport-Range wird ehrlich
   gehalten — zwei echte Layouts statt overflow-Erzwingen:
   1. Non-Scroll-Range ≥ 1280×720: der Desk füllt exakt einen Viewport, jedes
      Objekt liegt im Viewport (nichts unter der Falte).
   2. Darunter (Breite <1280 ODER Höhe <720): Paper-Workspace — vertikale
      Komposition, Seite scrollt normal, keine Objekte horizontal clipping.
   3. Mobile-Probe: Paper-Rhythmus (keine Stack-Lücken >40 px), Works-Box ohne
      Sektions-Padding-Leak, Notizbuch-Label hinter dem Gummiband, Label-Floor. */

const RANGE: Array<[number, number]> = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
]
const BELOW: Array<[number, number]> = [
  [1280, 600],
  [1024, 768],
]

for (const [vw, vh] of RANGE) {
  test(`non-scroll-range @${vw}×${vh}: Desk füllt einen Viewport`, async ({ page }) => {
    await page.setViewportSize({ width: vw, height: vh })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForSelector('.desk-stage .obj')

    const m = await page.evaluate(() => {
      const desk = document.querySelector('.collage.desk') as HTMLElement
      const stage = document.querySelector('.desk-stage') as HTMLElement
      const dr = desk.getBoundingClientRect()
      const objs = [...document.querySelectorAll('.desk-stage .obj')]
        .filter((el) => getComputedStyle(el).display !== 'none')
        .map((el) => {
          const r = el.getBoundingClientRect()
          return { id: el.className, top: r.top, bottom: r.bottom, left: r.left, right: r.right }
        })
      return {
        stagePos: getComputedStyle(stage).position,
        deskH: dr.height,
        deskTop: dr.top,
        innerH: window.innerHeight,
        innerW: window.innerWidth,
        objs,
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      }
    })

    expect(m.stagePos, 'Range verlangt absolute Stage').toBe('absolute')
    expect(Math.abs(m.deskH - m.innerH), `Desk-Höhe ${m.deskH} ≠ Viewport ${m.innerH}`).toBeLessThanOrEqual(2)
    expect(m.deskTop, `Desk beginnt nicht am Seitenanfang (${m.deskTop})`).toBeLessThanOrEqual(1)
    // Kanten-Überstand bis 24 px erlaubt: rotierte BBoxen near der Desk-Kante
    // werden vom overflow:hidden-Desk bewusst beschnitten (Edge-Tuck, §8.6);
    // mehr wäre ein Layout-Fehler. Identity-Zonen gated desk-visibility.spec.
    const oob = m.objs.filter(
      (o) => o.bottom > m.innerH + 24 || o.top < -24 || o.left < -24 || o.right > m.innerW + 24
    )
    expect(oob.map((o) => o.id), `Objekte außerhalb des Viewports`).toEqual([])
    expect(m.overflowX, 'horizontales Overflow').toBeLessThanOrEqual(0)
  })
}

for (const [vw, vh] of BELOW) {
  test(`ehrlicher Fallback @${vw}×${vh}: vertikales Layout, Seite scrollt`, async ({ page }) => {
    await page.setViewportSize({ width: vw, height: vh })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForSelector('.desk-stage .obj')

    const m = await page.evaluate(() => {
      const desk = document.querySelector('.collage.desk') as HTMLElement
      const stage = document.querySelector('.desk-stage') as HTMLElement
      return {
        stagePos: getComputedStyle(stage).position,
        deskH: desk.getBoundingClientRect().height,
        docH: document.documentElement.scrollHeight,
        innerH: window.innerHeight,
        innerW: window.innerWidth,
        objs: [...document.querySelectorAll('.desk-stage .obj')]
          .filter((el) => getComputedStyle(el).display !== 'none')
          .map((el) => {
            const r = el.getBoundingClientRect()
            return { left: r.left, right: r.right }
          }),
      }
    })

    expect(m.stagePos, 'unterhalb der Range muss die Stage statisch fließen').toBe('static')
    expect(m.deskH, 'Desk entfaltet sich vertikal').toBeGreaterThan(m.innerH)
    expect(m.docH, 'Seite scrollt normal (kein overflow-Erzwingen)').toBeGreaterThan(m.innerH)
    const oob = m.objs.filter((o) => o.left < -2 || o.right > m.innerW + 2)
    expect(oob.length, `Objekte horizontal geclippt: ${JSON.stringify(oob)}`).toBe(0)
  })
}

test('paper-workspace @390×844: Rhythmus, Padding-Leak, Label-Floor', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForSelector('.desk-stage .obj')

  const m = await page.evaluate(() => {
    const objs = [...document.querySelectorAll('.desk-stage .obj')]
      .filter((el) => getComputedStyle(el).display !== 'none')
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { top: r.top, bottom: r.bottom }
      })
    const gaps: number[] = []
    for (let i = 1; i < objs.length; i++) gaps.push(objs[i].top - objs[i - 1].bottom)
    const works = document.querySelector('.c-works') as HTMLElement
    const worksKids = [...works.children].filter((el) => getComputedStyle(el).display !== 'none')
    const firstKid = worksKids[0]?.getBoundingClientRect()
    const band = document.querySelector('.nb-band') as HTMLElement
    const label = document.querySelector('.nb-label') as HTMLElement
    const folderLabel = document.querySelector('.folder-label') as HTMLElement
    const caption = getComputedStyle(document.querySelector('.desk-stage') as HTMLElement, '::before').content
    return {
      gaps,
      worksPadTop: getComputedStyle(works).paddingTop,
      firstKidOffset: firstKid ? Math.round(firstKid.top - works.getBoundingClientRect().top) : -1,
      bandRight: band.getBoundingClientRect().right,
      labelLeft: label.getBoundingClientRect().left,
      labelSize: parseFloat(getComputedStyle(label).fontSize),
      folderLabelSize: parseFloat(getComputedStyle(folderLabel).fontSize),
      caption: caption !== 'none' && caption !== '',
    }
  })

  // Stack-Lücken: keine Lücke > 40 px (negativ = gewollter Cutout-Tuck)
  expect(m.gaps.filter((g) => g > 40), `Stack-Lücken: ${m.gaps.filter((g) => g > 40).join(',')}`).toEqual([])
  // Sektions-Padding-Leak ist weg: Karte sitzt an der Box-Oberkante
  expect(m.firstKidOffset, 'Works-Karte nicht an der Box-Oberkante').toBeLessThanOrEqual(2)
  // Nota-Band verdeckt den Label-Anfang nicht mehr
  expect(m.labelLeft, 'Label-Anfang unter dem Gummiband').toBeGreaterThanOrEqual(m.bandRight - 1)
  // Label-Floor (a11y): ≥ 11 px auch auf Mobile
  expect(m.labelSize).toBeGreaterThanOrEqual(11)
  expect(m.folderLabelSize).toBeGreaterThanOrEqual(11)
  expect(m.caption, 'Paper-Workspace-Label fehlt').toBe(true)
})