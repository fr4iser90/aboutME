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