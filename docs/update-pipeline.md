# Update-Pipeline

Die Homepage-Inhalte leben in `frontend/public/data/*.json` (committet, ohne Secrets).
Zwei Wege, den Stand zu aktualisieren:

## 1. Git-Stand holen

```bash
npm run update
```

`scripts/refresh.sh`: `git fetch origin` + `git merge --ff-only origin/static`.
Der Server (Core) pusht nie zu GitHub — die einzige Quelle ist das GitHub-Repo,
Branch `static`.

## 2. Service-Status vom Core

```bash
npm run probe
```

`scripts/data-generation/probe-server.js` fragt per SSH ab, welche Container auf
dem Core laufen, und setzt in `services.json` nur den Status (`running`/`stopped`/
`internal`) plus das `updated`-Datum. Host override: `PORTFOLIO_SERVER=user@host`.

## Neue Services

Services werden manuell in `frontend/public/data/services.json` kuratiert
(Name, Beschreibung, URL, Stack) und dort auch in `probe-server.js` unter
`CONTAINER_MAP` registriert, damit die Status-Prüfung sie kennt.

## Achtung

`npm run generate` überschreibt die kuratierten JSON-Dateien (GitHub-Scrape).
Für die Homepage relevant: `services.json` ist NICHT Teil des Generators und
wird von `generate` nicht angefasst.