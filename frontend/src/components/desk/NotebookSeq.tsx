'use client'

import { useEffect, useRef } from 'react'

/* R17/R21 — Notizbuch als Backed-Frame-Sequenz aus EINEM 3D-Modell (Blender,
   headless gerendert): Frame 1 = Ruhe-/Geschlossen-Zustand (Gummiband liegt
   drumum), Frames 2–8 = Band-Abnahme (zur Seite ziehen, dehnen, flach unter
   den Hinterdeckel schieben — im Offenzustand unsichtbar, Owner R20), Frame
   48 = aufgeschlagen (Deckel links am Gelenk mit Scharnier-Falz, Rücken
   bleibt verbunden). Echte Plattendicke, echtes Gelenk und die Band-Physik
   stecken im Modell — nichts wird aus fremden Cutouts composited. Der Player
   läuft über die is-open-Klasse des Halters (derselbe Trigger, den der
   LiftManager setzt); bei reduced-motion wird direkt auf den Ziel-Frame
   gesprungen. Timings R21: 1000 ms öffnen / 700 ms schließen (R19: 800/450
   lasen sich ruckelig, Owner O3). Eigene Client-Komponente, damit
   objects.tsx (Server-Component-Modell) hook-frei bleibt. */
const NB_FRAMES = 48
const nbFrame = (i: number) => `/images/nb-seq/frame_${String(i).padStart(4, '0')}.png`

export function NotebookSeq() {
  const ref = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const holder = el.closest('[data-lift]') as HTMLElement | null
    if (!holder) return
    for (let i = 1; i <= NB_FRAMES; i++) {
      const p = new Image()
      p.src = nbFrame(i)
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let current = 1
    let raf = 0
    let t0 = 0
    let from = 1
    let to = 1
    let dur = 1
    const easeOut = (t: number) => 1 - (1 - t) ** 3
    const easeIn = (t: number) => t ** 3
    const set = (i: number) => {
      current = i
      el.src = nbFrame(i)
    }
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / dur)
      const e = to > from ? easeOut(t) : easeIn(t)
      set(Math.max(1, Math.min(NB_FRAMES, Math.round(from + (to - from) * e))))
      raf = t < 1 ? requestAnimationFrame(tick) : 0
    }
    const go = (open: boolean) => {
      const target = open ? NB_FRAMES : 1
      if (target === current) return
      if (reduced) {
        set(target)
        return
      }
      from = current
      to = target
      dur = open ? 1000 : 700
      t0 = performance.now()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const mo = new MutationObserver(() => go(holder.classList.contains('is-open')))
    mo.observe(holder, { attributes: true, attributeFilter: ['class'] })
    return () => {
      mo.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <img
      ref={ref}
      className="nb-seq-img"
      src={nbFrame(1)}
      alt=""
      draggable={false}
      aria-hidden="true"
    />
  )
}