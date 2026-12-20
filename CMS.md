# CMS — wie du die Seite befüllst

Das Repo ist ein **Template**: es enthält eine vollständige Demo-Persona unter
`example/`, damit die Seite sofort läuft. Deine persönlichen Inhalte stehen
**lokal** in `content/`, `content/data/` und `.env` — alle gitignored.

Erstbenefüllung für ein leeres Repo: `cd frontend && pnpm setup` seedytet alles
Fehlende aus `example/` (überschreibt nie Vorhandenes), danach `pnpm generate`.
Pipeline (`pnpm generate`) wandelt `content/` + `.env` + GitHub in JSON um; der
Build validiert jeden Datensatz mit Zod — kaputte Daten brechen den Build,
statt die Seite kaputt zu zeigen.

## Identität (wer du auf der Seite bist)

Aus `.env` (gitignored), landet in `user.json` und damit überall auf der Seite:

| Env-Var | Wo |
|---|---|
| `PORTFOLIO_AUTHOR` | Signatur, Header-Slug, Meta-Titel, Footer |
| `PORTFOLIO_HANDLE` | Badge-Name + Monoline (Alias, sonst GitHub-Username) |
| `PORTFOLIO_SLOGAN` | Hero-Unterschrift |
| `PORTFOLIO_TAGLINE` | Badge-Sub, Monoline |
| `PORTFOLIO_QUOTE` / `PORTFOLIO_INTRO` | About-Sektion (sonst generische Defaults) |
| `FEATURED_REPOS` | kuratierte „Selected Works" (kommagetrennt, Live-Modus) |

Ohne `GITHUB_USERNAME` läuft der Generator im **Demo-Modus**: Beispieldaten aus
`example/data/` statt GitHub-API — so läuft die Seite auch ohne Account.

## Über mich
- `content/about_ger.md` (deutsch) und `content/about.md` (english)
- Markdown wird per MDX gerendert: `/about` bzw. `/about/en`
- Die Home-Seite zeigt einen Auszug als Notiz-Karte; das versteckte Terminal
  spiegelt denselben Text (`cat .about.md`)

## Bilder (Collage)
- Quelle: `content/data/` — ist **gitignored** (deine Originale bleiben privat)
- `pnpm generate` resized die Kopien (JPEG ≤ 1600 px, PNG mit Transparenz für
  Cutouts) nach `frontend/public/images/` (gitignored)
- Slot-Zuordnung (welches Bild wo in der Collage hängt):
  `frontend/src/lib/images.ts` — Datei tauschen, `pnpm generate`, Build, fertig
- Slots: `badge` (Porträt), `patch-1/2`, `cutout-1/2/3`, `dogs` (4 Polaroids),
  `fishing` (Foto-Streifen) — die Demo-Persona liefert Platzhalter unter
  denselben Namen (`example/data/images`)
- Unterordner in `content/data/` (z. B. pro Thema/Hund) werden rekursiv
  eingelesen und flach abgelegt; Namenskonflikte bekommen den Ordner-Praefix
- Formate: JPEG für Fotos, PNG mit Alpha für Cutouts (direkt aufs Grid, ohne Rahmen)
- Fotoalben später einfach als weitere Dateien in `content/data/` + Eintrag in
  `images.ts` (oder eigener Slot/Block beim Build)

## Journal / Blog
- Erscheint nur wenn `ENABLE_BLOG=true` in `.env` — aktuell aus
- Neue Datei in `content/blog/<slug>.md` mit Frontmatter:

```yaml
---
title: "Mein Titel"
date: "2026-12-19"
category: "Development"
tags: ["thema", "mehr"]
featured: true
excerpt: "Ein Satz als Vorschau."
---
```

- Erscheint automatisch auf der Home (Journal-Sektion) und unter `/journal/<slug>`

## Projekte (Selected Works)
- kommen live von GitHub (`pnpm generate`, keine alten Daten mehr)
- **Kuration:** Repo-Namen in `FEATURED_REPOS` in `.env` ergänzen → landet in
  „Selected Works“
- Archiv-Sektion zeigt automatisch alle eigenen Repos (aktiv/archiviert, Sterne, Sprache)

## Rack (was ich betreibe)
- `frontend/public/data/services.json` — von Hand gepflegt (Name, Domain, Stack,
  Status); gitignored, `pnpm generate` seedytet die Demo falls fehlend
- Live-Status vom Server: `PORTFOLIO_SERVER=du@host npm run probe`
  - **Der Host steht NUR in der Env (`.env` ist gitignored) — niemals committen.**

## Terminal (CTF-Gimmick)
- Credentials kommen aus `.env` (`TERMINAL_HOSTNAME`, `TERMINAL_USERNAME`,
  `TERMINAL_PASSWORD`, `TERMINAL_ROOTPASSWORD`) → werden nach
  `frontend/public/data/terminal-user-info.json` erzeugt (gitignored)
- Die FS-Struktur liegt in `frontend/public/data/fake-os-structure.json`
  (maschinenspezifisch, gitignored; `pnpm setup` seedytet die Demo aus `example/`)
- Das Terminal bleibt versteckt: Zugang nur über den `···`-Ghost im Footer;
  es erscheint als getappter Druck, nicht als Fenster auf der Seite
- Inhalt ist die originalgetreue NixOS-Emulation (Spiegel der Real-Umgebung)

## Sektionen an/aus
- **Env ist die Wahrheit:** `.env` (`ENABLE_BLOG`, `ENABLE_CONTACT`,
  `ENABLE_TERMINAL`) → `pnpm generate` schreibt `config.json` daraus.
  Nichts per Hand in `config.json` pflegen — es wird überschrieben.

## Ablauf nach Änderungen
```bash
cd frontend
pnpm generate          # GitHub + content/ + .env → JSON neu
pnpm build             # Zod-Validierung + statischer Build
cd ..
docker compose -f compose.yml up -d --build
```

## Tests
`pnpm test:e2e` leitet die Erwartungen aus der **lokalen** Wahrheit ab
(`user.json`, `services.json`, `stories.json`, `terminal-user-info.json`) —
die Suite prüft damit Demo-Persona und echte Inhalte gleichermaßen.