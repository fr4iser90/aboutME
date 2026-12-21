/* Single Source of Truth für den Desk (R1, DESIGN-CONCEPT §9).
   Geometrie in % der Stage-Fläche; CSS trägt nur Material, die Sichtbarkeits-
   Probe (tests/desk-visibility.spec.ts) liest dieselbe Quelle.
   - role: h1 = Hauptobjekt, h2 = Sekundär, deco = nicht interaktiv
   - identity: Selektor-Liste (Komma) der Informations-Zonen, ≥95 % sichtbar
   - tucks: deklarierte Verdecker DIESES Objekts (wer liegt oben drauf) */

export type DeskRole = 'h1' | 'h2' | 'deco'

export type DeskGeom = {
  left: number
  top: number
  width: number
  height?: number
  minHeight?: number
  rot?: number
  z: number
}

export type DeskMotion = {
  holders?: string
  under?: string
  strapStays?: boolean
  weight: number
  ease: string
}

export type DeskObject = {
  id: string
  role: DeskRole
  geom: DeskGeom
  motion?: DeskMotion
  identity?: string
  tucks?: string[]
}

export const SCENE: DeskObject[] = [
  /* H1 — drei Hauptobjekte */
  {
    id: 'letter',
    role: 'h1',
    geom: { left: 3.5, top: 28, width: 26, minHeight: 22, rot: -2, z: 34 },
    motion: { holders: '.c-letter .washi', weight: 0.75, ease: 'power3.out' },
    identity: '.signame, .letter-ex',
  },
  {
    id: 'works',
    role: 'h1',
    geom: { left: 30, top: 16, width: 38, height: 50, rot: -1.5, z: 40 },
    motion: { weight: 0.95, ease: 'power3.out' },
    identity: '.works-top',
  },
  {
    id: 'notebook',
    role: 'h1',
    geom: { left: 70, top: 10, width: 25, height: 34, rot: 1.5, z: 30 },
    motion: { weight: 0.9, ease: 'power3.out' },
    identity: '.nb-label',
  },
  /* H2 — Sekundärobjekte */
  {
    id: 'badge',
    role: 'h2',
    geom: { left: 4, top: 5, width: 8.5, height: 20, rot: -1, z: 35 },
    motion: { strapStays: true, weight: 0.6, ease: 'power3.out' },
    identity: '.badge-photo, .badge-name',
  },
  {
    id: 'strip',
    role: 'h2',
    /* R7: top 60 statt 63 — die rotierte BBox des Strips muss die Laptop-Box
       (Foto-Cutout, transparente Oberkante im Hit-Test) freilassen */
    geom: { left: 7.5, top: 60, width: 22, rot: -4, z: 32 },
    motion: { holders: '.c-strip .washi', weight: 0.55, ease: 'power2.out' },
    identity: '.polaroid-mini',
    tucks: ['laptop'],
  },
  {
    id: 'vinyl',
    role: 'h2',
    geom: { left: 36, top: 62, width: 14, minHeight: 24, rot: 3, z: 20 },
    motion: { under: '.c-works', weight: 0.65, ease: 'power3.out' },
    identity: 'ul',
    tucks: ['works'],
  },
  {
    id: 'archive',
    role: 'h2',
    /* R8: top 47 statt 43 — bei 43 lag die Mappen-Kante (Reiter, Papierekke,
       Clip) unter der Notebook-Unterkante (44) und die ganze Struktur war
       verdeckt; 47 hält die Kante frei. Motto bleibt der Verdecker unten rechts. */
    geom: { left: 71, top: 47, width: 22, height: 22, rot: 2.5, z: 29 },
    motion: { holders: '.c-archive .clip', weight: 0.7, ease: 'power3.out' },
    identity: '.folder-label, .folder-sub',
    tucks: ['motto'],
  },
  {
    id: 'tag',
    role: 'h2',
    geom: { left: 76, top: 76, width: 12, height: 8, rot: -3, z: 33 },
    motion: { weight: 0.5, ease: 'power2.out' },
    identity: '.tag-mail, .tag-hand',
  },
  {
    id: 'laptop',
    role: 'h2',
    /* R7: Foto-Cutout im 4:3 — die Höhe kommt aus aspect-ratio (CSS), nicht
       aus der Szene; top 73 hält die Bottom in der Range (73+26.7 ≤ 100) */
    geom: { left: 3, top: 73, width: 20, rot: -2, z: 33 },
    motion: { weight: 0.95, ease: 'power3.out' },
    identity: '.monoline',
  },
  {
    id: 'envelope',
    role: 'h2',
    geom: { left: 60, top: 65, width: 17, height: 12, rot: 3, z: 26 },
    motion: { weight: 0.45, ease: 'power2.out' },
    identity: '.env-hand, .env-sub',
    tucks: ['tag', 'clips', 'works', 'archive'],
  },
  /* Personalia — Cutouts ohne Rahmen */
  {
    id: 'cut1',
    role: 'h2',
    geom: { left: 25.5, top: 5, width: 8.5, z: 38 },
    motion: { weight: 0.5, ease: 'power2.out' },
    tucks: ['works'],
  },
  {
    id: 'cut2',
    role: 'h2',
    geom: { left: 25, top: 79, width: 9, rot: 4, z: 18 },
    motion: { weight: 0.5, ease: 'power2.out' },
  },
  {
    id: 'cut3',
    role: 'h2',
    geom: { left: 60, top: 81, width: 13, rot: -3, z: 24 },
    motion: { weight: 0.5, ease: 'power2.out' },
    /* Hund schaut unter dem Umschlag hervor — dessen Unterkante liegt als
       Lippe auf cut3 (gewolltes Layering, von der Probe gemessen) */
    tucks: ['envelope'],
  },
  /* Deko — Artefakte ohne Interaktion */
  { id: 'ring', role: 'deco', geom: { left: 66, top: 34, width: 9, height: 11, z: 12 }, tucks: ['archive', 'notebook'] },
  { id: 'pencil', role: 'deco', geom: { left: 44, top: 92, width: 14, height: 2.5, rot: -4, z: 10 } },
  { id: 'taperoll', role: 'deco', geom: { left: 92, top: 4, width: 5, height: 7, z: 12 }, tucks: ['notebook'] },
  { id: 'clips', role: 'deco', geom: { left: 60, top: 58, width: 7, height: 7, z: 45 } },
  { id: 'motto', role: 'deco', geom: { left: 80, top: 63, width: 9, height: 10, rot: 4, z: 45 } },
  { id: 'napkin', role: 'deco', geom: { left: 51, top: 87, width: 8, height: 9, rot: 7, z: 9 }, tucks: ['pencil'] },
]

export const byId: Record<string, DeskObject> = Object.fromEntries(SCENE.map((o) => [o.id, o]))

/* LiftManager-Konsum: nur Objekte mit motion haben einen Lift */
export const MOTION_SPECS: Record<string, DeskMotion> = Object.fromEntries(
  SCENE.filter((o) => o.motion).map((o) => [o.id, o.motion!])
)