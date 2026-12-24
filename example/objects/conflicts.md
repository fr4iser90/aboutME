# Conflicts — Selbstbewertung Notizbuch-Animation (R19)

Diese Datei ist meine eigene Bewertung der R19-Notizbuch-Animation: was ich für
gut halte, was realistisch wirkt, und wo ich selbst Fehler oder Schwächen sehe.
Sie ist die Gegenlese zu `book-anatomy.md` (dort steht die Abnahme, hier
steht mein Kritik-Stand). Owner-Befund folgt in Abschnitt 4.

## 1. Gesamteinschätzung

- **Prozedurale Korrektheit (Anatomie/Physik des Modells): gut.** Alle Bauteile
  der Buch-Anatomie sitzen (Sandwich, Rücken, Gelenk-Kerbe, Stehkanten,
  Kapitalbänder, Leseband, Vorsätze, durchgehendes Band, Schnitte mit Fugen,
  Satzspiegel mit Margin-Linie). Keine Phase zeigt ein Bauteil, das physikalisch
  unmöglich wäre (kein Versinken, keine Lücke, kein Morphing).
- **Foto-Realismus auf Desk-Skala (Ruhezustand, ~470 px): befriedigend–gut.**
  Material, Schatten und Proportionen überzeugen auf Armlänge; der Used-Look ist
  dezent wie bestellt.
- **Foto-Realismus bei 2,5× Vergrößerung (offener Zustand): nur befriedigend.**
  Genau dort, wo das Auge hinunterschaut (Seite, Handschrift, Kopf), zeigen
  sich die meisten Rest-Schwächen (W4, W6, W7, W8, W9, W16).

## 2. Was realistisch wirkt (mit Evidenz)

- **S1 Objekt-Identität:** 25 Frames aus einem Modell-Lauf; Ruhe-, Zwischen- und
  Offenzustand zeigen dasselbe Objekt (Vollauflösungs-Audit f1/9/13/25).
- **S2 Band durchgehend und attached:** Auflagelinie 0,3–0,5 mm über Deckel-
  bzw. Seiten-Oberkante, Korusradius 2,5 mm ⇒ keine Unterbrechung im Ruhen;
  im Offenzustand liegt die obere Schiene am Block, die untere bleibt unter dem
  Hinterdeckel verankert — keine Fremdschleife.
- **S3 Anatomie-Vollständigkeit:** Sandwich, Rücken mit Gelenk-Kerbe (1,2 mm
  versenkt), Stehkanten 2,5 mm, Kapitalbänder, Leseband, Vorder-/Hinter-Vorsatz,
  Schnitt-Fugen mit Rausch-Jitter, Satzspiegel mit Margin-Linie — alles im
  Render sichtbar (Crops `nb19-a-*`).
- **S4 Scharnier:** Drehachse in der Rücken-Mitte des geschlossenen Stacks;
  offener Deckel liegt flach links auf (f25), Zwischenphasen ohne Riss (f13).
- **S5 Licht/Kamera gemessen:** View-Transform `Standard` gegen AgX, Key vorn
  oben / Fill seitlich (die Fresnel-Szene von hinten oben war ein früherer
  Fehler, behoben), Papier-Ton Creme gemessen (199,176,142 auf f9).
- **S6 Alignment gemessen statt geraten:** Residual je Zeile −2..+3 px bei
  dsf2 ≈ Linienstärke, Methode: Linie unter der Ink-Baseline bei Text-X
  (`/tmp/nb-align19.py`).
- **S7 Gates grün:** E2E 21/21 ohne Skips, Stempel `desk-r19`, Beweis-Video,
  Paper-Workspace und reduced-motion geprüft.
- **S8 Kontaktschatten** in jedem Frame (Schattenfänger, transparenter Hintergrund).

## 3. Wo ich selbst Fehler/Schwächen sehe (Kritik-Liste)

Gewichtung: S = sitzt sofort auf, M = beim Hinsehen/zweiten Blick, L = nur bei
sehr genauem Hinsehen oder in Bewegung.

