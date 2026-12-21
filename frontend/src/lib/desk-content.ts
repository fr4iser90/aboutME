import { z } from 'zod'
import { UserSchema, ProjectsFileSchema, ServicesFileSchema } from '@/lib/schemas'

/* Gemeinsame Content-Quelle für Hero UND Desk-Sheet (R2, §9.4): dieselben
   Zod-Parses und dieselbe Excerpt-/Count-Logik, damit Inspektor und Seite
   nicht auseinanderlaufen. */

export type Service = z.infer<typeof ServicesFileSchema>['services'][number]
export type DeskUser = z.infer<typeof UserSchema>
export type ProjectsFile = z.infer<typeof ProjectsFileSchema>

export type DeskContent = {
  user: DeskUser
  services: Service[]
  aboutExcerpt: string
  worksCount: number
  quote?: string
}

export function aboutExcerptOf(user: DeskUser): string {
  return user.aboutMe?.content
    ? user.aboutMe.content
        .split(/\n## /)[0]
        .replace(/^#\s+.*\n/, '')
        .split('\n')
        .filter((l) => l.trim())
        .slice(0, 3)
        .join(' ')
    : ''
}

export function activeWorks(projectsFile: ProjectsFile) {
  const featured = projectsFile.projects.filter((p) => p.featured && p.status === 'Active')
  return (featured.length ? featured : projectsFile.projects.filter((p) => p.status === 'Active')).slice(0, 6)
}