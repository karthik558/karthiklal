"use client"

import { Button } from "@/components/ui/button"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import SectionHeading from "@/components/sections/section-heading"
import PortfolioStack from "@/components/ui/portfolio-stack"
import ProjectFilters, { matchesCategory } from "@/components/projects/project-filters"
import data from "@/public/data/projects.json"

export default function PortfolioSection() {
  const [showAll, setShowAll] = useState(false)
  const [filter, setFilter] = useState("Featured")
  const projects = data.projects.filter(project => matchesCategory(project, filter))
  return <section id="portfolio" className="section-shell border-t border-border"><div className="section-container">
    <div className="section-heading-row"><SectionHeading title="Systems and tools." accent="Built to perform." /></div>
    <ProjectFilters includeFeatured value={filter} onChange={category => {
      setFilter(category)
      setShowAll(false)
    }} />
    <PortfolioStack key={filter} entries={showAll ? projects : projects.slice(0, 4)} total={projects.length} />
    {projects.length > 4 && <div className="collection-expand"><p className="studio-label">Showing {showAll ? projects.length : 4} of {projects.length} projects</p><Button onClick={() => {
      if (!showAll) { setShowAll(true); return }
      setShowAll(false)
      requestAnimationFrame(() => {
        const section = document.getElementById("portfolio")
        section?.querySelector<HTMLButtonElement>('.book-filters button[aria-pressed="true"]')?.focus({ preventScroll: true })
        if (section && window.lenis) window.lenis.scrollTo(section, { immediate: true, offset: -80 })
        else if (section) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 80, behavior: "instant" })
      })
    }}>{showAll ? "SHOW FEWER" : `SHOW ALL ${projects.length} ${filter === "Featured" ? "FEATURED " : ""}PROJECTS`} <ArrowUpRight size={16} /></Button></div>}
    <Link href="/projects" className="studio-text-link mt-10">EXPLORE ALL PROJECTS <ArrowUpRight size={18} /></Link>
  </div></section>
}
