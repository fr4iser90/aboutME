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
- **W2 (S/Entscheidung) Band-Umweg:** meine Schleife umläuft Kopf/Fuß
  (Moleskine-typisch). Als Alternative käme ein Umweg über den **Vorderschnitt**
  in Frage (Band vom Hinterdeckel über die Buchseite zum Vorderdeckel). Welche
  Topologie gilt, ist noch nicht entschieden — das braucht eine Entscheidung
  mit dem Owner, keinen Blindbau.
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

## 4. Owner-Befund (Platzhalter — Owner trägt ein, was er sieht)

- (leer — Owner-Liste folgt)

## 5. Was den nächsten Realismus-Schritt bringen würde (meine Reihenfolge)

1. W8 Handschrift: Ink-Textur/gebakente Striche (größter Effekt bei 2,5×).
2. W4 Seiten-Curl + Gutter-Falte + Stapel-Kante im Offenzustand.
3. W1 Band-Dehnung physikalisch korrekt (Poisson-Querschnitt).
4. W6 Kapitalband als Wrap statt Tab + W7 Ribbon-Taper.
5. W2 Band-Umweg-Klärung mit Owner (Entscheidung, nicht Blindbau).
6. W10 Cover-Textur auf Kraft-Faser umstellen.
7. W3/W13/W16 je nach Owner-Blick: Deckel-Biegung, Ruckler, Alignment bei
   Offengröße.