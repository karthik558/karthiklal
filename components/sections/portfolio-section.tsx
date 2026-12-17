"use client"

import { useState } from "react"
import { ChapterHeading } from "@/components/sections/section-heading"
import CollectionAction from "@/components/ui/collection-action"
import ProjectGallery from "@/components/ui/project-gallery"
import ProjectFilters, { matchesCategory, PROJECT_FILTERS_STORAGE_KEY } from "@/components/projects/project-filters"
import data from "@/public/data/projects.json"

const STACK_SIZE = 4

function clearArchiveFilters() {
  try {
    sessionStorage.removeItem(PROJECT_FILTERS_STORAGE_KEY)
  } catch {
    // The archive already opens unfiltered when storage is unavailable.
  }
}

export default function PortfolioSection({ summaries }: { summaries: Record<string, string | undefined> }) {
  const [filter, setFilter] = useState("Featured")
  const projects = data.projects
    .filter(project => matchesCategory(project, filter))
    .slice(0, STACK_SIZE)
    .map(project => ({ ...project, description: summaries[project.title] ?? project.description }))

  return (
    <section id="portfolio" tabIndex={-1} className="section-shell border-t border-border">
      <div className="section-container">
        <ChapterHeading title="Selected projects" accent="Systems & tools">
          <ProjectFilters includeFeatured value={filter} onChange={setFilter} />
        </ChapterHeading>
        <ProjectGallery key={filter} entries={projects} stacked />
        <CollectionAction href="/projects" onNavigate={clearArchiveFilters}>View all projects</CollectionAction>
      </div>
    </section>
  )
}
