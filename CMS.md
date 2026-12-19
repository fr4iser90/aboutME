# CMS — wie du die Seite befüllst

Quelle der Inhalte ist `content/` plus die JSONs in `frontend/public/data/`.
Die Pipeline (`pnpm generate`) wandelt alles in JSON um; der Build validiert jeden
Datensatz mit Zod — kaputte Daten brechen den Build, statt die Seite kaputt zu zeigen.

## Über mich
- `content/about_ger.md` (deutsch) und `content/about.md` (english)
- Markdown wird per MDX gerendert: `/about` bzw. `/about/en`
- Die Home-Seite zeigt einen Auszug als Notiz-Karte

## Bilder (Collage)
- Quelle: `content/data/` — ist **gitignored** (deine Originale bleiben privat)
- `pnpm generate` resized die Kopien (JPEG ≤ 1600 px, PNG mit Transparenz für
  Cutouts) nach `frontend/public/images/` und commtet sie als Web-Kopien mit
- Slot-Zuordnung (welches Bild wo in der Collage hängt):
  `frontend/src/lib/images.ts` — Datei tauschen, `pnpm generate`, Build, fertig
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
- **Kuration:** Repo-Namen in `FEATURED` in
  `scripts/data-generation/refresh-github.js` ergänzen → landet in „Selected Works“
- Archiv-Sektion zeigt automatisch alle eigenen Repos (aktiv/archiviert, Sterne, Sprache)

## Rack (was ich betreibe)
- `frontend/public/data/services.json` — von Hand gepflegt (Name, Domain, Stack, Status)
- Live-Status vom Server: `PORTFOLIO_SERVER=du@host npm run probe`
  - **Der Host steht NUR in der Env (`.env` ist gitignored) — niemals committen.**

## Terminal (CTF-Gimmick)
- Credentials kommen aus `.env` (`TERMINAL_HOSTNAME`, `TERMINAL_USERNAME`,
  `TERMINAL_PASSWORD`, `TERMINAL_ROOTPASSWORD`) → werden beim Build nach
  `frontend/public/data/terminal-user-info.json` erzeugt (gitignored)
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
pnpm generate          # GitHub + content/ → JSON neu
pnpm build             # Zod-Validierung + statischer Build
cd ..
docker compose -f compose.yml up -d --build
```