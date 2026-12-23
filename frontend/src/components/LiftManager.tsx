'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { MOTION_SPECS } from '@/lib/desk-scene'
import { SHEET_TARGETS } from '@/lib/sheet-map'

type Spec = {
  holders?: string
  pushes?: string[]
  under?: string
  strapStays?: boolean
  weight: number
  ease: string
}

/* Desk-Specks kommen aus desk-scene.ts (R1, §9 — eine Quelle für Geometrie
   UND Motion). Choreografie: Halter weg → Wand tritt zurück → Objekt hebt ab.
   note/polaroid gehören zur About-Sektion, nicht zum Desk. */
const SPECS: Record<string, Spec> = {
  ...MOTION_SPECS,
  note: { weight: 0.5, ease: 'power2.out' },
  polaroid: { holders: '.polaroid .tp-polaroid', weight: 0.5, ease: 'power2.out' },
}

/* R14 — physisches Öffnen (Kurz-Öffner → Panel): diese Sheet-Objekte spielen
   zuerst eine Öff-Animation (Klappe/Deckel schwingt auf, `openClass` auf dem
   Objekt-Element), erst danach klappt das Dokument-Panel auf. Beim Schließen
   (desk:sheet-close) fährt das Objekt wieder ein. openMs ≈ Dauer der Öff-
   Animation, damit das Panel aus dem bereits geöffneten Objekt wächst. */
const OPENABLE: Record<string, { openClass: string; openMs: number }> = {
  envelope: { openClass: 'is-open', openMs: 560 },
  // R15: Mappe — Kippen in Draufsicht (~0.24 s) + Deckel-Schwung
  // (0.56 s, startet nach 0.24 s) ≈ 0.8 s; Panel wächst aus dem offenen Deckel.
  archive: { openClass: 'is-open', openMs: 840 },
}

/* R18 — Owner-Entscheid: das Notizbuch ist KEIN Sheet-Objekt mehr. Klick setzt
   is-open auf dem Objekt selbst: die Frame-Sequenz spielt auf, parallel
   vergrößert sich EIN Objekt zentriert (Transform via --nb-dx/--nb-dy/--nb-s,
   globals.css), die Skills stehen als Handschrift-Zeilen auf den Buch-Seiten.
   Zweiter Klick oder Escape fährt zurück; kein Panel, kein Peel-Clone. */
const EXPANDABLE: Record<string, string> = { notebook: 'is-open' }

