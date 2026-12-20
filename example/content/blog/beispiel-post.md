---
title: "Erster Demo-Post"
date: "2026-01-01"
category: "Development"
tags: ["demo", "template"]
featured: true
excerpt: "Dieser Post zeigt nur das Format — journal erscheint, wenn ENABLE_BLOG=true."
---

# Erster Demo-Post

Journal-Einträge sind einfache Markdown-Dateien in `content/blog/<slug>.md`.
Frontmatter wie `title`, `date`, `category`, `tags`, `featured` und `excerpt`
werden geparst, der Body per MDX gerendert.

Die Sektion erscheint nur, wenn `ENABLE_BLOG=true` in deiner `.env` steht —
Env ist die Wahrheit über die Sektionen.