'use client'

import BaseModal from './BaseModal'

interface YearOverviewModalProps {
  isOpen: boolean
  onClose: () => void
  yearData: {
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
  } | null
  skills?: Array<{
    name: string
    level: string
    category: string
    icon: string
    codeLines?: number
    percentage?: number
  }>
}

export default function YearOverviewModal({ isOpen, onClose, yearData, skills = [] }: YearOverviewModalProps) {
  if (!yearData) return null

  const getLanguageIcon = (language: string) => {
    const icons: { [key: string]: string } = {
      'JavaScript': '🟨',
      'TypeScript': '🔷',
      'Python': '🐍',
      'Java': '☕',
      'Shell': '🐚',
      'Vue': '💚',
      'GDScript': '🎮',
      'Nix': '❄️'
    }
    return icons[language] || '💻'
  }

  const getFrameworkIcon = (framework: string) => {
    const icons: { [key: string]: string } = {
      'fastapi': '⚡',
      'nextjs': '▲',
      'docker': '🐳'
    }
    return icons[framework] || '🔧'
  }

  const getSkillLevel = (skillName: string) => {
    if (!skillName || typeof skillName !== 'string') return 'beginner'
    const skill = skills.find(s => s.name.toLowerCase() === skillName.toLowerCase())
    return skill ? skill.level.toLowerCase() : 'beginner'
  }

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title={`${yearData.year} - Year Overview`}>
      <div className="year-overview">
        {/* Year Stats */}
        <div className="year-overview__stats">
          <div className="year-overview__stat">
            <div className="year-overview__stat-number">{yearData.projects}</div>
            <div className="year-overview__stat-label">Projects Completed</div>
          </div>
          <div className="year-overview__stat">
            <div className="year-overview__stat-number">{yearData.languages.length}</div>
            <div className="year-overview__stat-label">Languages Learned</div>
          </div>
          <div className="year-overview__stat">
            <div className="year-overview__stat-number">{yearData.totalStars}</div>
            <div className="year-overview__stat-label">GitHub Stars</div>
          </div>
          {yearData.totalCodeLines && (
            <div className="year-overview__stat">
              <div className="year-overview__stat-number">{yearData.totalCodeLines.toLocaleString()}</div>
              <div className="year-overview__stat-label">Code Lines Written</div>
            </div>
          )}
        </div>

        {/* Skills Development */}
        <div className="year-overview__section">
          <h3 className="year-overview__section-title">
            <span className="year-overview__section-icon">💻</span>
            Skills Development
          </h3>
          <div className="year-overview__skills">
            {yearData.languages.map((lang, index) => (
              <div key={lang} className="year-overview__skill-item">
                <div className="year-overview__skill-header">
                  <span className="year-overview__skill-icon">{getLanguageIcon(lang)}</span>
                  <span className="year-overview__skill-name">{lang}</span>
                  <span className={`year-overview__skill-level year-overview__skill-level--${getSkillLevel(lang)}`}>
                    {getSkillLevel(lang)}
                  </span>
                </div>
                <div className="year-overview__skill-code-lines">
                  {yearData.codeLinesByLanguage && yearData.codeLinesByLanguage[lang] 
                    ? `${yearData.codeLinesByLanguage[lang].toLocaleString()} lines`
                    : 'No data'
                  }
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frameworks */}
        {yearData.frameworks.length > 0 && (
          <div className="year-overview__section">
            <h3 className="year-overview__section-title">
              <span className="year-overview__section-icon">🔧</span>
              Frameworks & Tools
            </h3>
            <div className="year-overview__frameworks">
              {yearData.frameworks.map((framework) => (
                <div key={framework} className="year-overview__framework-item">
                  <span className="year-overview__framework-icon">{getFrameworkIcon(framework)}</span>
                  <span className="year-overview__framework-name">{framework}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        <div className="year-overview__section">
          <h3 className="year-overview__section-title">
            <span className="year-overview__section-icon">🎯</span>
            Key Projects
          </h3>
          <div className="year-overview__projects">
            {yearData.milestones.map((project, index) => (
              <div key={index} className="year-overview__project-item">
                <div className="year-overview__project-header">
                  <h4 className="year-overview__project-name">{project.project}</h4>
                  <div className="year-overview__project-stats">
                    <span className="year-overview__project-stars">⭐ {project.stars}</span>
                    {project.language && (
                      <span className="year-overview__project-language">{project.language}</span>
                    )}
                  </div>
                </div>
                <div className="year-overview__project-description">
                  <p>Project description and details would go here...</p>
                </div>
                <div className="year-overview__project-actions">
                  <button className="year-overview__project-btn year-overview__project-btn--primary">
                    View Project
                  </button>
                  <button className="year-overview__project-btn year-overview__project-btn--secondary">
                    GitHub
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="year-overview__section">
          <h3 className="year-overview__section-title">
            <span className="year-overview__section-icon">🏆</span>
            Achievements
          </h3>
          <div className="year-overview__achievements">
            <div className="year-overview__achievement">
              <span className="year-overview__achievement-icon">🚀</span>
              <span className="year-overview__achievement-text">Learned {yearData.languages.length} new technologies</span>
            </div>
            <div className="year-overview__achievement">
              <span className="year-overview__achievement-icon">💎</span>
              <span className="year-overview__achievement-text">Completed {yearData.projects} projects</span>
            </div>
            <div className="year-overview__achievement">
              <span className="year-overview__achievement-icon">⭐</span>
              <span className="year-overview__achievement-text">Earned {yearData.totalStars} GitHub stars</span>
            </div>
          </div>
        </div>
      </div>
    </BaseModal>
  )
}
