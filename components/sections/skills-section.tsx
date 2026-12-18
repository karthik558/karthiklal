"use client"

import { Fragment, useState } from "react"
import { flushSync } from "react-dom"
import {
  Atom, BrainCircuit, Cloud, Container, Database, Github, Hotel, Monitor,
  Radar, ScanSearch, Terminal, Utensils, type LucideIcon,
} from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import { scrollToPosition } from "@/lib/scroll-utils"
import skillsData from "@/public/data/skills.json"

// Use the full inventory names as keys so the preview and expanded list agree.
const featuredTools: Record<string, { icon: LucideIcon; short?: string }> = {
  Python: { icon: Terminal },
  React: { icon: Atom },
  "Local LLMs": { icon: BrainCircuit },
  "Dense Vector Search": { icon: Database, short: "Vector search" },
  Wireshark: { icon: ScanSearch },
  Nmap: { icon: Radar },
  AWS: { icon: Cloud },
  Docker: { icon: Container },
  "Linux Administration": { icon: Terminal, short: "Linux" },
  "Windows Server": { icon: Monitor, short: "Windows" },
  "Oracle OPERA PMS": { icon: Hotel, short: "OPERA" },
  "MICROS Simphony POS": { icon: Utensils, short: "Simphony" },
}

function ToolBadge({ skill, compact = false }: { skill: string; compact?: boolean }) {
  const tool = featuredTools[skill]
  const Icon = tool?.icon
  return (
    <li>
      {Icon && <Icon aria-hidden="true" />}
      {compact ? tool?.short ?? skill : skill}
    </li>
  )
}

export default function SkillsSection() {
  const [expanded, setExpanded] = useState<string | null>(null)

  function toggleTools(name: string, button: HTMLButtonElement) {
    if (!expanded || expanded === name) {
      setExpanded(expanded ? null : name)
      return
    }

    // Closing a list in an earlier row can move the tapped button off screen.
    const before = button.getBoundingClientRect().top
    flushSync(() => setExpanded(name))
    const shift = button.getBoundingClientRect().top - before
    if (Math.abs(shift) > 1) scrollToPosition(window.scrollY + shift, true)
  }

  return (
    <section id="skills" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="My toolkit" accent="From code to cloud">
          <a href="https://github.com/karthik558" target="_blank" rel="noopener noreferrer" className="collection-button w-fit">
            Explore my GitHub <Github size={32} aria-hidden="true" />
          </a>
        </ChapterHeading>
        <div className="toolkit-grid">
          {skillsData.skillCategories.map(({ name, summary, skills }, index) => {
            const isExpanded = expanded === name
            const panelId = `skill-tools-${index}`
            const featured = Object.keys(featuredTools).filter(skill => skills.includes(skill))
            return (
              <Fragment key={name}>
                <article className="toolkit-card">
                  <h3>{name}</h3>
                  <ul className="tool-badges" aria-label={`${name} highlights`}>
                    {featured.map(skill => <ToolBadge key={skill} skill={skill} compact />)}
                  </ul>
                  <span className="ticket-divider" aria-hidden="true" />
                  <button
                    type="button"
                    className="panel-toggle"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={event => toggleTools(name, event.currentTarget)}
                  >
                    <span>{isExpanded ? "Hide tools" : `All ${skills.length} tools`}<span className="sr-only"> — {name}</span></span>
                  </button>
                </article>
                <div id={panelId} className="panel-fold" inert={!isExpanded}>
                  <div>
                    <div className="toolkit-list">
                      <h4>{name}</h4>
                      <p>{summary}</p>
                      <ul className="tool-badges ticket-divider" aria-label={`${name} tools`}>
                        {skills.map(skill => <ToolBadge key={skill} skill={skill} />)}
                      </ul>
                    </div>
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
