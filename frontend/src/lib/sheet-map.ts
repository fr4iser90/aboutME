/* Navigations-Mapping (R4, DESIGN-CONCEPT §9/§10.3): Desk-Objekte, deren Klick
   ein Sheet-Overlay öffnet statt des Lifts. Objekte ohne Eintrag behalten den
   Lift als Open-Modus (Zwei-Modi-Entscheidung aus §7). */

export type SheetTarget =
  | 'about'
  | 'skills'
  | 'archive'
  | 'contact'
  | 'journal'
  | 'works'
  | 'terminal'

export const SHEET_TARGETS: Record<string, SheetTarget> = {
  letter: 'about',
  notebook: 'skills',
  archive: 'archive',
  tag: 'contact',
  envelope: 'journal',
  works: 'works',
  laptop: 'terminal',
}