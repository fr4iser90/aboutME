'use client'

import { useState } from 'react'
import type { Project } from '@/lib/schemas'
import ProjectModal from './ProjectModal'

const SPANS = ['w8', 'w4', 'w5', 'w7', 'w6a', 'w6b', 'w8', 'w9']

export default function Works({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <section className="works" id="works">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="disp t">
            Selected <span className="accword-i">Works</span>
          </h2>
          <span className="n">01 — was ich baue</span>
        </div>
        <div className="works-grid">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className={`plate ${SPANS[i % SPANS.length]} ${
                i === 0 ? 'feature tint-a' : i === 1 ? 'tint-c' : i === 3 ? 'tint-b' : ''
              }`}
              data-reveal
            >
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.name}</h3>
              <p>{p.description || 'Kein Beschreibungstext im Repo.'}</p>
              <div className="meta">
                <span>{p.language || '—'}</span>
                <span className="st">★ {p.stars}</span>
                <span>{p.status.toUpperCase()}</span>
                <span>{p.category}</span>
              </div>
              <div className="links">
                <a className="mlink" href={p.githubUrl} target="_blank" rel="noreferrer">
                  github →
                </a>
                {p.demoUrl && (
                  <a className="mlink" href={p.demoUrl} target="_blank" rel="noreferrer">
                    live →
                  </a>
                )}
                <button className="more" onClick={() => setOpen(p)}>
                  details →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}