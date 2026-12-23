import type { CSSProperties } from 'react'
import { STATIC_IMG, IMG, img } from '@/lib/images'
import { NotebookSeq } from '@/components/desk/NotebookSeq'
import { byId } from '@/lib/desk-scene'
import { SkillsDataSchema } from '@/lib/schemas'
import skillsJson from '../../../public/data/skills.json'
import type { DeskContent } from '@/lib/desk-content'

/* R18: die Skills stehen als Handschrift-Zeilen auf dem linierten Block des
   aufgeschlagenen Buchs — das Buch selbst ist der Inhalt (Owner-Entscheid),
   kein separates Sheet-Panel. Reihenfolge = Lesefluss auf der Seite. */
const NB_SKILLS = SkillsDataSchema.parse(skillsJson)
const NB_LINE_NAMES = [
  'TypeScript',
  'Python',
  'JavaScript',
  'Shell',
  'NixOS',
  'Docker',
  'Git',
  'Next.js',
  'Vue',
]
const NB_SKILL_LINES = NB_LINE_NAMES.map((name) => {
  const all = [...NB_SKILLS.languages, ...NB_SKILLS.tools, ...NB_SKILLS.frameworks]
  return all.find((s) => s.name === name)!
})

/* Desk-Objekt-Bibliothek (R2, §9.4): die Material-Klassen und Inhalte der
   Objekte, isoliert konsumierbar — vom Hero (Gesamtkomposition) und vom
   Desk-Sheet (Einzel-Schau). Geometrie/Rolle/Tucks bleiben in desk-scene.ts. */

/* Inline-Geometrie aus der Scene; Rotation läuft als --rot-Variable in CSS
   (GSAP-clearProps räumt transform, die Variable überlebt das Settle-Intro).
   R9: Größe ist physikalisch — ow/oh in CM mal --cm der Bühne (1 cm =
   Stage-Breite / desk.widthCm), Proportionen bleiben auf allen Viewports echt. */
const pos = (id: string): CSSProperties => {
  const o = byId[id]
  return {
    left: `${o.left}%`,
    top: `${o.top}%`,
    width: `calc(${o.ow} * var(--cm, 9.6px))`,
    ...(o.oh !== undefined ? { height: `calc(${o.oh} * var(--cm, 9.6px))` } : {}),
    zIndex: o.z,
    '--rot': `${o.rot ?? 0}deg`,
  } as CSSProperties
}

type Props = { id: string; content: DeskContent; preview?: boolean }

/* preview: Desk-Sheet-Roster — Objekt bleibt klickbar (Lift-Preview), aber
   der LiftManager lässt Backdrop und Okklusions-Plate weg */
const lift = (id: string, preview?: boolean) =>
  preview
    ? { 'data-lift': id, 'data-lift-preview': '' }
    : { 'data-lift': id, 'data-reveal': '' }

