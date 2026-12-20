import { IMG, img } from '@/lib/images'

type Service = { id: string; name: string; domain: string | null }

export default function Hero({
  user,
  services,
  aboutExcerpt,
}: {
  user: {
    followers: number
    publicRepos: number
    username: string
    name?: string
    slogan?: string
    tagline?: string
    handle?: string
  }
  services: Service[]
  aboutExcerpt: string
}) {
  return (
    <section className="collage" id="top">
      <div className="collage-grid">
        <div
          className="obj badge-lanyard c-badge"
          data-reveal
          data-peel="badge"
          role="button"
          tabIndex={0}
          aria-label="Badge abheben und vergrößern"
        >
          <span className="strap" aria-hidden="true" />
          <span className="badge-photo">
            <img src={img(IMG.badge)} alt="" />
          </span>
          <span className="badge-name">{user.handle || user.username}</span>
          <span className="badge-sub">{user.tagline}</span>
        </div>

        <div
          className="obj torn c-patch"
          data-reveal
          data-peel="patch"
          role="button"
          tabIndex={0}
          aria-label="Fotopatch abheben und vergrößern"
        >
          <span className="tape t1 tp-clear" aria-hidden="true" />
          <span className="tape t2" aria-hidden="true" />
          <img src={img(IMG.patch[0])} alt="" />
          <img src={img(IMG.patch[1])} alt="" />
        </div>

        <div
          className="obj pass c-pass"
          data-reveal
          data-peel="pass"
          role="button"
          tabIndex={0}
          aria-label="Boarding-Pass abheben und vergrößern"
        >
          <span className="pass-k">portfolio · design × technology</span>
          <span className="pass-sub">admit one — est. 2019 → present</span>
          <span className="pass-stamp" aria-hidden="true">alles selbst gebaut</span>
          <span className="pass-hand hand">kein cloud-abo — nur zeit.</span>
        </div>

        <div className="obj c-sig" data-reveal>
          <h1 className="signame">{user.name}</h1>
          {user.slogan && <p className="slogan">{user.slogan}</p>}
        </div>

        <div
          className="obj vinylcard c-vinyl"
          data-reveal
          data-peel="vinyl"
          role="button"
          tabIndex={0}
          aria-label="Vinyl-Karte abheben und vergrößern"
        >
          <span className="vinyl" aria-hidden="true" />
          <span className="vc-k">playlist / now shipping</span>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                {s.name}
                {s.domain ? ` · ${s.domain}` : ''}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="obj board c-board"
          data-reveal
          data-peel="board"
          role="button"
          tabIndex={0}
          aria-label="Hunde-Board abheben und vergrößern"
        >
          <span className="board-tape" aria-hidden="true" />
          {IMG.dogs.map((p, i) => (
            <span key={p} className={`polaroid-mini pm${i}`}>
              <img src={img(p)} alt="" />
            </span>
          ))}
          <span className="board-cap hand">jonny · kira · mimi &amp; shiro</span>
        </div>

        <div
          className="obj sticky c-sticky"
          data-reveal
          data-peel="sticky"
          role="button"
          tabIndex={0}
          aria-label="Notizzettel abheben und vergrößern"
        >
          <span className="tape tp-sticky" aria-hidden="true" />
          {aboutExcerpt}
        </div>

        <div
          className="obj fishstrip c-fish"
          data-reveal
          data-peel="fish"
          role="button"
          tabIndex={0}
          aria-label="Angeln-Strip abheben und vergrößern"
        >
          <span className="tape t1 tp-kraft" aria-hidden="true" />
          {IMG.fishing.map((p, i) => (
            <span key={p} className={`fish-mini f${i}`}>
              <img src={img(p)} alt="" />
            </span>
          ))}
          <span className="fish-cap hand">hobby angeln</span>
        </div>

        <img
          className="obj cutout c-cut1"
          src={img(IMG.cutout1)}
          alt=""
          data-reveal
          data-peel="cut1"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />
        <img
          className="obj cutout c-cut2"
          src={img(IMG.cutout2)}
          alt=""
          data-reveal
          data-peel="cut2"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />
        <img
          className="obj cutout c-cut3"
          src={img(IMG.cutout3)}
          alt=""
          data-reveal
          data-peel="cut3"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />

        <p className="obj monoline c-mono">
          ~ {user.handle || user.username} — {user.tagline} · {user.publicRepos} repos · {services.length} services
        </p>
      </div>
    </section>
  )
}