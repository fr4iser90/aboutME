import { IMG, img } from '@/lib/images'

export default function About({ content }: { content: string | undefined }) {
  const excerpt = content ? content.split(/\n## /)[0].replace(/^#\s+.*\n/, '') : undefined
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div data-reveal>
            <p className="kicker">
              <b>05</b> — über mich
            </p>
            <h2 className="disp about-quote">
              „Ich baue nicht für demos. Ich baue, weil ich es selbst nutze.“
            </h2>
            <div className="about-body">
              <p>
                Krankenpfleger by day, Tech by night: Homelab auf NixOS, Container auf Core, Code auf GitHub —
                der Stack ist klein, aber komplett selbst getragen.
              </p>
            </div>
          </div>
          <div data-reveal>
            <div className="note">
              <h4>aus dem archiv — notiz</h4>
              {excerpt ? (
                <p>{excerpt.split('\n').filter((l) => l.trim()).slice(0, 2).join(' ')}</p>
              ) : (
                <p>Notiz folgt — content/about_ger.md.</p>
              )}
              <a className="mlink" href="/about" style={{ color: 'var(--acc)', borderColor: 'var(--acc)' }}>
                ganze notiz (de) →
              </a>{' '}
              <a className="mlink" href="/about/en">
                en →
              </a>
              <div className="sig">patrick b.</div>
            </div>
            <div className="polaroid">
              <img src={img(IMG.board[3])} alt="Hund" />
              <div className="cap">patrick &amp; co.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}