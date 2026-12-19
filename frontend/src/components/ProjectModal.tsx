'use client'

import { useEffect } from 'react'
import type { Project } from '@/lib/schemas'

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Schließen">
          [x]
        </button>
        <h3>{project.name}</h3>
        <div className="meta">
          {project.category} · {project.language || '—'} · ★ {project.stars} · {project.status} · last push{' '}
          {(project.updatedAt || '').slice(0, 10)}
        </div>
        <p>{project.description}</p>
        <div className="tags">
          {(project.technologies.length ? project.technologies : [project.language].filter(Boolean) as string[]).map(
            (t) => (
              <span key={t}>{t}</span>
            )
          )}
        </div>
        <div className="flex gap-4">
          <a className="mlink" href={project.githubUrl} target="_blank" rel="noreferrer">
            github →
          </a>
          {project.demoUrl && (
            <a className="mlink" href={project.demoUrl} target="_blank" rel="noreferrer">
              live →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}