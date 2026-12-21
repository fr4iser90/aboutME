# Design-Konzept v4 — „Scrapbook Collage" (Referenz-verankert)

Stand: 19.12.2026 · Status: implementiert (Freigabe erteilt, v4 live im Container)
Referenz: User-Bild `image (2).png` — analysiert per Direct-Vision-Call an
`ai.fr4iser.com` (19.12.2026, gemessen: Gateway akzeptiert Bilder, Modell
Qwen4-35B-A3B antwortet; der Bildpfad-Fehler war ein Gateway-Bug, gefixt und
verifiziert, s. §5).

---

## 1. Was die Referenz zeigt (Vision-Analyse, stichpunktartig)

- **Basis:** warmer Cremeton/Off-White mit **feinem Raster-/Grid-Muster**
  (Millimeterpapier-Optik), viel Weißraum unten
- **Oben:** minimale Nav (Name links, About/Work/Playground rechts, klein grau);
  dunkles senkrechtes **Lanyard-Badge** mit rundem Foto-Avatar;
  **zerrissenes Papier-Patch** mit Fotos (Pflanze, Getränk, Bleistift) +
  beiges **Klebeband**-Rechteck; **Ticket/Boarding-pass** mit Barcode
  („DESIGN X TECHNOLOGY")
- **Mitte:** großer **handschriftlicher Signatur-Name** + Versalien-Slogan
  („I THINK, THEN I BUILD", weite Sperrung); links **Vinyl-Platten-Karte**
  („PLAYLIST / Vibe Coding / 21 projects"); rechts **Kraftpapier-Board** mit
  **Polaroid-Clips** + Handschrift („capture moments"); darüber
  überlappend **Terminal-Fenster** mit Ampel-Buttons + Mono-Code („$ whoami")
- **Unten:** **gelber Notizsticker** mit Fließtext; mono-Zeilen mit Doodles,
  Mono-Boxen; kleine **„+"-Registermarken** in den Ecken
- **Farben:** cream · gelb (Notizzettel/Ordner/Bleistift) · schwarz/anthrazit ·
  kraft-braun · pflanzengrün · Polaroid-Weiß · grauer Text
- **Typo:** Script-Signatur (Name) · Grotesk-Versalien (Slogan) ·
  Mono (Code/Fließtext-Akzente) · kleine Sans (Nav)

Kernaussage: **helle Scrapbook-Wand aus physikalischen Objekten** — nicht dunkel,
nicht raster-fest, sondern dichte, kuratierte Collage auf Gitter-Papier.

## 2. Warum die aktuelle Seite daneben liegt

Die v1–v3-Versionen sind dunkle Editorial-Systeme (Raster, ein Medium pro
Sektion). Die Referenz lebt vom Gegenteil: helle Basis, viele kleine
Objekte mit Material-Haptik (Tape, Riss, Polaroid, Barcode, Vinyl),
Handschrift-Signatur, Mono-Terminal-Objekt, experimentelle Überlappungen.
„Weiß" ist dort kein leerer Grund, sondern **Papier mit Dichte** — der
frühere Befund „zu viel weiß" galt also leeren Flächen, nicht dem hellen Ton.

## 3. Konzept v4 — Seiten-Aufbau als Collage-Wand

### 3.1 Basis & Rahmen
- Hintergrund cream `#f5f0e3` + feines Grid (`rgba(23,21,18,0.05)`, 24px, beide Achsen)
- „+"-Registermarken in den vier Ecken des Viewports (Druckbogen-Rahmen, global)
- Korn-Textur bleibt dezent (opacity ≤ 0.04)

### 3.2 Typo & Handschrift
- Signatur-Name: **Caveat** riesig (wie Referenz), schwarz
- Slogan: Inter, Versalien, `letter-spacing: 0.3em`, klein
- Code/Fließtext-Akzente/Meta: JetBrains Mono
- Nav: kleine Sans, grau
- Handschrift-Annotationen (Caveat) mit Pfeilen über Objekte („↑ live", „★ geforkt")

### 3.3 Hero-Zone (= Referenz-Obere Hälfte, 1:1 nachgebaut, mit seinen Inhalten)
| Objekt (je 1×) | Inhalt hier |
|---|---|
| Lanyard-Badge (dunkel, vertikal, Rundfoto) | Avatar-Slot (Foto folgt) + „fr4iser · nixos" |
| Zerrissenes Papier-Patch + Tape | Foto-Slots: **Hunde** (werden später echte Fotos) |
| Boarding-Pass + Barcode | „PORTFOLIO · DESIGN × TECHNOLOGY · ADMIT ONE" |
| Signatur + Slogan | „Patrick B." + „ICH BAUE, DANN DENKE ICH NACH" |
| Vinyl-Karte | „PLAYLIST / Now shipping" + 5 Services als Tracks |
| Kraft-Board + Polaroid-Clips | zweite Foto-Wand (Hunde/Alltag), „capture moments" |
| Gelber Notizsticker | About-Kurztext aus `content/about_ger.md` |

Bewusst **nicht** nachgebaut: das Terminal-Fenster der Referenz (User-Entscheidung
19.12.2026) — das Terminal bleibt versteckt, s. §3.6.

### 3.4 Darunter: Sektionen als „Blätter" derselben Wand
- **Selected Works:** verstreute Drucke/Postkarten auf dem Grid, variede
  Formate (4:3, 1:1, 3:4, quer), Rotationen ±2–5°, Überlappungen, Hover richtet auf
- **Rack:** dunkles Terminal-Poster-Objekt (getapet, rotiert 1°), mono-Liste + LEDs
- **Archive:** ausgedruckte Wand-Kartei (bone-blatt, schwarzer Druck, vermillion-Markierung), Suche/Kategorien als handschrift-Tabs
- **Skills:** blackboard-blatt (neutral schwarz) mit Kreide-Handschrift + tapede Label
- **Journal/Contact:** env-gesteuert — aktuell `ENABLE_BLOG=false`,
  `ENABLE_CONTACT=false` ⇒ **beide verschwinden**; Footer = Colophon-Zeile + Ghost-Button
- Terminal bleibt versteckt: Zugang nur über den Footer-Ghost (`···`); **kein
  Fenster-/Teaser-Objekt auf der Seite** (bewusst entfernt)

### 3.5 Farb- & Element-Budget
- Feldakzente: gelb `#e8c547`, kraft `#b08968`, grün `#4a7c59`, anthrazit `#171512`;
  vermillion `#e2492e` nur als Markierung (Sterne, Fokus, Auswahl)
- Jedes physische Objekt ≤ 2× (Registermarken = Rahmen, nicht Element;
  Polaroid-Clips = eine Gruppe auf einem Board)
- Motion: GSAP-Parallax auf Schichten + Hover-Richtung; keine Marquees, keine Dauerschleifen

### 3.6 Terminal — hidden, aber ins Design integriert
- Zugang unverändert versteckt: Footer-Ghost `···` (Hint-Glow bleibt)
- **Kein Teaser-/Fenster-Objekt auf der Seite** (aus dem Hero entfernt)
- Beim Öffnen als physisches Objekt der Wand inszeniert: dunkler Druck mit
  Tape-Ecken (Material-Sprache wie Patch/Board), Cream-Rand statt Vollbild,
  Caveat-Annotation daneben („echtes System ↔ hier emuliert")
- Inhalt bleibt die originalgetreue NixOS-Emulation (Login via `.env`,
  fakeFilesystem, Puzzles, Permissions) — sie spiegelt die reale Umgebung und
  braucht deshalb weder CTF-Text noch Teaser
- Optionale Inhalte (1 + 2 implementiert 19.12.2026):
  1. versteckte Datei `.about.md` im fake FS, die den About-Text aus `user.json`
     spiegelt (`cat .about.md`) — Website und Terminal erzählen dieselbe Geschichte
  2. `ps`/`top` spiegeln die echten Services aus `services.json`
     (Prozessname + Domain als args) — das Terminal ist ein Spiegel der Real-Umgebung
  - Die FS-Struktur liegt in `fake-os-structure.json`; die Datei ist maschinenspezifisch
    und laut `.gitignore` bewusst lokal (wie terminal-user-info.json). Ein frischer
    Clone startet deshalb ohne FS-Struktur; Deploy läuft aus dem Worktree.

### 3.7 Bild-Konventionen — wo du Fotos addest (implementiert 19.12.2026)
- Quelle: `content/data/` — gitignored, deine Originale bleiben privat
- Pipeline: `pnpm generate` → `scripts/data-generation/sync-images.js` resized
  (JPEG ≤ 1600 px; PNG mit Alpha für Cutouts) nach `frontend/public/images/`
- Slot-Zuordnung in `frontend/src/lib/images.ts` (badge/patch/cutouts/board/
  fishing/everyday) — tauschen = eine Zeile ändern
- Cutouts (transparentes PNG) hängen ohne Rahmen direkt aufs Grid mit
  Drop-Shadow — die „physikalische"-Haptik der Collage
- Album-Fotos später: Dateien in `content/data/`, neuer Slot in `images.ts`

## 4. Implementierungs-Plan (erst nach Freigabe)
1. Marquee entfernen
2. `.env` → `config.json` beim Generate (Env ist Wahrheit; blog/contact raus)
3. Basis: cream + grid + registermarken
4. Hero-Collage 1:1 nach Referenz (Objekte oben, Inhalte swap)
5. Works-Verstreuung, Rack-Poster, Archive-Kartei, Skills-Board
6. Handschrift-Annotationen + Terminal-Overlay als getappter Druck (hidden)
7. E2E + Screenshots + Commit

## 5. Vision-Gate: Ursache + Fix (geschlossen 19.12.2026)
1. **Symptom:** `read_file` auf Bilder > 2 MB → `400 missing_model` vom Gateway
2. **Ursache (gemessen):** die CLI serialisiert `model` **nach** den Messages
   (valides JSON); das Gateway parst Bodies > 2 MB nur per Regex über die ersten
   32 KB ⇒ der model-Key hinter dem Base64-Bild war unsichtbar. Nicht die CLI,
   nicht der Cache, nicht das Backend
3. **Fix (deployed):** `LocalAI-GateWay/app/auth/check.py`
   `_JSON_FULL_PARSE_LIMIT` 2 MB → 32 MB; Trunkierung in `app/vision_route.py`
   entfernt; Regressionstests in `tests/test_auth_models.py` + `test_vision_route.py`
   (Suite: 449 passed)
4. **Verifiziert end-to-end:** 1,9-MB-PNG läuft durch den CLI-Bildpfad (davor 400)

---

## 6. V5-Kandidat (21.12.2026) — „Creative's Desk / Personal Design Archive“

**Status: Notiz + Durchdenken auf User-Wunsch — KEINE Umsetzung, keine Code-Änderung.**

**User-Idee:** Pinnwand abschaffen; Konzept wird Schreibtisch-Collage: Dinge liegen
übereinander, sind teils verdeckt, wurden verschoben, gesammelt, bearbeitet — statt
ange pinned. Persönlicher, hochwertiger, weniger Pinterest-/Scrapbook-Template.
Element-Ideen: Fotos, Briefe, Notebook, Kaffee, etc.

**Einschätzung:** Ja — und weniger Bruch als Vervollständigung von v4: die Wand besteht
bereits aus physikalischen Objekten; es fehlt die Benutzungs-Erzählung (ange pinned =
statisch, hingelegt = bearbeitet). Das Interaktions-Modell wird ehrlicher: die bisherigen
Occlusion-Hacks (F1, F8, F9, F13 — Pass hängt hinter dem Board) entstehen exakt aus
„hängt dahinter"; am Desk ist Stapelung die natürliche Ordnung: das obere Objekt wird
zuerst weggehoben, das darunterliegende legt sich frei. Der Peel-Kern (Clone, Gewichte,
Settle, Stick-Slip, Backdrop, Restore) überlebt fast unverändert; wechseln Material-
Vokabular, Layout-Grammatik und Halter. Der Settle-Intro in ScrollReveal inszeniert die
Objekte bereits „auf den Tisch gelegt" — die Desk-Sprache ist im Motion-System angelegt.

### 6.1 Fläche
- Desk bleibt **Papier**: Cream-Grid vollflächig (Identität bleibt), kein wörtliches
  Holz-Feld (braun/grau als Basis ist Tabu; Holz läge zudem als Stock-Illustration auf).
- Der Desk wird über **Props am Rand** lesbar: Kaffeerand-Fleck (nur Fleck), Bleistift +
  Radierkrümel in der Margin, Washi-Tape-Rolle in der Ecke, Paperclip-Streuung — Props
  ohne Peel, jedes ≤ 1×.

### 6.2 Objekt-Vokabular (Budget: je ≤ 2×, jeder Streifen/Clip ein Unikat)
| Desk-Objekt | Inhalt (Mapping aus v4) |
|---|---|
| Briefe/Umschläge (Airmail-Streifen, Handschrift) | About-Text, Contact |
| Notebook/Sketchbook (Cover + Gummiband oder Tape) | Works-Intro bzw. Skills |
| Polaroids, Filmstreifen | Fotos (bleiben) |
| Postkarten/Drucke, variede Formate | Works |
| Vinyl-Sleeve (bleibt) | Playlist/Services |
| Badge mit **aufgewickeltem** Lanyard (liegt, nicht hängt) | Identität — Strap bleibt, wie jetzt |
| Sticky-Notes, Archiv-Karten | Notizen, Archive |
| Cutouts als Sticker (mit Peeleffekt-Kante) | Hunde |
- Halter-Vielfalt als neue Trinität: **Washi-Tape** (Stick-Slip bleibt),
  **Paperclip** (rutscht mit klackendem Mini-Impuls ab), **Gummiband** (dehnt, schnappt
  zurück) — nie identisch gestapelt, Variante-Zählung wie in den Design-Regeln.

### 6.3 Stapelung statt Hängen
- Physikalische Stapel-Reihenfolge pro Zone; Überlappungen nur **teilweise** (echte Stapel
  verdecken nie ganz) → **Occluder-Plate entfällt als Klasse**: Phase-1-Auszug wird zum
  natürlichen „oberes Objekt beiseite schieben, dann eigenes heben".
- DOM-Order = Stapel-Order (wie jetzt), aber das Layout wird als Stapel komponiert, nicht
  als Gitter-Wand.

### 6.4 Was überlebt / was wechselt
- **Überlebt:** PeelManager-Kern (SPECS, Clone, Gewichte, Settle, Restore), Palette/Typo/
  Handschrift, verstecktes Terminal, Daten-Pipeline, E2E- + Screenshot-Harness,
  Element-Budget-Regeln.
- **Wechselt:** Hero-Layout (Wand → Desk-Zonen), Objekt-Materialien (Board → Notebook
  usw.), Halter-CSS, SPECS `under` → `stack`-Reihen, Intro-Feintuning.

### 6.5 Risiken
- (a) Drift in generische Desk-Illustration → Gegenmittel: Dichte, Überlappungen,
  Druck-/Scan-Materialität und Handschrift behalten; der Desk ist eine **Fläche**, keine
  3D-Szene.
- (b) Mobile: Zonen stapeln vertikal, gleiche Responsive-Disziplin wie jetzt.
- (c) Aufwand: Umbau von Hero + About in Wellen, kein Rewrite; Peel-Mechanik wiederverwendbar.

### 6.6 Entscheidungen, die wir vorher gemeinsam treffen sollten
1. Fläche: Papier-Desk (Empfehlung) vs. Holz-Zone am Rand?
2. Sektionen als Desk-Zonen auf einem langen Desk vs. separate „Blätter" (Works-Verstreuung
   liest schon als verstreute Drucke)?
3. Kaffee: reiner Rand-Fleck (Empfehlung) vs. Tasse als echtes Prop?
4. Halter-Trinität Washi/Paperclip/Gummiband bestätigen (Empfehlung)?
5. F14 (Tape wirkt kleben) im Halter-Redesign mitführen statt separat fixen (Empfehlung).

---

## 7. V5b-Kandidat (21.12.2026) — „One Desk. One Viewport.“ (notiert + analysiert, KEINE Umsetzung)

**Bezug:** Der Gegenvorschlag aus §6 (Papier-Desk, scrollbar) bleibt eigenständige Option —
User überlegt noch. V5b nutzt dieselbe Material-/Objektsprache, ersetzt aber die
Scroll-Architektur durch eine einzige Komposition.

**Idee (User + externe Analyse, 21.12.):** Desktop = eine einzige, nicht scrollbare
Komposition („digitales Stillleben"): alle Inhalte liegen gleichzeitig auf dem Desk als
echte HTML-Objekte (keine flache Grafik). Objekte sind zugleich Navigation: Klick öffnet
das jeweilige Detail. Mobile = eigenständiges, vertikal scrollbares Layout.

### 7.1 Verdict: Ist es schwieriger?
Zweiteilige Antwort — die Befürchtung trifft das Schwierige, aber nicht das Animations-Teil:

- **Interaktions-/Animationstechnik: nein, die haben wir schon.** Das Peel-System
  (Clone, Lift-to-Camera, Backdrop, Restore, Escape/Fokus) ist genau die Detail-Inszenierung
  für „Objekt anklicken → Inhalt kommt zum Betrachter". Es fehlt nur ein zweiter Open-Modus
  für lange Inhalte (Papiere-Bogen-Overlay).
- **Layout-/Kuratierungs-Arbeit: ja, deutlich.** Die eigentliche Schwierigkeit sitzt dort,
  wo die externe Analyse sie richtig sieht: endliche Viewport-Fläche vs. Inhaltsmenge.
  Zwei Hebel machen das beherrschbar:
  1. **Desk = Teaser-Fläche:** nur ~10–14 Objekte liegen sichtbar auf dem Desk; der volle
     Inhalt (Works-Liste, Skills, Archiv, About, Kontakt) lebt in Overlays, die aus den
     Objekten heraus „aufgefaltet" werden. Kuratierung wird damit Design-Aufgabe
     („was liegt auf dem Desk?") statt Platzproblem.
  2. **Viewport-Range ehrlich definieren:** flüssig non-scroll nur ab z. B. 1280×720
     (Aspect > 1,2); darunter greift das vertikale Scroll-Layout (Mobile-Fallback ist
     ohnehin nötig). Kein `overflow: hidden`-Erzwingen, sondern zwei echte Layouts.

### 7.2 Technische Linie (Empfehlung)
1. **Zonen-Grid statt fester Pixel-Komposition:** Desk-Zonen als CSS-Grid-Areas (Identität
   links oben, Works Mitte, Archiv rechts, Kontakt unten rechts …), Objekte sitzen in
   Zonen mit Rotation/Teilüberlappung — asymmetrisch bleibt, aber strukturiert.
2. **Fluid skalieren:** Objekt-Größen in `vmin`/`clamp()`, Typo mit Clamp + Floor
   (A11y-Minimum). Keine feste Design-Canvas mit `transform: scale` (Text scharf, Zoom und
   Font-Scaling funktionieren); Scale-Canvas nur als Notnagel für Lücken im Fluid-Bereich.
3. **Zwei Open-Modi:** physischer Lift (bestehender Peel-Clone) für kurze/Identitäts-Objekte
   (Badge, Notiz, Polaroid, Filmstreifen); Papiere-Bogen-Overlay für Listen/Fließtext
   (Works, Skills, Archiv, About, Kontakt) — größere Blatt-Fläche mit echtem Inhalt,
   Close via ×/Escape.
4. **Tastatur/A11y:** Tab-Ordnung = Desk-Ordnung; Fokus-Ring als gedruckter Ring (Print-
   Ästhetik); `aria-modal` auf Overlays; DOM behält semantische Headings/Links — Screenreader
   lesen die Komposition wie ein Dokument; `prefers-reduced-motion` wie jetzt respektiert.
5. **Was einfacher wird:** keine Scroll-Triggers, keine Parallax, keine Sektions-Übergänge.
   First-Paint ist dichter, SSG bleibt. Harness erweitern: Multi-Viewport-Gate
   (1280×720, 1440×900, 1920×1080 + Mobile) im E2E-/Screenshot-Zyklus.

### 7.3 Objekt-als-Navigation (konkretes Mapping)
| Desk-Objekt | Öffnet | Modus |
|---|---|---|
| Badge (Identität) | Profil-/About-Karte | Lift |
| Fotostapel/Polaroid | Foto-Wall (Dogs) | Lift |
| Brief/Umschlag | About-Text | Bogen |
| Notebook/Sketchbook | Skills | Bogen |
| Archivmappe/Karten | Projekt-Archiv (Suche/Kategorien) | Bogen |
| Works-Postkarten (je 1 Klick) | Projektdetail | Bogen |
| Vinyl-Sleeve | Playlist/Services | Lift |
| Umschlag Kontakt | Kontakt | Bogen |
| Dunkler Druck „···" am Rand | Terminal (versteckter Zugang — s. 7.4.4) | Lift |
- Halter wie §6.2 (Washi/Clip/Gummiband); jedes Navigations-Objekt max. 1×, Cutouts als
  Sticker ohne Ziel.

### 7.4 Entscheidungen, die wir vorher treffen müssen
1. **Kuratierung:** Desk zeigt nur Teaser (~10–14 Objekte), voller Inhalt in Overlays —
   zustimmen? Das ist die eigentliche Bedingung für V5b.
2. **Min-Viewport:** flüssig non-scroll ab ≥ 1280×720, darunter vertikales Layout — ok?
3. **Zwei Open-Modi** (Lift vs. Bogen) bestätigen?
4. **Terminal-Zugang:** auf dem One-Viewport-Desk ein dezentes Desk-Prop (kleiner dunkler
   Druck „···") als Zugang, oder Footer-Ghost behalten?
5. **Mobile:** scrollbare §6-Layouts als Fallback wiederverwenden oder eigene kompilierte
   Mobile-Komposition?
6. **Reihenfolge:** Empfehlung: direkt V5b als Zielbild, aber in Wellen — (1) Desk-Objekte +
   Halter auf scrollbarer Fläche (= V5a-Stand), (2) Zonen-Grid + Bogen-Overlay-Modus,
   (3) Non-Scroll-Range + Fallback. Erst dann ist der Non-Scroll-Umbau ein Layout-, kein
   Mechanik-Problem.

### 7.5 Risiko-Check gegen die externe Analyse (Kurzantworten)
- „Wenig Platz für Inhalte" → gelöst durch Overlay-Kuratierung (7.1.1)
- „Kleinere Monitore schwieriger" → Viewport-Range + Fallback (7.1.2)
- „Typo/Beschreibungen zu klein" → Text in Overlays, nicht auf dem Desk; Clamp-Floor
- „Responsive anspruchsvoll" → stimmt; daher Multi-Viewport-Harness als Gate
- „Nur echte HTML-Elemente" → ok, kein Bild-Flattening; Props (Kaffee-Fleck etc.) als
  kleine CSS-/SVG-Flächen

---

## 8. V5-Zielbild (21.12.2026) — Entscheidungen fest, Komposition validiert

**Status:** Zielbild + Strategie ausgearbeitet; **keine Umsetzung, kein Commit.**
Visueller Layout-Entwurf (interaktiv, Viewport-Umschalter + Annotations-/Layer-Toggle):
Artifact „One Desk — Layout-Entwurf V5", Quelle `/tmp/desk-mock.html`.

### 8.1 Festgelegte Entscheidungen (User, 21.12.)
1. 10–14 kuratierte Desk-Objekte; Desk = visuelle Navigation, keine volle Inhaltsdarstellung
2. Non-Scroll-Desktop ab 1280×720; darunter eigenes Fallback; Mindestgröße an Inhalten
   validiert (§8.3)
3. Zwei Open-Modi: Physical Lift (kurze Inhalte) + Paper-Overlay (umfangreiche Inhalte)
4. Terminal bleibt dezentes dunkles Desk-Objekt (Teil der Creative-Technologist-Identität)
5. Mobile: eigenständige vertikale Paper-Workspace-Komposition, keine Skalierung
6. Wellen: (1) Desk-Objekte + visuelle Sprache, (2) Overlay-Mechanik, (3) Non-Scroll-Zonen
Zusätzlich: Cream-Grid bleibt Hintergrund; kein Holz, keine realistische Desk-Fotografie;
Objekte aus Papier/Fotografie/Atelier-Props; Hierarchie 3 Haupt / Sekundär / Deko;
nicht alles interaktiv; kuratierte Komposition; Overlays wie echte Dokumente.

### 8.2 Komposition (Positionen in % der Viewport-Fläche, gemessen am Mockup)
**H1 — Hauptobjekte (3):**
| Objekt | pos | Größe | z | öffnet |
|---|---|---|---|---|
| Works-Stack (3 Karten fächerförmig) | 30/16 | 38×50 | 40 | sheet: Works-Ordner |
| Brief/Airmail (About) | 3.5/28 | 26×19 | 30 | sheet: About |
| Notebook/Sketchbook (Skills) | 70/10 | 25×34 | 30 | sheet: Skills |
**H2 — Sekundär (6):**
| Objekt | pos | Größe | z | Modus |
|---|---|---|---|---|
| Badge (Lanyard aufgewickelt) | 4/5 | 8.5×20 | 35 | lift: Profil |
| Foto-Strip (3 Polaroids) | 7.5/56 | 22×11 | 32 | lift: Dogs |
| Vinyl-Sleeve | 36/62 | 13×16 | 20 | lift: Playlist/Services |
| Archivmappe | 71/40 | 22×22 | 29 | sheet: Archiv |
| Kontakt-Tag | 76/76 | 12×8 | 33 | sheet: Kontakt |
| Terminal-Druck „···" | 20.5/44 | 9×6.5 | 25 | lift: Terminal |
**Deko (5, nicht interaktiv):** Kaffee-Rand 66/34 (z12), Bleistift 44/88 (z10),
Washi-Rolle 92/4 (z12), Paperclips 60/58 (z45), Motto-Sticky 26.5/58 (z45) — 14 Objekte.

**Layering — nur partielle Kanten-/Eck-Tucks (Sicht-Anteile gemessen):**
- Brief > Terminal-Druck (42–46 % sichtbar) · Works-Stack > Vinyl (69 %) ·
  Notebook > Archiv (78 %) · Notebook > Kaffee-Rand (~50 % verborgen, Fleck-Spur) ·
  Clips + Sticky liegen ÜBER dem Stack („verschoben/bearbeitet"-Spuren).
- Sonst keine Überlappungen zwischen interaktiven Objekten (auf allen 5 Viewports gemessen).

### 8.3 Mindestgrößen-Validierung (gemessen, nicht geschätzt)
Methode: Mockup als Mess-Instrument, Playwright über 5 Viewports; Kriterien: keine
Out-of-Bounds-Objekte, keine unbeabsichtigten Kollisionen interaktiver Objekte,
Label-Font-Floor ≥ 11 px, Tucks halten ≥ 40 % Sichtbarkeit.
| Viewport | min-Label | Kollisionen | out-of-bounds |
|---|---|---|---|
| 1280×720 | 11 px | keine | keine |
| 1366×768 | 12 px | keine | keine |
| 1440×900 | 13 px | keine | keine |
| 1920×1080 | 17 px | keine | keine |
| 1152×648 | **10 px** | — | — |
→ **1280×720 ist die echte Untergrenze** (darunter fällt der Label-Floor unter 11 px).
Fließtext sitzt nicht auf dem Desk, sondern in den Overlays (viewport-unabhängig
≥ 14–15 px) — die bindende Schranke ist der Label-Floor, genau das misst die Tabelle.

### 8.4 Technische Umsetzungs-Strategie
- Desktop: `100dvh`-Container; `overflow: hidden` nur innerhalb
  `@media (min-width:1280px) and (min-height:720px)`; darunter normaler Fluss.
- Zonen-Grid (12×8 benannte Bereiche) + Objekte als absolute Kinder in %; Größen in
  `clamp(vw/vmin, floor)`; keine transform-scale-Canvas (Text scharf, Zoom/a11y ok).
- PeelManager-Erweiterung: `mode: 'lift' | 'sheet'` in SPECS. Sheet = GSAP-FLIP von der
  Objekt-Rect zur zentrierten Papiere-Blech-Fläche mit echtem React-Inhalt
  (`role=dialog`, `aria-modal`, Escape/× schließt); Papier-Sprache: Deckle-Kante via
  clip-path, Knick-Falte, Satzspiegel, Handschrift-Annotation — keine SaaS-Rounded-Corners,
  kein Blur-Backdrop.
- A11y: Tab-Ordnung = DOM = Desk-Ordnung; gedruckter Fokus-Ring;
  `prefers-reduced-motion` wie jetzt; semantisches DOM bleibt (Headings/Links).
- Harness: E2E + Screenshots auf 4 Viewports + Mindestgrößen-Probe (Label ≥ 11 px,
  Kollisions-Check gegen die intendierte Tuck-Liste) als Gate für Welle 3.

### 8.5 Wellen (Umsetzungs-Reihenfolge)
- **W1:** Desk-Objekte + Material-Sprache auf der bestehenden Scroll-Seite (Hero-Collage →
  Desk-Zonen); Halter-Trinität Washi/Paperclip/Gummiband; F14 mitführen (Tape-Flug auf
  eigene Peel-Lage über dem Clone).
- **W2:** Sheet-Overlay-Modus + Navigations-Mapping (9 Ziele); Lift bleibt bei Badge/
  Strip/Vinyl/Terminal.
- **W3:** Non-Scroll-Range + Fallback + Mobile-Paper-Workspace; Harness-Gate; danach der
  gewohnte Zyklus (build → docker → E2E → Screenshots → Commit/Push).
### 8.6 V5.1 — „Ungeordneter Tisch" (User-Feedback nach W1, 21.12.)
W1-Wirkung war „zu generisch" — User-Soll: mehr Briefe/Papier, Cutouts zurück,
Laptop rauf, Tisch soll wie unaufgeräumt wirken. Umgesetzt als W1.5:
- **Laptop** (`.c-laptop`, 3%/74%): das Terminal lebt auf dem Schirm statt als
  loser Druck (`.c-term` entfernt); Deckel dunkel mit Mono-Zeile + Glow, Base mit
  Trackpad-Nut; `padding-right: 30%` auf der Mono-Zeile, damit sie vor dem
  Überlapp bricht.
- **Briefumschlag** (`.c-envelope`, 60%/64%): Kraft mit Marke (gestrichelt),
  Stempel „21.12.", Handschrift „für dich —", Sub „journal · notizen" (W2-Ziel);
  das Kontakt-Tag tucked über die rechte Ecke.
- **Hunde-Cutouts** (`.c-cut1/2/3`): Jonny lugt hinter der Works-Oberkante hervor
  (z 38 < 40), das liegende Chihuahua unter der Vinyl-Ecke (z 18 < 20), das
  gähnende rechts unten neben der Serviette — Cutouts liegen ohne Rahmen direkt
  auf dem Tisch (Drop-Shadow wie im alten Collage-Set).
- **Serviette** mit Kaffeerand (Deko, z 9), Bleistift liegt über ihrer Ecke.
- **Unordnung:** Rotationen verstärkt (Strip −4°, Archive +2.5°, Tag −3°, Vinyl +3°);
  Tucks bleiben messbar (letter>strip, notebook>archive, tag>envelope).
- Verifikation: Build/E2E 4/4 (Selektoren `.c-laptop`, `.c-envelope`, `.cutout` ×3
  angepasst), Screenshots 1440×900 + 1280×720 + 390×844. Bei 1280 ragt die
  Strip-Ecke bewusst in die obere Schirmkante (Layering, Schirm ≥ 90 % lesbar).

## 9. Design-System & Roadmap (Stand 21.12.2026 — entschieden, überschreibbar)

Warum: W1.5 wirkt, aber Positionen liegen in CSS, Specs in TS, Tucks nur im Kopf.
Ein professioneller Ablauf braucht eine einzige Quelle + messbare Regeln.

### 9.1 Vokabular (eine Wahrheit)
- **Desk/Stage/Objekt/Rolle** (H1 · H2 · Deko) · **Halter** (washi · clip · band) ·
  **Tuck** = deklarierte Verdeckung · **Sicht-Anteil** = gemessener Anteil der
  Objekt-Fläche · **Identity-Zone** = Informationsträger eines Objekts (Brief =
  Textblock, Vinyl = Tracklist, Archiv = Label, Laptop = Schirmzeilen …) ·
  **Lift** = die Interaktion (Code-Name seit R2: `lift`).
- **Rename (entschieden, erledigt in R2):** Doku + aria-labels seit §9 „lift"; der
  komplette Code-Rename (`PeelManager → LiftManager`, `.peel-* → .lift-*`,
  `data-peel → data-lift`) lief als EIN mechanischer Commit in R2. Die historischen
  Abschnitte §§6–8 und PEEL-AUDIT.md behalten die alte Bezeichnung als Audit-Spur
  (F-Nummern werden in Code-Kommentaren zitiert).

### 9.2 Sichtbarkeits-Budget (berechenbar, nicht geschätzt)
- **Regel I (Identity):** die Identity-Zone eines interaktiven Objekts ist in allen
  Ziel-Viewports ≥ 95 % sichtbar — Verdeckungen dürfen nur Randzonen treffen.
- **Regel II (Fläche):** Gesamt-Fläche interaktiver Objekte ≥ 55 % sichtbar; Deko frei.
- **Regel III (Tuck-Liste):** jede Verdeckung ist deklariert (Occluder + erwarteter
  Sicht-Anteil ± 5 %); undeclared overlap = Bug.
- **Messung:** Playwright-Probe (`tests/desk-visibility.spec.ts`) sampled ein 25×25-
  Punktraster der Objekt-Rect via `elementFromPoint`; sichtbar = Treffer auf
  Objekt/Kinder ÷ alle Punkte. Die Identity-Zone (Selektor-Liste in `desk-scene.ts`)
  wird als Vereinigungs-Rect der Parts separat gesampled — leere Text-Flächen treffen
  das Objekt selbst und zählen sichtbar.
- **Stand 21.12 (R1): Gate grün auf allen 4 Viewports (8/8 E2E).** Gemessene
  Scharten je Objekt (Fläche a / Identity i): letter 94/99.7 · works 98/98.2 ·
  notebook 98/100 · badge 100/100 · strip 96/100 · vinyl 65/99.8 · archive 78/100 ·
  tag 96/96 · laptop 99/100 · envelope 79/100 · cutouts 82–100. Der frühere 1280-
  Verstoß (Strip-Ecke über Laptop-Schirm) ist per Positionskorrektur weg: Laptop
  top 76 % / z 33 vor dem Strip, Strip-Padding px, Zeilenbruch via padding-right.
- **Deklararierte Tucks (Szene):** cut3→envelope (Umschlag-Kante liegt als Lippe auf
  dem Cutout, je Viewport 2–12 % der Cutout-Fläche) · vinyl→works ·
  envelope→tag/clips/works · strip→laptop · cut1→works · archive→notebook ·
  ring→archive/notebook · taperoll→notebook · napkin→pencil.
- **Lehre 1 — %-Padding:** %-Padding auf `.obj`-Elementen rechnet gegen die
  STAGE-Breite, nicht gegen die eigene Breite; bei border-box bläst die Box auf
  Padding-Größe auf (Motto: 9 % Breite + 8 %-Padding → 230 px, verdeckte den
  Kontakt-Tag auf 32–47 %). Desk-Padding ist deshalb durchgehend px.
- **Lehre 2 — Kaskaden-Reihenfolge:** `.sticky` stand später in der Datei und
  überschrieb `.d-motto` stillschweigend (Mono 20/22-Padding → Text über die
  Notiz-Kante). Spezifisch (`.sticky.d-motto`) macht die Deko-Regel deterministisch;
  Motto-Text (Handschrift, 2–3 Zeilen) sitzt jetzt vollständig in der Notiz
  (Szene-Höhe 10 %).
- **Gate:** Probe läuft ab R1 in jedem Deploy-Zyklus mit — rot = Commit-Stopp.

### 9.3 Motion-Grammatik (Klassen statt Einzelfall-Raten)
- **P — Papier mit Halter:** Halter lösen sich (Stick-Slip + Fly-Layer) → Lift.
- **H — schwer** (works, notebook, laptop): ohne Halter, weight ≥ 0.9, kleines Landekippen.
- **L — leicht** (tag, strip, cutouts, envelope): schnell, power2.out.
- **S — Strap bleibt:** badge.
- **O — Sheet-Overlay:** W2 (FLIP vom Objekt-Rect zur Papiere-Blech-Fläche).
- SPECS bleibt objektbezogen (weight/ease/holders/under); die Klasse liefert Defaults,
  Overrides nur wo das Objekt abweicht — „für die meisten korrekt, objektbezogen" = genau das.

### 9.4 Inspektor („alle anschauen")
- Dev-Route `/desk-sheet` hinter Env-Flag (`ENABLE_DESK_SHEET`, wie ENABLE_TERMINAL):
  Roster aller Objekte in Originalgröße + Spec-Tabelle (Rolle, Halter, weight, z,
  Tuck-Liste, Identity-Zone) + Lift-Preview pro Objekt isoliert (ohne Backdrop).
- Vorteil gegen ein statisches Contact-Sheet: es zeigt die LIVE-Wahrheit (Positionen,
  Halter, Specs), nicht eine Kopie.
- **Umsetzung (R2 erledigt):** Objekt-Materialien liegen in `components/desk/objects.tsx`
  und werden von Hero (Komposition) und Sheet (Einzel-Schau) geteilt — das Roster
  rendert dieselben Komponenten, misst jede Objekt-Box aus dem eigenen Layout
  (`offsetWidth/Height`, rotationssicher) und skaliert uniform in die Karte.
  Lift-Preview über `data-lift-preview` am Objekt: der LiftManager lässt Backdrop
  und Okklusions-Plate weg. Gate ist Server-Laufzeit-Env (`force-dynamic`,
  `ENABLE_DESK_SHEET`), compose-Yml reicht es durch — anders als der Terminal-Flag
  (config.json, Build-Zeit) also ohne Rebuild umschaltbar:
  `ENABLE_DESK_SHEET=1 docker compose up -d portfolio`.

### 9.5 Ablauf — wie Profis das machen
- **Designer:** Objekt-Bibliothek (Asset-Karte je Objekt: Material, Größen-/Rotations-
  spanne, Halter, Rolle) → Artboard-Komposition mit Tuck-Liste → Material-Tokens →
  Motion-Studie → Review auf mehreren Viewports.
- **Devs:** Scene-Config als einzige Quelle (`desk-scene.ts`: id, role, pos, z, tucks,
  holder, weight, identity-zone) → CSS/JS/Peelspezs konsumieren → Probes +
  Visual-Regression → Inspektor für den Review-Loop.
- Unsere Lücke bis jetzt: drei Quellen (CSS/TS/Kopf) → R1 konsolidiert das.

### 9.6 Roadmap
- **R0** (diese Sektion): Vokabular + Budgets + Grammatik — entschieden 21.12.
- **R1:** `desk-scene.ts` konsolidieren + Sichtbarkeits-Probe (4 Viewports) als Gate
  — erledigt 21.12: Szene trägt Geometrie/Motion/Tucks, Hero + PeelManager konsumieren,
  Probe als E2E-Gate grün (8/8). Bekannte Mobile-Reste (Stack-Lücken, Nota-Band über
  Label-Anfang) sind R5-Scope.
- **R2:** Rename (Code, mechanisch) + Inspektor `/desk-sheet` — erledigt 21.12:
  R2a Rename `peel → lift` (Commit `f4e2331`, Desk pixel-identisch), R2b Inspektor
  mit Objekt-Bibliothek, Roster, Spec-Tabelle und Lift-Preview (Env-Gate grün,
  404-Test in der E2E).
- **R3:** Objekte einzeln refinieren am Sheet (User wählt das Objekt der Runde) —
  erledigt 21.12. (autonom, Goal-Lauf): Scharten aus der Matrix nachgezogen
  (vinyl 65→73–78, archive 78→86–87, cut1 82→89–95, envelope 79→81–82), Tuck
  archive→envelope deklariert (Regel III misst gegen die untere Fläche),
  Laptop-Screen mit Phosphor-Glow + Caret; Gate 9/9.
- **R4:** W2 Sheet-Overlay + Navigations-Mapping — erledigt 21.12.: Klick auf die
  sieben gemappten Objekte öffnet ein Papier-Dokument per FLIP aus der Objekt-Rect
  (letter→About, notebook→Skills, archive→Archiv, tag→Kontakt, envelope→Journal,
  works→Works, laptop→interaktives Terminal); ungemappte Objekte behalten den Lift.
  CTF-Hints pro Objekt mit Fund-Stand im Terminal-Command `desk`; E2E-Test für
  Öffnen/Esc, 10/10.
- **R5:** W3 Non-Scroll-Range + Mobile-Paper-Workspace + Harness-Gate — erledigt
  21.12.: Viewport-Range als zwei echte Layouts ehrlich gehalten (§7.1.2) —
  Non-Scroll-Desk nur ab ≥1280×720 (die Media-Query sichert jetzt auch die Höhe,
  vorher lief ein 1280×600-Fenster in einen beschnittenen 100dvh-Desk); darunter
  entfaltet sich die Paper-Workspace als eigenständige vertikale Komposition
  (Tape-Label, Staffeln, Cutouts als Sticker mit Kanten-Tuck). Die R1-Reste Mobile
  sind behoben, Ursache gemessen: die Sektions-Padding von `.works` (110/120 px)
  leakte in das Desk-Objekt und blähte die gestapelte Box auf („Stack-Lücken"),
  das Gummiband verdeckte den Label-Anfang („Nota-Band"), der Badge-Gurt hing als
  freischwebender Tab über dem Badge. Neues Gate `tests/desk-range.spec.ts`:
  Non-Scroll-Range auf 4 Viewports (Desk füllt exakt einen Viewport, Edge-Überstand
  ≤24 px für rotierte BBoxen), ehrlicher Fallback 1280×600/1024×768 (statische
  Stage, Seite scrollt), Mobile-Probe 390×844 (Rhythmus ≤40 px-Lücken, Padding-Leak
  weg, Label hinter dem Band, Label-Floor ≥11 px); E2E 17/17.
- **R6:** Material-Pass (User-Feedback nach R5: „Notizbuch entspricht bei
  Vergrößerung nicht, nichts sieht real aus") — erledigt: Faser-Textur als
  SVG-Noise-Layer auf allen Papier-/Kraft-Materialien (`--tex-paper`/
  `--tex-kraft`); das Notizbuch wird zum Craft-Sketchbook: Deckel-Krümmung,
  Blattstapel-Kanten rechts/unten (Feinlinien parallel zur Kante — erste
  Version lief quer und las als Perforation), Elastikband mit Zylinderlicht,
  dunklerer Buchrücken, aufgeklebtes Label mit Rotation + Schatten;
  Platzhalter „abgeleitet aus real use" ersetzt durch „aus echten projekten
  abgeleitet". Geometrie unverändert → Gates 17/17, Inspektor-Screenshots
  (groß) + Mobile + Desktop reviewt. R6b (User-Entscheidung „CSS-Pass zuerst
  fertig"): dieselbe Material-Disziplin auf die übrigen Hauptobjekte — Brief
  (Knicke/Lichtkanten), Works-Karte (Lichtkante oben, Schattensaum unten: die
  Karte liegt auf dem Stapel), Umschlag (Deckel-Krümmung), Laptop (Scanlines +
  Glass-Sheen, Tastatur als zwei Key-Reihen, Scharnier-Schatten), Badge
  (Laminat-Sheen); Objekt-Shots bei dpr 2 reviewt, E2E 17/17. Der nächste
  Realismus-Schritt (Foto-Material aus den User-Fotos, 3D-Prototyp) folgt
  §10.1/§10.2.
- **R7:** Desk-Laptop = Foto (User-Entscheidung „Desk-Laptop = Foto") — erledigt:
  der CSS-Laptop aus R6b wird durch den echten Laptop des Users als Foto-Cutout
  ersetzt (`img_20261221_203521665-cutout`, 1600×1200, birefnet-general +
  `--clean`; der kleine Dongle an der Scharnier-Seite bleibt bewusst drin — ihn
  zu schneiden würde das Scharnier einreißen). Die Box hält 4:3 über
  `aspect-ratio`, die Höhe kommt aus CSS statt aus der Szene; die Terminal-Zeile
  liegt als Phosphor-Overlay mit Scharnier-Skew auf dem schwarzen Foto-Deckel,
  der Klick öffnet weiter das Sheet. Zwei gemessene Fixes: die rotierte BBox des
  Strips traf die transparente Oberkante der Laptop-Box im Hit-Test (Identität
  88 %) → top 63→60; und ein als rohes `/* */` in JSX geschriebener R7-Kommentar
  leakte als Seitentext → `{/* */}`. Gate grün (strip/laptop i=100 auf allen vier
  Viewports), Objekt-Shot dpr 2, Desktop und Mobile reviewt — auf Mobile letterboxt
  das Foto nicht mehr (`height: auto` in der Paper-Workspace).
- **R8:** Mappen als echte Register-Mappe (User-Wunsch „die Mappen etc. real
  machen, wie echte Mappe") — erledigt: die flache Kraft-Karte wird zum
  Schichten-Bau: Rückwand mit Reiter, Papierekke zwischen Rückwand und Front,
  Front-Deckel mit Licht oben / Schatten unten + Abnützungs-Hairlines, und ein
  Bügelclip mit Drahtschleifen statt des gezeichneten Ovals. Erster Lauf deckte
  ein Platzierungs-Problem auf: bei top 43 lag die Mappen-Kante (Reiter,
  Papierekke, Clip) unter der Notebook-Unterkante (44), die gesamte Struktur war
  verdeckt → Mappe auf top 47 gezogen, `notebook` aus der Tuck-Deklaration
  entfernt (das Motto verdeckt weiter unten rechts). Gate grün (archive i=99.7),
  Objekt-Shot dpr 2 + Desktop reviewt. Keine externen Assets nötig — falls je
  eine Foto-Version gewünscht ist, schlägt das Fotografieren einer echten
  Mappe einen Stock-Download.
- **R9: Desk-Physik — echte CM-Maße als JSON (User-Wunsch: „real alles halten,
  Laptop größer als Notizzettel, Liste die ich selbst pflegen kann") — erledigt:**
  Die Szene liegt jetzt in `frontend/src/lib/desk-scene.json`; `desk-scene.ts`
  validiert (Zod) und leitet ab. Objekte tragen `real` (CM-Brede × Höhe + Notiz),
  `scale` und `fit` (physical/content); die Bühne setzt `--cm`
  (1 cm = Stage-Breite / `desk.widthCm`, im Sheet 1440 px statt 100vw), damit
  Proportionen viewport-echt bleiben. Der Laptop-Cutout wurde auf seine Alpha-
  BBox getrimmt (1600×1200 → 1012×1005) — vorher hit-testete die transparente
  Foto-Ränder-Fläche der ganzen 4:3-Box und verdeckte cut2/strip im Gate
  (Phantom-Tucks). Komposition nachgerückt, bis alle Gates grün sind: linke
  Spalte letter(24)/strip(36)/laptop(52), Badge als content-Fit neben den Brief
  (seine Sub-Zeilen sprengen eine 10-cm-Karte), Brief gedrungener (A4-Breite,
  Text darf die Höhe nicht blähen), Laptop-Box 36×35.7 cm. Neues Gate
  `tests/desk-physics.spec.ts`: gemessene Boxen müssen den CM-Sollwert ±3 px
  halten auf 3 Viewports + zwei Plausibilitäts-Paare (Laptop > Klebezettel,
  LP > Kontakt-Tag). E2E 20/20.

### 9.7 Desk-Physik — `desk-scene.json` pflegen
Die JSON ist die einzige Quelle für den Desk; diese Datei wird nie von Hand
gefasst (nur Validierung + Ableitung in `desk-scene.ts`).

- `desk.widthCm`: wie viel cm der Tisch breit ist (aktuell 150). Alles skaliert
  davon ab; higher = kleiner gezeichnete Welt.
- Pro Objekt: `id`, `role` (h1/h2/deco), `real.w/h` (CM, ehrlich nachmessen/
  schätzen: A4 21×29.7, A5 14.8×21, LP 31.5×31.5, DL 22×11 …), `scale` (1 =
  echt; Abweichung nur bewusst für die Collage), `fit` (physical = Höhe aus
  real.h; content = Höhe folgt dem Text, Breite bleibt physisch), `layout`
  (left/top in % der Bühne, rot in Grad, z = Stapelreihenfolge), optional
  `motion` (Lift-Gewicht/Ease/Halter), `identity` (Selektoren der Info-Zone,
  ≥95 % sichtbar), `tucks` (wer darf dieses Objekt verdecken).
- Objekte hinzufügen: Entry in `objects` + Material-Case in
  `components/desk/objects.tsx`; entfernen: Entry löschen. Tippfehler in Feldern
  oder doppelte ids brechen den Build mit Zod-Meldung — die Datei ist damit
  selbst geprüft.
- Gates halten die Physik ein: `desk-physics.spec.ts` (CM-Sollwert ±3 px),
  `desk-visibility.spec.ts` (Identity/Fläche/Tucks), `desk-range.spec.ts`
  (Viewport). Die Mobile-Paper-Workspace ignoriert die CM-Größen bewusst
  (Spaltenbreite `min(460px, 92%) !important`).

## 10. Foto-Pipeline, 3D-Deferenz, CTF-Ausbau (ab 21.12, Goal-Lauf)

### 10.1 Foto-Ingest
- Drop-Zone: `content/data/raw-photos/` (privat, gitignored) — Handy-Fotos roh
  ablegen, kein Zuschnitt, keine Orientierungs-Korrektur.
- `node scripts/photos/ingest.mjs [--cutout] [--model u2net|birefnet-general]
  [--max 1600] [--only <dateiname-Teil>] [--clean]`:
  EXIF-Orientierung via sharp `.rotate()`, lange Seite `--max`, WebP q82;
  `--only` begrenzt den Lauf auf ein Bild (rembg dauert mit birefnet ~40 s pro
  Bild); `--cutout` fährt rembg (`~/.venvs/rembg`; auf NixOS setzt das Script
  `LD_LIBRARY_PATH` selbst gegen das Store-gcc-libstdc++) als zweites Asset mit
  Alpha-Kanal; `--clean` öffnet das Alpha morphologisch (PIL Min/MaxFilter) und
  nimmt dünne Kabel-Splitter mit. Der Cutout-Pfad reskaliert vor rembg auf
  `--max`: das Alpha erbt die Web-Größe, die Öffnung rechnet in derselben Skala
  wie die Splitterbreite.
- Ausgabe nach `content/data/photos/` (privat), Spiegelung per sync-images.js nach
  `frontend/public/images/` — die WebP-Branch erhält Alpha (vorher wurde alles
  außer PNG per jpeg re-encodiert und das Cutout-Alpha flachte weg).
- IMG-Map-Einträge kommen automatisch über `frontend/src/lib/photo-manifest.json`,
  die `lib/images.ts` in die IMG-Map mergt; images.ts bleibt handgefasst nur für
  die kuratierten Slots.
- Demo 21.12: `jonny-demo-2018` (Foto + Cutout via u2netp, Alpha verifiziert).
  Später am 21.12: alle 18 User-Fotos ingested; der Laptop-Cutout
  (`img_20261221_203521665-cutout`, birefnet-general + `--clean`) dient als
  Desk-Laptop (R7, §9.6).

### 10.2 3D-Modellierung — defer (Entscheidung)
Die Collage lebt in 2.5D-Papier: lift, tuck und Occlusion sind 2D-Mechaniken.
19 Objekte in GLB/three.js zu modellieren kämpft gegen genau diese Sprache und
brächte eine eigene Pipeline (Blender, GLB-Loading, Performance) ins Portfolio.
Falls je: ein Hero-Objekt (Laptop) als isoliertes Experiment — nicht Roadmap.

### 10.3 CTF-Ausbau über Objekte
- `frontend/public/data/desk-hints.json`: pro Desk-Objekt ein Hint in User-Stimme —
  keine Credentials, kein internen Jargon (Login bleibt .env-seitig).
- Jede Sheet-Öffnung markiert den Hint als gefunden (`localStorage
  desk-hints-found`); das Overlay zeigt den Hint im Fuß + Fund-Stand.
- Terminal-Command `desk` (und Alias `desk-hints`) listet die Sammlung: gefundene
  Hints im Volltext, andere als „··· noch nicht gefunden ···. Damit hängt das
  CTF am Desk: Objekte sammeln, Terminal zählt.
