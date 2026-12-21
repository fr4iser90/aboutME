# Peel-Audit — Collage-Elemente, Choreografie, Befunde

> **Rename 21.12. (R2):** Die Interaktion heißt im Code seitdem `lift` (`LiftManager`,
> `.lift-*`, `data-lift`). Dieses Audit-Log behält Titel und F-Nummern als Spur —
> Code-Kommentare verweisen weiter auf F1–F14.

Stand: 2026-12-20 · Branche `static` · Methode: Playwright-Proben (Element-für-Element),
Stacking-Check via `elementFromPoint`, FPS-Messung via rAF-Timestamps in headless Chromium.

> Hinweis FPS: headless rendert software-seitig (kein GPU). Absolute Werte sind damit
> pessimistisch, die **relativen Kosten** (A/B/C/D) sind aber belastbar. Idle = 16,7 ms (60 fps).

---

## 1. Stacking-Reihenfolge (gemessen, DOM-Order ohne z-index)

DOM-Reihenfolge Hero: `badge → patch → pass → sig → vinyl → board → sticky → fish → cut1 → cut2 → cut3 → mono`.
Spätere Elemente liegen oben. Empirisch bestätigt an den Überlappungs-Zentren:

| Oberfläche | Unterfläche | Confirmed |
|---|---|---|
| `.c-fish` | `.c-board` | ✓ |
| `.c-board` | `.c-pass` | ✓ ← **Pass hängt hinter dem Board** |
| `.c-cut2` | `.c-patch` | ✓ (Push-Partner des Patch) |
| `.c-cut1` | `.c-vinyl` | ✓ (Push-Partner des Vinyl) |
| `.c-vinyl` | `.c-badge` | ✓ (kleine Überlappung, 1 Zeile) |
| `.c-sig` | `.c-patch` | ✓ (Text liegt auf Patch-Kante — unkritisch) |

## 2. Elemente-Inventar (12 Peel-Ziele)

Gemess pro Element: Klick → t+140 ms Holder-Status → t+500 ms Push → t+1500 ms Clone/Backdrop →
Escape +1400 ms Restore.

| Element | Medium / Charakter | Halter (DOM) | Überlappung | Push | weight / ease | Holder-Mid (140 ms) | Clone-Scale | Restore |
|---|---|---|---|---|---|---|---|---|
| badge | Lanyard-Badge, schwarz | **keiner** (Strap reist im Clone mit) | unter vinyl | — | 0.6 / power3 | kein-halter | 1.88 | ✓ |
| patch | Foto-Patch, Risskante | `.tape` ×2 (clear + torn) | über patch liegt cut2 | `.c-cut2` | 0.75 / power3 | opacity 0.91, inline-T ✓ | 2.98 | ✓ |
| pass | Boarding-Pass, Stempel+Handschrift | **keiner** | **hinter board** | — | 0.6 / power3 | kein-halter | 2.38 | ✓ |
| vinyl | Vinyl-Karte, Playlist | **keiner** | über vinyl liegt cut1 | `.c-cut1` | 0.65 / power3 | kein-halter | 2.47 | ✓ |
| board | Kraft-Board, 4 Polaroids, Caption | `.board-tape` (unten) | über pass, unter fish | — | 0.95 / power3 | opacity 0.94, inline-T ✓ | 1.86 | ✓ |
| sticky | Gelber Notizzettel, Mono-Text | `.tp-sticky` (olive, gerissen) | keine | — | 0.5 / power2 | opacity 0.94 ✓ | 2.98 | ✓ |
| fish | Angeln-Strip, 3 Polaroids, Handschrift | `.tp-kraft` | über board | — | 0.55 / power2 | opacity 0.92 ✓ | 2.97 | ✓ |
| cut1 | Jonny-Cutout (Pudel) | keiner (klebt) | über vinyl | — | 0.35 / power2 | kein-halter | 3.00 | ✓ |
| cut2 | Chihuahua-Cutout (laufend) | keiner (klebt) | über patch | — | 0.35 / power2 | kein-halter | 2.95 | ✓ |
| cut3 | Chihuahua-Cutout (liegend) | keiner (klebt) | keine | — | 0.35 / power2 | kein-halter | 3.00 | ✓ |
| note | Archiv-Notiz (About-Sektion) | keiner | keine | — | 0.5 / power2 | kein-halter | ✓ (Klick verifiziert) | ✓ |
| polaroid | Polaroid jonny ♥ (About-Sektion) | `.tp-polaroid` | keine | — | 0.5 / power2 | opacity 0.92 ✓ | 2.32 | ✓ |

