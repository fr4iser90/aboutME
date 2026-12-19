import { IMG, img } from '@/lib/images'

type Service = { id: string; name: string; domain: string | null }

export default function Hero({
  user,
  services,
  aboutExcerpt,
}: {
  user: { followers: number; publicRepos: number; username: string }
  services: Service[]
  aboutExcerpt: string
}) {
  return (
    <section className="collage" id="top">
      <div className="collage-grid">
        <div className="obj badge-lanyard c-badge" data-reveal>
          <span className="strap" aria-hidden="true" />
          <span className="badge-photo">
            <img src={img(IMG.badge)} alt="" />
          </span>
          <span className="badge-name">fr4iser</span>
          <span className="badge-sub">nixos · self-hosted</span>
        </div>

        <div className="obj torn c-patch" data-reveal>
          <span className="tape t1" aria-hidden="true" />
          <span className="tape t2" aria-hidden="true" />
          <img src={img(IMG.patch[0])} alt="Hund" />
          <img src={img(IMG.patch[1])} alt="Hund" />
        </div>

        <div className="obj pass c-pass" data-reveal>
          <span className="pass-k">portfolio · design × technology</span>
          <span className="pass-sub">admit one — est. 2019 → present</span>
          <span className="barcode" aria-hidden="true" />
        </div>

        <div className="obj c-sig" data-reveal>
          <h1 className="signame">Patrick B.</h1>
          <p className="slogan">ICH BAUE, DANN DENKE ICH NACH</p>
        </div>

        <div className="obj vinylcard c-vinyl" data-reveal>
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

        <div className="obj board c-board" data-reveal>
          {IMG.board.map((p, i) => (
            <span key={p} className={`polaroid-mini pm${i}`}>
              <img src={img(p)} alt="" />
            </span>
          ))}
          <span className="board-cap hand">capture moments</span>
        </div>

        <div className="obj sticky c-sticky" data-reveal>
          {aboutExcerpt}
        </div>

        <img className="obj cutout c-cut1" src={img(IMG.cutoutJonny)} alt="" data-reveal />
        <img className="obj cutout c-cut2" src={img(IMG.cutoutMinPin)} alt="" data-reveal />
        <img className="obj cutout c-cut3" src={img(IMG.cutoutMinPin2)} alt="" data-reveal />

        <p className="obj monoline c-mono">
          ~ fr4iser — nixos, docker &amp; co. · {user.publicRepos} repos · {services.length} services · alles selbst
          gebaut
        </p>
      </div>
    </section>
  )
}