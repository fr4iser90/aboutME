import type { ReactNode } from 'react'

interface TerminalSectionProps {
  id: string
  title: string
  kicker?: string
  note?: string
  children: ReactNode
  className?: string
}

export default function TerminalSection({
  id,
  title,
  kicker,
  note,
  children,
  className = '',
}: TerminalSectionProps) {
  return (
    <section id={id} className={`px-6 py-16 scroll-mt-20 ${className}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          {kicker && <p className="kicker mb-2">{kicker}</p>}
          <h2 className="ff-display" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.15 }}>
            {title}
          </h2>
          {note && (
            <p className="ff-hand" style={{ color: 'var(--desk-mu)', fontSize: '1.05rem', marginTop: 6 }}>
              {note}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}