**Basics auf allen Elementen grün:** Holder fliegen (Inline-Transform + opacity-Fade),
Pushes rutschen (patch→cut2, vinyl→cut1), Clone fixiert + backdrop geblurred, Scale gewichtet,
Restore vollständig (Clone weg, Holder opacity 1, Body-Overflow zurück, Fokus zurück).

## 3. Smoothness-Messung (Patch-Peel, 1,7 s)

| Variante | mean Frame | p95 | max |
|---|---|---|---|
| Idle (ohne Peel) | 16,7 ms | — | — |
| **A** as-is | **60,1 ms** | 233 ms | 233 ms |
| **B** ohne `backdrop-filter: blur(3px)` | 44,3 ms | 166 ms | 166 ms |
| **C** ohne Clone-`drop-shadow`-Tween | 43,3 ms | 83 ms | 83 ms |
| **D** blur + shadow beide aus | **22,2 ms** | 33 ms | 50 ms |

Lesart: **blur ≈ +16 ms/Frame, drop-shadow-Tween ≈ +17 ms/Frame** (CPU-Raster).
Beide sind die Jank-Quellen; der Rest (Transforms, Holder-Flug) ist ok.

## 4. Befunde & Fix-Liste

**F1 — Pass zieht nicht aus dem Board heraus.**
Der Clone startet mit z-index 92 sofort *vor* dem Board, obwohl der Pass auf der Wand *hinter*
dem Board liegt → die Illusion „aus dem Hintergrund gezogen" fehlt.
*Fix:* Clone für Pass (und badge/vinyl analog) zunächst unter dem Board starten
(z-index unter `.c-board`), sobald die Clone-Rect die Board-Rect verlässt, auf 92 heben —
das Sheet wird sichtbar aus dem Board herausgezogen und kommt dann nach vorn.

**F2 — Smoothness (siehe Messung).**
*Fix a:* `backdrop-filter: blur(3px)` entfernen, stattdessen reine Dim-Schicht
(`rgba(23,21,18,.38)`) — der Depth-Effekt kommt ohnehin aus Scale + Schatten.
*Fix b:* `filter: drop-shadow` nicht mehr pro Frame tweedeen, sondern einmalig beim Lift-Start
setzen und die Tiefen-Entwicklung über eine separate Schatten-Underlay-Fläche (opacity/transform,
compositor-freundlich) andeuten. Ziel headless: mean ≤ 30 ms.

**F3 — Klebestreifen-Abzug barely sichtbar.**
`power2.in` + Early-Fade + verdeckte Startposition (board-tape unter fish, patch-tapes knapp)
⇒ zum t≈180 ms hat das Tape kaum bewegt und ist fast durchsichtig; der „Abzieheffekt" liegt
hinter der Occlusion.
*Fix:* Stick-Slip: erste ~30 % der Zeit langsame Ablöse-Impuls (kleiner Rotation-/Y-Impuls,
opacity bleibt 1), dann Flug; opacity erst in den letzten 40 % ausblenden; Flugdistanz vergrößern.

**F4 — Badge-Strap verschwindet von der Wand.**
Der Strap ist Kind des Badge-Elements → beim Peel verschwindet er together mit dem Original
(sichtbar), im Clone reist eine Kopie mit. Physikalisch hängt das Badge am Strap: der Strap
bleibt an der Wand, das Badge kommt ab.
*Fix (Vorschlag):* beim Open das Original nicht komplett hidden, sondern nur
`badge-photo/badge-name/badge-sub` ausblenden, Strap bleibt; Clone excludet `.strap`.

**F5 — Cutouts ohne Halter = korrekt.**
Cutouts „kleben" (Collage-Kleber, kein Tape) → reines Heben ist physikalisch richtig. Keep.

**F6 — note ohne Halter = bewusst.**
Notiz liegt ohne Tape auf der Wand ( Archiv-Zettel); kein Tape nötig. Optional: eigenes
unikates Mini-Tape als Halter, wenn gewünscht.

**F7 — Works-Plates sind keine Peel-Ziele.**
Sie tragen Tapes, sind aber Link-Ziele (`a`-Targets werden im Click-Handler ignoriert).
Bewusst so; Peel-System bleibt auf den Collage-Wand beschränkt.

## 5. Wellen-Plan

