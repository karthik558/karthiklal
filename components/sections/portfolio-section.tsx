"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import ProjectGallery from "@/components/ui/project-gallery"
import ProjectFilters, { matchesCategory } from "@/components/projects/project-filters"
import data from "@/public/data/projects.json"

const STACK_SIZE = 4

export default function PortfolioSection() {
  const [showAll, setShowAll] = useState(false)
  const [filter, setFilter] = useState("Featured")
  const projects = data.projects.filter(project => matchesCategory(project, filter))
  const stackCount = showAll ? Math.ceil(projects.length / STACK_SIZE) : 1
  return <section id="portfolio" className="section-shell border-t border-border"><div className="section-container">
    <ChapterHeading title="Selected projects" accent="Systems & tools" model="computer" />
    <ProjectFilters includeFeatured value={filter} onChange={category => {
      setFilter(category)
      setShowAll(false)
    }} />
    {Array.from({ length: stackCount }, (_, index) => {
      const start = index * STACK_SIZE
      return <ProjectGallery key={`${filter}-${index}`} entries={projects.slice(start, start + STACK_SIZE)} stacked />
    })}
    {projects.length > STACK_SIZE && <div className="collection-expand"><p className="studio-label" role="status">Showing {showAll ? projects.length : STACK_SIZE} of {projects.length} projects</p><Button onClick={() => {
      if (!showAll) { setShowAll(true); return }
      setShowAll(false)
      requestAnimationFrame(() => {
        const section = document.getElementById("portfolio")
        const filter = section?.querySelector<HTMLElement>('.book-filters button[aria-pressed="true"]')
        const control = filter?.offsetWidth ? filter : section?.querySelector<HTMLButtonElement>('[role="combobox"]')
        control?.focus({ preventScroll: true })
        if (section && window.lenis) window.lenis.scrollTo(section, { immediate: true, offset: -80 })
        else if (section) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 80, behavior: "instant" })
      })
    }}>{showAll ? "Show fewer" : `Show all ${projects.length} projects`} <ArrowUpRight size={16} /></Button></div>}
    <Link href="/projects" className="studio-text-link mt-10">Browse project archive <ArrowUpRight size={18} /></Link>
  </div></section>
}
