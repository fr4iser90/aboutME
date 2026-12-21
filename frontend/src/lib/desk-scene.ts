/* Single Source of Truth für den Desk (R1, DESIGN-CONCEPT §9).
   R9: die Daten liegen in desk-scene.json — dort pflegt der User Objekt-Liste,
   echte CM-Maße (real), Maßstab (scale), Layout (%), Rolle und Tucks. Diese
   Datei validiert die JSON (Zod — Tippfehler fallen als Build-Fehler auf) und
   leitet die Szene ab. Die Bühne trägt die Größe über --cm
   (1 cm = Stage-Breite / desk.widthCm), dadurch bleiben reale Proportionen auf
   allen Viewports gleich; die Sichtbarkeits-Probe liest dieselbe Quelle.
   - role: h1 = Hauptobjekt, h2 = Sekundär, deco = nicht interaktiv
   - fit: physical = Höhe aus real.h, content = Höhe folgt dem Inhalt
   - identity: Selektor-Liste (Komma) der Informations-Zonen, ≥95 % sichtbar
   - tucks: deklarierte Verdecker DIESES Objekts (wer liegt oben drauf) */

import raw from './desk-scene.json'
import { z } from 'zod'

const MotionSchema = z.object({
  holders: z.string().optional(),
  under: z.string().optional(),
  strapStays: z.boolean().optional(),
  weight: z.number(),
  ease: z.string(),
})

const ObjectSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  role: z.enum(['h1', 'h2', 'deco']),
  real: z.object({
    w: z.number().positive(),
    h: z.number().positive(),
    note: z.string().optional(),
  }),
  fit: z.enum(['physical', 'content']).default('physical'),
  scale: z.number().positive().default(1),
  layout: z.object({
    left: z.number(),
    top: z.number(),
    rot: z.number().optional(),
    z: z.number(),
  }),
  motion: MotionSchema.optional(),
  identity: z.string().optional(),
  tucks: z.array(z.string()).optional(),
})

const SceneSchema = z.object({
  desk: z.object({ widthCm: z.number().positive(), note: z.string().optional() }),
  objects: z
    .array(ObjectSchema)
    .refine((objs) => new Set(objs.map((o) => o.id)).size === objs.length, 'doppelte id in desk-scene.json'),
})

const parsed = SceneSchema.parse(raw)

export const DESK_META = parsed.desk

export type DeskRole = 'h1' | 'h2' | 'deco'
export type DeskMotion = z.infer<typeof MotionSchema>

export type DeskObject = {
  id: string
  role: DeskRole
  real: { w: number; h: number; note?: string }
  fit: 'physical' | 'content'
  /* gezeichnete Größe in cm (real × scale); oh undefined = content-Fit */
  ow: number
  oh?: number
  left: number
  top: number
  rot?: number
  z: number
  motion?: DeskMotion
  identity?: string
  tucks?: string[]
}

export const SCENE: DeskObject[] = parsed.objects.map((o) => ({
  id: o.id,
  role: o.role,
  real: o.real,
  fit: o.fit,
  ow: +(o.real.w * o.scale).toFixed(2),
  oh: o.fit === 'physical' ? +(o.real.h * o.scale).toFixed(2) : undefined,
  left: o.layout.left,
  top: o.layout.top,
  rot: o.layout.rot,
  z: o.layout.z,
  motion: o.motion,
  identity: o.identity,
  tucks: o.tucks,
}))

export const byId: Record<string, DeskObject> = Object.fromEntries(SCENE.map((o) => [o.id, o]))

/* LiftManager-Konsum: nur Objekte mit motion haben einen Lift */
export const MOTION_SPECS: Record<string, DeskMotion> = Object.fromEntries(
  SCENE.filter((o) => o.motion).map((o) => [o.id, o.motion!])
)