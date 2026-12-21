import { SCENE } from '@/lib/desk-scene'
import { DeskObjectView } from '@/components/desk/objects'
import type { DeskContent, DeskUser, Service } from '@/lib/desk-content'

/* V5 "One Desk" — die Hero-Zone ist eine kuratierte Desk-Komposition.
   Geometrie/Rolle/Tucks kommen aus desk-scene.ts (einzige Quelle, §9),
   die Objekt-Materialien aus desk/objects.tsx (geteilt mit dem Desk-Sheet,
   §9.4); dieses File trägt nur die Kompositions-Reihenfolge (= SCENE). */

export default function Hero({
  user,
  services,
  aboutExcerpt,
  worksCount,
  quote,
}: {
  user: DeskUser
  services: Service[]
  aboutExcerpt: string
  worksCount: number
  quote?: string
}) {
  const content: DeskContent = { user, services, aboutExcerpt, worksCount, quote }
  return (
    <section className="collage desk" id="top">
      <div className="desk-stage">
        {SCENE.map((o) => (
          <DeskObjectView key={o.id} id={o.id} content={content} />
        ))}
      </div>
    </section>
  )
}