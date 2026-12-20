#!/usr/bin/env node
// Live-Refresh der Portfolio-Daten — Quellen: GitHub-API + content/ + .env.
// Identität & Flags kommen aus .env (gitignored) — niemals aus dem Repo.
// Ohne GITHUB_USERNAME: Demo-Modus mit Beispieldaten aus example/ (kein API-Call).
// Erzeugt neu (liest KEINE alten JSONs): user.json, projects.json, skills.json,
// timeline.json, stories.json, config.json
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '../..')
const DATA = path.join(ROOT, 'frontend/public/data')
const EXAMPLE_DATA = path.join(ROOT, 'example/data')

function parseEnv() {
  const env = {}
  try {
    for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/)
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  } catch {
    /* ohne .env: Demo-Modus bzw. Always-on-Sektionen */
  }
  return env
}

const env = parseEnv()
const USER = env.GITHUB_USERNAME || ''
const SLOGAN = env.PORTFOLIO_SLOGAN || ''
const TAGLINE = env.PORTFOLIO_TAGLINE || ''
const QUOTE = env.PORTFOLIO_QUOTE || undefined
const INTRO = env.PORTFOLIO_INTRO || undefined
// Kuratierte Featured-Setzung aus .env (kommagetrennt), z. B. für Selected Works.
const FEATURED = new Set(
  (env.FEATURED_REPOS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
)

const CATEGORY_RULES = [
  [/^(NixOS|NCC)/i, 'NixOS'],
  [/(security|guardian|seccheck)/i, 'Security'],
  [/(shiftplan|loga|automation|workflow)/i, 'Automation'],
  [/(convert|xyz|design|prompt|aboutme)/i, 'Web'],
  [/(pi|hdt|autonomous|agent|llm|gateway|kernel|strix)/i, 'Experiment'],
]

// Kein "Expert"-Gelaber — ehrlicher Stand: Erfahrung aus real use, nicht Titel
const LANG_LEVEL = (c) => (c >= 8 ? 'mit erfahrung' : c >= 4 ? 'geübt' : c >= 2 ? 'mit dabei' : 'neu')

async function getJSON(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-refresh', Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`)
  return res.json()
}

function aboutMe() {
  try {
    const content = fs.readFileSync(path.join(ROOT, 'content/about_ger.md'), 'utf8')
    const aboutEn = fs.readFileSync(path.join(ROOT, 'content/about.md'), 'utf8')
    return { content, aboutEn, frontmatter: {}, lastModified: fs.statSync(path.join(ROOT, 'content/about_ger.md')).mtime.toISOString() }
  } catch {
    return undefined
  }
}

// content/blog/*.md → stories.json (Frontmatter + Body), das ist das CMS.
function stories() {
  const dir = path.join(ROOT, 'content/blog')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), 'utf8')
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
      const meta = {}
      let body = raw
      if (m) {
        body = m[2]
        for (const line of m[1].split('\n')) {
          const kv = line.match(/^(\w+):\s*(.*)$/)
          if (!kv) continue
          let v = kv[2].trim()
          if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1)
          else if (v.startsWith('[')) v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^"|"$/g, '')).filter(Boolean)
          meta[kv[1]] = v
        }
      }
      return {
        slug: f.replace(/\.md$/, ''),
        title: meta.title || f,
        date: meta.date || '',
        category: meta.category || '',
        tags: meta.tags || [],
        featured: meta.featured === true || meta.featured === 'true',
        excerpt: meta.excerpt || body.slice(0, 160),
        content: body.trim(),
      }
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
}

function writeJson(name, obj) {
  fs.writeFileSync(path.join(DATA, name), JSON.stringify(obj, null, 2) + '\n')
}

function copyDemo(name) {
  fs.copyFileSync(path.join(EXAMPLE_DATA, `${name}.demo.json`), path.join(DATA, `${name}.json`))
}

// services.json wird von Hand/probe gepflegt; im Repo liegt nur die Demo.
function seedServices() {
  if (!fs.existsSync(path.join(DATA, 'services.json'))) copyDemo('services')
}

// Terminal-Credentials aus .env (gitignored) — Quelle ist immer die Env.
function writeTerminalUserInfo() {
  if (!env.TERMINAL_USERNAME || !env.TERMINAL_PASSWORD) return
  writeJson('terminal-user-info.json', {
    hostname: env.TERMINAL_HOSTNAME || 'nixos',
    username: env.TERMINAL_USERNAME,
    password: env.TERMINAL_PASSWORD,
    password_hint: env.TERMINAL_PASSWORD_HINT || '',
    root_username: 'root',
    root_password: env.TERMINAL_ROOTPASSWORD || '',
    root_password_hint: env.TERMINAL_ROOTPASSWORD_HINT || '',
  })
  console.log('✓ terminal-user-info.json aus .env erzeugt')
}

