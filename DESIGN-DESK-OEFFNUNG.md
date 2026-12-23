# Desk-Öffnungs-Animationen — Asset-Stand (Stand R18)

Dieses Dokument festhält, **welche Bild-Assets es gibt, wofür sie dienen und wie
die Öff-Animationen physikalisch arbeiten** — damit kein Asset „still" getauscht
wird und Ruhe-/Öff-Zustand immer dasselbe Objekt zeigen.

## 1. Ziel

Alle interaktiven Desk-Objekte sollen sich physikalisch öffnen/schließen lassen
(Kurz-Öffner → Panel): Das Objekt spielt eine Öff-Animation, danach wächst das
Dokument-Panel (SheetLayer). Beim Sheet-Schließen fährt das Objekt wieder ein.

- **Umschlag** (R14): erledigt — flache CSS-Geometrie, Klappe schwingt oben auf.
- **Notizbuch** (R18): erledigt — Frame-Sequenz aus EINEM Blender-Modell
  (echtes Scharnier, Plattendicke, Gummiband als eigenes Objekt, das statt
  abgenommen über die Oberkante gelöst und hinter das Buch gelegt wird);
  Skills stehen als Handschrift-Zeilen auf den Buch-Seiten, das Buch
  vergrößert sich beim Öffnen selbst (kein Sheet-Panel).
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

## 3. Asset-Inventar Notizbuch (R18)

Eine Quelle, ein Objekt: `frontend/public/images/nb-seq/frame_0001..0025.png` —
25 Frames, headless gerendert aus EINEM Blender-Modell (Cycles, View-Transform
`Standard` gegen AgX-Entsättigung, Schattenfänger für den Kontaktschatten,
transparenter Hintergrund). Modell: Craft-Board mit echter Dicke, Scharnier-
Achse an der Buchrücken-Kante auf Board-Oberkante, lineierter Buchblock,
Gummiband als **eigenes Strap-Loop-Mesh** (umlaufendes Rechteck mit Rundungen,
das den Buch-Querschnitt umschließt — eine Ellipse taucht vor der Kante wieder
ein). R18-Änderungen gegen den Owner-Befund „sieht aus wie 2D": Kamera ~38°
von der Vertikalen statt orthografischer Draufsicht, Key-Licht von vorn oben
(Fill von hinten oben erzeugte eine Fresnel-Szene, die den Albedo entsättigte),
Mottling + Schmutz-Flecken + Bump + Grobigkeit-Schwankung für den Used-Look.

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
  Sticker-Ebene. Das Gummiband ist ein eigenes Strap-Loop-Mesh: drumum liegend
  (Frame 1), wird über die Oberkante gelöst (Frame 9) und liegt im
  Offenzustand flach **hinter** dem Buch (Frame 17/25) — Owner-Regel R18:
  nicht abnehmen, lösen und hinterlegen.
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

## 5. Abnahme-Checkliste R18 — Notizbuch (vor der Arbeit geschrieben, danach bewertet)

