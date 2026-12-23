# Desk-Öffnungs-Animationen — Asset-Stand (Stand R17)

Dieses Dokument festhält, **welche Bild-Assets es gibt, wofür sie dienen und wie
die Öff-Animationen physikalisch arbeiten** — damit kein Asset „still" getauscht
wird und Ruhe-/Öff-Zustand immer dasselbe Objekt zeigen.

## 1. Ziel

Alle interaktiven Desk-Objekte sollen sich physikalisch öffnen/schließen lassen
(Kurz-Öffner → Panel): Das Objekt spielt eine Öff-Animation, danach wächst das
Dokument-Panel (SheetLayer). Beim Sheet-Schließen fährt das Objekt wieder ein.

- **Umschlag** (R14): erledigt — flache CSS-Geometrie, Klappe schwingt oben auf.
- **Notizbuch** (R17): erledigt — Frame-Sequenz aus EINEM Blender-Modell
  (echtes Scharnier, Plattendicke, Gummiband als eigenes Objekt).
- **Mappe**: offen — hat noch das R15-Muster (schräges Ruhefoto → Crossfade auf
  flaches Cover) und muss wie das Notizbuch nachgezogen werden.
- **A4-Brief**: offen — Falt-Brief, entfaltet sich.

## 2. Nicht verhandelbare Regel (Owner)

Ein Objekt darf sich zwischen Ruhe- und Öff-Zustand **nicht** physikalisch
verändern: gleiches Band, gleicher Buchrücken, gleiche Kanten, gleiche Used-Spuren.
Zwei unabhängig generierte Views (z. B. schräg + Draufsicht) überblenden ⇒ das
Objekt morpht ⇒ verworfen. Die Assets müssen außerdem **3D-real** sein
(Kamera schräg zur Vertikalen, sichtbarer Buchblock/Rückendicke, Kontaktschatten)
— perfekt orthografische Draufsichten lesen als 2D-Aufkleber.

## 3. Asset-Inventar Notizbuch (R17)

Eine Quelle, ein Objekt: `frontend/public/images/nb-seq/frame_0001..0025.png` —
25 Frames, headless gerendert aus EINEM Blender-Modell (Cycles, View-Transform
`Standard` gegen AgX-Entsättigung, Schattenfänger für den Kontaktschatten,
transparenter Hintergrund). Modell: Craft-Board mit echter Dicke, Scharnier-
Achse an der Buchrücken-Kante auf Board-Oberkante, lineierter Buchblock,
Gummiband als **eigenes Kurven-Objekt** (liegt im Ruhezustand drumum, rutscht
beim Aufklappen ab und liegt flach neben dem Block).

Die alten R16-Einzel-Cutouts (`gen-notizbuch-cover/inner/innenseite-cutout.png`)
sind ungenutzt: drei unabhängig generierte Bilder konnten Objekt-Identität
(Kanten, Dicke, Band) nicht garantieren — genau die Lücke, die R17 schließt.
Mappe-Assets (`gen-mappe-*`) bleiben wie in R15 bis Mappe nachgezogen wird.

## 4. Wie die Notizbuch-Öffnung physikalisch arbeitet

- **Ein Bild, kein Compositing:** `.c-notebook` trägt genau ein `<img>`
  (`.nb-seq-img`); der Player (`NotebookSeq` in `objects.tsx`) tauscht nur den
  Frame. Ruhe = Frame 1, offen = Frame 25 — dieselbe Bildquelle in jeder Phase,
  daher kann sich kein Detail während der Animation ändern.
- **Physik steckt im Modell:** der Deckel dreht im Modell um die echte
  Scharnier-Achse (Buchrücken-Kante auf Board-Oberkante), legt sich im
  Offenzustand mit Board-Dicke flach auf die Tischfläche links vom Block; in
  Phase 90° steht die Plattendicke kanten-visible — kein CSS-Flip, keine flache
  Sticker-Ebene. Das Gummiband ist ein eigenes Objekt: drumum liegend (Frame 1),
  rutscht beim Aufklappen ab und liegt flach rechts neben dem Block (Frame 25).
- **Player:** MutationObserver auf `is-open` des Halters (derselbe Trigger wie
  der Lift); Vorlauf 800 ms ease-out, Rücklauf 450 ms ease-in;
  `prefers-reduced-motion` springt direkt auf den Ziel-Frame.
- **Kopplung:** Sheet-Panel öffnet bei 840 ms (`LiftManager.OPENABLE`), Panel zu
  ⇒ Buch zu (Rücklauf der Sequenz auf Frame 1).
- **Gate:** E2E prüft Ruhe→offen→Ruhe über die Frame-Reihe (frame_0001 →
  frame_0025 → frame_0001); Physikalität wird offline Frame-für-Frame auditiert
  (Vollauflösung, keine verkleinerte Video-Ansicht).

## 5. Offene Punkte

- **Mappe:** gleiches Nachziehen wie R16 (eigenes konsistentes 3D-Design + Flip),
  sobald Owner grünes Licht gibt.
- **A4-Brief:** Falt-Brief-Öffnung noch offen.