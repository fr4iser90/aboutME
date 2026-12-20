export default function Contact({ github, author }: { github: string; author: string }) {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <p className="kicker" data-reveal>
          <b>06</b> — kontakt
        </p>
        <h2 className="disp" style={{ fontSize: 'clamp(38px,5vw,64px)' }} data-reveal>
          Sag <span className="accword-i">hallo</span>
        </h2>
        <div className="ticket" data-reveal>
          <div className="main">
            <div className="t">Über GitHub</div>
            <p>Issues, Discussions oder ein Pull Request — dort läuft alles. Kein Formular, kein Tracking.</p>
            <a className="mlink" href={github} target="_blank" rel="noreferrer">
              {github.replace(/^https?:\/\//, '')} →
            </a>
          </div>
          <div className="stub">{author} — admit one</div>
        </div>
      </div>
    </section>
  )
}