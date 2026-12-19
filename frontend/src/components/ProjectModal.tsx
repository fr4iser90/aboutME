'use client'

import { useState, useEffect, useRef } from 'react'
import BaseModal from './BaseModal'
import { MarkdownParser, renderMarkdownElement, type ParsedMarkdown, type MarkdownSection } from '../lib/markdownParser'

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

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  project: Project | null
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const [projectDetails, setProjectDetails] = useState<string | null>(null)
  const [parsedMarkdown, setParsedMarkdown] = useState<ParsedMarkdown | null>(null)
  const [loadingDetails, setLoadingDetails] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && project) {
      loadProjectDetails(project)
    }
  }, [isOpen, project])

  // Scroll spy effect
  useEffect(() => {
    if (!parsedMarkdown || !contentRef.current) return

    const contentElement = contentRef.current
    const sections = parsedMarkdown.sections

    const handleScroll = () => {
      const scrollTop = contentElement.scrollTop
      const containerHeight = contentElement.clientHeight
      const scrollHeight = contentElement.scrollHeight

      // Check if we're at the bottom
      const isAtBottom = scrollTop + containerHeight >= scrollHeight - 10

      if (isAtBottom && sections.length > 0) {
        // If at bottom, set the last section as active
        setActiveSection(sections[sections.length - 1].id)
        return
      }

      // Find which section is currently in view
      let currentSection = sections[0]?.id || ''

      for (let i = 0; i < sections.length; i++) {
        const sectionElement = document.getElementById(sections[i].id)
        if (sectionElement) {
          const sectionTop = sectionElement.offsetTop - contentElement.offsetTop
          const sectionHeight = sectionElement.offsetHeight

          if (scrollTop >= sectionTop - 100 && scrollTop < sectionTop + sectionHeight) {
            currentSection = sections[i].id
            break
          }
        }
      }

      setActiveSection(currentSection)
    }

    contentElement.addEventListener('scroll', handleScroll)
    return () => contentElement.removeEventListener('scroll', handleScroll)
  }, [parsedMarkdown])

  const loadProjectDetails = async (project: Project) => {
    setLoadingDetails(true)
    
    try {
      // Try to load detailed project markdown
      const response = await fetch(`/${project.name.toLowerCase()}.md`)
      if (response.ok) {
        const markdown = await response.text()
        setProjectDetails(markdown)
        const parser = new MarkdownParser(markdown)
        const parsed = parser.parse()
        setParsedMarkdown(parsed)
        // Set first section as active
        if (parsed.sections.length > 0) {
          setActiveSection(parsed.sections[0].id)
        }
      } else {
        setProjectDetails(null)
        setParsedMarkdown(null)
      }
    } catch (error) {
      console.error('Error loading project details:', error)
      setProjectDetails(null)
      setParsedMarkdown(null)
    } finally {
      setLoadingDetails(false)
    }
  }


  // Render section content using the new parser
  const renderSectionContent = (section: MarkdownSection) => {
    return section.content.map((element, index) => 
      renderMarkdownElement(element, index)
    ).filter(Boolean)
  }

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const sectionElement = document.getElementById(sectionId)
    const contentElement = contentRef.current
    
    if (sectionElement && contentElement) {
      const sectionTop = sectionElement.offsetTop - contentElement.offsetTop
      contentElement.scrollTo({
        top: sectionTop,
        behavior: 'smooth'
      })
    }
  }

  // Prepare flags for the modal header (kompakte Status-Anzeige)
  const prepareFlags = () => {
    const flags = []
    
    if (parsedMarkdown?.metadata?.status) {
      flags.push({
        type: 'status' as const,
        value: parsedMarkdown.metadata.status
      })
    }
    
    if (parsedMarkdown?.metadata?.difficulty) {
      flags.push({
        type: 'difficulty' as const,
        value: parsedMarkdown.metadata.difficulty
      })
    }
    
    if (parsedMarkdown?.metadata?.category) {
      flags.push({
        type: 'category' as const,
        value: parsedMarkdown.metadata.category
      })
    }
    
    return flags
  }

  // Prepare badges for detailed information
  const prepareBadges = () => {
    const badges = []
    
    if (parsedMarkdown?.metadata?.technologies && parsedMarkdown.metadata.technologies.length > 0) {
      badges.push({
        label: 'Technologies',
        type: 'technology' as const,
        value: parsedMarkdown.metadata.technologies.slice(0, 3).join(', ') + 
               (parsedMarkdown.metadata.technologies.length > 3 ? '...' : '')
      })
    }
    
    return badges
  }

  if (!project) return null

  return (
    <BaseModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={`${project.name} - Project Details`}
      flags={prepareFlags()}
      badges={prepareBadges()}
    >
      <div className="project-detail-modal">
        {loadingDetails ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neon-blue"></div>
            <span className="ml-3 text-gray-300">Loading project details...</span>
          </div>
        ) : parsedMarkdown ? (
          <div className="project-modal-layout">
            {/* Sidebar Navigation */}
            <div className="project-sidebar">
              <div className="sidebar-header">
                <h3 className="sidebar-title">Contents</h3>
              </div>
              <nav className="sidebar-nav">
                {parsedMarkdown.sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`sidebar-nav-item ${
                      activeSection === section.id ? 'active' : ''
                    }`}
                  >
                    <span className="nav-item-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="nav-item-text">{section.title}</span>
                    <div className="nav-item-indicator"></div>
                  </button>
                ))}
              </nav>
            </div>
            
            {/* Content Area */}
            <div ref={contentRef} className="project-content">
              {parsedMarkdown.sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="content-section"
                >
                  <h2 className="section-title">{section.title}</h2>
                  <div className="section-content">
                    {renderSectionContent(section)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-400">No project details available.</p>
          </div>
        )}
      </div>
    </BaseModal>
  )
}
