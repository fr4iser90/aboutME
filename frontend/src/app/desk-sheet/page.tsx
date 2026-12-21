import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SCENE } from '@/lib/desk-scene'
import { aboutExcerptOf, activeWorks } from '@/lib/desk-content'
import DeskRoster from '@/components/desk/DeskRoster'
import userJson from '../../../public/data/user.json'
import projectsJson from '../../../public/data/projects.json'
import servicesJson from '../../../public/data/services.json'
import { UserSchema, ProjectsFileSchema, ServicesFileSchema } from '@/lib/schemas'

/* Dev-Inspektor (R2, DESIGN-CONCEPT §9.4): hinter ENABLE_DESK_SHEET — Server-
   Laufzeit-Env (force-dynamic), Umschalten ohne Rebuild:
   ENABLE_DESK_SHEET=1 docker compose up -d portfolio */

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Desk-Sheet (Dev) — Creative Archive',
  robots: { index: false, follow: false },
}

const on = (v: string | undefined) => v === '1' || v === 'true'

export default function DeskSheetPage() {
  if (!on(process.env.ENABLE_DESK_SHEET)) notFound()

  const user = UserSchema.parse(userJson)
  const services = ServicesFileSchema.parse(servicesJson).services
  const works = activeWorks(ProjectsFileSchema.parse(projectsJson))
  const content = {
    user,
    services,
    aboutExcerpt: aboutExcerptOf(user),
    worksCount: works.length,
    quote: user.quote,
  }

  const cols = [
    'id',
    'role',
    'z',
    'rot',
    'left',
    'top',
    'width',
    'height/minH',
    'holders',
    'weight',
    'ease',
    'tucks',
    'identity',
  ]

  return (
    <main className="ds-page">
      <header className="ds-head">
        <h1>Desk-Sheet</h1>
        <p>
          Dev-Inspektor (R2, DESIGN-CONCEPT §9.4): jedes Desk-Objekt isoliert in
          Original-Material + Spec-Tabelle aus <code>desk-scene.ts</code>. Klick auf ein
          Objekt löst die Lift-Preview ohne Backdrop aus.{' '}
          <a href="/">← zurück zum Desk</a>
        </p>
      </header>

      <DeskRoster content={content} />

      <section className="ds-specs">
        <h2>Spec-Tabelle</h2>
        <div className="ds-spec-scroll">
          <table className="ds-spec-table">
            <thead>
              <tr>
                {cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SCENE.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.role}</td>
                  <td>{o.geom.z}</td>
                  <td>{o.geom.rot ?? 0}</td>
                  <td>{o.geom.left}</td>
                  <td>{o.geom.top}</td>
                  <td>{o.geom.width}</td>
                  <td>{o.geom.height ?? (o.geom.minHeight ? `min ${o.geom.minHeight}` : 'auto')}</td>
                  <td>{o.motion?.holders ?? '—'}</td>
                  <td>{o.motion?.weight ?? '—'}</td>
                  <td>{o.motion?.ease ?? '—'}</td>
                  <td>{o.tucks?.join(', ') ?? '—'}</td>
                  <td>{o.identity ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}