export function DeskObjectView({ id, content, preview }: Props) {
  const { user, services, aboutExcerpt, worksCount, quote } = content
  switch (id) {
    /* H1 — Brief/Airmail: About */
    case 'letter':
      return (
        <div
          className="obj letter c-letter"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Brief öffnen: About"
        >
          <span className="washi w-letter" aria-hidden="true" />
          <h1 className="signame">{user.name}</h1>
          {user.slogan && <p className="slogan">{user.slogan}</p>}
          <p className="letter-ex">{aboutExcerpt}</p>
        </div>
      )

    /* H1 — Works-Stack: verstreute Drucke, oberste Karte öffnet den Ordner */
    case 'works':
      return (
        <div
          className="obj works c-works"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Works-Ordner öffnen"
        >
          <span className="works-under wu1">
            <img src={img(STATIC_IMG.patch[0])} alt="" />
          </span>
          <span className="works-under wu2">
            <img src={img(STATIC_IMG.fishing[0])} alt="" />
          </span>
          <span className="works-top">
            <span className="works-k">selected works</span>
            <span className="works-sub">
              {worksCount} projekte · seit 2019
            </span>
            <span className="pass-stamp">alles selbst gebaut</span>
          </span>
        </div>
      )

    /* H1 — Notebook/Sketchbook: Skills stehen auf den Buch-Seiten (R18) */
    case 'notebook':
      return (
        <div
          className="obj notebook c-notebook"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-expanded="false"
          aria-label="Notizbuch öffnen: Skills stehen auf den Seiten"
        >
          <NotebookSeq />
          <ul className="nb-skills" aria-label="Skills">
            {NB_SKILL_LINES.map((s) => (
              <li key={s.name}>
                <span className="nb-sk-name">{s.name}</span>
                <span className="nb-sk-lvl">{s.level}</span>
              </li>
            ))}
          </ul>
        </div>
      )

    /* H2 — Badge (Strap bleibt an der Wand) */
    case 'badge':
      return (
        <div
          className="obj badge-lanyard c-badge"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Badge abheben und vergrößern"
        >
          <span className="strap" aria-hidden="true" />
          <span className="badge-photo">
            <img src={img(STATIC_IMG.badge)} alt="" />
          </span>
          <span className="badge-name">{user.handle || user.username}</span>
          <span className="badge-sub">{user.tagline}</span>
        </div>
      )

    /* H2 — Foto-Strip: die Hunde */
    case 'strip':
      return (
        <div
          className="obj photostrip c-strip"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Foto-Strip abheben: Hunde"
        >
          <span className="washi w-strip" aria-hidden="true" />
          {STATIC_IMG.dogs.slice(0, 3).map((p, i) => (
            <span key={p} className={`polaroid-mini pm${i}`}>
              <img src={img(p)} alt="" />
            </span>
          ))}
          <span className="strip-cap hand">jonny · kira · mimi &amp; shiro</span>
        </div>
      )

    /* H2 — Vinyl-Sleeve: Services als Tracks */
    case 'vinyl':
      return (
        <div
          className="obj vinylcard c-vinyl"
          style={pos(id)}
          {...lift(id, preview)}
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
      )

    /* H2 — Archivmappe */
    case 'archive':
      return (
        <div
          className="obj folder c-archive"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Archivmappe öffnen"
        >
          {/* R12: Mappen-Struktur als Foto-Cutout. R15: wie das Notizbuch mit
              Scharnier-Öffnung — ruhen schräg (Clip + Reiter im Bild), beim
              Öffnen schwingt der flache Deckel links auf; innere Dokumente +
              Reiter liegen darunter. Klick + a11y über Container-aria-label. */}
          <span className="nb-layer nb-interior" aria-hidden="true">
            <img src={img(STATIC_IMG.deskMappeInner)} alt="" draggable={false} />
          </span>
          <span className="nb-layer nb-cover" aria-hidden="true">
            <img src={img(STATIC_IMG.deskMappeCover)} alt="" draggable={false} />
          </span>
          <img
            className="folder-photo"
            src={img(STATIC_IMG.deskMappe)}
            alt=""
            draggable={false}
          />
        </div>
      )

    /* H2 — Kontakt-Tag */
    case 'tag':
      return (
        <div
          className="obj tag c-tag"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Kontakt-Tag öffnen"
        >
          <span className="tag-string" aria-hidden="true" />
          <span className="tag-hand hand">schreib mir →</span>
          <span className="tag-mail">{user.handle || user.username}</span>
        </div>
      )

    /* H2 — Laptop: das Terminal lebt auf dem Schirm, nicht als loser Druck */
    case 'laptop':
      return (
        <div
          className="obj laptop c-laptop"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Laptop: Terminal-Schirm"
        >
          {/* R7: der echte Laptop als Foto-Cutout (Manifest-Asset); die
              Terminal-Zeile liegt als Phosphor-Overlay auf dem Foto-Schirm,
              leicht verzerrt wie der Deckel — der Klick öffnet das Sheet */}
          <img
            className="lp-photo"
            src={img(IMG['img_20261221_203521665-cutout'] as string)}
            alt=""
            draggable={false}
          />
          <span className="lp-screen">
            <p className="monoline">
              ~ {user.handle || user.username} — {user.tagline} · {user.publicRepos} repos ·{' '}
              {services.length} services
              <span className="term-caret" aria-hidden="true" />
            </p>
            <span className="term-dots" aria-hidden="true">
              ···
            </span>
          </span>
        </div>
      )

    /* H2 — Briefumschlag: Antwort-Umschlag liegt halb tucked zwischen Stapeln.
       R14: physisches Öffnen — Klappe schwingt oben auf (Scharnier = Oberkante),
       der Brief gleitet heraus; erst danach klappt das Sheet-Panel auf
       (Kurz-Öffner → Panel). Geschichtet: Brief (innen) → Front (Marke/Text) →
       Klappe (oben, rotateX). */
    case 'envelope':
      return (
        <div
          className="obj envelope c-envelope"
          style={pos(id)}
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Briefumschlag öffnen: Notizen"
        >
          <span className="env-letter" aria-hidden="true" />
          <span className="env-front">
            <span className="env-stamp" aria-hidden="true" />
            <span className="env-mark" aria-hidden="true">
              21.12.
            </span>
            <span className="env-hand hand">für dich —</span>
            <span className="env-sub">journal · notizen</span>
          </span>
          <span className="env-flap" aria-hidden="true" />
        </div>
      )

    /* Personalia — die Hunde als Cutouts, halb im Stapel tucked */
    case 'cut1':
    case 'cut2':
    case 'cut3': {
      const src = id === 'cut1' ? STATIC_IMG.cutout1 : id === 'cut2' ? STATIC_IMG.cutout2 : STATIC_IMG.cutout3
      return (
        <img
          className={`obj cutout c-${id}`}
          style={pos(id)}
          src={img(src)}
          alt=""
          {...lift(id, preview)}
          role="button"
          tabIndex={0}
          aria-label="Cutout abheben und vergrößern"
        />
      )
    }

    /* Deko — bewusst nicht interaktiv, benutzt-Spuren des Tisches */
    case 'ring':
      return (
        <img
          className="obj ring-photo"
          style={pos(id)}
          src={img(STATIC_IMG.deskRing)}
          alt=""
          draggable={false}
          data-obj={id}
          aria-hidden="true"
        />
      )
    case 'pencil':
      return <span className="obj d-pencil" style={pos(id)} data-obj={id} aria-hidden="true" />
    case 'taperoll':
      return <span className="obj d-taperoll" style={pos(id)} data-obj={id} aria-hidden="true" />
    case 'clips':
      return (
        <span className="obj d-clips" style={pos(id)} data-obj={id} aria-hidden="true">
          <i />
          <i />
        </span>
      )
    case 'motto':
      return (
        <span className="obj sticky d-motto" style={pos(id)} data-obj={id} aria-hidden="true">
          {quote || 'zeit ist mir mehr wert als geld'}
        </span>
      )
    case 'napkin':
      return <span className="obj d-napkin" style={pos(id)} data-obj={id} aria-hidden="true" />

    default:
      return null
  }
}