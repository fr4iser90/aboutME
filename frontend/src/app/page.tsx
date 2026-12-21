import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Works from '@/components/Works'
import Rack from '@/components/Rack'
import Archive from '@/components/Archive'
import SkillsSpread from '@/components/SkillsSpread'
import About from '@/components/About'
import Journal from '@/components/Journal'
import Contact from '@/components/Contact'
import TerminalGate from '@/components/TerminalGate'
import ScrollReveal from '@/components/ScrollReveal'

import userJson from '../../public/data/user.json'
import projectsJson from '../../public/data/projects.json'
import skillsJson from '../../public/data/skills.json'
import timelineJson from '../../public/data/timeline.json'
import servicesJson from '../../public/data/services.json'
import storiesJson from '../../public/data/stories.json'
import configJson from '../../public/data/config.json'
import {
  UserSchema,
  ProjectsFileSchema,
  SkillsDataSchema,
  TimelineFileSchema,
  ServicesFileSchema,
  StoriesFileSchema,
  ConfigSchema,
} from '@/lib/schemas'

export default function Page() {
  // Zod-Validierung beim Build: kaputte Daten brechen den Build, statt die Seite.
  const user = UserSchema.parse(userJson)
  const projectsFile = ProjectsFileSchema.parse(projectsJson)
  const skills = SkillsDataSchema.parse(skillsJson)
  const timeline = TimelineFileSchema.parse(timelineJson).timeline
  const services = ServicesFileSchema.parse(servicesJson)
  const stories = StoriesFileSchema.parse(storiesJson).stories
  const cfg = ConfigSchema.parse(configJson).features

  const github = user.socialLinks?.github || `https://github.com/${user.username}`
  const aboutExcerpt = user.aboutMe?.content
    ? user.aboutMe.content
        .split(/\n## /)[0]
        .replace(/^#\s+.*\n/, '')
        .split('\n')
        .filter((l) => l.trim())
        .slice(0, 3)
        .join(' ')
    : ''
  const featured = projectsFile.projects.filter((p) => p.featured && p.status === 'Active')
  const works = (featured.length ? featured : projectsFile.projects.filter((p) => p.status === 'Active')).slice(0, 6)
  const summary =
    projectsFile.summary ??
    ({
      own: projectsFile.projects.length,
      active: projectsFile.projects.filter((p) => p.status === 'Active').length,
      archived: projectsFile.projects.filter((p) => p.status === 'Archived').length,
      forks: 0,
    } as const)

  return (
    <>
      <span className="regmark tl" aria-hidden="true">+</span>
      <span className="regmark tr" aria-hidden="true">+</span>
      <span className="regmark bl" aria-hidden="true">+</span>
      <span className="regmark br" aria-hidden="true">+</span>
      <Header github={github} contact={cfg.contact} author={user.name} />
      <main>
        <Hero
          user={user}
          services={services.services}
          aboutExcerpt={aboutExcerpt}
          worksCount={works.length}
          quote={user.quote}
        />
        {cfg.projects && <Works projects={works} />}
        <Rack services={services.services} updated={services.updated} />
        {cfg.projects && <Archive projects={projectsFile.projects} summary={summary} />}
        {cfg.skills && <SkillsSpread skills={skills} timeline={timeline} />}
        {cfg.aboutMe && <About content={user.aboutMe?.content} author={user.name} quote={user.quote} intro={user.intro} />}
        {cfg.blog && stories.length > 0 && <Journal stories={stories} />}
        {cfg.contact && <Contact github={github} author={user.name} />}
      </main>
      <ScrollReveal />
      {cfg.terminal && (
        <TerminalGate userData={{ name: user.name, username: user.username }} github={github} />
      )}
    </>
  )
}