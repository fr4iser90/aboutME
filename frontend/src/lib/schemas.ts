import { z } from 'zod'

export const UserSchema = z.object({
  username: z.string(),
  name: z.string(),
  slogan: z.string().optional(),
  tagline: z.string().optional(),
  handle: z.string().optional(),
  quote: z.string().optional(),
  intro: z.string().optional(),
  bio: z.string().optional(),
  avatar: z.string().optional().nullable(),
  followers: z.number(),
  publicRepos: z.number(),
  aboutMe: z
    .object({ content: z.string(), aboutEn: z.string().optional() })
    .optional(),
  socialLinks: z.record(z.string(), z.string().nullable()).optional(),
})
export type User = z.infer<typeof UserSchema>

export const ProjectSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  githubUrl: z.string(),
  language: z.string().nullable(),
  stars: z.number(),
  forks: z.number(),
  featured: z.boolean(),
  category: z.string(),
  technologies: z.array(z.string()),
  demoUrl: z.string().nullable(),
  status: z.string(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
})
export const ProjectsFileSchema = z.object({
  projects: z.array(ProjectSchema),
  lastUpdated: z.string(),
  summary: z
    .object({ own: z.number(), active: z.number(), archived: z.number(), forks: z.number() })
    .optional(),
})
export type Project = z.infer<typeof ProjectSchema>

export const ServiceSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  stack: z.array(z.string()),
  domain: z.string().nullable(),
  status: z.string(),
  repo: z.string().nullable(),
})
export const ServicesFileSchema = z.object({ services: z.array(ServiceSchema), updated: z.string() })
export type Service = z.infer<typeof ServiceSchema>

export const SkillSchema = z.object({
  name: z.string(),
  count: z.number(),
  level: z.string(),
  percentage: z.number(),
  category: z.string(),
})
export const SkillsDataSchema = z.object({
  languages: z.array(SkillSchema),
  frameworks: z.array(SkillSchema),
  tools: z.array(SkillSchema),
  totalLanguages: z.number(),
})
export type SkillsData = z.infer<typeof SkillsDataSchema>

export const TimelineSchema = z.object({
  year: z.number(),
  projects: z.number(),
  languages: z.array(z.string()),
  totalStars: z.number(),
  milestones: z.array(z.object({ project: z.string(), stars: z.number(), language: z.string() })),
})
export const TimelineFileSchema = z.object({ timeline: z.array(TimelineSchema) })
export type TimelineEntry = z.infer<typeof TimelineSchema>

export const StorySchema = z.object({
  slug: z.string(),
  title: z.string(),
  date: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  featured: z.boolean(),
  excerpt: z.string(),
  content: z.string(),
})
export const StoriesFileSchema = z.object({ stories: z.array(StorySchema), lastUpdated: z.string() })
export type Story = z.infer<typeof StorySchema>

export const ConfigSchema = z.object({ features: z.record(z.string(), z.boolean()) })