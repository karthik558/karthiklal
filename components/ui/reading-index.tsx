"use client"

import { useActiveSection } from "@/hooks/use-active-section"

export type ReadingSection = { id: string; label: string }

type ReadingIndexProps = {
  title: string
  label: string
  sections: readonly ReadingSection[]
}

export default function ReadingIndex({ title, label, sections }: ReadingIndexProps) {
  const active = useActiveSection(sections.map(section => section.id), 140)

  return (
    <nav className="reading-index" aria-label={label}>
      <p>{title}</p>
      {sections.map(({ id, label }, index) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {label}
        </a>
      ))}
    </nav>
  )
}
