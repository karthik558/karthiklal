"use client"

import Landscape from "@/components/sections/landscape"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react"
import PageIntro from "@/components/ui/page-intro"
import WorkPreview from "@/components/projects/work-preview"
import ReadingIndex from "@/components/ui/reading-index"
import type { ProjectEvidence } from "@/lib/project-evidence"

export interface CaseStudyProject {
  id: number
  title: string
  description: string
  image: string
  category: string
  link?: string
  github?: string
  technologies: string[]
  featured: boolean
}

type Props = {
  project: CaseStudyProject
  evidence?: ProjectEvidence
  previousProject: CaseStudyProject
  nextProject: CaseStudyProject
}

const chapters = [
  { id: "brief", label: "The challenge", field: "challenge" },
  { id: "system", label: "How it works", field: "approach" },
  { id: "outcome", label: "The result", field: "outcome" },
] as const

function CaseChapters({ evidence }: { evidence: ProjectEvidence }) {
  return (
    <div className="case-reading-layout">
      <ReadingIndex title="In this study" label="Case study chapters" sections={chapters} />
      <div className="case-prose">
        {chapters.map(({ id, label, field }, index) => (
          <section key={id} id={id}>
            <h2><span aria-hidden="true">0{index + 1}</span>{label}</h2>
            <p className="ticket-divider">{evidence[field]}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

function ProjectLink({ project, next = false }: { project: CaseStudyProject; next?: boolean }) {
  return (
    <Link href={`/projects/${project.id}`} prefetch={false} className="case-pagination-link">
      <Image src={project.image} width={104} height={65} alt="" />
      <span className="ticket-divider" aria-hidden="true" />
      <span>
        <span className="studio-label">
          {next ? <>Next project <ArrowRight size={16} /></> : <><ArrowLeft size={16} /> Previous project</>}
        </span>
        <strong>{project.title}</strong>
      </span>
    </Link>
  )
}

export default function ProjectCaseStudy({ project, evidence, previousProject, nextProject }: Props) {
  return (
    <article className="page-shell project-case-study" data-page-tone="projects">
      <div className="section-container">
        <div className="case-masthead">
          <div className="case-intro" data-compact={/\S{11}/.test(project.title) || undefined}>
            <Link href="/projects" className="studio-text-link page-back"><ArrowLeft size={16} /> All projects</Link>
            <p className="case-category">{evidence ? "Case study" : "Project"} · {project.category}</p>
            <PageIntro title={project.title} />
            <p className="case-summary">{evidence?.summary ?? project.description}</p>
            {(project.link || project.github) && <div className="issue-links">
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={17} /></a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={17} /> View source</a>
              )}
            </div>}
          </div>
          <div className="case-cover">
            <WorkPreview image={project.image} title={project.title} sizes="(min-width: 1280px) 640px, (min-width: 900px) 48vw, 94vw" />
          </div>
        </div>

        {evidence && <CaseChapters evidence={evidence} />}
        <section id="build" className="case-technologies">
          <h2>Built with</h2>
          <ul className="tool-badges">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </section>
        <nav className="case-pagination" aria-label="More projects">
          <ProjectLink project={previousProject} />
          <ProjectLink project={nextProject} next />
        </nav>
      </div>
      <Landscape scene="launch" />
    </article>
  )
}
