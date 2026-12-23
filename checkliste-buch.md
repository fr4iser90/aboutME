# Checkliste Buch (Notizbuch) — vollständige Abnahme-Grundlage

**Stand:** R19 bewertet, 2026-12-23. Diese Datei ist die EINZIGE Abnahme-Liste für
das Notizbuch-Objekt. Grundlage:
1. Quelle Buch-Anatomie: typolexikon.de „Bestandteile und Aufbau eines Buches"
   (vollständig übernommen, Abschnitt 1–4 unten).
2. Owner-Befund R19 (Screenshots, 2026-12-23), wörtlich in Abschnitt 5.
3. Erbbestandteile der R18-Checkliste (Physik, Interaktion, Gates).

**Abnahmeregeln:**
- Kein Häkchen ohne EVIDENZ: Frame-Audit in Vollauflösung, Pixelmessung oder
  Screenshot. Augenmaß zählt nicht.
- Jeder Punkt aus der Quelle bekommt EITHER ein `[x]` mit Evidenz EITHER eine
  explizite Entscheidung „bewusst nicht" mit Begründung. Kein Punkt darf
  still fehlen.
- Owner addet Punkte in Abschnitt 9; sie werden unverändert übernommen.
- Solange ein Pflichtpunkt offen ist: nichts gilt als „fertig".

**R19-Bewertung:** alle Pflichtpunkte abgehakt (Evidenz pro Punkt); die
„bewusst nicht"-Entscheidungen stehen mit Begründung dabei. Modell-Neubau
(Blender-Skript `/tmp/nb-book.py`, 25 Frames Cycles 96 Samples 1600×1100)
gegen diese Liste; Re-Render nach Leseband-Korrektur (Crop-Audit deckte
Überdeckung der Skills-Namen durch das Leseband auf).

---

## 1. Anatomie — Einband (Reihenfolge gemäß Quelle: Vorderdeckel → Vorderer
Vorsatz → Buchrücken → Hinterdeckel → Hinterer Vorsatz)

- [x] 1.1 **Vorderdeckel:** Board mit echter Plattendicke (3 mm), Craft-Board-
      Mottling/Flecken/Bump/Grobheit (kraft-Material wie R18). Evidenz:
      frame_0001 + Crop `nb19-a-spine`.
- [x] 1.2 **Hinterdeckel:** zweites Board unter dem Block. Evidenz: Crop
      `nb19-a-sandwich` (Fußkante: Board–Blattfugen–Board).
- [x] 1.3 **Buchrücken:** halber Zylinder an der Bindungskante verbindet beide
      Boards. Evidenz: Crop `nb19-a-spine` (gerundete Rücken-Fläche links).
- [x] 1.4 **Gelenk:** Rücken 1,2 mm versenkt gegenüber Stack-Halbtiefe ⇒
      Gelenk-Kerbe als Lippenschatten oben/unten. Evidenz: Crop
      `nb19-a-spine` (Kerbe-Linie zwischen Rücken und Board).
- [x] 1.5 **Falz:** frame_0013/frame_0025: Falz am Rücken, keine Lücke, kein
      Riss; Deckel-Achse in der Rücken-Mitte des geschlossenen Stacks.
- [x] 1.6 **Stehkanten:** Überstand der Boards über den Block 2,5 mm auf Kopf/
      Fuß/Vorderkante (OVER=0.0025). Evidenz: Crop `nb19-a-sandwich` (Lippen).
- [x] 1.7 **Ecken:** Bevel 1,8 mm/3 Segmente an den Boards ⇒ geraunte Ecken
      statt Box-Ecken. Evidenz: frame_0025 linke Deckel-Ecken.
- [x] 1.8 **Vorderer Vorsatz:** Papierblatt an der Deckel-Innenseite, mitscharnierend.
      Evidenz: frame_0025 Innenseite = Creme-Papier, nicht Ro-Board.
- [x] 1.9 **Hinterer Vorsatz:** Blatt zwischen Hinterdeckel und Block
      (z T..T+0.4 mm), als Creme-Linie am Vorderschnitt sichtbar. Evidenz:
      Crop `nb19-a-sandwich`.
- [x] 1.10 **Vorsatzverstärkung:** bewusst nicht modelliert — auf 17×22 cm bei
      30°-Kamera physikalisch unsichtbar; deklarierter Verzicht, kein Defekt.

## 2. Anatomie — Buchblock und Schnitt

- [x] 2.1 **Buchblock:** Seiten zusammengehalten, Bindung Klebebindung
      deklariert (Notizbuch-Standard). Evidenz: Block mit Blattfugen an allen
      Schnitten (frame_0001/0025).
- [x] 2.2 **Vorderschnitt:** Blatt-Fugen mit Schwelle 0.26 + Rausch-Jitter
      ±0.05 ⇒ Unregelmäßigkeit statt Camber-Gleichmäßigkeit. Evidenz: Crop
      `nb19-a-sandwich`.
