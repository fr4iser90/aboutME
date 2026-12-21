import type { CSSProperties } from 'react'
import { IMG, img } from '@/lib/images'
import { byId, type DeskObject } from '@/lib/desk-scene'

type Service = { id: string; name: string; domain: string | null }

/* V5 "One Desk" — die Hero-Zone ist eine kuratierte Desk-Komposition.
   Geometrie/Rolle/Tucks kommen aus desk-scene.ts (einzige Quelle, §9);
   dieses File trägt nur Material-Klassen und Inhalt. Halter-Trinität:
   washi / paperclip / gummiband — nie identisch gestapelt. */

/* Inline-Geometrie aus der Scene; Rotation läuft als --rot-Variable in CSS
   (GSAP-clearProps räumt transform, die Variable überlebt das Settle-Intro) */
const pos = (o: DeskObject): CSSProperties =>
  ({
    left: `${o.geom.left}%`,
    top: `${o.geom.top}%`,
    width: `${o.geom.width}%`,
    ...(o.geom.height !== undefined ? { height: `${o.geom.height}%` } : {}),
    ...(o.geom.minHeight !== undefined ? { minHeight: `${o.geom.minHeight}%` } : {}),
    zIndex: o.geom.z,
    '--rot': `${o.geom.rot ?? 0}deg`,
  }) as CSSProperties

