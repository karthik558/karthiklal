"use client"

import { type FocusEvent, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Activity, ArrowUpRight, ConciergeBell, FileSearch, Flame, Github } from "lucide-react"
import WorkPreview from "@/components/projects/work-preview"
import type { CaseStudyProject } from "@/components/projects/project-case-study"

const projectMarks: Record<string, typeof ArrowUpRight> = {
  Clario: FileSearch,
  Vistora: ConciergeBell,
  RustPing: Activity,
  "Devi Project": Flame,
}

function IssueBadge({ title, id }: { title: string; id: number }) {
  const Mark = projectMarks[title] ?? ArrowUpRight
  return (
    <span className="issue-badge" aria-hidden="true">
      <span>{String(id).padStart(2, "0")}</span>
      <Mark />
    </span>
  )
}

// When tabbing backwards, reveal the covered sheet in its original scroll
// position. Raising a focused card would obscure the next one after a preview.
function revealFocusedProject(event: FocusEvent<HTMLDivElement>) {
  const stack = event.currentTarget
  const card = event.target.closest("article")
  if (!card || !event.target.matches(":focus-visible") || event.target.closest("dialog") || getComputedStyle(card).position !== "sticky") return

  const target = event.target.getBoundingClientRect()
  const next = card.nextElementSibling?.getBoundingClientRect()
  const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
  if (target.top >= header && (!next || next.top >= target.bottom)) return

  const index = Array.from(stack.children).indexOf(card)
  const stride = card.offsetHeight + parseFloat(getComputedStyle(stack).rowGap)
  const bounds = card.getBoundingClientRect()
  const linkBottom = (target.bottom - bounds.top) * card.offsetHeight / bounds.height
  const inset = Math.min(header, window.innerHeight - linkBottom - 24)
  const top = window.scrollY + stack.getBoundingClientRect().top + index * stride - inset
  if (window.lenis) window.lenis.scrollTo(top, { immediate: true })
  else window.scrollTo({ top, behavior: "instant" })
}

export default function ProjectGallery({ entries, stacked = false }: { entries: CaseStudyProject[]; stacked?: boolean }) {
  const Heading = stacked ? "h3" : "h2"
  const gallery = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stack = gallery.current
    const card = stack?.firstElementChild
    if (!stacked || !stack || !card) return

    // Equal grid rows let one measurement keep every card's links above the fold.
    const observer = new ResizeObserver(([entry]) => {
      stack.style.setProperty("--sheet-height", `${entry.borderBoxSize[0].blockSize}px`)
    })
    observer.observe(card, { box: "border-box" })
    return () => observer.disconnect()
  }, [stacked])

  return (
    <div ref={gallery} className={stacked ? "project-stack" : "project-gallery"} onFocus={stacked ? revealFocusedProject : undefined}>
      {entries.map(({ id, title, description, image, category, link, github, technologies }, index) => (
        <article className="project-issue" key={id}>
          {!stacked ? (
            <Link href={`/projects/${id}`} prefetch={false} className="work-preview" aria-label={`View ${title} case study`}>
              <Image src={image} alt={title} fill priority={index === 0} sizes="(min-width: 951px) 50vw, 100vw" />
              <span className="art-preview-label"><ArrowUpRight size={20} /></span>
            </Link>
          ) : (
            <div className="issue-art">
              <IssueBadge title={title} id={id} />
              <WorkPreview image={image} title={title} sizes="(min-width: 801px) 50vw, 100vw" />
            </div>
          )}
          <span className="ticket-divider" aria-hidden="true" />
          <div className="issue-copy">
            <span>{category}</span>
            <Heading><Link href={`/projects/${id}`} prefetch={false}>{title}</Link></Heading>
            <p>{description}</p>
            <ul className="tool-badges" aria-label="Technologies">
              {technologies.slice(0, 3).map(tech => <li key={tech}>{tech}</li>)}
            </ul>
            <div className="issue-links">
              <Link href={`/projects/${id}`} prefetch={false}>Case study <ArrowUpRight size={18} /></Link>
              {link && <a href={link} target="_blank" rel="noopener noreferrer">Live <ArrowUpRight size={15} /></a>}
              {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} source on GitHub`}><Github size={20} /></a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
