import type { ReactNode } from 'react'

interface TerminalSectionProps {
  id: string
  title: string
  kicker?: string
  note?: string
  pos?: 'left' | 'center' | 'right'
  children: ReactNode
  className?: string
}

export default function TerminalSection({
  id,
  title,
  kicker,
  note,
  pos = 'center',
  children,
  className = '',
}: TerminalSectionProps) {
  return (
    <section id={id} className={`px-6 py-16 scroll-mt-20 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {/* Titel als schräges Papier-Etikett, Position je Sektion varied */}
        <div
          className={`mb-10 flex ${
            pos === 'center' ? 'justify-center' : pos === 'right' ? 'justify-end' : ''
          }`}
        >
          <div
            className="paper"
            style={{ '--rot': '-1.6deg', padding: '10px 18px', maxWidth: '100%' } as React.CSSProperties}
          >
            {kicker && <p className="kicker">{kicker}</p>}
            <h2 className="ff-display" style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: 2, lineHeight: 1.1 }}>
              {title}
            </h2>
            {note && (
              <p className="ff-hand" style={{ color: 'var(--paper-mu)', fontSize: '0.95rem', marginTop: 4 }}>
                {note}
              </p>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}