- **W1 (M) Band-Dehnung in Zwischenframes:** das Band schrumpft über eine
  uniforme Scale; dabei wird der Strap-Querschnitt in z gestaucht ⇒ der Riemen
  wirkt in f9–f17 leicht flach/gedrückt. Echtes Gummi würde sich beim Dehnen
  verschmälern (Poisson), nicht stauchen. Fix: Querschnitts-Korrektur oder
  Form-Keys statt uniformer Scale.
- **W2 (S, entschieden in R20):** meine Schleife umläuft Kopf/Fuß
  (Moleskine-typisch). Owner-Entscheid R20 (O6): das Band wird vor dem
  Öffnen abgenommen — zur Seite gezogen, gedehnt, hinter dem Hinterdeckel
  verlagert; im Offenzustand darf kein Bandgurt über die Seiten liegen. Die
  Offenzustands-Topologie ist damit geklärt; die Schleife im Ruhezustand
  bleibt.
- **W3 (M) Steife Deckel-Drehung:** der Deckel rotiert starr um die Achse; ein
  echtes Deckel-Brett biegt sich am Falz (Crush). In Zwischenphasen wandern die
  Kopf-/Fuß-Ecken des Deckels weg vom Rücken-Bogen ⇒ kleine Keil-Naht an Kopf/
  Fuß sichtbar (f9/f13, Vollauflösung). Fix: Rücken-Biegung als separater
  Form-Key oder Deckel-Subdiv mit Bend.
- **W4 (M) Nur eine linierte Seite im Offenzustand:** die obere Seite liegt
  perfekt flach; kein Blatt-Curl, keine Gutter-Schattenfalte, keine
  Blatt-Stapel-Kante am Vorderschnitt wenn offen. Bei 2,5× liest sich das als
  „Druck-PDF auf Brett". Fix: Displacement-Curl an der Gutter + Stapel-Kante.
- **W5 (L) Vorsatz zu plain:** Creme-Fläche mit Micro-Bump; echte Vorsätze haben
  Muster oder Leinen-Textur, und das fliegende Blatt zeigt am Schnitt eine
  Stapel-Kante. Fix: Textur-Pattern + Schnitt-Kante.
- **W6 (M) Kapitalband als Rechteck-Tab:** aus gewissen Winkeln liest es sich als
  aufgeklebter roter Tab statt als umgewickeltes Gewebeband (f25 Kopf). Fix:
  halbrunder Wrap über den Rücken-Kopf statt Box.
- **W7 (L) Leseband gerade und flach:** Box-Ribbon ohne Spitzen-Taper und ohne
  leichte Wölbung; echtes Bändchen liegt mal leicht gekrümmt. Fix: Taper +
  leichter Bend via Simple-Deform.
- **W8 (M) Handschrift bleibt Schrift:** Caveat mit Jitter (Rotation/Scale/
  Einzug/Tintenton) — bei 2,5× sind die Striche aber weiterhin vektor-glatt und
  mit gleichbleibender Tintensättigung; intra-Wort-Baseline-Wobble fehlt.
  Der Review-Punkt „unreal anmutender Text" ist damit gemildert, nicht beseitigt.
  Fix: Strich-Textur (Ink-Alpha-Rauschen) oder gebakente Handschrift-Textur.
- **W9 (L) unregelmäßiger Zeilen-Abstand:** perspektivisch korrigierte Linien-
  Reihen führen dazu, dass manche Zeilen auf direkte Nachbarn stehen, manche auf
  jede zweite — echtes Notieren hat regelmäßigeren Rhythmus. Ästhetik, kein
  Physikalitätsfehler.
- **W10 (L) Cover-Textur wirkt Canvas:** Noise 35 + Bump 90 liest sich als
  Gewebe, nicht als Kraft-Board (Fasersprenkel wären besser). Noch nie vom
  Owner beanstandet, aber mein Augensaldo: „zu stoffig".
- **W11 (L) Buch steht 1,8 mm auf:** Hinterdeckel ruht auf der Band-Linie; bei
  flachen Winkeln klafft ein Schatten-Spalt unter Kopf/Fuß. Bei 30°-Kamera vom
  Kontaktschatten verdeckt; in anderen Kameras auffällig.
