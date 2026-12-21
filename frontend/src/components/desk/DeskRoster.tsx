'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { SCENE, DESK_META } from '@/lib/desk-scene'
import type { DeskContent } from '@/lib/desk-content'
import { DeskObjectView } from './objects'

/* Desk-Sheet-Roster (R2, §9.4): jedes Objekt isoliert in seinem Original-
   Material, gemessen aus der eigenen Layout-Box (offsetWidth/Height —
   rotationssicher), dann uniform skaliert in die Karte gezwungen. Klick auf
   ein Objekt = Lift-Preview (LiftManager-Modell ohne Backdrop/Plate). */

const REF = { w: 1440, h: 900 }
const CELL = { w: 340, h: 250, pad: 20 }

type Fit = { k: number; ox: number; oy: number }

function Card({ id, content }: { id: string; content: DeskContent }) {
  const cellRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState<Fit | null>(null)
  const scene = SCENE.find((o) => o.id === id)!

  useLayoutEffect(() => {
    const el = cellRef.current?.querySelector<HTMLElement>('.obj')
    if (!el) return
    const measure = () => {
      const w = el.offsetWidth
      const h = el.offsetHeight
      if (!w || !h) return
      const k = Math.min((CELL.w - CELL.pad) / w, (CELL.h - CELL.pad) / h)
      setFit({
        k,
        ox: (CELL.w - w * k) / 2 - el.offsetLeft * k,
        oy: (CELL.h - h * k) / 2 - el.offsetTop * k,
      })
    }
    measure()
    // Auto-Höhen (Cutouts, minHeight-Objekte) ändern sich erst nach Bild-Load
    const targets: HTMLImageElement[] =
      el instanceof HTMLImageElement ? [el] : [...el.querySelectorAll('img')]
    targets.forEach((im) => {
      if (!im.complete) im.addEventListener('load', measure, { once: true })
    })
  }, [])

  return (
    <figure className="ds-card">
      <div className="ds-cell" ref={cellRef}>
        <div
          className="desk-stage ds-ref"
          style={
            {
              left: 0,
              top: 0,
              width: `${REF.w}px`,
              height: `${REF.h}px`,
              '--cm': `calc(${REF.w}px / ${DESK_META.widthCm})`,
              transform: fit ? `translate(${fit.ox}px, ${fit.oy}px) scale(${fit.k})` : 'none',
            } as CSSProperties
          }
        >
          <DeskObjectView id={id} content={content} preview />
        </div>
      </div>
      <figcaption className="ds-meta">
        {id} · {scene.role} · z{scene.z} · {scene.real.w}×{scene.real.h} cm
        {scene.rot ? ` · rot ${scene.rot}°` : ''}
        {fit ? ` · ×${fit.k.toFixed(2)}` : ''}
        {scene.motion && (
          <>
            {' · '}
            <span className="ds-meta-hint">klick = lift-preview</span>
          </>
        )}
      </figcaption>
    </figure>
  )
}

export default function DeskRoster({ content }: { content: DeskContent }) {
  return (
    <div className="ds-grid">
      {SCENE.map((o) => (
        <Card key={o.id} id={o.id} content={content} />
      ))}
    </div>
  )
}