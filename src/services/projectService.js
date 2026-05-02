import { MOCK_PROJECTS } from '../data/projects'

export async function fetchProjects() {
  return Promise.resolve(MOCK_PROJECTS)
}

export async function fetchProjectBySlug(slug) {
  const project = MOCK_PROJECTS.find((item) => item.slug === slug)
  return Promise.resolve(project ?? null)
}
