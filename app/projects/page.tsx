"use client"

import PageIntro from "@/components/ui/page-intro"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Search } from "lucide-react"
import projectsData from "@/public/data/projects.json"
import ProjectFilters, { categories, matchesCategory, PROJECT_FILTERS_STORAGE_KEY } from "@/components/projects/project-filters"
import WorkPreview from "@/components/projects/work-preview"
import { featuredDesigns } from "@/public/data/featured-designs.json"
import ProjectGallery from "@/components/ui/project-gallery"

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [filtersReady, setFiltersReady] = useState(false)

  const [gallery, setGallery] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(PROJECT_FILTERS_STORAGE_KEY) ?? "null")
        if (categories.includes(saved?.filter)) setFilter(saved.filter)
        if (typeof saved?.searchQuery === "string") setSearchQuery(saved.searchQuery)
      } catch {
        // Storage can be blocked or contain preferences from a previous version.
      }
      setFiltersReady(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!filtersReady) return
    try {
      sessionStorage.setItem(PROJECT_FILTERS_STORAGE_KEY, JSON.stringify({ filter, searchQuery }))
    } catch {
      // Search and filtering still work without persistence.
    }
  }, [filter, filtersReady, searchQuery])

  const resetFilters = () => {
    setSearchQuery("")
    setFilter("All")
  }

  const searchResults = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()

    return projectsData.projects.filter((project) => {
      const matchesSearch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))

      return matchesSearch
    })
  }, [searchQuery])
  const filteredProjects = searchResults.filter(project => matchesCategory(project, filter))

  const isFiltered = searchQuery.trim() !== "" || filter !== "All"

  return <div className="page-shell project-archive" data-page-tone="projects"><div className="section-container">
    <PageIntro tone="projects" title="Projects" accent="The full collection" />
    <div className="archive-switch" role="group" aria-label="Collection">
      <button aria-pressed={!gallery} onClick={() => setGallery(false)}>Projects</button>
      <button aria-pressed={gallery} onClick={() => setGallery(true)}>Design gallery</button>
    </div>
    {gallery ? <div className="design-gallery">
      {featuredDesigns.map(design => (
        <figure key={design.image}>
          <WorkPreview image={design.image} title={design.title} sizes="(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw" />
          <figcaption className="ticket-divider">
            <p className="studio-label">{design.discipline}</p>
            <h2>{design.title}</h2>
            <p>{design.description}</p>
          </figcaption>
        </figure>
      ))}
    </div> : <>
    <div className="archive-toolbar">
      <ProjectFilters value={filter} onChange={setFilter} projects={searchResults} />
      <div className="archive-search"><Search size={16} aria-hidden="true" /><input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search projects or technology" aria-label="Search projects by name or technology" /></div>
    </div>
    <div className="archive-results"><p className="studio-label" aria-live="polite">{filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"} found</p>{isFiltered && <button onClick={resetFilters} className="studio-text-link">Clear filters</button>}</div>
    <ProjectGallery entries={filteredProjects} />
    {!filteredProjects.length && <div className="archive-empty"><h2>No projects found.</h2><p>Try a shorter name, or search for a tool like Rust.</p><button onClick={resetFilters} className="studio-text-link">Show all projects <ArrowUpRight size={16} /></button></div>}
    </>}
    <div className="page-endnote"><p>Have something in mind?</p><Link href="/contact" className="collection-button">Let’s build it <ArrowUpRight size={32} aria-hidden="true" /></Link></div>
  </div></div>
}
