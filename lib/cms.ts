import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getUpcomingActivities() {
  const today = new Date().toISOString().slice(0, 10)
  const activities = await cms.getEntries('activities')

  return activities
    .filter((activity) => activity.data.status === 'published' && activity.data.date >= today)
    .sort((a, b) => a.data.date.localeCompare(b.data.date))
}

export type Activity = Awaited<ReturnType<typeof getUpcomingActivities>>[number]

export async function getPublishedProjects() {
  const projects = await cms.getEntries('projects')
  return projects
    .filter((project) => project.data.status === 'published')
    .sort((a, b) => Number(b.data.featured) - Number(a.data.featured))
}

export type Project = Awaited<ReturnType<typeof getPublishedProjects>>[number]
