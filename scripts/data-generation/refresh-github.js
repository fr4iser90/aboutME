#!/usr/bin/env node
// Live-Refresh der Portfolio-Daten — Quellen: GitHub-API + content/about_ger.md.
// Erzeugt neu (liest KEINE alten JSONs): user.json, projects.json, skills.json, timeline.json
const fs = require('fs')
const path = require('path')

const USER = process.env.GITHUB_USERNAME || 'fr4iser90'
const DATA = path.join(__dirname, '../../frontend/public/data')
const ABOUT_MD = path.join(__dirname, '../../content/about_ger.md')

// Kuratierte Featured-Setzung: was er wirklich baut und betreibt.
const FEATURED = new Set([
  'NixOSControlCenter',
  'SimpleSecCheck',
  'ShiftPlanConverter',
  'NoServerConvert',
  'NCC-Stacks',
])

const CATEGORY_RULES = [
  [/^(NixOS|NCC)/i, 'NixOS'],
  [/(security|guardian|seccheck)/i, 'Security'],
  [/(shiftplan|loga|automation|workflow)/i, 'Automation'],
  [/(convert|xyz|design|prompt|aboutme)/i, 'Web'],
  [/(pi|hdt|autonomous|agent|llm|gateway|kernel|strix)/i, 'Experiment'],
]

const LANG_LEVEL = (c) => (c >= 8 ? 'Expert' : c >= 4 ? 'Advanced' : c >= 2 ? 'Intermediate' : 'Beginner')

async function getJSON(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-refresh', Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  return res.json()
}

function aboutMe() {
  try {
    const content = fs.readFileSync(ABOUT_MD, 'utf8')
    return { content, frontmatter: {}, lastModified: fs.statSync(ABOUT_MD).mtime.toISOString() }
  } catch {
    return undefined
  }
}

async function main() {
  fs.mkdirSync(DATA, { recursive: true })
  const user = await getJSON(`https://api.github.com/users/${USER}`)
  const repos = await getJSON(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  const mine = repos.filter((r) => !r.fork)

  // user.json — Zahlen live, Inhalte aus content/
  fs.writeFileSync(
    path.join(DATA, 'user.json'),
    JSON.stringify(
      {
        username: user.login,
        name: 'Patrick B.',
        bio: user.bio || 'Homelab, NixOS & Automation — alles selbst gebaut.',
        avatar: user.avatar_url,
        location: user.location || '',
        followers: user.followers,
        publicRepos: user.public_repos,
        public_repos: user.public_repos,
        aboutMe: aboutMe(),
        socialLinks: {
          github: `https://github.com/${USER}`,
          twitter: null,
          website: null,
          linkedin: null,
          email: null,
        },
      },
      null,
      2
    ) + '\n'
  )

  // projects.json — eigene, nicht-geforkte Repos, kuratiert
  const projects = mine.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description || '',
    githubUrl: r.html_url,
    language: r.language || null,
    stars: r.stargazers_count,
    forks: r.forks_count,
    topics: [],
    featured: FEATURED.has(r.name),
    category: (CATEGORY_RULES.find(([re]) => re.test(r.name)) || [null, 'Other'])[1],
    technologies: r.language ? [r.language] : [],
    demoUrl: null,
    difficulty: 'hobby',
    status: r.archived ? 'Archived' : 'Active',
    tags: [],
    longDescription: null,
    screenshots: [],
    createdAt: r.created_at,
    updatedAt: r.pushed_at,
  }))
  fs.writeFileSync(
    path.join(DATA, 'projects.json'),
    JSON.stringify({ projects, lastUpdated: new Date().toISOString() }, null, 2) + '\n'
  )

  // skills.json — aus den eigenen Repos abgeleitet
  const byLang = {}
  for (const r of mine) if (r.language) byLang[r.language] = (byLang[r.language] || 0) + 1
  const max = Math.max(1, ...Object.values(byLang))
  const languages = Object.entries(byLang)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      level: LANG_LEVEL(count),
      percentage: Math.round((count / max) * 100),
      category: 'Programming Languages',
      icon: '',
    }))
  fs.writeFileSync(
    path.join(DATA, 'skills.json'),
    JSON.stringify(
      {
        languages,
        frameworks: [
          { name: 'Next.js', count: 1, level: 'Advanced', percentage: Math.round((1 / max) * 100), category: 'Frameworks and Libraries', icon: '' },
          { name: 'Vue', count: 1, level: 'Intermediate', percentage: Math.round((1 / max) * 100), category: 'Frameworks and Libraries', icon: '' },
        ],
        tools: [
          { name: 'NixOS', count: 3, level: 'Expert', percentage: Math.round((3 / max) * 100), category: 'Tools', icon: '' },
          { name: 'Docker', count: 3, level: 'Expert', percentage: Math.round((3 / max) * 100), category: 'Tools', icon: '' },
          { name: 'Git', count: mine.length, level: 'Expert', percentage: 100, category: 'Tools', icon: '' },
        ],
        totalLanguages: languages.length,
        lastUpdated: new Date().toISOString(),
      },
      null,
      2
    ) + '\n'
  )

  // timeline.json — eigene Repos nach Push-Jahr
  const byYear = {}
  for (const r of mine) {
    const y = (r.pushed_at || '').slice(0, 4)
    if (!y) continue
    byYear[y] = byYear[y] || { year: +y, projects: 0, languages: new Set(), totalStars: 0, milestones: [] }
    const e = byYear[y]
    e.projects++
    if (r.language) e.languages.add(r.language)
    e.totalStars += r.stargazers_count
    if (r.stargazers_count > 0 || e.milestones.length < 3)
      e.milestones.push({ project: r.name, stars: r.stargazers_count, language: r.language || '' })
  }
  const timeline = Object.values(byYear)
    .sort((a, b) => a.year - b.year)
    .map((e) => ({
      year: e.year,
      projects: e.projects,
      languages: [...e.languages],
      frameworks: [],
      totalStars: e.totalStars,
      milestones: e.milestones.slice(0, 3),
    }))
  fs.writeFileSync(
    path.join(DATA, 'timeline.json'),
    JSON.stringify({ timeline, lastUpdated: new Date().toISOString() }, null, 2) + '\n'
  )

  console.log(`✓ user.json: ${user.followers} Followers, ${user.public_repos} Repos`)
  console.log(`✓ projects.json: ${projects.length} eigene Repos, featured: ${projects.filter((p) => p.featured).map((p) => p.name).join(', ')}`)
  console.log(`✓ skills.json: ${languages.length} Sprachen (${languages.slice(0, 4).map((l) => l.name).join(', ')}…)`)
  console.log(`✓ timeline.json: Jahre ${timeline.map((t) => t.year).join(', ')}`)
}

main().catch((e) => {
  console.error('FEHLER:', e.message)
  process.exit(1)
})