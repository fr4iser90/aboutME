import { STATIC_IMG, img } from '@/lib/images'

const DEFAULT_QUOTE = '„Ich baue nicht für demos. Ich baue, weil ich es selbst nutze.“'
const DEFAULT_INTRO =
  'Homelab auf NixOS, Container auf meinem Server zuhause, Code auf GitHub — der Stack ist klein, aber komplett selbst getragen.'

export default function About({
  content,
  author,
  quote,
  intro,
}: {
  content: string | undefined
  author: string
  quote?: string
  intro?: string
}) {
  const excerpt = content ? content.split(/\n## /)[0].replace(/^#\s+.*\n/, '') : undefined
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div data-reveal>
            <p className="kicker">
              <b>05</b> — über mich
            </p>
            <h2 className="disp about-quote">{quote || DEFAULT_QUOTE}</h2>
            <div className="about-body">
              <p>{intro || DEFAULT_INTRO}</p>
            </div>
          </div>
          <div data-reveal>
            <div className="note" data-lift="note" role="button" tabIndex={0} aria-label="Notiz abheben und vergrößern">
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
              <div className="sig">{author.toLowerCase()}</div>
            </div>
            <div className="polaroid" data-lift="polaroid" role="button" tabIndex={0} aria-label="Polaroid abheben und vergrößern">
              <span className="tp-polaroid" aria-hidden="true" />
              <img src={img(STATIC_IMG.dogs[0])} alt="" />
              <div className="cap">jonny ♥</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}