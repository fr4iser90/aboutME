'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Terminal from '@/components/Terminal'
import { SHEET_TARGETS, type SheetTarget } from '@/lib/sheet-map'
import { activeWorks } from '@/lib/desk-content'
import {
  UserSchema,
  SkillsDataSchema,
  ProjectsFileSchema,
  StoriesFileSchema,
} from '@/lib/schemas'
import userJson from '../../../public/data/user.json'
import skillsJson from '../../../public/data/skills.json'
import projectsJson from '../../../public/data/projects.json'
import storiesJson from '../../../public/data/stories.json'
import hintsJson from '../../../public/data/desk-hints.json'

/* Sheet-Overlay (R4, §9.4/§10.3): Klick auf ein gemapptes Desk-Objekt öffnet
   ein Papier-Dokument per FLIP aus der Objekt-Rect — kein SaaS-Modal. Der
   Lift bleibt den übrigen Objekten vorbehalten (Zwei-Modi-Entscheidung, §7).
   Jede Öffnung markiert den Objekt-Hint als gefunden (localStorage); das
   Terminal-Kommando 'desk' listet die Sammlung (CTF-Ausbau, §10.3). */

const HINTS = hintsJson as Record<string, string>
const FOUND_KEY = 'desk-hints-found'
const TOTAL_HINTS = Object.keys(HINTS).length

const user = UserSchema.parse(userJson)
const skills = SkillsDataSchema.parse(skillsJson)
const projects = ProjectsFileSchema.parse(projectsJson)
const stories = StoriesFileSchema.parse(storiesJson).stories

