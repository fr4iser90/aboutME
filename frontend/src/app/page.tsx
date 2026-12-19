'use client'

import { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import ProjectCard from '../components/ProjectCard'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import Terminal from '../components/Terminal'
import TerminalSection from '../components/TerminalSection'
import AboutMeSection from '../components/AboutMeSection'
import AboutMeModal from '../components/AboutMeModal'
import SkillsTimeline from '../components/SkillsTimeline'
import YearOverviewModal from '../components/YearOverviewModal'
import ProjectModal from '../components/ProjectModal'
import { initTerminalHints } from '../lib/terminalHint'
import { langColor } from '../lib/lang-colors'

interface UserData {
  username: string
  name: string
  bio: string
  avatar: string
  avatar_url: string
  location: string
  followers: number
  publicRepos: number
  public_repos: number
  aboutMe?: {
    content: string
    frontmatter: any
    lastModified: string
  }
  socialLinks?: {
    github: string
    twitter?: string
    website?: string
    linkedin?: string
    email?: string
  }
}

interface Project {
  id: number
  name: string
  description: string
  githubUrl: string
  language: string
  stars: number
  topics: string[]
  featured: boolean
  category: string
  technologies: string[]
  demoUrl?: string
  difficulty: string
  status: string
  tags: string[]
  longDescription?: string
  screenshots?: string[]
  updatedAt?: string
}

interface Skill {
  name: string
  count: number
  level: string
  category: string
  icon: string
  percentage?: number
}

interface TimelineEntry {
  year: number
  projects: number
  languages: string[]
  frameworks: string[]
  totalStars: number
  totalCodeLines?: number
  milestones: Array<{
    project: string
    stars: number
    language: string
  }>
}

interface Service {
  id: string
  name: string
  description: string
  status: 'running' | 'internal'
  url: string | null
  github: string | null
  stack: string[]
}

interface Config {
  features: {
    projects: { enabled: boolean; showFeatured: boolean; showAll: boolean }
    skills: { enabled: boolean; showTimeline: boolean }
    aboutMe: { enabled: boolean }
    blog: { enabled: boolean }
    contact: { enabled: boolean }
  }
}

// Archivierte/veraltete Repos bleiben bewusst weg von der Homepage.
const EXCLUDED_PROJECTS = ['PIDEA', 'PIDEA-Spark', 'test123']

export default function Home() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [skillGroups, setSkillGroups] = useState<{ languages: Skill[]; frameworks: Skill[]; tools: Skill[] }>({
    languages: [],
    frameworks: [],
    tools: [],
  })
  const [services, setServices] = useState<Service[]>([])
  const [timeline, setTimeline] = useState<TimelineEntry[]>([])
  const [config, setConfig] = useState<Config | null>(null)
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedYear, setSelectedYear] = useState<TimelineEntry | null>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [isAboutMeModalOpen, setIsAboutMeModalOpen] = useState(false)

  // Terminal State
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userRes, projectsRes, skillsRes, configRes, timelineRes, servicesRes] =
          await Promise.allSettled([
            fetch('/data/user.json'),
            fetch('/data/projects.json'),
            fetch('/data/skills.json'),
            fetch('/data/config.json'),
            fetch('/data/timeline.json'),
            fetch('/data/services.json'),
          ])

        const user = userRes.status === 'fulfilled' ? await userRes.value.json() : null
        const projectsData = projectsRes.status === 'fulfilled' ? await projectsRes.value.json() : null
        const skillsData = skillsRes.status === 'fulfilled' ? await skillsRes.value.json() : null
        const configData = configRes.status === 'fulfilled' ? await configRes.value.json() : null
        const timelineData = timelineRes.status === 'fulfilled' ? await timelineRes.value.json() : null
        const servicesData = servicesRes.status === 'fulfilled' ? await servicesRes.value.json() : null

        if (user) {
          setUserData({
            ...user,
            avatar_url: user.avatar || user.avatar_url,
            public_repos: user.publicRepos || user.public_repos,
          })
        }

        if (projectsData?.projects) {
          const curated = projectsData.projects
            .filter((p: Project) => !EXCLUDED_PROJECTS.includes(p.name))
            .sort((a: Project, b: Project) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
          setProjects(curated.slice(0, 6))
        }

        if (skillsData) {
          setSkillGroups({
            languages: (skillsData.languages || []).slice(0, 6),
            frameworks: (skillsData.frameworks || []).slice(0, 4),
            tools: (skillsData.tools || []).slice(0, 4),
          })
        }

        if (servicesData?.services) {
          setServices(servicesData.services)
        }

        if (timelineData?.timeline) {
          setTimeline(timelineData.timeline)
        }

        if (configData) {
          setConfig(configData)
        }
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    if (!loading) {
      initTerminalHints({
        initialDelay: 60000,
        repeatInterval: 180000,
        animationDuration: 2000,
        maxHints: 3,
      })
    }
  }, [loading])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-6"></div>
          <p className="font-mono text-sm" style={{ color: 'var(--desk-mu)' }}>
            opening the archive…
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <HeroSection userData={userData} />

      {services.length > 0 && (
        <TerminalSection
          id="services"
          kicker="01 · Services"
          title="Was ich betreibe"
          note="live auf Core — Status mit npm run probe aktualisieren"
          pos="center"
        >
          <ServicesSection services={services} />
        </TerminalSection>
      )}

      {config?.features.projects.enabled && (
        <TerminalSection
          id="projects"
          kicker="02 · Projects"
          title="Aus dem Archiv"
          note="die aktuellen Repo-Stände — Archiviertes bleibt im Archiv"
          pos="right"
        >
          {/* Versetzte Collage-Reihe statt gleichem Grid */}
          <div className="flex flex-wrap justify-center" style={{ gap: 24 }}>
            {projects.map((project, index) => (
              <div
                key={project.id}
                style={{
                  width: index === 0 ? 'min(430px, 100%)' : 'min(310px, 100%)',
                  marginTop: [0, 48, 12, 64, 24, 40][index % 6],
                }}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  onDetailsClick={(p) => {
                    setSelectedProject(p)
                    setIsProjectModalOpen(true)
                  }}
                />
              </div>
            ))}
          </div>
        </TerminalSection>
      )}

      {config?.features.skills.enabled && (
        <TerminalSection id="skills" kicker="03 · Skills" title="Werkzeuge & Sprachen" pos="center">
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            <div>
              <p className="ff-hand" style={{ fontSize: '1.1rem', color: 'var(--desk-mu)' }}>
                languages —
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                {skillGroups.languages.map((s) => (
                  <span key={s.name} className="tag-paper">
                    <span className="lang-dot" style={{ background: langColor(s.name) }} />
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="ff-hand" style={{ fontSize: '1.1rem', color: 'var(--desk-mu)' }}>
                frameworks —
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                {skillGroups.frameworks.map((s) => (
                  <span key={s.name} className="tag-outline">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="ff-hand" style={{ fontSize: '1.1rem', color: 'var(--desk-mu)' }}>
                tools —
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center">
                {skillGroups.tools.map((s) => (
                  <span key={s.name} className="chip-desk">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {config.features.skills.showTimeline && timeline.length > 0 && (
            <div className="mt-14">
              <SkillsTimeline
                timeline={timeline}
                onYearClick={(yearData) => {
                  setSelectedYear(yearData)
                  setIsModalOpen(true)
                }}
              />
            </div>
          )}
        </TerminalSection>
      )}

      {config?.features.aboutMe.enabled && userData?.aboutMe && (
        <TerminalSection id="about" kicker="04 · About" title="Über mich" pos="left">
          <AboutMeSection
            userData={userData}
            onAboutMeClick={() => setIsAboutMeModalOpen(true)}
          />
        </TerminalSection>
      )}

      {config?.features.contact.enabled && (
        <TerminalSection id="contact" kicker="05 · Contact" title="Kontakt">
          <ContactSection userData={userData} />
        </TerminalSection>
      )}

      <Terminal userData={userData} isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

      <Footer userData={userData} onTerminalOpen={() => setIsTerminalOpen(true)} />

      <YearOverviewModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedYear(null)
        }}
        yearData={selectedYear}
        skills={[...skillGroups.languages, ...skillGroups.frameworks, ...skillGroups.tools]}
      />

      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => {
          setIsProjectModalOpen(false)
          setSelectedProject(null)
        }}
        project={selectedProject}
      />

      <AboutMeModal
        isOpen={isAboutMeModalOpen}
        onClose={() => setIsAboutMeModalOpen(false)}
        userData={userData}
      />
    </div>
  )
}