- **Welle A (Smoothness):** F2a + F2b → Re-Messung mit demselben rAF-Probe-Skript.
- **Welle B (Physik-Korrektheit):** F1 (z-pull pass/badge), F3 (stick-slip tapes), F4 (strap bleibt).
- Danach: gewohnter Zyklus (build → docker → E2E → Screenshots → Commit/Push).

## 6. Nachher — Welle A + B umgesetzt (2026-12-20)

**Umsetzung:**
- **F2a:** `backdrop-filter: blur(3px)` entfernt, stattdessen reines Dim (`rgba(23,21,18,.38)`).
- **F2b:** pro-Frame-`drop-shadow`-Tween durch Schatten-Underlay ersetzt
  (`.peel-shadow`, radial-gradient, nur opacity/transform — compositor-freundlich).
- **F1:** Occluder-Plate: statische Kopie des Overlap-Objekts (`.peel-occluder`, z 93) über dem
  Clone (z 92); `.peel-dim` (z 94) dimmt die Plate gleichmäßig mit der Wand. Der Pass rutscht
  jetzt wirklich aus dem Board heraus. *Gescheiterter Erstversuch:* z-Heben des Original-Boards
  → wirkungslos, weil das `section`-Stacking-Context jedes innere z-index einsammelt
  (gemessen: `overlapTop` blieb `clone`).
- **F3:** Stick-Slip für Tapes: 0.12 s Ablöse-Impuls (kleine Rotation, opacity bleibt 1) →
  0.4 s Flug (`power2.in`, Distanz 120/-85) → opacity-Fade erst ab t+0.34 s.
- **F4:** Badge-Strap bleibt an der Wand (`.peel-stripped` verbirgt nur den Badge-Körper),
  der Clone reist ohne Strap.

**Messwerte (gleiches rAF-Skript, headless software-raster):**

| Peel | mean Frame | p95 | max |
|---|---|---|---|
| vorher (A as-is) | 60,1 ms | 233 ms | 233 ms |
| **nachher** | **23,5 ms** | **33,4 ms** | **50,1 ms** |

Idle bleibt 16,7 ms. Der Wert entspricht der Obergrenze aus der Isolation (Variante D: 22,2 ms) —
die Mechanik-Add-ons (Plate, Underlay) kosten messbar nichts.

**Verifizierung:** E2E 4/4 · Element-Tabelle nachher grün (Holder bei 140 ms: opacity 1 +
Inline-Transform = Stick-Slip wie-spec; Pushes, Clone-Scales, Restore unverändert ok) ·
Pass-initial-Screenshot: Wand unverändert, Pass bleibt hinter dem Board · Badge: Strap visible,
Body hidden, Clone ohne Strap, Restore sauber · Tape-Flug bei ~250 ms sichtbar an der Wand.

## 7. Nachbesserung (2026-12-20, User-Feedback nach Welle A+B)

**F8 — Plate lag vorn auf dem vergrößerten Clone.** Im Open-State deckte die Board-Plate
das vergrößerte Pass rechts ab. Fix: Plate + Plate-Dim blenden am Lift-Ende aus (0,3 s) —
das Original-Board (gedimmt) erscheint dahinter, der Clone liegt vorn.

**F9 — Auszugs-Richtung.** Der Pass wurde previously mittig zum Center gezogen (quer über
Board-Fläche). Neu: Phase 1 zieht das Blatt **nach oben** aus der Oberkante des Overlap-
Objekts heraus (`exitY = rect.bottom − occl.top + 14`, gedeckelt 140 px), Phase 2 hebt frei
zur Kamera. Gilt für Pass (Board) und Badge (Vinyl).

**F10 — Leere Karte klebte an der Wand (Badge).** `.peel-stripped` verbarg nur die Kinder,
der Karten-Hintergrund blieb. Fix: `.peel-stripped { background: none; box-shadow: none;
border: none; }` — an der Wand bleibt nur der Strap.

**F11 — Klebestreifen verschwand instant (Fish, eigentlich alle).** Die fliegenden Halter
sind Kinder des Originals; das Original wird beim Peel versteckt → der Tape-Flug war ab
Frame 1 unsichtbar. Fix: `.peel-hidden > *` verbarg die Kinder, die Holder-Klassen
(`.tape`, `.board-tape`, `.tp-sticky`, `.tp-polaroid`) bleiben `visibility: visible` und
fliegen sichtbar. Physikalisch korrekt: das vergrößerte Blatt liegt vorn vor der Wand,
der Tape-Flug dahinter.