const foundList = (): string[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(FOUND_KEY) ?? '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

type Open = { id: string; rect: DOMRect; trigger: HTMLElement }

function Body({ target }: { target: SheetTarget }) {
  switch (target) {
    case 'about': {
      const text = user.aboutMe?.content ?? user.intro ?? ''
      /* Minimal-Inliner: **fett** und Überschriften/#-Listen als Papier-
        zeilen — kein Markdown-Paket, die aboutMe ist kein Artikel */
      const inline = (s: string) =>
        s
          .split(/\*\*(.+?)\*\*/g)
          .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
      return (
        <>
          <h2>Über mich</h2>
          {text
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line, i) => {
              if (line.startsWith('### ')) return <h3 key={i}>{inline(line.slice(4))}</h3>
              if (line.startsWith('## ')) return <h3 key={i}>{inline(line.slice(3))}</h3>
              if (line.startsWith('# ')) return <h3 key={i}>{inline(line.slice(2))}</h3>
              if (line.startsWith('- '))
                return (
                  <p className="sheet-li" key={i}>
                    – {inline(line.slice(2))}
                  </p>
                )
              return <p key={i}>{inline(line)}</p>
            })}
        </>
      )
    }
    case 'skills': {
      const groups: Array<[string, typeof skills.languages]> = [
        ['Sprachen', skills.languages],
        ['Frameworks', skills.frameworks],
        ['Tools', skills.tools],
      ]
      return (
        <>
          <h2>Skills · Notizbuch</h2>
          {groups.map(([label, rows]) => (
            <div key={label}>
              <h3>{label}</h3>
              {rows.map((r) => (
                <div className="sheet-row" key={r.name}>
                  <span>{r.name}</span>
                  <span>
                    {r.level} · {r.count}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </>
      )
    }
    case 'archive':
      return (
        <>
          <h2>Archiv · {user.publicRepos} Repos</h2>
          {projects.projects.map((p) => (
            <div className="sheet-row" key={p.id}>
              <a href={p.githubUrl} target="_blank" rel="noreferrer">
                {p.name}
              </a>
              <span>
                {p.status} · {p.createdAt.slice(0, 4)}
              </span>
            </div>
          ))}
        </>
      )
    case 'contact':
      return (
        <>
          <h2>Kontakt</h2>
          <p>{user.handle || user.username}</p>
          {Object.entries(user.socialLinks ?? {}).map(([key, url]) =>
            url ? (
              <div className="sheet-row" key={key}>
                <a href={url} target="_blank" rel="noreferrer">
                  {key}
                </a>
                <span>{url}</span>
              </div>
            ) : null
          )}
        </>
      )
    case 'journal':
      return (
        <>
          <h2>Journal · Notizen</h2>
          {stories.map((s) => (
            <div className="sheet-row" key={s.slug}>
              <span>
                {s.title} · {s.date}
              </span>
              <span>{s.category}</span>
            </div>
          ))}
          <p>
            <a href="/journal">Zum vollständigen Journal →</a>
          </p>
        </>
      )
    case 'works':
      return (
        <>
          <h2>Selected Works</h2>
          {activeWorks(projects).map((p) => (
            <div className="sheet-row" key={p.id}>
              <a href={p.demoUrl ?? p.githubUrl} target="_blank" rel="noreferrer">
                {p.name}
              </a>
              <span>{p.status}</span>
            </div>
          ))}
        </>
      )
    case 'terminal':
      return (
        <Terminal
          userData={{ name: user.name, username: user.username }}
          isOpen
          onClose={() => window.dispatchEvent(new CustomEvent('desk:sheet-close'))}
        />
      )
  }
}

export default function SheetLayer() {
  const [open, setOpen] = useState<Open | null>(null)
  const [found, setFound] = useState(0)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent).detail as { id: string; el: HTMLElement }
      if (!detail || !(detail.id in SHEET_TARGETS)) return
      const foundNow = foundList()
      if (!foundNow.includes(detail.id)) {
        localStorage.setItem(FOUND_KEY, JSON.stringify([...foundNow, detail.id]))
      }
      setFound(foundList().length)
      setOpen({ id: detail.id, rect: detail.el.getBoundingClientRect(), trigger: detail.el })
    }
    const onClose = () => setOpen(null)
    window.addEventListener('desk:sheet-open', onOpen)
    window.addEventListener('desk:sheet-close', onClose)
    return () => {
      window.removeEventListener('desk:sheet-open', onOpen)
      window.removeEventListener('desk:sheet-close', onClose)
    }
  }, [])

  const close = () => {
    open?.trigger.focus?.()
    /* R14: LiftManager hört auf desk:sheet-close und fährt ein ggf. geöffnetes
       Objekt (Klappe zu, Brief rein) wieder ein. Terminal schließt bereits über
       dasselbe Event; hier auch für Backdrop/Esc/× sicherstellen. */
    window.dispatchEvent(new CustomEvent('desk:sheet-close'))
    setOpen(null)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // FLIP: Panel startet in der Objekt-Rect und wächst in die Mitte
  useLayoutEffect(() => {
    if (!open || !panelRef.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const t = panelRef.current.getBoundingClientRect()
    if (!t.width || !t.height) return
    gsap.fromTo(
      panelRef.current,
      {
        x: open.rect.left - t.left,
        y: open.rect.top - t.top,
        scaleX: open.rect.width / t.width,
        scaleY: open.rect.height / t.height,
      },
      { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.45, ease: 'power3.out', transformOrigin: 'top left' }
    )
  }, [open])

  if (!open) return null

  return (
    <div className="sheet-wrap" role="dialog" aria-modal="true" aria-label={`Desk-Objekt ${open.id}`}>
      <div className="sheet-backdrop" onClick={close} />
      <div className="sheet-paper" ref={panelRef}>
        <button type="button" className="sheet-close" onClick={close} aria-label="Schließen">
          ×
        </button>
        <div className="sheet-body">
          <Body target={SHEET_TARGETS[open.id]} />
        </div>
        <footer className="sheet-hint">
          {HINTS[open.id] && <span>Terminal-Hint: {HINTS[open.id]}</span>}
          <span className="sheet-found">
            Hinweise gefunden: {found}/{TOTAL_HINTS} · im Terminal: desk
          </span>
        </footer>
      </div>
    </div>
  )
}