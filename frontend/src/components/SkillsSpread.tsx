import type { SkillsData, TimelineEntry } from '@/lib/schemas'

export default function SkillsSpread({ skills, timeline }: { skills: SkillsData; timeline: TimelineEntry[] }) {
  const langs = skills.languages.slice(0, 8)
  return (
    <section className="spread" id="skills">
      <div className="wrap">
        <div className="spread-grid">
          <div data-reveal>
            <p className="kicker">
              <b>04</b> — werkzeug & sprachen
            </p>
            <h2 className="disp" style={{ fontSize: 'clamp(34px,4.4vw,58px)' }}>
              Skills, <span className="accword-i">gemessen</span>
            </h2>
            <div className="tapes">
              {langs.map((l) => (
                <span className="tape" key={l.name}>
                  {l.name}
                  <span className="lv">
                    {l.level} · {l.count} repo{l.count === 1 ? '' : 's'}
                  </span>
                </span>
              ))}
              {skills.tools.map((t) => (
                <span className="tape acc" key={t.name}>
                  {t.name}
                  <span className="lv">{t.level}</span>
                </span>
              ))}
            </div>
            <p className="spread-note">
              <b>Note:</b> The above skills are based on my GitHub repositories and contributions. The languages and tools are ranked by the number of repositories I have worked on, as well as my proficiency level in each.
            </p>
          </div>
          <div className="film" data-reveal>
            {timeline
              .slice()
              .reverse()
              .map((t) => (
                <div key={t.year}>
                  <div className="yr">{t.year}</div>
                  <div className="ln">
                    {t.projects} projects · ★{t.totalStars} · {t.languages.slice(0, 3).join(', ')}
                  </div>
                  <ul>
                    {t.milestones.map((m) => (
                      <li key={m.project}>
                        <b>{m.project}</b>
                        {m.stars > 0 ? ` · ★${m.stars}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}