import { notFound } from "next/navigation"
import { projectEvidence } from "@/lib/project-evidence"
import { pageMetadata } from "@/lib/seo"
import projectsData from "@/public/data/projects.json"
import ProjectCaseStudy from "@/components/projects/project-case-study"

const projects = projectsData.projects
type Props = { params: Promise<{ id: string }> }

function projectIndexFor(id: string) {
  const index = projects.findIndex(project => String(project.id) === id)
  if (index < 0) notFound()
  return index
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const project = projects[projectIndexFor(id)]
  return pageMetadata({
    path: `/projects/${id}`,
    title: project.title,
    description: project.description,
    image: project.image,
  })
}

export default async function SingleProjectPage({ params }: Props) {
  const { id } = await params
  const projectIndex = projectIndexFor(id)
  const project = projects[projectIndex]

  const prevProject = projects[projectIndex - 1] || projects[projects.length - 1]
  const nextProject = projects[projectIndex + 1] || projects[0]

  return (
    <ProjectCaseStudy
      project={project}
      evidence={projectEvidence[project.title]}
      previousProject={prevProject}
      nextProject={nextProject}
    />
  )
}