- **W12 (L) Ecken = Fase, kein Umbruch:** Bevel 1,8 mm rounded die Ecken, aber
  ein umgeschlagener Einband-Eck hat eine Naht-Linie. Derzeit nur angedeutet.
- **W13 (L) Ruckler beim Schließen:** 25 Frames auf 450 ms Rücklauf ≈ 18 fps
  effektiv — der Rückflug wirkt minimal ruckeliger als der Öff-Vorlauf
  (800 ms ≈ 31 fps). Fix: Rücklauf auf 550–600 ms oder Frames duplizieren.
- **W14 (L, Scope) kein Blatt-Wenden:** offener Zustand ist statisch; kein
  Seiten-Wenden-Interaction. Bewusst außerhalb des Auftrags, hier der
  Vollständigkeit halber notiert.
- **W15 (L) Kontakt-Schatten ohne Okklusions-Kern:** ein Key + Fill ⇒ weicher
  Schatten; unter Band-, Ribbon- und Deckel-Kontaktkanten fehlt die dunklere
  Okklusions-Kern-Linie. Auf Desk-Skala kaum sichtbar.
- **W16 (M) Alignment-Residual skaliert mit:** die top-Positionen sitzen in %,
  also skaliert das Residual (±1,5 CSS px auf Ruhe-Skala) mit der 2,5×-
  Vergrößerung auf ≈ ±4 px — in der Größenordnung der Linienstärke bei
  Offengröße. Der Owner-Blick wird es möglicherweise beanstanden; dann nachziehen
  mit offener-Größen-Messung statt Ruhe-Größen-Messung.
- **W17 (S) Kein Gelenk-Spalt, kein Scharnier-Falz:** der Deckel rotiert um
  die Stack-Mitte; der ~3–4,5 mm breite Gelenk-Spalt zwischen Rücken und
  Deckelbrett sowie der flexible Scharnier-Falz (Vorsatz/Rücken-Lining), der
  ihn überbrückt, fehlen → beim Öffnen wirkt der Deckel vom Rücken gelöst
  (Owner O5, f13 im Vollauflösungs-Frames sichtbar). Fix: Drehachse in die
  Gelenk-Linie, Gelenk-Spalt als Kerbe, Hinge-Fold als Streifen zwischen
  Deckelkante und Rücken (`book-anatomy.md` §1.4, Quellen in
  `book-animation.md` §6.1).
- **W18 (S) Leseband in der Seitenmitte:** ich hatte das Bändchen bewusst
  von der Kante weggerückt (Skill-Namen-Überschneidung); anatomisch falsch —
  es gehört am Kopf des Blockrückens an (mit dem Rücken verklebt) und liegt
  offen in der Gutter nahe am Gelenk (Owner O8; Quellen k-books.de /
  fw-medien.de). Fix: Wurzel am Rücken-Kopf, Offenzustand entlang der
  Gutter, Spitze über den Fuß-Schnitt; Ruhezustand verborgen oder kleine
  Spitze.

## 4. Owner-Befund R20 (2026-12-23 — neutral paraphrasiert, keine Original-Zitate)

- **O1 (positiv):** das Notizbuch im kleinen Ruhezustand sieht gut aus.
- **O2:** rote Vorstümpfe oben und unten am Buchrücken (Kapitalbänder als
  Tabs) — falsche Form, müssen den Rücken umschließen (→ W6,
  `book-anatomy.md` §3.2).
- **O3:** die Öff-Animation liest sich grundsätzlich gut, ist aber zu
  ruckelig (bestätigt W13).
- **O4:** dieselben roten Vorstümpfe sind in den Zwischenframes des Öffens
  sichtbar.
- **O5:** beim Öffnen wirkt der Vorderdeckel nicht mit dem Buchrücken
  verbunden; der Rücken muss mit dem Vorderdeckel verbunden bleiben und sich
  korrekt bewegen (→ neu W17: Gelenk-Spalt + Scharnier-Falz fehlen).
