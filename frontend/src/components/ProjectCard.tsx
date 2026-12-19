import { langColor } from '../lib/lang-colors'

interface Project {
  id: number
  name: string
  description: string
  githubUrl: string
  language: string
  stars: number
  topics: string[]
  featured: boolean
  category: string
  technologies: string[]
  demoUrl?: string
  difficulty: string
  status: string
  tags: string[]
  longDescription?: string
  screenshots?: string[]
}

interface ProjectCardProps {
  project: Project
  index: number
  onDetailsClick?: (project: Project) => void
}

// Wechselnde Formate: tape-Karte, Ticket, plain — pro Karte nur eins.
const VARIANTS = [
  { cls: 'taped', rot: '-1deg', dashed: false },
  { cls: 'ticket', rot: '0.8deg', dashed: true },
  { cls: '', rot: '-0.6deg', dashed: false },
]

export default function ProjectCard({ project, index, onDetailsClick }: ProjectCardProps) {
  const v = VARIANTS[index % VARIANTS.length]
  const hasDescription =
    project.description &&
    project.description.trim() &&
    project.description !== 'No description available'

  return (
    <div
      className={`paper ${v.cls}`}
      style={{ '--rot': v.rot, padding: '18px 20px' } as React.CSSProperties}
    >
      <div className="flex items-center justify-between gap-2 font-mono" style={{ fontSize: '0.66rem', color: 'var(--paper-mu)' }}>
        <span>№ {String(index + 1).padStart(3, '0')}</span>
        <span className="flex items-center gap-2">
          {project.language && (
            <span className="flex items-center gap-1.5">
              <span className="lang-dot" style={{ background: langColor(project.language) }} />
              {project.language}
            </span>
          )}
          {typeof project.stars === 'number' && project.stars > 0 && <span>★ {project.stars}</span>}
        </span>
      </div>

      <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginTop: 8 }}>{project.name}</h3>

      {hasDescription ? (
        <p className="line-clamp-3" style={{ fontSize: '0.8rem', color: 'var(--paper-mu)', marginTop: 6, lineHeight: 1.55 }}>
          {project.description.trim()}
        </p>
      ) : (
        <p style={{ fontSize: '0.8rem', color: 'var(--paper-mu)', marginTop: 6 }}>
          {project.technologies?.length ? `Built with ${project.technologies.slice(0, 3).join(', ')}.` : 'Personal project.'}
        </p>
      )}

      <div
        className="flex gap-2 mt-4 flex-wrap"
        style={v.dashed ? { borderTop: '1px dashed var(--paper-bd)', paddingTop: 12 } : undefined}
      >
        {onDetailsClick && (
          <button onClick={() => onDetailsClick(project)} className="btn btn--ink btn--sm">
            Details
          </button>
        )}
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn--stamp btn--sm">
          Code
        </a>
      </div>
    </div>
  )
}