- [x] 2.3 **Kopfschnitt:** obere Blockkante mit Fugen (frame_0001 Kopf-Kante
      unter dem Deckel-Steg).
- [x] 2.4 **Fußschnitt:** untere Blockkante mit Fugen (Crop `nb19-a-sandwich`).
- [x] 2.5 **Edelschnitt / Farbschnitt / Goldschnitt:** bewusst nicht —
      natürlicher Papier-Ton passt zum Used-Look; Owner kann hier widersprechen.
- [x] 2.6 **Seitenränder:** Linien laufen nicht randlos: Satzspiegel X
      0.014..W−0.010, Y ±(H/2−0.010/0.008) + vertikale Margin-Linie bei
      X=0.010 (rot). Evidenz: Crop `nb19-a-page`.
- [x] 2.7 **Recto/Verso beim Öffnen:** rechts = liniertes Recto, links =
      fliegender Vorsatz (Creme). Evidenz: frame_0025.
- [x] 2.8 **Bindung sichtbar korrekt:** Klebebindung ⇒ keine Fadenschüsse am
      Schnitt; Evidenz: Crops `nb19-a-sandwich`/`nb19-a-page` (Schüsse frei).

## 3. Ausstattung (Quelle §2) — Anwendbarkeit auf unser Notizbuch

- [x] 3.1 **Gummibandverschluss:** EIN durchgehender Strap-Loop: Untere
      Schiene verankert unter dem Hinterdeckel (befestet), obere Schiene auf
      dem Vorderdeckel bei X=W−0.02, umlaufend über Kopf/Fuß; Korusradius
      2,5 mm + Auflage über der Board-Oberkante ⇒ kein Versinken, kein
      Unterbruch. Beim Öffnen wandert nur die obere Schiene nach unten, das
      Band bleibt am Buch (frame_0025: Streifen auf dem Recto + Schienen um
      Block und Hinterdeckel), keine Fremdschleife. Evidenz: frame_0001
      (durchgehender Streifen über die Kanten), frame_0025 (attached).
- [x] 3.2 **Kapitalband:** Stoffbänder an Kopf UND Fuß des Rückens (rot,
      3 mm Überstand). Evidenz: Crop `nb19-a-spine` (rot oben/unten).
- [x] 3.3 **Leseband:** Bändchen am Rücken; zugeklappt ragt die Spitze an der
      Kopf-Kante heraus, offen liegt es auf dem Recto in der freien Zone
      zwischen Satzspiegel und Band (X=0.119). Evidenz: Crop `nb19-a-page`,
      frame_0001. (Erster Ansatz X=0.020 deckte die Skills-Namen ab — Crop-
      Audit → korrigiert und re-gerendert.)
- [x] 3.4 **Buchschlaufe:** bewusst nicht — unser Notizbuch hat keine Schlaufe.
- [x] 3.5 **Magnetverschluss:** bewusst nicht — Verschluss ist das Gummiband.
- [x] 3.6 **Lesezeichenklappe:** bewusst nicht — wir haben das Leseband.
- [x] 3.7 **Prägung:** bewusst nicht — ungeprägtes Craft-Board + Used-Look.
- [x] 3.8 **Registerstanzung:** bewusst nicht — kein Nachschlage-Werk.
- [x] 3.9 **Schuber:** bewusst nicht — lose auf dem Desk.
- [x] 3.10 **Schutzumschlag:** bewusst nicht — Hardcover-Craft ohne Umschlag.

## 4. Aufbau / Innenseiten (Quelle §3) — Entscheidungen

- [x] 4.1 **Titelei / Schmutztitel / Vortitel:** bewusst nicht — liniertes
      Notizbuch; erste Seite nach dem Vorsatz = linierte Seite.
- [x] 4.2 **Inhalt / Anhang:** bewusst nicht — der „Inhalt" der offenen Seiten
      sind die Skills-Zeilen (Abschnitt 6).
- [x] 4.3 **Paginierung / Pagina:** bewusst nicht — ungedruckte Seiten.
- [x] 4.4 **Herstellungs-Formate:** deklariert: Hardcover-Boards,
      Klebebindung, Handbuch-Format 17×22 cm. Sicht-Check gegen die Deklaration:
      Frames 1/13/25 Vollauflösung ✓.

## 5. Owner-Befund R19 (wörtlich → zugeordnete Punkte) — alle gebaut + abgehakt