Owner-Auftrag R18: Render las sich als 2D, Band-Physik falsch („nicht abnehmen,
lösen und hinter das Buch legen"), zusätzliches Skills-Panel verboten — das Buch
selbst wird groß, die Skills stehen als handschriftliche Zeilen auf den
Buch-Seiten. Diese Liste ist die Abnahmegrundlage; kein Punkt darf offen bleiben,
bevor „fertig" gesagt wird.

**A — Optik (3D-real)**
- [x] A1 Kamera ~30° von der Vertikalen (keine orthografische Draufsicht):
      Plattendicke und Stapel-Verlauf sichtbar (Frames 1/9/13/17/25 in
      Vollauflösung auditiert; Bottom-/Rechte-Kante des Blocks im Bild).
- [x] A2 Kontaktschatten unter dem Buch in jedem Frame (Schattenfänger,
      transparenter Hintergrund — in allen Audit-Frames sichtbar).
- [x] A3 Used-Look: Mottling, Schmutz-Flecken (Noise-Scale 3.5, max 28 %),
      Bump (Strength 0.2), Grobigkeit 0.38–0.6 — dezent wie bestellt
      („leicht used"), keine flache Ein-Ton-Fläche. Pointiness trägt auf
      einem Low-Poly-Board keine Kanten-Wear — bewusst über Flecken gelöst.
- [x] A4 Seitenstapel als Stapel lesbar: dunkle Beschnitt-Kanten
      (page-edges, Strichschwelle 0.26).
- [x] A5 Keine Entsättigungs-Überstrahlung: View-Transform `Standard`;
      Fill-Light seitlich statt hinten-oben (die Fresnel-Szene von hinten
      oben hatte den Albedo entsättigt). Messung: Desk-Cover (149,131,107) ≙
      isolierter Frame (150,132,108) — warmes Tan bestätigt.

**B — Physik & Konsistenz (Owner-Grundregel)**
- [x] B1 Alle 25 Frames aus EINEM Modell; kein Detail-Morphing — Frames 1, 9,
      13, 17, 25 in Vollauflösung auditiert: gleiches Band, gleiches Scharnier,
      gleiche Kanten; animiert sind nur Transformationen.
- [x] B2 Band (Owner-Regel R18): wird nicht abgenommen — Strap-Loop-Mesh
      (umlaufendes Rechteck mit Rundungen; eine Ellipse taucht vor der Kante
      im Cover ein) liegt drumum, wird über die Oberkante gelöst (Frame 9) und
      liegt im Offenzustand flach HINTER dem Buch (Frame 17/25).
- [x] B3 Scharnier: Deckel dreht um die echte Achse; Frames 9/13/17: keine
      Lücke/kein Riss am Buchrücken.
- [x] B4 Ruhe ↔ geschlossen: Frame 1 = ZielFrame des Rücklaufs (E2E prüft
      frame_0001 → frame_0025 → frame_0001).
- [x] B5 Kein Objektwechsel: genau EIN Buch in Sequenz und Video.

**C — Interaktion (Owner-Entscheid R18)**
- [x] C1 Kein zusätzliches Skills-Panel: `sheet-map` ohne notebook-Eintrag;
      E2E: `getByRole('dialog')` Count 0 nach Klick.
- [x] C2 Das Buch wird selbst groß: Klick ⇒ EIN Objekt 470 → 1203 px (2,55×)
      zentriert; Escape/zweiter Klick zurück (E2E: ±10 % gegen Ruhe-Breite).
- [x] C3 Skills als Handschrift-Zeilen (Caveat) auf dem linierten Block:
      top-Positionen aus gemessenen Linien-Ys (quadratischer Fit der
      Linien-Abstände), Stufen inline hinter dem Namen — keine Right-Align-
      Spalte, weil der Perspektiv-Keil des Blocks sie aus dem Bild treibt.
      Crop-Audit: Zeilen sitzen auf den Linien, alles innerhalb der Kante.
- [x] C4 Schließen: zweiter Klick oder Escape ⇒ zurück + Sequenz rückwärts;
      reduced-motion springt ohne Animation auf den Ziel-Frame.
- [x] C5 Desk-Position aus Alpha-BBox des NEUEN Frames gemessen
      (layout left 54.46 / top −0.48, ow/oh 43.38/29.82 cm).

**D — Qualitäts-Gates**
- [x] D1 E2E 21/21 grün, 0 Skips, gegen neu gebauten Container; Gate deckt
      Frame-Sequenz, Vergrößerung, 0 Dialoge, 9 Skills-Zeilen ab.
- [x] D2 Build-Stempel `desk-r18` im Container-HTML (Screenshot verifiziert).
- [x] D3 Beweis-Video `notizbuch-beweis-r18.mp4`: liegend → öffnen +
      vergrößern → zurück, nur EIN Buch, keine Extra-Seite.
- [x] D4 Dieses Dokument auf R18 gezogen; Commit + Push ohne Host-Details.

## 6. Offene Punkte

- **Mappe:** gleiches Nachziehen wie R16 (eigenes konsistentes 3D-Design + Flip),
  sobald Owner grünes Licht gibt.
- **A4-Brief:** Falt-Brief-Öffnung noch offen.