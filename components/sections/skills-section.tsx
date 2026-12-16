"use client"

import { useState } from "react"
import { Github } from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import { ToolSticker } from "@/components/ui/tool-sticker"
import skillsData from "@/public/data/skills.json"

const VISIBLE_SKILLS = 5

export default function SkillsSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  return (
    <section id="skills" tabIndex={-1} className="section-shell border-t-2 border-border">
      <div className="section-container">
        <ChapterHeading title="My toolkit" accent="From code to cloud">
          <a href="https://github.com/karthik558" target="_blank" rel="noopener noreferrer" className="collection-button w-fit">
            Explore my GitHub <Github size={32} aria-hidden="true" />
          </a>
        </ChapterHeading>
        <div className="toolkit-grid">
          {skillsData.skillCategories.map(({ name, icon, skills }, index) => {
            const isExpanded = Boolean(expanded[name])
            const panelId = `skill-tools-${index}`
            const extra = skills.slice(VISIBLE_SKILLS)
            return (
              <article key={name} className="toolkit-card">
                <header className="sticker-panel">
                  <h3>{name}</h3>
                  <ToolSticker icon={icon} />
                </header>
                <ul aria-label={`${name} core tools`}>
                  {skills.slice(0, VISIBLE_SKILLS).map(skill => <li key={skill}>{skill}</li>)}
                </ul>
                {extra.length > 0 && (
                  <>
                    <span className="ticket-divider" aria-hidden="true" />
                    <button
                      type="button"
                      className="panel-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      onClick={() => setExpanded(current => ({ ...current, [name]: !current[name] }))}
                    >
                      <span>{isExpanded ? "Fewer tools" : `More tools (+${extra.length})`}<span className="sr-only"> — {name}</span></span>
                    </button>
                    <div id={panelId} className="panel-fold" inert={!isExpanded}>
                      <ul aria-label={`More ${name} tools`}>
                        {extra.map(skill => <li key={skill}>{skill}</li>)}
                      </ul>
                    </div>
                  </>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