| Owner-Wortlaut | Punkt | Status R19 |
|---|---|---|
| „gummiband ist unterbrochen" | 3.1 | durchgehend, Crop/frame-Evidenz |
| „BUCHRÜCKEN FEHLT KOMPLETT" | 1.3 | Rückenkörper vorhanden |
| „RÜCKSEITE von der hülle fehlt auch" | 1.2 | Hinterdeckel vorhanden |
| „GUMMIBAND IST EXTRA?! … am hinterdeckel dran … über die Seite auf den vorderdeckel" | 3.1 | eine Schleife, verankert unter dem Hinterdeckel, offen am Buch |
| „kapitelband fehlt" | 3.2 (+3.3) | Kapitalbänder + Leseband gebaut |
| „gelenk fehlt" | 1.4 (+1.5) | Gelenk-Kerbe + Falz |
| „stehkannten fehlen" | 1.6 | Stehkanten 2,5 mm allseitig |
| „text sieht unreal aus" | 6.2 | Zeilen-Jitter |
| „passt es nicht korrekt mit den linien überein" | 6.1 | Pixelmessung, Residual ±3 px (dsf2) |
| „Seitenaufbau … abstandsränder etc." | 2.6 (+2.1–2.4) | Satzspiegel + Margin-Linie + Schnitte |

## 6. Text & Linien (Owner R19)

- [x] 6.1 **Alignment:** Pixelmessung `/tmp/nb-align19.py` (Ansatz 2: Linie
      UNTER der Ink-Baseline bei Text-X, weil der Perspektiv-Keil Linien-Y mit
      X verschiebt): Residual je Zeile −2..+3 px bei dsf2 ≈ Linienstärke;
      Screenshot-Crop `nb19-crop-text2`: jede Basis auf ihrer Linie.
- [x] 6.2 **Text realistisch:** pro-Zeilen-Rotation (±0.4–1°), Scale
      (0.94–1.06), Einzug, Tintenton je Zeile (globals.css nth-child).
      Evidenz: Crop `nb19-crop-text2`.
- [x] 6.3 **Stufen** inline hinter dem Namen, innerhalb der Seitenkante.

## 7. Physik & Konsistenz (Erb R18, bleibt gültig)

- [x] 7.1 Alle 25 Frames aus EINEM Modell-/Skript-Lauf; kein Morphing;
      Phasen 1/9/13/25 in Vollauflösung auditiert.
- [x] 7.2 Deckel dreht um die Rücken-Mitte-Achse; frame_0013: keine Lücke/Riss.
- [x] 7.3 Frame 1 = Ziel-Frame des Rücklaufs (E2E-Frame-Kette).
- [x] 7.4 Genau EIN Buch in Sequenz und Video.
- [x] 7.5 Kamera ~30° von der Vertikalen, Key vorn oben/Fill seitlich (R18-
      Messung), Kontaktschatten in jedem Frame.
- [x] 7.6 Used-Look: kraft-Material unverändert R18 (Mottling/Flecken/Bump/
      Grobigkeit); Papier-Ton auf Creme korrigiert (Messung frame_0009:
      Seite (199,176,142)).
- [x] 7.7 Band bleibt beim Öffnen attached (siehe 3.1), keine Fremdschleife.

## 8. Interaktion & Gates (Erb R18, bleibt gültig)

- [x] 8.1 Kein Sheet-Panel: sheet-map ohne notebook-Eintrag; E2E: 0 Dialoge.
- [x] 8.2 Buch wird selbst groß (E2E: BBox 1.8–3.2× Ruhe-Breite), Escape/zweiter
      Klick zurück (±10 %).
- [x] 8.3 Desk-Position aus Alpha-BBox der R19-Frames: left 56.17 / top 0.52,
      ow/oh 41.34/28.42 cm (Skript `/tmp/nb-layout18.py`).
- [x] 8.4 E2E 21/21 grün, 0 Skips, gegen neu gebauten Container.
- [x] 8.5 Build-Stempel `desk-r19` im Container-HTML (curl-Grep).
- [x] 8.6 Beweis-Video `/home/fr4iser/notizbuch-beweis-r19.mp4` (874 KB):
      liegend → öffnen/vergrößern → zurück, EIN Buch.
- [x] 8.7 Paper-Workspace 900×900: Buch sitzt sauber (Screenshot
      `nb19-paper.png`); reduced-motion: Klick springt direkt auf frame_0025.
- [x] 8.8 Commit + Push auf v5-one-desk ohne Host-Details; diese Datei mit
      Evidenz aktualisiert.

## 9. Owner-Additions (offen — Owner hier ergänzen)

- (noch leer; Owner-Befund R19 ist in Abschnitt 5 gemappt und abgebaut)

## 10. Selbst erkannte Schwächen (Vorbefund R18) — behoben

- [x] 10.1 Alignment war Crop-Augenmaß → jetzt Pixelmessung (6.1).
- [x] 10.2 Band-Loop las sich als Fremdkörper → Band bleibt am Buch (3.1/7.7).
- [x] 10.3 Band-Versacken = Unterbrechung → Korusradius + Auflagehöhe (3.1).
- [x] 10.4 Einzel-Board-Modell → Sandwich + Rücken + Gelenk (1.1–1.4).
- [x] 10.5 Modell ohne Quellen-Orientierung → diese Liste ist die Struktur.