- **O6:** im offenen Zustand ist noch das Gummiband zu sehen; es muss vor dem
  Öffnen zur Seite gezogen werden und verschwindet hinter dem Hinterdeckel
  (→ W2 entschieden: Abnahme-Phase vor dem Öffnen).
- **O7:** die Handschrift-Texte werden erstmal entfernt (kommen nach der
  Schriftarten-Recherche zurück, dann exakt auf den Linien, nie offset).
- **O8:** das Lesezeichen sitzt falsch und wirkt wie ein Sticker; Anatomie
  nach Quelle: am Kopf des Buchrücken-Ansatzes befestigt, mit dem Rücken
  verklebt, liegt offen sehr nah am Rücken (→ neu W18, §3.3 korrigiert).
- **O9:** es sollen auch Blätter animiert werden bzw. das Buch später
  blätterbar sein;

### R21-Review (2026-12-24 — neutral paraphrasiert, keine Original-Zitate)

- **R1 (Verdict):** R21 wurde vom Owner auf Frame-Ebene als schlechter als
  R19 bewertet → **Rollback auf R19 gefordert und in R22 ausgeführt**.
- **R2:** das Gummiband wirkt in jeder Animation zu fehlen; die Animation
  wurde im Owner-Blick als fehlend/kaputt bewertet.
- **R3:** der Rücken sieht in der Vergrößerung falsch aus: liest sich als
  flaches Brett mit großen leeren Spalten (Luft) zwischen Rücken und
  Deckel/Block.
- **R4:** der Vorderdeckel wirkt weiterhin nicht mit dem Buchrücken
  verbunden.
- **R5:** der Hinterdeckel wirkt nicht mit dem Buchrücken verbunden.
- **R6:** am Lesezeichen klafft oben eine Lücke (die Wurzel ist optisch
  nicht angeschlossen).
- **R7:** rote Viereck-Artefakte (Leseband-Spitzenbox, Kapitalband-Kappen)
  lesen sich als Sticker.

## 5. Repriorisierung nach Owner-Befund R20 (Reihenfolge für den Umbau)

**R21-Status (2026-12-23):** Punkte 1–6 umgesetzt und verifiziert
(48-Frame-Sequenz, Diagnose- + Vollauflösungs-Audit, E2E 21/21, Beweis-Video,
Gates paper/reduced-motion). Punkte 7–8 bleiben offen. Bekannte Kleinigkeiten
aus dem R21-Audit (für den nächsten Schliff notiert): Kapitalband-Umwraps
stehen an Kopf/Fuß als Wrap über die Kante (anatomisch korrekt, am Foot etwas
prominent); Scharnier-Falz ragt am Kopfanschluss als kleine Lasche ~2 mm über
die Kerbe (nächster Schliff: Falz-Ende unter das Kapitalband verkürzen).

1. **W17 Rücken/Gelenk-Rig:** Gelenk-Linie als Drehachse, Gelenk-Spalt
   ~3–4,5 mm, Hinge-Fold — Deckel muss in JEDEM Frame mit dem Rücken
   verbunden wirken (Owner-O5).
2. **W18 Leseband-Anatomie:** Wurzel am Rücken-Kopf, offen in der Gutter
   nahe am Gelenk (O8).
3. **Band-Abnahme-Phase (W2/O6):** vor dem Öffnen zur Seite ziehen, dehnen,
   hinter dem Hinterdeckel verlagern; im Offenzustand unsichtbar.
4. **W6 Kapitalbänder als Umwrap** (Vorstümpfe raus, ≤1 mm Überstand, O2/O4)
   + W7 Leseband-Spitzen-Taper.
5. **W13 Ruckler:** ≥40 Frames, Öff ~1000 ms / Schließen ~700 ms (O3).
6. **Text entfernen (O7):** Handschrift-Overlay raus; Font-Recherche später,
   dann exakt auf den Linien.
7. Danach (Realismus-Stufe 2): W8 Ink-Textur, W4 Seiten-Curl/Gutter,
   W10 Kraft-Faser, W1 Poisson, W16 Alignment bei Offengröße.
8. **Zukunft (O9):** Blätter-Animation/Blättern — braucht Mehrblatt-Geometrie;
   dokumentiert, nicht gebaut.