"use client"

import { ArrowUpRight, Search, X } from "lucide-react"
import Link from "next/link"
import { useRef, type ReactNode } from "react"

const archives = {
  articles: { item: "article", search: "Search articles or tags" },
  stories: { item: "story", search: "Search stories or tags" },
  projects: { item: "project", search: "Search projects by name or technology" },
}

type ArchiveToolbarProps = {
  archive: keyof typeof archives
  query: string
  onQuery: (value: string) => void
  category: string
  onCategory: (value: string) => void
  count: number
  children: ReactNode
}

export default function ArchiveToolbar({ archive, query, onQuery, category, onCategory, count, children }: ArchiveToolbarProps) {
  const input = useRef<HTMLInputElement>(null)
  const { item, search } = archives[archive]
  const filtered = query.trim() !== "" || category !== "All"

  function clearSearch() {
    onQuery("")
    input.current?.focus()
  }

  function reset() {
    onCategory("All")
    clearSearch()
  }

  return (
    <>
      {archive !== "projects" && (
        <nav className="archive-switch" aria-label="Writing">
          <Link href="/blog" aria-current={archive === "articles" ? "page" : undefined}>Articles</Link>
          <Link href="/stories" aria-current={archive === "stories" ? "page" : undefined}>Stories</Link>
        </nav>
      )}
      <div className="archive-toolbar">
        <div className="archive-search">
          <Search size={18} aria-hidden="true" />
          <input ref={input} aria-label={search} placeholder={archive === "projects" ? "Search projects or technology" : search}
            value={query} onChange={event => onQuery(event.target.value)} />
          {query && <button type="button" aria-label="Clear search" onClick={clearSearch}><X size={16} /></button>}
        </div>
        {children}
      </div>
      <div className="archive-results">
        <p role="status" className="studio-label">{count} {count === 1 ? item : archive} found</p>
        {count > 0 && filtered && <button type="button" onClick={reset} className="studio-text-link">Clear filters</button>}
      </div>
      {count === 0 && (
        <div className="archive-empty">
          <h2>No {archive} found.</h2>
          {filtered && <>
            <p>Try a different keyword or category.</p>
            <div className="ticket-divider">
              <button type="button" className="studio-text-link" onClick={reset}>
                Show all {archive} <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>}
        </div>
      )}
    </>
  )
}
