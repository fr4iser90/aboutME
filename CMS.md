# CMS — wie du die Seite befüllst

Quelle der Inhalte ist `content/` plus die JSONs in `frontend/public/data/`.
Die Pipeline (`pnpm generate`) wandelt alles in JSON um; der Build validiert jeden
Datensatz mit Zod — kaputte Daten brechen den Build, statt die Seite kaputt zu zeigen.

## Über mich
- `content/about_ger.md` (deutsch) und `content/about.md` (english)
- Markdown wird per MDX gerendert: `/about` bzw. `/about/en`
- Die Home-Seite zeigt einen Auszug als Notiz-Karte

## Journal / Blog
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
- `frontend/public/data/terminal-user-info.json` — ist **gitignored**, liegt nur lokal:

```json
{
  "user": "patrick",
  "sudoPassword": "dein-geheimnis",
  "flag": "CTF{...}"
}
```

- Ohne Datei: Default-Passwort `nixos` (für die Demo ok, vor Production ändern)

## Sektionen an/aus
- `frontend/public/data/config.json` → `features` (projects, skills, aboutMe, blog, contact, terminal)

## Ablauf nach Änderungen
```bash
cd frontend
pnpm generate          # GitHub + content/ → JSON neu
pnpm build             # Zod-Validierung + statischer Build
cd ..
docker compose -f compose.yml up -d --build
```