"use client"

import { Fragment, useState } from "react"
import { Github } from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import { ToolSticker } from "@/components/ui/tool-sticker"
import skillsData from "@/public/data/skills.json"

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
          {skillsData.skillCategories.map(({ name, icon, summary, skills }, index) => {
            const isExpanded = Boolean(expanded[name])
            const panelId = `skill-tools-${index}`
            return (
              <Fragment key={name}>
                <article className="toolkit-card">
                  <header>
                    <ToolSticker icon={icon} />
                    <h3>{name}</h3>
                  </header>
                  <p>{summary}</p>
                  <span className="ticket-divider" aria-hidden="true" />
                  <button
                    type="button"
                    className="panel-toggle"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => setExpanded(current => ({ ...current, [name]: !current[name] }))}
                  >
                    <span>{isExpanded ? "Hide tools" : `All ${skills.length} tools`}<span className="sr-only"> — {name}</span></span>
                  </button>
                </article>
                <div id={panelId} className="panel-fold" inert={!isExpanded}>
                  <div>
                    <div className="toolkit-list">
                      <h4>{name}</h4>
                      <ul aria-label={`${name} tools`}>
                        {skills.map(skill => <li key={skill}>{skill}</li>)}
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
