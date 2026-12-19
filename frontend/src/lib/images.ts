// Collage-Slots. Quellen: content/data/ (gitignored, privat);
// Web-Kopien erzeugt scripts/data-generation/sync-images.js → public/images/.
// Wer tauschen will: hier den Dateinamen ändern, `pnpm generate`, fertig.
export const IMG = {
  // Lanyard-Badge (Rundfoto)
  badge: 'Jonny.png',
  // zerrissenes Papier-Patch (zwei Fotos, wie Referenz)
  patch: ['IMG-20230419-WA0002.jpg', '20260612_132909.jpg'],
  // Cutouts — direkt aufs Grid gelegt, ohne Rahmen
  cutoutJonny: 'Jonny_cutout.png',
  cutoutMinPin: 'IMG-20230419-WA0002_cutout.png',
  cutoutMinPin2: 'IMG_20230908_124040211_HDR_cutout.png',
  // Kraft-Board: Polaroid-Gruppe
  board: ['IMG_20230908_124040211_HDR.jpg', 'IMG-20230530-WA0067.jpg', '20260507_162015.jpg', '20260512_140007.jpg'],
  // Angeln — für spätere Blätter/Alben
  fishing: ['IMG-20220529-WA0007.jpg', 'IMG-20230530-WA0006.jpg', 'IMG-20220911-WA0011.jpg', 'IMG-20230421-WA0015.jpg'],
  // Alltag
  everyday: ['IMG-20230715-WA0009.jpg', '20260621_211535.jpg', 'IMG-20240510-WA0004.jpg', '20260920_142953609_HDR.jpg'],
} as const

export const img = (name: string) => `/images/${name}`