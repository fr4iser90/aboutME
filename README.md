# Creative Archive Portfolio

Collage-artiges Portfolio (Scrapbook: Badge, Torn-Patch, Boarding-Pass,
Vinyl-Card, Kraft-Board, Sticky-Note) plus ein verstecktes Terminal, das ein
emuliertes NixOS spiegelt. Next.js 16.5 / React 19 / Tailwind 4 / GSAP / Zod /
MDX / pnpm / Playwright / Docker.

Das Repo ist ein **Template**: es shippt eine vollständige Demo-Persona
(`example/`), deine eigenen Inhalte bleiben lokal und gitignored.

## Schnellstart

```bash
cd frontend
pnpm install
pnpm setup        # seedytet .env, content/, Bilder, Terminal-FS aus example/
# .env befüllen: GITHUB_USERNAME, Terminal-Credentials, Flags, Identität
pnpm generate     # GitHub + content/ + .env → JSON (Zod-validiert im Build)
pnpm build && pnpm start     # oder: pnpm dev
cd .. && docker compose -f compose.yml up -d --build   # Deployment
```

Ohne `GITHUB_USERNAME` läuft `pnpm generate` im Demo-Modus (Beispieldaten aus
`example/data/`) — die Seite läuft also auch ohne GitHub-Account.

## Was ist privat?

Alles, was dir gehört, steht im Worktree und ist gitignored:

| Pfad | Inhalt |
|---|---|
| `.env` | GitHub-User, Terminal-Credentials, Feature-Flags, Identität |
| `content/` | About-Texte (de/en), Blog-Posts |
| `content/data/` | deine Original-Fotos (werden resized nach `public/images/`) |
| `frontend/public/images/` | generierte Web-Kopien |
| `frontend/public/data/*.json` | generierte/gepflegte Daten (user, projects, skills, …) |

Im Repo liegt nur die Demo-Persona „Max Muster" unter `example/` — inklusive
Platzhalter-Bildern, Demo-Services (`.example`-Domains) und Demo-Terminal-FS.

## Struktur

- `example/` — Demo-Persona (Content, Daten, Bilder, fake-os-structure)
- `scripts/data-generation/` — `setup.js` (Seeding), `refresh-github.js`
  (GitHub/Content/.env → JSON), `sync-images.js` (Bilder), `probe-server.js`
- `frontend/src/` — App, Components, Zod-Schemas; Slots der Collage in
  `src/lib/images.ts`
- `frontend/tests/e2e.spec.ts` —Assertions aus lokaler Wahrheit abgeleitet

Dokumentation: [CMS.md](CMS.md) (Inhalte befüllen); Objekt-Dokumente unter
`example/objects/` — `book-anatomy.md` (Abnahme-Baseline Notizbuch),
`book-animation.md` (Desk-Öffnung), `conflicts.md` (Selbstbewertung R19).

## Lizenz

MIT — siehe [LICENSE](LICENSE).