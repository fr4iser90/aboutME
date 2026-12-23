// Collage-Slots. Quellen: content/data/ (gitignored, privat, mit Unterordnern
// pro Thema); Web-Kopien erzeugt scripts/data-generation/sync-images.js
// (rekursiv, flach) → public/images/.
// Wer tauschen will: hier den Dateinamen ändern, `pnpm generate`, Build, fertig.
// Die Demo-Persona liefert Platzhalter unter denselben Namen (example/data/images).
import photoManifest from './photo-manifest.json'

export const STATIC_IMG = {
  // Lanyard-Badge: Porträt
  badge: 'me.png',
  // zerrissenes Papier-Patch (zwei Fotos, wie Referenz)
  patch: ['patch-1.jpg', 'patch-2.jpg'],
  // Cutouts — direkt aufs Grid gelegt, ohne Rahmen
  cutout1: 'cutout-1.png',
  cutout2: 'cutout-2.png',
  cutout3: 'cutout-3.png',
  // Kraft-Board: Polaroid-Gruppe der Hunde (jonny, kira, mimi & shiro)
  dogs: ['20170718_105121.jpg', '20260405_075216.jpg', '20260508_131128.jpg', '20260510_195727.jpg'],
  // Angeln: getappter Foto-Streifen
  fishing: ['IMG-20211007-WA0006.jpg', 'IMG-20220529-WA0001.jpg', 'IMG-20230721-WA0007.jpg'],
  // Desk-Props (R12): KI-generierte Foto-Cutouts, Quelle content/data/desk/
  deskMappe: 'gen-mappe-cutout.png',
  deskRing: 'gen-kaffeerand-cutout.png',
  // R16 — Notizbuch (Draufsicht): EIN konsistentes Design für Ruhe- und
  // Öff-Zustand — der Deckel ist gleichzeitig Ruhe-Ebene und Scharnier-Ebene,
  // der Block liegt verdeckt dahinter. Getrimmt auf die Buchrücken-Kante.
  deskNotebookCover: 'gen-notizbuch-cover-cutout.png',
  deskNotebookInner: 'gen-notizbuch-inner-cutout.png',
  // Innenseite des Deckels (Flip-Rückseite beim Aufschwingen)
  deskNotebookInnerCover: 'gen-notizbuch-innenseite-cutout.png',
  // R15 — Mappe-Öff-Assets (Draufsicht), folgen mit demselben Muster wie R16
  deskMappeCover: 'gen-mappe-cover-cutout.png',
  deskMappeInner: 'gen-mappe-inner-cutout.png',
} as const

/* Ingest-Assets (scripts/photos/ingest.mjs, §10) mergen sich hier ein: das
   Manifest trägt die Dateinamen der Handy-Fotos, images.ts bleibt handgefasst
   nur für die kuratierten Slots. */
export const IMG: Record<string, string | readonly string[]> = {
  ...STATIC_IMG,
  ...(photoManifest as Record<string, string | readonly string[]>),
}

export const img = (name: string) => `/images/${name}`