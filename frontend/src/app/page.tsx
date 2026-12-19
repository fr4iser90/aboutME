'use client'

import { useEffect, useState } from 'react'
import FloatingHero from '../components/FloatingHero'
import ProjectCard from '../components/ProjectCard'
import SkillCard from '../components/SkillCard'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Terminal from '../components/Terminal'
import TerminalSection from '../components/TerminalSection'
import AboutMeSection from '../components/AboutMeSection'
import AboutMeModal from '../components/AboutMeModal'
import BlogSection from '../components/BlogSection'
import SkillsTimeline from '../components/SkillsTimeline'
import ThemeSwitcher from '../components/ThemeSwitcher'
import YearOverviewModal from '../components/YearOverviewModal'
import ProjectModal from '../components/ProjectModal'
import BlogModal from '../components/BlogModal'
import { initTerminalHints } from '../lib/terminalHint'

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
}

interface Skill {
  name: string
  count: number
  level: string
  category: string
  icon: string
}

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  author: string
  category: string
  tags: string[]
  featured: boolean
  slug: string
  readingTime: number
  image?: string
}

interface TimelineEntry {
  year: number
  projects: number
  languages: string[]
  frameworks: string[]
  totalStars: number
  totalCodeLines?: number
  codeLinesByLanguage?: { [language: string]: number }
  milestones: Array<{
    project: string
    stars: number
    language: string
  }>
}

interface Config {
  features: {
    projects: {
      enabled: boolean
      showFeatured: boolean
      showAll: boolean
    }
    skills: {
      enabled: boolean
      showTimeline: boolean
    }
    aboutMe: {
      enabled: boolean
    }
    blog: {
      enabled: boolean
    }
    contact: {
      enabled: boolean
    }
    theme: {
      enabled: boolean
      defaultTheme: string
    }
  }
  layout: {
    sections: {
      order: string[]
    }
  }
}

