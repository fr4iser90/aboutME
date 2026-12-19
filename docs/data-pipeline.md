# Daten-Pipeline (`frontend/public/data/`)

Die App lädt zur Laufzeit JSON-Dateien aus `frontend/public/data/`. Diese sind
nicht ins Repository-committet generierten Artefakte — mit **Ausnahme** der
hier genannten Dateien, die versioniert werden, damit ein frischer Klon/Build
sofort funktioniert.

## Committet (keine Secrets, maschinenunabhängig)

| Datei | Inhalt | Quelle |
|---|---|---|
| `user.json` | GitHub-Profil + About-Me-Content | `npm run generate` (liest `content/about.md`) |
| `projects.json` | Repositories des GitHub-Users | `npm run generate` |
| `skills.json` | Sprach-/Framework-Statistiken | `npm run generate` (bzw. `scripts/data-generation/calculate-skill-data.js`) |
| `blog.json` | Blogposts aus `content/blog/` | `npm run generate` |
| `timeline.json` | Jahres-Übersicht der Projekte | `npm run generate` |
| `config.json` | Feature-Flags aus `portfolio.config.js` | `npm run generate` |
| `puzzle-files.json` | Puzzle-/CTF-Inhalte des Terminal-Games | von Hand gepflegt |
| `terminal-commands.json` | Easter-Egg-Antworten (`rm -rf /` etc.) | von Hand gepflegt |

## Bleibt lokal (Secrets / maschinenspezifisch) — via `.gitignore`

| Datei | Warum lokal | Generator |
|---|---|---|
| `terminal-user-info.json` | enthält Terminal-Passwort aus `.env` | `npm run generate:terminal` |
| `permission-rules.json` | aus `terminal-user-info.json` + `.env` generiert | `npm run generate:terminal` |
| `fake-os-structure.json` | OS-Struktur des Builds-Rechners | `npm run generate:terminal` |
| `fake-filesystem.json` | aus `fake-os-structure.json` + Systemdaten | `npm run generate:terminal` |

Der Server (Core) behält seine lokal generierten Terminal-Daten; ein Deploy
dort funktioniert daher ohne Änderungen.

## Regenerieren

```bash
# Portfolio-Daten (GitHub-API; ohne Token begrenztes Rate-Limit, für einen Lauf ausreichend)
GITHUB_USERNAME=fr4iser90 npm run generate

# Terminal-Daten (nur auf der Maschine, deren OS-Struktur simuliert werden soll;
# benötigt .env mit TERMINAL_*-Werten)
npm run setup          # interaktiv: .env anlegen/prüfen
npm run generate:terminal
```

Hinweis: `npm run generate` überschreibt die committeten JSON-Dateien. Nach
einem Lauf prüfen, ob die Änderungen gewollt sind, und committen oder
zurücksetzen (`git checkout -- frontend/public/data/`).