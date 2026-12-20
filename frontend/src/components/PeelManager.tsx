'use client'

import { useEffect } from 'react'
import gsap from 'gsap'

type Spec = {
  holders?: string
  pushes?: string[]
  weight: number
  ease: string
}

/* Pro Objekt: Halter (Tape), die sich zuerst lösen, Überlapp-Objekte, die
   beiseite rutschen müssen, und ein Gewicht für die Hebeträgheit.
   Choreografie: Halter/Pushes weg → Wand tritt zurück → Objekt hebt ab. */
const SPECS: Record<string, Spec> = {
  badge: { weight: 0.6, ease: 'power3.out' },
  patch: { holders: '.c-patch .tape', pushes: ['.c-cut2'], weight: 0.75, ease: 'power3.out' },
  pass: { weight: 0.6, ease: 'power3.out' },
  vinyl: { pushes: ['.c-cut1'], weight: 0.65, ease: 'power3.out' },
  board: { holders: '.c-board .board-tape', weight: 0.95, ease: 'power3.out' },
  sticky: { holders: '.c-sticky .tp-sticky', weight: 0.5, ease: 'power2.out' },
  fish: { holders: '.c-fish .tape', weight: 0.55, ease: 'power2.out' },
  cut1: { weight: 0.35, ease: 'power2.out' },
  cut2: { weight: 0.35, ease: 'power2.out' },
  cut3: { weight: 0.35, ease: 'power2.out' },
  note: { weight: 0.5, ease: 'power2.out' },
  polaroid: { holders: '.polaroid .tp-polaroid', weight: 0.5, ease: 'power2.out' },
}

export default function PeelManager() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let openState: { id: string; el: HTMLElement; clone: HTMLElement; backdrop: HTMLElement } | null = null
    let lastFocus: HTMLElement | null = null

    const close = () => {
      const st = openState
      if (!st) return
      openState = null
      const spec = SPECS[st.id]!
      const restore = () => {
        st.backdrop.remove()
        st.clone.remove()
        st.el.style.visibility = ''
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
        .to(st.backdrop, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 0)
        .add(
          () => {
            st.el.style.visibility = ''
            document.body.style.overflow = ''
          },
          0.45
        )
      if (spec.holders) {
        gsap.utils.toArray<HTMLElement>(spec.holders).forEach((h, i) => {
          tl.fromTo(
            h,
            { x: 60, y: -45, rotation: 45, opacity: 0 },
            { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.32, ease: 'back.out(1.7)' },
            0.5 + i * 0.08
          )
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

      const backdrop = document.createElement('div')
      backdrop.className = 'peel-backdrop'
      document.body.appendChild(backdrop)

      const clone = el.cloneNode(true) as HTMLElement
      clone.classList.add('peel-clone')
      clone.removeAttribute('data-reveal')
      clone.removeAttribute('data-peel')
      clone.style.opacity = '1'
      if (spec.holders) clone.querySelectorAll(spec.holders).forEach((n) => n.remove())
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
      el.style.visibility = 'hidden'
      document.body.style.overflow = 'hidden'

      const maxW = window.innerWidth * 0.82
      const maxH = window.innerHeight * 0.78
      const s = Math.min(maxW / rect.width, maxH / rect.height, 3)
      const dx = window.innerWidth / 2 - (rect.left + rect.width / 2)
      const dy = window.innerHeight / 2 - (rect.top + rect.height / 2)

      backdrop.addEventListener('click', close)
      openState = { id, el, clone, backdrop }

      if (reduced) {
        backdrop.style.opacity = '1'
        gsap.set(clone, { x: dx, y: dy, scale: s, transformOrigin: 'center center' })
        return
      }

      const tl = gsap.timeline()
      // 1) Halter lösen sich vom Kleber; Überlapp-Objekte rutschen beiseite
      if (spec.holders) {
        gsap.utils.toArray<HTMLElement>(spec.holders).forEach((h, i) => {
          tl.to(
            h,
            {
              x: i % 2 ? 70 : -60,
              y: -50,
              rotation: i % 2 ? 50 : -45,
              opacity: 0,
              duration: 0.32,
              ease: 'power2.in',
            },
            i * 0.07
          )
        })
      }
      const pushAt = spec.holders ? 0.16 : 0
      spec.pushes?.forEach((sel, i) => {
        tl.to(sel, { x: 85, y: -26, rotation: 7, duration: 0.4, ease: 'power2.out' }, pushAt + i * 0.05)
      })
      // 2) Wand tritt zurück, Objekt hebt ab zur Kamera — Trägheit pro Gewicht
      const liftAt = pushAt + 0.3
      const liftDur = 0.55 + spec.weight * 0.35
      tl.to(backdrop, { opacity: 1, duration: 0.35, ease: 'power1.in' }, liftAt - 0.12)
      tl.fromTo(
        clone,
        { x: 0, y: 0, scale: 1, filter: 'drop-shadow(0 10px 16px rgba(23,21,18,0.28))' },
        {
          x: dx,
          y: dy,
          scale: s,
          duration: liftDur,
          ease: spec.ease,
          transformOrigin: 'center center',
          filter: 'drop-shadow(0 36px 60px rgba(23,21,18,0.45))',
        },
        liftAt
      )
      // Landung: Settlement-Kippen, schwere Objekte kippen weniger
      tl.to(clone, { rotation: (1 - spec.weight) * 2.2, duration: 0.28, ease: 'power1.out' }, liftAt + liftDur)
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button')) return
      const t = target.closest?.('[data-peel]') as HTMLElement | null
      if (t) open(t, t.dataset.peel!)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement instanceof HTMLElement) {
        const t = document.activeElement.closest?.('[data-peel]') as HTMLElement | null
        if (t) {
          e.preventDefault()
          open(t, t.dataset.peel!)
        }
      }
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return null
}