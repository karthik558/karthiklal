"use client"

import { useEffect, useRef } from "react"
import WorkPreview from "@/components/projects/work-preview"
import type { CaseStudyProject } from "@/components/projects/project-case-study"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Github } from "lucide-react"

export default function PortfolioStack({ entries, total }: { entries: CaseStudyProject[]; total: number }) {
  const stack = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = Array.from(stack.current?.querySelectorAll<HTMLElement>(".stack-card") ?? [])
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let geometry: { top: number; height: number; pin: number }[] = []
    let sticky = false
    const update = () => {
      frame = 0
      const scroll = window.scrollY
      cards.forEach((card, index) => {
        const current = geometry[index]
        const next = geometry[index + 1]
        const nextTop = next ? Math.max(next.pin, next.top - scroll) : Infinity
        const progress = next && sticky
          ? Math.max(0, Math.min(1, 1 - (nextTop - current.pin) / (current.height + 64)))
          : 0
        card.style.setProperty("--stack-progress", String(progress))
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    // Measure normal-flow geometry only when layout changes, never during scrolling.
    const measure = () => {
      if (!stack.current) return
      const baseTop = window.innerWidth < 900 ? 76 : 96
      const gap = parseFloat(getComputedStyle(stack.current).rowGap) || 0
      let top = stack.current.getBoundingClientRect().top + window.scrollY
      geometry = cards.map((card, index) => {
        const height = card.offsetHeight
        const pin = baseTop + Math.min(index, 3) * 10
        const result = { top, height, pin }
        top += height + gap
        return result
      })
      sticky = !motion.matches && geometry.every(({ height, pin }) => height + pin + 16 <= window.innerHeight)
      cards.forEach((card, index) => {
        const { pin } = geometry[index]
        card.style.setProperty("--stack-position", sticky ? "sticky" : "relative")
        card.style.setProperty("--stack-top", `${sticky ? pin : 0}px`)
      })
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    cards.forEach(card => observer.observe(card))
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", measure)
    motion.addEventListener("change", measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", measure)
      motion.removeEventListener("change", measure)
      cancelAnimationFrame(frame)
    }
  }, [entries])

  if (!entries.length) return <p className="py-12">No entries in this collection.</p>

  return (
    <div className="portfolio-stack">
      <div className="stack-intro"><span aria-live="polite">Showing {entries.length} of {total} {total === 1 ? "project" : "projects"}</span><span>SCROLL TO EXPLORE <ArrowDown size={14} /></span></div>
      <div ref={stack} className="stack-stage" role="region" aria-label="Selected projects">
        {entries.map((entry, index) => (
          <article className="stack-card" key={entry.id} aria-label={`${index + 1}: ${entry.title}`} style={{ zIndex: index + 1 }}>
            <div className="stack-card-surface">
              <WorkPreview image={entry.image} title={entry.title} sizes="(min-width: 1280px) 740px, (min-width: 900px) 58vw, 100vw" />
              <div className="stack-card-caption">
                <p className="studio-label"><span className="stack-card-index">{String(index + 1).padStart(2, "0")}</span> / {entry.category}</p>
                <h3>{entry.title}</h3>
                <p className="stack-description">{entry.description}</p>
                <p className="stack-tools">{entry.technologies.slice(0, 3).join(" / ")}</p>
                <div className="book-links">
                  <Link href={`/projects/${entry.id}`} className="studio-text-link">CASE STUDY <ArrowUpRight size={16} /></Link>
                  {entry.link && <a href={entry.link} target="_blank" rel="noopener noreferrer" className="studio-text-link">LIVE <ArrowUpRight size={16} /></a>}
                  {entry.github && <a href={entry.github} target="_blank" rel="noopener noreferrer" className="studio-text-link">SOURCE <Github size={16} /></a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