export default function Home() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [allProjects, setAllProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [timeline, setTimeline] = useState<TimelineEntry[]>([])
  const [config, setConfig] = useState<Config | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentView, setCurrentView] = useState<'featured' | 'all'>('featured')
  
  // Modal State
  const [selectedYear, setSelectedYear] = useState<TimelineEntry | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [isAboutMeModalOpen, setIsAboutMeModalOpen] = useState(false)
  
  // Terminal State
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)

  // Modal Handlers
  const handleYearClick = (yearData: TimelineEntry) => {
    setSelectedYear(yearData)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedYear(null)
  }

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post)
    setIsBlogModalOpen(true)
  }

  const handleCloseBlogModal = () => {
    setIsBlogModalOpen(false)
    setSelectedPost(null)
  }

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsProjectModalOpen(true)
  }

  const handleCloseProjectModal = () => {
    setIsProjectModalOpen(false)
    setSelectedProject(null)
  }

  const handleAboutMeClick = () => {
    setIsAboutMeModalOpen(true)
  }

  const handleCloseAboutMeModal = () => {
    setIsAboutMeModalOpen(false)
  }

  // Terminal Handlers
  const handleTerminalOpen = () => {
    setIsTerminalOpen(true)
  }

  const handleTerminalClose = () => {
    setIsTerminalOpen(false)
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        // Lade alle verfügbaren Daten
        const promises = [
          fetch('/data/user.json'),
          fetch('/data/projects.json'),
          fetch('/data/skills.json'),
          fetch('/data/config.json')
        ]

        // Optional: Blog und Timeline
        try {
          promises.push(fetch('/data/blog.json'))
        } catch (e) {
          // Blog nicht verfügbar
        }

        try {
          promises.push(fetch('/data/timeline.json'))
        } catch (e) {
          // Timeline nicht verfügbar
        }

        const responses = await Promise.allSettled(promises)
        
        const user = responses[0].status === 'fulfilled' ? await responses[0].value.json() : null
        const projectsData = responses[1].status === 'fulfilled' ? await responses[1].value.json() : null
        const skillsData = responses[2].status === 'fulfilled' ? await responses[2].value.json() : null
        const configData = responses[3].status === 'fulfilled' ? await responses[3].value.json() : null
        const blogData = responses[4]?.status === 'fulfilled' ? await responses[4].value.json() : null
        const timelineData = responses[5]?.status === 'fulfilled' ? await responses[5].value.json() : null

        // Transform user data
        if (user) {
          const transformedUser = {
            ...user,
            avatar_url: user.avatar || user.avatar_url,
            public_repos: user.publicRepos || user.public_repos
          }
          setUserData(transformedUser)
        }

        // Set projects data
        if (projectsData) {
          setAllProjects(projectsData.projects)
          setProjects(projectsData.projects.filter((p: Project) => p.featured).slice(0, 6))
        }

        // Set skills data
        if (skillsData) {
          setSkills([...skillsData.languages, ...skillsData.frameworks, ...skillsData.tools].slice(0, 12))
        }

        // Set blog data
        if (blogData) {
          setBlogPosts(blogData.posts || [])
        }

        // Set timeline data
        if (timelineData) {
          setTimeline(timelineData.timeline || [])
        }

        // Set config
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

  // Initialize terminal hints after component mounts
  useEffect(() => {
    if (!loading) {
      // Initialize terminal hints with custom configuration
      initTerminalHints({
        initialDelay: 60000, // 1 minute
        repeatInterval: 180000, // 3 minutes
        animationDuration: 2000, // 2 seconds
        maxHints: 3 // Maximum 3 hints
      })
    }
  }, [loading])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-6"></div>
          <p className="text-gray-400 loading-dots text-lg">Loading portfolio</p>
        </div>
      </div>
    )
  }

  const currentProjects = currentView === 'featured' ? projects : allProjects

  return (
    <div className="min-h-screen text-white">
      {/* Theme Switcher */}
      {config?.features.theme.enabled && <ThemeSwitcher />}

      {/* Floating Hero */}
      {userData && <FloatingHero userData={userData} />}

      {/* About Me Section */}
      {config?.features.aboutMe.enabled && userData?.aboutMe && userData && (
        <TerminalSection id="about" title="About Me">
          <AboutMeSection userData={userData} onAboutMeClick={handleAboutMeClick} />
        </TerminalSection>
      )}

      {/* Projects Section */}
      {config?.features.projects.enabled && (
          <TerminalSection id="projects" title="Projects">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold neon-text">
                {currentView === 'featured' ? 'Featured Projects' : 'All Projects'}
              </h2>
              
              {config.features.projects.showAll && (
                <div className="project-filters">
                  <button
                    onClick={() => setCurrentView('featured')}
                    className={`btn-neon project-filters__btn ${currentView === 'featured' ? 'project-filters__btn--active' : ''}`}
                  >
                    Featured
                  </button>
                  <button
                    onClick={() => setCurrentView('all')}
                    className={`btn-neon project-filters__btn ${currentView === 'all' ? 'project-filters__btn--active' : ''}`}
                  >
                    All Projects
                  </button>
                </div>
              )}
            </div>
            
            <div className="projects-grid">
              {currentProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onDetailsClick={handleProjectClick} />
              ))}
            </div>
          </TerminalSection>
        )}

        {/* Skills Section */}
        {config?.features.skills.enabled && (
          <TerminalSection id="skills" title="Skills & Technologies">
            <div className="skills-grid mb-8">
              {skills.map((skill, index) => (
                <SkillCard key={index} skill={skill} />
              ))}
            </div>

            {/* Skills Timeline */}
            {config.features.skills.showTimeline && timeline.length > 0 && (
              <SkillsTimeline 
                timeline={timeline} 
                skills={skills} 
                onYearClick={handleYearClick}
              />
            )}
          </TerminalSection>
        )}

        {/* Blog Section */}
        {config?.features.blog.enabled && blogPosts.length > 0 && (
          <TerminalSection id="blog" title="Blog Posts">
            <BlogSection posts={blogPosts} onPostClick={handlePostClick} />
          </TerminalSection>
        )}

        {/* Contact Section */}
        {config?.features.contact.enabled && (
          <TerminalSection id="contact" title="Contact">
            <ContactSection userData={userData} />
          </TerminalSection>
        )}

      {/* Terminal */}
      <Terminal 
        userData={userData} 
        isOpen={isTerminalOpen}
        onClose={handleTerminalClose}
      />

      {/* Regular Footer */}
      <Footer 
        userData={userData} 
        onTerminalOpen={handleTerminalOpen}
      />

      {/* Year Overview Modal */}
      <YearOverviewModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        yearData={selectedYear}
        skills={skills}
      />

      {/* Project Detail Modal */}
      <ProjectModal 
        isOpen={isProjectModalOpen}
        onClose={handleCloseProjectModal}
        project={selectedProject}
      />

      {/* Blog Post Modal */}
      <BlogModal 
        isOpen={isBlogModalOpen}
        onClose={handleCloseBlogModal}
        post={selectedPost}
      />

      {/* About Me Modal */}
      <AboutMeModal 
        isOpen={isAboutMeModalOpen}
        onClose={handleCloseAboutMeModal}
        userData={userData}
      />
    </div>
  )
}
