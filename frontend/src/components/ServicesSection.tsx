interface Service {
  id: string
  name: string
  description: string
  status: 'running' | 'internal'
  url: string | null
  github: string | null
  stack: string[]
}

interface ServicesSectionProps {
  services: Service[]
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <div
      className="paper"
      style={{ '--rot': '0.4deg', padding: '8px 28px', maxWidth: 880, margin: '0 auto' } as React.CSSProperties}
    >
      {services.map((service, i) => (
        <div key={service.id} className="ledger-row">
          <span className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--paper-mu)', flex: 'none' }}>
            № {String(i + 1).padStart(3, '0')}
          </span>

          <span className="flex-1 min-w-0">
            <span className="flex items-baseline gap-3 flex-wrap">
              <span className="ff-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                {service.name}
              </span>
              {service.url && (
                <a href={service.url} target="_blank" rel="noopener noreferrer" className="mono-link">
                  {service.url.replace('https://', '')} ↗
                </a>
              )}
              {service.github && !service.url && (
                <a href={service.github} target="_blank" rel="noopener noreferrer" className="mono-link">
                  github ↗
                </a>
              )}
            </span>
            <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--paper-mu)', marginTop: 2 }}>
              {service.description}{' '}
              <span className="font-mono" style={{ fontSize: '0.64rem' }}>
                [{service.stack.join(' · ')}]
              </span>
            </span>
          </span>

          <span className={service.status === 'running' ? 'status-tag status-tag--ok' : 'status-tag'} style={{ flex: 'none' }}>
            {service.status === 'running' ? '[ RUNNING ]' : '[ ON CORE ]'}
          </span>
        </div>
      ))}
    </div>
  )
}