import type { Story } from '@/lib/schemas'

export default function Journal({ stories }: { stories: Story[] }) {
  return (
    <section className="journal" id="journal">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2 className="disp t">
            Journal <span className="accword">&amp; notizen</span>
          </h2>
          <span className="n">06 — aus dem archiv geschrieben</span>
        </div>
        <div className="jlist">
          {stories.map((s) => (
            <a className="jrow" href={`/journal/${s.slug}`} key={s.slug} data-reveal>
              <span className="jd">{s.date}</span>
              <span className="jt">
                {s.title}
                <small>{s.excerpt}</small>
              </span>
              <span className="jl">lesen →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}