export default function Hero({ user }: { user: { followers: number; publicRepos: number; username: string } }) {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div data-reveal>
            <p className="kicker">
              <b>Creative Archive</b> — 2019 → 2026 · self-hosted
            </p>
            <h1 className="disp hero-name">
              Patrick
              <span className="l2 blockword">B.</span>
            </h1>
            <p className="hero-tag">homelab, code &amp; co. — alles selbst gebaut.</p>
            <div className="hero-links">
              <a className="mlink" href="#works">→ selected works</a>
              <a className="mlink" href="#archive">→ archive ({user.publicRepos})</a>
              <a className="mlink" href="#contact">→ kontakt</a>
            </div>
          </div>
          <div className="hero-strip" data-reveal>
            <span className="stamp">
              SELF·HOSTED
              <br />
              EST·2019
            </span>
            <div className="row">
              <span className="k">Repositories</span>
              <span className="v">{user.publicRepos}</span>
            </div>
            <div className="row">
              <span className="k">Followers</span>
              <span className="v">{user.followers}</span>
            </div>
            <div className="row">
              <span className="k">Live Services</span>
              <span className="v">
                5<small>on core</small>
              </span>
            </div>
            <div className="row">
              <span className="k">Betriebssystem</span>
              <span className="v">
                NixOS<small>unlisted</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <span className="inner">
          nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation ·&nbsp; nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation · nixos · docker · github · self-hosted · automation ·&nbsp;
        </span>
      </div>
    </section>
  )
}