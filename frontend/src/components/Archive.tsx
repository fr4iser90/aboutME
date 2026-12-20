'use client'

import { useMemo, useState } from 'react'
import type { Project } from '@/lib/schemas'
import { langColor } from '@/lib/lang-colors'

export default function Archive({
  projects,
  summary,
}: {
  projects: Project[]
  summary: { own: number; active: number; archived: number; forks: number }
}) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const cats = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category))).sort()], [projects])

  const rows = useMemo(
    () =>
      projects.filter(
        (p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())
      ),
    [projects, q, cat]
  )

  return (
    <section className="arch" id="archive">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="disp t">
            Project <span className="accword">Archive</span>
          </h2>
          <span className="n">03 — {summary.own} eigene repos</span>
        </div>
        <p className="arch-sum" data-reveal>
          <b>{summary.active}</b> active · <b>{summary.archived}</b> archived · <b>{summary.forks}</b> forks ·{' '}
          sortiert nach letztem push
        </p>
        <div className="arch-controls" data-reveal>
          <input
            className="arch-search"
            placeholder="search repo…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Repos durchsuchen"
          />
          {cats.map((c) => (
            <button key={c} className={`arch-cat${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="arch-table" data-reveal>
          {rows.map((p) => (
            <a
              key={p.id}
              className="arch-row"
              href={p.githubUrl}
              target="_blank"
              rel="noreferrer"
              title={p.description}
            >
              <span className="yr">{(p.updatedAt || '').slice(0, 4) || '—'}</span>
              <span className="nm">{p.name}</span>
              <span className="lang">
                <i style={{ background: langColor(p.language) }} />
                {p.language || '—'}
              </span>
              <span className="stars">★{p.stars}</span>
              <span className={`stt ${p.status.toLowerCase()}`}>{p.status.toUpperCase()}</span>
            </a>
          ))}
          {rows.length === 0 && <p className="mono mut" style={{ padding: 20 }}>nichts gefunden — «{q}»</p>}
        </div>
      </div>
    </section>
  )
}