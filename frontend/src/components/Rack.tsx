import type { Service } from '@/lib/schemas'

const STATUS_LABEL: Record<string, string> = {
  running: 'ONLINE',
  internal: 'INTERN',
  stopped: 'OFFLINE',
}

export default function Rack({ services, updated }: { services: Service[]; updated: string }) {
  return (
    <section className="racksec" id="rack">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="disp t">
            Was ich <span className="accword">betreibe</span>
          </h2>
          <span className="n">02 — live auf meinem Server</span>
        </div>
        <div className="rack" data-reveal>
          <div className="rack-bar">
            <span>
              <span className="dot" />
              homelab:/opt — docker ps
            </span>
            <span>status: {updated}</span>
          </div>
          {services.map((s) => (
            <div className="rack-row" key={s.id} data-reveal>
              <span className="screw" />
              <span className={`led ${s.status}`} />
              <span className="nm">
                {s.name}
                <small>{s.description}</small>
              </span>
              <span className="rt">
                {s.domain && (
                  <a className="mlink" href={`https://${s.domain}`} target="_blank" rel="noreferrer">
                    {s.domain} →
                  </a>
                )}{' '}
                {STATUS_LABEL[s.status] || s.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}