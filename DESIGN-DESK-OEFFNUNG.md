# Desk-Öffnungs-Animationen — Asset-Stand (Stand R16)

Dieses Dokument festhält, **welche Bild-Assets es gibt, wofür sie dienen und wie
die Öff-Animationen physikalisch arbeiten** — damit kein Asset „still" getauscht
wird und Ruhe-/Öff-Zustand immer dasselbe Objekt zeigen.

## 1. Ziel

Alle interaktiven Desk-Objekte sollen sich physikalisch öffnen/schließen lassen
(Kurz-Öffner → Panel): Das Objekt spielt eine Öff-Animation, danach wächst das
Dokument-Panel (SheetLayer). Beim Sheet-Schließen fährt das Objekt wieder ein.

- **Umschlag** (R14): erledigt — flache CSS-Geometrie, Klappe schwingt oben auf.
- **Notizbuch** (R16): erledigt — Draufsicht-Flip auf EINEM konsistenten Design.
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

## 3. Asset-Inventar Notizbuch (R16)

Alle Dateien: `frontend/public/images/` (Build-Artefakt, gitignored); Quellen privat
in `content/data/desk/`. Getrimmt auf die Alpha-BBox (Scharnier sitzt auf der
Rücken-Kante).

| Datei | Rolle | Ansicht |
|---|---|---|
| `gen-notizbuch-cover-cutout.png` | **Ruhezustand UND Scharnier-Vorderseite** (Flip) | 3D, ~65° von der Vertikalen, Band + Kaffeerand + Used |
| `gen-notizbuch-innenseite-cutout.png` | Flip-Rückseite (Deckel-Innenseite), sichtbar ab 90° | 3D, plain Craft ohne Band |
| `gen-notizbuch-inner-cutout.png` | Buchblock hinter dem Deckel (wird freigelegt) | 3D, Block-Dicke rechts/unten |

Das alte schräge Ruhe-Cutout `gen-notizbuch-cutout.png` ist entfernt (ungenutzt,
Inkonsistenz-Quelle). Mappe-Assets (`gen-mappe-*`) bleiben wie in R15 bis Mappe
nachgezogen wird.

## 4. Wie die Notizbuch-Öffnung physikalisch arbeitet

- **Ruhe:** nur der Deckel sichtbar (z2). Der Block (z1, 79 % Höhe = exakt die
  Deckel-Breite bei Cutout-Aspekt 0.908) sitzt komplett hinter der Deckel-
  Silhouette — zentriert sitzen Links- und Rechtskante bündig, im Offenzustand
  liegt die Blockkante auf der Scharnier-Linie.
- **Klick:** der Flip-Wrapper (`.nb-flip`) schwingt um die Buchrücken-Kante
  (`transform-origin: left center`, `rotateY` bis −178°). Vorderseite = Deckel-
  Foto, Rückseite = Deckel-Innenseite; `backface-visibility: hidden` sorgt dafür,
  dass der Seitenwechsel exakt bei 90° passiert — also in dem Moment, in dem der
  Deckel kanten-visible ist und unsichtbar. Es gibt **keinen Crossfade**: dieselbe
  Bild-Ebene in jeder Phase, daher ändert sich kein Detail während der Animation.
- **Offen:** Deckel liegt flach links vom Buchrücken auf dem Tisch (Innenseite
  sichtbar), der Block rechts mit Buchblock-Dicke.
- **Schließen:** umgekehrt über die Basis-Übergänge (ohne Delay), Endzustand ist
  bildgleich mit dem Ruhezustand.
- **Timing:** 0,24 s Beat + 0,56 s Schwung ≈ 0,8 s; Sheet-Panel öffnet bei 840 ms
  (`LiftManager.OPENABLE`).

## 5. Offene Punkte

- **Mappe:** gleiches Nachziehen wie R16 (eigenes konsistentes 3D-Design + Flip),
  sobald Owner grünes Licht gibt.
- **A4-Brief:** Falt-Brief-Öffnung noch offen.