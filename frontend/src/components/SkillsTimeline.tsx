'use client'

import { langColor } from '../lib/lang-colors'

interface TimelineEntry {
  year: number
  projects: number
  languages: string[]
  frameworks: string[]
  totalStars: number
  totalCodeLines?: number
  milestones: Array<{
    project: string
    stars: number
    language: string
  }>
}

interface SkillsTimelineProps {
  timeline: TimelineEntry[]
  onYearClick?: (yearData: TimelineEntry) => void
}

const ROTATIONS = ['-0.5deg', '0.6deg', '-0.7deg', '0.4deg']

export default function SkillsTimeline({ timeline, onYearClick }: SkillsTimelineProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-6 flex-wrap gap-2">
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Skills Timeline</h3>
        <span className="ff-hand" style={{ color: 'var(--desk-mu)', fontSize: '1rem' }}>
          Klick auf ein Jahr für Details
        </span>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        {timeline.map((entry, i) => (
          <button
            key={entry.year}
            onClick={() => onYearClick?.(entry)}
            className="paper text-left cursor-pointer"
            style={{
              '--rot': ROTATIONS[i % ROTATIONS.length],
              padding: '22px 26px',
              display: 'flex',
              gap: 26,
              alignItems: 'flex-start',
            } as React.CSSProperties}
          >
            <span className="flex flex-col items-center gap-1" style={{ flex: 'none' }}>
              <span className="ff-display" style={{ fontSize: '2.6rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1, transform: 'rotate(-2deg)' }}>
                {entry.year}
              </span>
              <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--paper-mu)' }}>
                {entry.projects} Projects · ★ {entry.totalStars}
              </span>
            </span>

            <span className="flex-1 min-w-0">

            <div style={{ marginTop: 14 }}>
              <span className="font-mono" style={{ fontSize: '0.64rem', letterSpacing: '0.12em', color: 'var(--paper-mu)' }}>
                LANGUAGES
              </span>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 6 }}>
                {entry.languages.map((lang) => (
                  <span
                    key={lang}
                    className="flex items-center gap-1.5 font-mono"
                    style={{ fontSize: '0.68rem', color: 'var(--paper-ink)', border: '1px solid var(--paper-bd)', borderRadius: 3, padding: '2px 8px' }}
                  >
                    <span className="lang-dot" style={{ background: langColor(lang) }} />
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {entry.frameworks.length > 0 && (
              <div style={{ marginTop: 12 }}>
                <span className="font-mono" style={{ fontSize: '0.64rem', letterSpacing: '0.12em', color: 'var(--paper-mu)' }}>
                  FRAMEWORKS
                </span>
                <div className="flex flex-wrap gap-2" style={{ marginTop: 6 }}>
                  {entry.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="font-mono"
                      style={{ fontSize: '0.68rem', color: 'var(--paper-ink)', border: '1px solid var(--paper-bd)', borderRadius: 3, padding: '2px 8px' }}
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {entry.milestones.length > 0 && (
              <div style={{ marginTop: 12, borderTop: '1px dashed var(--paper-bd)', paddingTop: 10 }}>
                {entry.milestones.slice(0, 2).map((m) => (
                  <div key={m.project} className="flex items-center justify-between gap-2" style={{ fontSize: '0.75rem', marginTop: 4 }}>
                    <span>{m.project}</span>
                    <span className="font-mono" style={{ color: 'var(--paper-mu)', fontSize: '0.66rem' }}>
                      ★ {m.stars}
                    </span>
                  </div>
                ))}
              </div>
            )}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}