function writeConfig() {
  const on = (k) => String(env[k] ?? 'true').toLowerCase() === 'true'
  writeJson('config.json', {
    features: {
      projects: true,
      skills: true,
      aboutMe: true,
      blog: on('ENABLE_BLOG'),
      contact: on('ENABLE_CONTACT'),
      terminal: on('ENABLE_TERMINAL'),
    },
    lastUpdated: new Date().toISOString(),
  })
  console.log(`✓ config.json: blog=${on('ENABLE_BLOG')} contact=${on('ENABLE_CONTACT')} terminal=${on('ENABLE_TERMINAL')}`)
}

function writeUser(obj) {
  writeJson('user.json', obj)
  console.log(`✓ user.json: ${obj.username}, ${obj.followers} Followers, ${obj.publicRepos} Repos`)
}

function writeStories() {
  const storyList = stories()
  writeJson('stories.json', { stories: storyList, lastUpdated: new Date().toISOString() })
  console.log(`✓ stories.json: ${storyList.length} Journal-Einträge aus content/blog/`)
}

// Demo-Modus: keine GitHub-Konfiguration → Beispieldaten aus example/.
function demoMode() {
  fs.mkdirSync(DATA, { recursive: true })
  writeUser({
    username: 'demo',
    name: env.PORTFOLIO_AUTHOR || 'Max Muster',
    handle: env.PORTFOLIO_HANDLE,
    bio: 'Homelab, NixOS & Automation — Demo-Persona dieses Templates.',
    avatar: null,
    location: '',
    followers: 42,
    publicRepos: 12,
    public_repos: 12,
    aboutMe: aboutMe(),
    slogan: SLOGAN,
    tagline: TAGLINE,
    quote: QUOTE,
    intro: INTRO,
    socialLinks: { github: null, twitter: null, website: null, linkedin: null, email: null },
  })
  copyDemo('projects')
  copyDemo('skills')
  copyDemo('timeline')
  seedServices()
  writeTerminalUserInfo()
  writeStories()
  writeConfig()
  console.log('✓ Demo-Modus (GITHUB_USERNAME leer): Beispieldaten aus example/ geschrieben')
}

async function main() {
  fs.mkdirSync(DATA, { recursive: true })
  if (!USER) return demoMode()

  const user = await getJSON(`https://api.github.com/users/${USER}`)
  const repos = await getJSON(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`)
  const mine = repos.filter((r) => !r.fork)

  writeUser({
    username: user.login,
    name: env.PORTFOLIO_AUTHOR || user.login,
    handle: env.PORTFOLIO_HANDLE,
    bio: user.bio || 'Homelab, NixOS & Automation — alles selbst gebaut.',
    avatar: user.avatar_url,
    location: user.location || '',
    followers: user.followers,
    publicRepos: user.public_repos,
    public_repos: user.public_repos,
    aboutMe: aboutMe(),
    slogan: SLOGAN,
    tagline: TAGLINE,
    quote: QUOTE,
    intro: INTRO,
    socialLinks: {
      github: `https://github.com/${USER}`,
      twitter: null,
      website: null,
      linkedin: null,
      email: null,
    },
  })

  // projects.json — eigene, nicht-geforkte Repos, kuratiert via FEATURED_REPOS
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
  const active = projects.filter((p) => p.status === 'Active').length
  writeJson('projects.json', {
    projects,
    lastUpdated: new Date().toISOString(),
    summary: { own: projects.length, active, archived: projects.length - active, forks: repos.length - mine.length },
  })

  writeStories()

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
  writeJson('skills.json', {
    languages,
    frameworks: [
      { name: 'Next.js', count: 1, level: 'geübt', percentage: Math.round((1 / max) * 100), category: 'Frameworks and Libraries', icon: '' },
      { name: 'Vue', count: 1, level: 'neu', percentage: Math.round((1 / max) * 100), category: 'Frameworks and Libraries', icon: '' },
    ],
    tools: [
      { name: 'NixOS', count: 3, level: 'im alltag', percentage: Math.round((3 / max) * 100), category: 'Tools', icon: '' },
      { name: 'Docker', count: 3, level: 'im alltag', percentage: Math.round((3 / max) * 100), category: 'Tools', icon: '' },
      { name: 'Git', count: mine.length, level: 'im alltag', percentage: 100, category: 'Tools', icon: '' },
    ],
    totalLanguages: languages.length,
    lastUpdated: new Date().toISOString(),
  })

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
  writeJson('timeline.json', { timeline, lastUpdated: new Date().toISOString() })

  seedServices()
  writeTerminalUserInfo()
  writeConfig()

  console.log(`✓ projects.json: ${projects.length} eigene Repos, featured: ${projects.filter((p) => p.featured).map((p) => p.name).join(', ')}`)
  console.log(`✓ skills.json: ${languages.length} Sprachen (${languages.slice(0, 4).map((l) => l.name).join(', ')}…)`)
  console.log(`✓ timeline.json: Jahre ${timeline.map((t) => t.year).join(', ')}`)
}

main().catch((e) => {
  console.error('FEHLER:', e.message)
  process.exit(1)
})