export default function LiftManager() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let openState: {
      id: string
      el: HTMLElement
      clone: HTMLElement
      backdrop: HTMLElement | null
      shadow?: HTMLElement
      plate?: HTMLElement
      plateDim?: HTMLElement
      fly?: HTMLElement
    } | null = null
    let lastFocus: HTMLElement | null = null
    /* R14: Objekt, das gerade per Öff-Animation ein Sheet aufmacht (zum
       Wiedereinfahren beim desk:sheet-close) */
    let openable: { id: string; el: HTMLElement } | null = null
    /* R18: gerade vergrößertes Expand-Objekt (Notizbuch) für Escape */
    let expanded: HTMLElement | null = null

    const close = () => {
      const st = openState
      if (!st) return
      openState = null
      const spec = SPECS[st.id]!
      const restore = () => {
        st.backdrop?.remove()
        st.clone.remove()
        st.shadow?.remove()
        st.plate?.remove()
        st.plateDim?.remove()
        st.fly?.remove()
        st.el.classList.remove('lift-hidden')
        document.body.style.overflow = ''
        lastFocus?.focus?.()
      }
      if (reduced) {
        restore()
        return
      }
      // Rückwärts-Choreografie: Objekt setzt sich hin, dann kleben die Halter wieder
      const tl = gsap.timeline({ onComplete: restore })
      tl.to(st.clone, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.5, ease: 'power3.inOut' }, 0)
      if (st.backdrop) tl.to(st.backdrop, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 0)
      if (st.shadow) tl.to(st.shadow, { opacity: 0, duration: 0.35, ease: 'power1.out' }, 0)
      tl.add(
        () => {
          st.el.classList.remove('lift-hidden')
          document.body.style.overflow = ''
        },
        0.45
      )
      if (spec.holders) {
        gsap.utils.toArray<HTMLElement>(spec.holders).forEach((h, i) => {
          tl.fromTo(h, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' }, 0.5 + i * 0.08)
        })
      }
      spec.pushes?.forEach((sel, i) => {
        tl.to(sel, { x: 0, y: 0, rotation: 0, duration: 0.4, ease: 'power2.inOut' }, 0.5 + i * 0.06)
      })
    }

    const open = (el: HTMLElement, id: string) => {
      if (openState || !SPECS[id]) return
      const spec = SPECS[id]!
      const rect = el.getBoundingClientRect()
      lastFocus = el

      // Preview-Modell (Desk-Sheet, §9.4): Lift ohne Backdrop/Plate — das Objekt
      // hebt isoliert ab, die Seite dahinter bleibt lesbar
      const preview = el.hasAttribute('data-lift-preview')
      const backdrop = preview ? null : document.createElement('div')
      if (backdrop) {
        backdrop.className = 'lift-backdrop'
        document.body.appendChild(backdrop)
      }

      const clone = el.cloneNode(true) as HTMLElement
      clone.classList.add('lift-clone')
      clone.removeAttribute('data-reveal')
      clone.removeAttribute('data-lift')
      clone.style.opacity = '1'
      if (spec.holders) clone.querySelectorAll(spec.holders).forEach((n) => n.remove())
      if (spec.strapStays) clone.querySelector('.strap')?.remove()
      Object.assign(clone.style, {
        position: 'fixed',
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        margin: '0',
        zIndex: '92',
      })
      document.body.appendChild(clone)
      // Klasse statt Inline-Style: GSAP-clearProps in ScrollReveal könnte
      // inline visibility wieder löschen und das Original zurückholen
      el.classList.add('lift-hidden')
      document.body.style.overflow = 'hidden'

      // Occluder-Plate: liegt das Objekt hinter einem anderen, deckt eine statische
      // Kopie dieses Objects den Clone ab — der Clone rutscht dann wirklich
      // darunter heraus statt sofort vorn aufzutauchen. (Das Original kann nicht
      // nach oben: das section-Stacking-Context fängt jedes z-index ein.)
      let plate: HTMLElement | undefined
      let plateDim: HTMLElement | undefined
      let exitY = 0
      if (spec.under && !reduced && !preview) {
        const occl = document.querySelector<HTMLElement>(spec.under)
        if (occl) {
          const or = occl.getBoundingClientRect()
          // Nach oben rausziehen, bis das Blatt die Oberkante des Overlap-
          // Objekts verlassen hat — danach frei zur Kamera
          exitY = Math.min(140, Math.max(0, rect.bottom - or.top + 14))
          plate = occl.cloneNode(true) as HTMLElement
          plate.classList.add('lift-occluder')
          plate.removeAttribute('data-lift')
          plate.removeAttribute('data-reveal')
          plate.removeAttribute('role')
          plate.removeAttribute('tabindex')
          Object.assign(plate.style, {
            position: 'fixed',
            left: `${or.left}px`,
            top: `${or.top}px`,
            width: `${or.width}px`,
            height: `${or.height}px`,
            margin: '0',
            zIndex: '93',
          })
          document.body.appendChild(plate)
          plateDim = document.createElement('div')
          plateDim.className = 'lift-dim'
          Object.assign(plateDim.style, {
            left: `${or.left}px`,
            top: `${or.top}px`,
            width: `${or.width}px`,
            height: `${or.height}px`,
            opacity: '0',
          })
          document.body.appendChild(plateDim)
        }
      }

      const maxW = window.innerWidth * 0.82
      const maxH = window.innerHeight * 0.78
      const s = Math.min(maxW / rect.width, maxH / rect.height, 3)
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2)
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2)

      // Schatten-Underlay statt drop-shadow-Tween: compositor-freundlich (opacity/transform)
      const shadow = document.createElement('div')
      shadow.className = 'lift-shadow'
      const sw = rect.width * s * 1.25
      const sh = rect.height * s * 1.25
      Object.assign(shadow.style, {
        left: `${window.innerWidth / 2 - sw / 2}px`,
        top: `${window.innerHeight / 2 - sh / 2}px`,
        width: `${sw}px`,
        height: `${sh}px`,
      })
      document.body.appendChild(shadow)

      // F14: Halter fliegen als Kopien auf eigener Lage ÜBER dem Clone — der
      // ganze Streifen ist als Abzug lesbar statt eines Schlitze unter dem Clone
      const flyers: HTMLElement[] = []
      let fly: HTMLElement | undefined
      if (spec.holders && !reduced) {
        fly = document.createElement('div')
        fly.className = 'lift-fly'
        document.body.appendChild(fly)
        document.querySelectorAll(spec.holders).forEach((h) => {
          const r = h.getBoundingClientRect()
          const c = h.cloneNode(true) as HTMLElement
          Object.assign(c.style, {
            left: `${r.left}px`,
            top: `${r.top}px`,
            width: `${r.width}px`,
            height: `${r.height}px`,
          })
          fly!.appendChild(c)
          flyers.push(c)
        })
      }

      backdrop?.addEventListener('click', close)
      // Ohne Backdrop gibt es nichts anzuklicken zum Schließen — der Clone
      // selbst wird zum Schließ-Target (Escape bleibt)
      if (preview) clone.addEventListener('click', close)
      openState = { id, el, clone, backdrop, shadow, plate, plateDim, fly }

      if (reduced) {
        if (backdrop) backdrop.style.opacity = '1'
        gsap.set(clone, { x: dx, y: dy, scale: s, transformOrigin: 'center center' })
        return
      }

      const tl = gsap.timeline()
      // 1) Halter: Stick-Slip — kleben kurz fest, Ablöse-Impuls, dann Flug;
      //    opacity erst spät weg, damit der Abzug sichtbar bleibt.
      if (spec.holders) {
        flyers.forEach((h, i) => {
          const dir = i % 2 ? 1 : -1
          const t0 = i * 0.07
          tl.to(h, { x: dir * 10, y: -8, rotation: dir * 12, duration: 0.18, ease: 'power1.out' }, t0)
          tl.to(h, { x: dir * 120, y: -85, rotation: dir * 70, duration: 0.55, ease: 'power1.in' }, t0 + 0.18)
          tl.to(h, { opacity: 0, duration: 0.22, ease: 'power1.in' }, t0 + 0.55)
        })
      }
      // Überlapp-Objekte rutschen beiseite
      const pushAt = spec.holders ? 0.16 : 0
      spec.pushes?.forEach((sel, i) => {
        tl.to(sel, { x: 85, y: -26, rotation: 7, duration: 0.4, ease: 'power2.out' }, pushAt + i * 0.05)
      })
      // 2) Wand tritt zurück (auch die Occluder-Fläche), Objekt hebt ab — Trägheit pro Gewicht
      const liftAt = pushAt + 0.3
      const liftDur = 0.55 + spec.weight * 0.35
      if (backdrop) tl.to(backdrop, { opacity: 1, duration: 0.35, ease: 'power1.in' }, liftAt - 0.12)
      if (plateDim) tl.to(plateDim, { opacity: 1, duration: 0.35, ease: 'power1.in' }, liftAt - 0.12)
      // Phase 1: aus dem Overlap-Objekt herausziehen (nach oben)
      const liftStart = liftAt + (exitY > 0 ? 0.22 : 0)
      if (exitY > 0) tl.to(clone, { y: -exitY, duration: 0.32, ease: 'power2.out' }, liftAt - 0.05)
      // Phase 2: frei zur Kamera
      tl.to(
        clone,
        { x: dx, y: dy, scale: s, duration: liftDur, ease: spec.ease, transformOrigin: 'center center' },
        liftStart
      )
      tl.fromTo(
        shadow,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: liftDur, ease: spec.ease, transformOrigin: 'center center' },
        liftStart
      )
      // Landung: Settlement-Kippen, schwere Objekte kippen weniger
      tl.to(clone, { rotation: (1 - spec.weight) * 2.2, duration: 0.28, ease: 'power1.out' }, liftStart + liftDur)
      // Okklusions-Plate ist nur für den Auszugs-Slide nötig: sobald das Blatt
      // frei ist, wandert das Overlap-Objekt (gedimmt) in den Background —
      // nicht erst nach dem ganzen Lift, sonst steht das Board lange vorn
      if (plate) tl.to(plate, { opacity: 0, duration: 0.25, ease: 'power1.out' }, liftStart)
      if (plateDim) tl.to(plateDim, { opacity: 0, duration: 0.25, ease: 'power1.out' }, liftStart)
    }

    /* R14: Sheet-Objekt öffnen — bei OPENABLE zuerst die Öff-Animation abwarten,
       dann das Panel; alle anderen (und bei reduced-motion) sofort das Panel. */
    const openSheet = (id: string, el: HTMLElement) => {
      const op = OPENABLE[id]
      if (op && !reduced) {
        if (openable) return
        openable = { id, el }
        el.classList.add(op.openClass)
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent('desk:sheet-open', { detail: { id, el } }))
        }, op.openMs)
        return
      }
      window.dispatchEvent(new CustomEvent('desk:sheet-open', { detail: { id, el } }))
    }
    /* Panel wurde geschlossen → Objekt wieder einfahren (Klappe zu, Brief rein) */
    const onSheetClose = () => {
      if (openable) {
        openable.el.classList.remove(OPENABLE[openable.id].openClass)
        openable = null
      }
    }

    /* R18: Expand-Objekt auf/zU: before-Messung für Scale/Translate, damit der
       Transform vom Layout-Rect aus gerechnet wird (nach der Klasse würde der
       schon vergrößerte Rect gemessen). */
    const toggleExpand = (el: HTMLElement) => {
      const open = !el.classList.contains('is-open')
      if (open) {
        const r = el.getBoundingClientRect()
        // Offenes Spread füllt ~73 % Frame-Breite / ~52 % Höhe: Ziel 80 % Viewport
        const s = Math.min(
          (window.innerWidth * 0.8) / (r.width * 0.73),
          (window.innerHeight * 0.8) / (r.height * 0.52),
          2.6
        )
        el.style.setProperty('--nb-s', String(s))
        el.style.setProperty('--nb-dx', `${window.innerWidth / 2 - (r.left + r.width / 2)}px`)
        el.style.setProperty('--nb-dy', `${window.innerHeight / 2 - (r.top + r.height / 2)}px`)
        expanded = el
      } else {
        expanded = null
      }
      el.classList.toggle('is-open', open)
      el.setAttribute('aria-expanded', String(open))
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button')) return
      const t = target.closest?.('[data-lift]') as HTMLElement | null
      if (t) {
        const id = t.dataset.lift!
        if (EXPANDABLE[id]) {
          toggleExpand(t)
          return
        }
        if (SHEET_TARGETS[id]) {
          // gemapptes Objekt: Sheet-Overlay statt Lift (R4, §10.3); R14: bei
          // OPENABLE zuerst die Öff-Animation
          openSheet(id, t)
          return
        }
        open(t, id)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (expanded) {
          toggleExpand(expanded)
          return
        }
        close()
        return
      }
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement instanceof HTMLElement) {
        const t = document.activeElement.closest?.('[data-lift]') as HTMLElement | null
        if (t) {
          e.preventDefault()
          const id = t.dataset.lift!
          if (EXPANDABLE[id]) {
            toggleExpand(t)
            return
          }
          if (SHEET_TARGETS[id]) {
            openSheet(id, t)
            return
          }
          open(t, id)
        }
      }
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    window.addEventListener('desk:sheet-close', onSheetClose)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('desk:sheet-close', onSheetClose)
    }
  }, [])

  return null
}