**Hardening:** Verbergen des Originals umgestellt von Inline-`visibility` auf Klasse
(`.peel-hidden`) — GSAP-`clearProps` aus ScrollReveal kann Inline-Styles löschen und das
Original sonst während des Peels zurückholen.

**Verifizierung:** E2E 4/4 · Board-Tape bei 300 ms sichtbar im Flug (Crop) · Fish-Tape bei
400 ms sichtbar im Flug · Badge-Wand = nur Strap (Crop + DOM: photo hidden, bg transparent,
strap visible, stabil über 1,5 s) · Pass-Exit-Slide nach oben + Open-State ohne Plate ·
Restore der Wand vollständig.

## 8. Nachbesserung 2 (2026-12-20, User-Feedback nach F8–F11)

**F12 — Original-Fläche blieb beim Peel an der Wand kleben.** Das F11-Hardening
(`.peel-hidden > *`) verbarg nur die Kinder; die Flächen der Objekte sitzen aber auf dem
Element selbst (`.board`, `.vinylcard`, `.fishstrip`, `.sticky`, `.torn` tragen ihr
`background` auf dem Element) → beim Board-Peel blieb hinter dem vergrößerten Clone ein
nacktes Kraft-Rechteck an der Wand („Pinnwand auch noch im Hintergrund").
*Fix:* `.peel-hidden { visibility: hidden; }` auf dem Element selbst — verbirgt Fläche,
Shadow und Pseudo-Elemente komplett. Holder-Klassen (`.tape`, `.board-tape`, `.tp-sticky`,
`.tp-polaroid`) plus `.strap` bleiben als `visibility: visible`-Ausnahmen stehen
(visibility ist vererbbar, aber vom Kind überschreibbar — im Render verifiziert: Strap
zeichnet auf dem versteckten Element). `.peel-stripped` entfällt, Badge läuft über denselben
Mechanismus.

**F13 — Board wanderte erst nach dem ganzen Lift in den Background.** Die Plate blendete
bisher bei `liftStart + liftDur` aus; wenn die Karte schon groß war, stand das Board noch
vorn/undimmt-oben drauf. *Fix:* Plate + Plate-Dim blenden bei `liftStart` aus (0,25 s) —
sobald der Auszugs-Slide fertig ist, sinkt das Overlap-Objekt gedimmt in den Background,
während die Karte hebt.

**Verifizierung:** E2E 4/4 · Board-Open: DOM `visibility: hidden`, Crop ohne Nacktes-Fläche ·
Plate-Opacity 0 bei 1,0 s (Karte groß) + Crop: Board gedimmt im Background · Badge bei
400 ms: Strap sichtbar / Körper verborgen (Crop) · Fish-Tape bei 400 ms sichtbar im Flug ·
Pass-Open: Karte vorn, Board gedimmt dahinter.

## 9. Beobachtung F14 — Tape am Hero wirkt „kleben“ (21.12.2026, notiert, NICHT gefixt)

User-Report nach `f2c5a27`: „beim hero bleibt der klebestreifen kleben.“
Gemessen am Patch-Peel (getBoundingClientRect-Zeitreihe t+200…800):

- Die Tapes (`.t1`/`.t2`, `top: -10/-8px`, h 24px) ragen nur ~10 px über die Object-Kante
  hinaus; der Clone deckt bis zum Lift die komplette Object-Rect ab → sichtbar ist nur ein
  dünner Überstand, der Rest liegt unter dem Clone.
- Der Stick-Slip-Impuls bewegt die Tapes in den ersten 0,4 s um nur ~15–20 px → liest sich
  als „klebt noch“. Der Flug wird erst ab t≈0,5 s sichtbar (wenn der Clone hebt), auf der
  Wand-Lage unter Clone/Backdrop → schmal, gedimmt; Opacity-Fade bis ≈0,8 s.
- Netto-Wahrnehmung: der Streifen bleibt kleben und verschwindet dann — der
  „Abzieheffekt“ fehlt. Board/Fish wirken besser, nur weil deren Tapes weiter überstehen
  (`bottom: -10px`, größere Überstände).

Richtungen für später (Empfehlung: im V5-Holder-Redesign mitnehmen, s. DESIGN-CONCEPT §6):
- (a) Tapes beim Flug auf eine eigene Lage ÜBER dem Clone heben (Peel-Layer), dann ist der
  ganze Streifen als Abziehen lesbar.
- (b) Physikalisch ehrlich: Tape klebt auf der Object-Vorderseite → reist die ersten Frames
  mit dem Clone mit und löst sich dann von der Wand.