export default function Hero({
  user,
  services,
  aboutExcerpt,
  worksCount,
  quote,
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
  worksCount: number
  quote?: string
}) {
  return (
    <section className="collage desk" id="top">
      <div className="desk-stage">
        {/* H1 — Brief/Airmail: About */}
        <div
          className="obj letter c-letter"
          style={pos(byId.letter)}
          data-reveal
          data-lift="letter"
          role="button"
          tabIndex={0}
          aria-label="Brief öffnen: About"
        >
          <span className="washi w-letter" aria-hidden="true" />
          <h1 className="signame">{user.name}</h1>
          {user.slogan && <p className="slogan">{user.slogan}</p>}
          <p className="letter-ex">{aboutExcerpt}</p>
        </div>

        {/* H1 — Works-Stack: verstreute Drucke, oberste Karte öffnet den Ordner */}
        <div
          className="obj works c-works"
          style={pos(byId.works)}
          data-reveal
          data-lift="works"
          role="button"
          tabIndex={0}
          aria-label="Works-Ordner öffnen"
        >
          <span className="works-under wu1">
            <img src={img(IMG.patch[0])} alt="" />
          </span>
          <span className="works-under wu2">
            <img src={img(IMG.fishing[0])} alt="" />
          </span>
          <span className="works-top">
            <span className="works-k">selected works</span>
            <span className="works-sub">
              {worksCount} projekte · seit 2019
            </span>
            <span className="pass-stamp">alles selbst gebaut</span>
          </span>
        </div>

        {/* H1 — Notebook/Sketchbook: Skills */}
        <div
          className="obj notebook c-notebook"
          style={pos(byId.notebook)}
          data-reveal
          data-lift="notebook"
          role="button"
          tabIndex={0}
          aria-label="Notizbuch öffnen: Skills"
        >
          <span className="nb-band" aria-hidden="true" />
          <span className="nb-label">skills · notizbuch</span>
          <span className="nb-hand hand">abgeleitet aus real use</span>
        </div>

        {/* H2 — Badge (Strap bleibt an der Wand) */}
        <div
          className="obj badge-lanyard c-badge"
          style={pos(byId.badge)}
          data-reveal
          data-lift="badge"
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

        {/* H2 — Foto-Strip: die Hunde */}
        <div
          className="obj photostrip c-strip"
          style={pos(byId.strip)}
          data-reveal
          data-lift="strip"
          role="button"
          tabIndex={0}
          aria-label="Foto-Strip abheben: Hunde"
        >
          <span className="washi w-strip" aria-hidden="true" />
          {IMG.dogs.slice(0, 3).map((p, i) => (
            <span key={p} className={`polaroid-mini pm${i}`}>
              <img src={img(p)} alt="" />
            </span>
          ))}
          <span className="strip-cap hand">jonny · kira · mimi &amp; shiro</span>
        </div>

        {/* H2 — Vinyl-Sleeve: Services als Tracks */}
        <div
          className="obj vinylcard c-vinyl"
          style={pos(byId.vinyl)}
          data-reveal
          data-lift="vinyl"
          role="button"
          tabIndex={0}
          aria-label="Vinyl abheben: Playlist"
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

        {/* H2 — Archivmappe */}
        <div
          className="obj folder c-archive"
          style={pos(byId.archive)}
          data-reveal
          data-lift="archive"
          role="button"
          tabIndex={0}
          aria-label="Archivmappe öffnen"
        >
          <span className="clip" aria-hidden="true" />
          <span className="folder-label">archiv</span>
          <span className="folder-sub">
            {user.publicRepos} repos · seit 2019
          </span>
        </div>

        {/* H2 — Kontakt-Tag */}
        <div
          className="obj tag c-tag"
          style={pos(byId.tag)}
          data-reveal
          data-lift="tag"
          role="button"
          tabIndex={0}
          aria-label="Kontakt-Tag öffnen"
        >
          <span className="tag-string" aria-hidden="true" />
          <span className="tag-hand hand">schreib mir →</span>
          <span className="tag-mail">{user.handle || user.username}</span>
        </div>

        {/* H2 — Laptop: das Terminal lebt auf dem Schirm, nicht als loser Druck */}
        <div
          className="obj laptop c-laptop"
          style={pos(byId.laptop)}
          data-reveal
          data-lift="laptop"
          role="button"
          tabIndex={0}
          aria-label="Laptop: Terminal-Schirm"
        >
          <span className="lp-lid">
            <p className="monoline">
              ~ {user.handle || user.username} — {user.tagline} · {user.publicRepos} repos ·{' '}
              {services.length} services
            </p>
            <span className="term-dots" aria-hidden="true">
              ···
            </span>
          </span>
          <span className="lp-base" aria-hidden="true" />
        </div>

        {/* H2 — Briefumschlag: Antwort-Umschlag liegt halb tucked zwischen Stapeln */}
        <div
          className="obj envelope c-envelope"
          style={pos(byId.envelope)}
          data-reveal
          data-lift="envelope"
          role="button"
          tabIndex={0}
          aria-label="Briefumschlag öffnen: Notizen"
        >
          <span className="env-stamp" aria-hidden="true" />
          <span className="env-mark" aria-hidden="true">
            21.12.
          </span>
          <span className="env-hand hand">für dich —</span>
          <span className="env-sub">journal · notizen</span>
        </div>

        {/* Personalia — die Hunde als Cutouts, halb im Stapel tucked */}
        <img
          className="obj cutout c-cut1"
          style={pos(byId.cut1)}
          src={img(IMG.cutout1)}
          alt=""
          data-reveal
          data-lift="cut1"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />
        <img
          className="obj cutout c-cut2"
          style={pos(byId.cut2)}
          src={img(IMG.cutout2)}
          alt=""
          data-reveal
          data-lift="cut2"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />
        <img
          className="obj cutout c-cut3"
          style={pos(byId.cut3)}
          src={img(IMG.cutout3)}
          alt=""
          data-reveal
          data-lift="cut3"
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />

        {/* Deko — bewusst nicht interaktiv, benutzt-Spuren des Tisches */}
        <span className="obj d-ring" style={pos(byId.ring)} aria-hidden="true" />
        <span className="obj d-pencil" style={pos(byId.pencil)} aria-hidden="true" />
        <span className="obj d-taperoll" style={pos(byId.taperoll)} aria-hidden="true" />
        <span className="obj d-clips" style={pos(byId.clips)} aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="obj sticky d-motto" style={pos(byId.motto)} aria-hidden="true">
          {quote || 'zeit ist mir mehr wert als geld'}
        </span>
        <span className="obj d-napkin" style={pos(byId.napkin)} aria-hidden="true" />
      </div>
    </section>
  )
}