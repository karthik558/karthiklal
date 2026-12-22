"use client"

import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import { useActiveSection } from "@/hooks/use-active-section"

export type ReadingSection = { id: string; label: string }

type ReadingIndexProps = {
  collapsible?: boolean
  title: string
  label: string
  sections: readonly ReadingSection[]
}

export default function ReadingIndex({ collapsible, title, label, sections }: ReadingIndexProps) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const active = useActiveSection(sections.map(section => section.id), 140)

  return (
    <nav className="reading-index" aria-label={label}>
      <p>{title}</p>
      {collapsible && (
        <button type="button" aria-expanded={expanded} aria-controls={listId} onClick={() => setExpanded(!expanded)}>
          {title} <ChevronDown aria-hidden="true" />
        </button>
      )}
      <div id={listId}>
        {sections.map(({ id, label }, index) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
