// Collage-Slots. Quellen: content/data/ (gitignored, privat);
// Web-Kopien erzeugt scripts/data-generation/sync-images.js → public/images/.
// Wer tauschen will: hier den Dateinamen ändern, `pnpm generate`, fertig.
// Die Demo-Persona liefert Platzhalter unter denselben Namen (example/data/images).
export const IMG = {
  // Lanyard-Badge (Rundfoto)
  badge: 'badge.png',
  // zerrissenes Papier-Patch (zwei Fotos, wie Referenz)
  patch: ['patch-1.jpg', 'patch-2.jpg'],
  // Cutouts — direkt aufs Grid gelegt, ohne Rahmen
  cutout1: 'cutout-1.png',
  cutout2: 'cutout-2.png',
  cutout3: 'cutout-3.png',
  // Kraft-Board: Polaroid-Gruppe
  board: ['board-1.jpg', 'board-2.jpg', 'board-3.jpg', 'board-4.jpg'],
  // Angeln — für spätere Blätter/Alben
  fishing: ['fishing-1.jpg', 'fishing-2.jpg', 'fishing-3.jpg', 'fishing-4.jpg'],
  // Alltag
  everyday: ['everyday-1.jpg', 'everyday-2.jpg', 'everyday-3.jpg', 'everyday-4.jpg'],
} as const

export const img = (name: string) => `/images/${name}`