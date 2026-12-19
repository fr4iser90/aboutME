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

const ROTATIONS = ['-0.8deg', '0.7deg', '-0.5deg', '0.9deg', '-0.7deg']

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
      {services.map((service, i) => (
        <div
          key={service.id}
          className="paper"
          style={{ '--rot': ROTATIONS[i % ROTATIONS.length], padding: '18px 20px' } as React.CSSProperties}
        >
          <div className="flex items-center justify-between gap-2 font-mono" style={{ fontSize: '0.66rem', color: 'var(--paper-mu)' }}>
            <span>№ {String(i + 1).padStart(3, '0')}</span>
            <span className={service.status === 'running' ? 'status-tag status-tag--ok' : 'status-tag'}>
              {service.status === 'running' ? '[ RUNNING ]' : '[ ON CORE ]'}
            </span>
          </div>

          <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginTop: 8 }}>{service.name}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--paper-mu)', marginTop: 6, lineHeight: 1.55 }}>
            {service.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-3">
            {service.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono"
                style={{ fontSize: '0.64rem', color: 'var(--paper-mu)', border: '1px solid var(--paper-bd)', borderRadius: 3, padding: '2px 7px' }}
              >
                {tech}
              </span>
            ))}
          </div>

          {(service.url || service.github) && (
            <div className="flex gap-4 mt-3 flex-wrap">
              {service.url && (
                <a href={service.url} target="_blank" rel="noopener noreferrer" className="mono-link">
                  {service.url.replace('https://', '')} ↗
                </a>
              )}
              {service.github && (
                <a href={service.github} target="_blank" rel="noopener noreferrer" className="mono-link">
                  github ↗
                </a>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}