# Desk-Öffnungs-Animationen — Asset-Stand (Stand R19)

Dieses Dokument festhält, **welche Bild-Assets es gibt, wofür sie dienen und wie
die Öff-Animationen physikalisch arbeiten** — damit kein Asset „still" getauscht
wird und Ruhe-/Öff-Zustand immer dasselbe Objekt zeigen.

## 1. Ziel

Alle interaktiven Desk-Objekte sollen sich physikalisch öffnen/schließen lassen
(Kurz-Öffner → Panel): Das Objekt spielt eine Öff-Animation, danach wächst das
Dokument-Panel (SheetLayer). Beim Sheet-Schließen fährt das Objekt wieder ein.

- **Umschlag** (R14): erledigt — flache CSS-Geometrie, Klappe schwingt oben auf.
- **Notizbuch** (R19): Frame-Sequenz aus EINEM Blender-Modell mit vollständiger
  Buch-Anatomie (Sandwich aus Hinterdeckel + Block + Vorderdeckel, Buchrücken
  mit Gelenk-Kerbe, Stehkanten, Kapitalbänder, Leseband, Vorsatz, durchgehendes
  Gummiband, das am Buch bleibt); Skills stehen als Handschrift-Zeilen auf den
  Buch-Seiten, das Buch vergrößert sich beim Öffnen selbst (kein Sheet-Panel).
  Abnahme-Grundlage: `checkliste-buch.md`.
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

## 3. Asset-Inventar Notizbuch (R19)

Eine Quelle, ein Objekt: `frontend/public/images/nb-seq/frame_0001..0025.png` —
25 Frames, headless gerendert aus EINEM Blender-Modell (Cycles, View-Transform
`Standard` gegen AgX-Entsättigung, Schattenfänger für den Kontaktschatten,
transparenter Hintergrund). Modell-Stand R19 folgt der Buch-Anatomie aus
`checkliste-buch.md` (Quelle: Typolexikon): Z-Stack Hinterdeckel → hinterer
Vorsatz → Buchblock (Vorder-/Kopf-/Fußschnitt mit Rauschen-Unregelmäßigkeit) →
Vorderdeckel; Buchrücken als halber Zylinder an der Bindungskante, 1,2 mm
versenkt gegenüber der Stack-Halbtiefe (Gelenk-Kerbe als Lippenschatten);
Stehkanten 2,5 mm Überstand der Boards über den Block; Kapitalbänder an Kopf
und Fuß des Rückens; Leseband am Rücken, liegt offen auf dem Recto;
Vorder-/Hinter-Vorsatz als Papierblätter (beim Öffnen zeigt die Deckel-
Innenseite Papier, nicht Ro-Board); Gummiband als EIN durchgehender Strap-
Loop, dessen Untere Schiene unter dem Hinterdeckel verankert bleibt (beim
Öffnen wandert nur die obere Schiene nach unten — das Band bleibt am Buch,
keine Fremdschleife); Scharnier-Achse in der Rücken-Mitte des geschlossenen
Stacks. Optik wie R18: Kamera ~30° von der Vertikalen, Key vorn oben / Fill
seitlich, Mottling + Schmutz-Flecken + Bump + Grobigkeit für den Used-Look;
Papier-Ton auf warmes Creme korrigiert (erster Ansatz renderte grau-grün,
Messung Frame 9: Seite (199,176,142)).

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
  Scharnier-Achse (Rücken-Mitte des geschlossenen Stacks), legt sich im
  Offenzustand mit Board-Dicke flach auf die Tischfläche links vom Block; in
  Phase 90° steht die Plattendicke kanten-visible — kein CSS-Flip, keine flache
  Sticker-Ebene. Das Gummiband ist EIN durchgehender Strap-Loop: Untere
  Schiene bleibt unter dem Hinterdeckel verankert (dort befestet), beim Öffnen
  wandert nur die obere Schiene nach unten und liegt im Offenzustand am Buch
  (Frame 17/25) — Owner-Regel R19: das Band ist am Buch attached, keine
  separate Schleife hinter dem Buch.
- **Player:** MutationObserver auf `is-open` des Halters; Vorlauf 800 ms
  ease-out, Rücklauf 450 ms ease-in; `prefers-reduced-motion` springt direkt
  auf den Ziel-Frame.
- **Kopplung R18:** kein Sheet-Panel — `sheet-map` kennt das Notizbuch nicht
  mehr. Der Klick setzt `is-open` und schreibt dabei `--nb-dx/--nb-dy/--nb-s`
  (LiftManager, gemessen VOR dem Klassenwechsel): das Buch vergrößert sich per
  CSS zentriert auf ~2,5×, die Skills-Zeilen blenden nach 0,55 s auf dem Block
  ein. Zweiter Klick oder Escape fährt zurück (Sequenz rückwärts, Scale 1).
- **Gate:** E2E prüft Ruhe→offen→Ruhe über die Frame-Reihe plus Vergrößerung
  (Bounding-Box > 1,8×), 0 Dialoge und die Skills-Zeilen auf den Seiten;
  Physikalität wird offline Frame-für-Frame auditiert (Vollauflösung, keine
  verkleinerte Video-Ansicht).

## 5. Abnahme-Checkliste — verlagert nach `checkliste-buch.md`

Die Abnahme-Grundlage für das Notizbuch liegt seit R19 vollständig in
**`checkliste-buch.md`** (Repo-Root): komplette Buch-Anatomie nach
Typolexikon-Quelle, Owner-Befund R19 wörtlich gemappt, Erbbestandteile R18
(Physik, Interaktion, Gates), Owner-Additions-Abschnitt und Evidenz-Regeln
(kein Häkchen ohne Messung/Frame-Audit). Die frühere R18-Liste in diesem
Dokument ist damit superseded; neue Punkte kommen nur noch in
`checkliste-buch.md` §9.

Historie: Die R18-Abnahme (A1–D4, alle abgehakt) ist durch
`checkliste-buch.md` ersetzt und durch den R19-Modell-Neubau überholt;
die R19-Bewertung mit Evidenz steht in derselben Datei.

## 6. Offene Punkte

- **Mappe:** gleiches Nachziehen wie R16 (eigenes konsistentes 3D-Design + Flip),
  sobald Owner grünes Licht gibt.
- **A4-Brief:** Falt-Brief-Öffnung noch offen.