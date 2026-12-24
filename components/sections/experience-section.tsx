"use client"

import Landscape from "@/components/sections/landscape"
import { ChapterHeading } from "@/components/sections/section-heading"
import { useMemo, useState } from "react"
import { RecordArt } from "@/components/ui/record-art"
import RecordGrid from "@/components/ui/record-grid"
import RegistryFilters from "@/components/ui/registry-filters"
import experiencesData from "@/public/data/experiences.json"
import educationData from "@/public/data/education.json"

type Track = "all" | "work" | "education"
type TimelineItem = {
  id: string
  title: string
  organization: string
  duration: string
  type: Exclude<Track, "all">
  startYear: number
  endYear: number
  highlights?: string[]
  current?: boolean
}

const currentYear = new Date().getFullYear()

const combinedRecords = [
  ...experiencesData.experiences.map((item) => ({ ...item, type: "work" as const, uid: `exp-${item.id}` })),
  ...educationData.education.map((item) => ({ ...item, type: "education" as const, uid: `edu-${item.id}` }))
]

const timeline: TimelineItem[] = combinedRecords.map((item) => {
  const yearMatches = item.duration.match(/\b20\d{2}\b/g)?.map(Number) ?? [2019]
  return {
    id: item.uid,
    title: item.title,
    organization: item.company,
    duration: item.duration,
    type: item.type,
    highlights: item.type === "work" ? item.highlights : undefined,
    startYear: yearMatches[0],
    endYear: item.duration.includes("Present") ? currentYear : yearMatches.at(-1) ?? yearMatches[0],
    current: item.duration.includes("Present") || item.duration.includes("Pursuing"),
  }
})

const trackOptions: { value: Track; label: string }[] = [
  { value: "all", label: "All roles" },
  { value: "work", label: "Professional" },
  { value: "education", label: "Education" },
]

const INITIAL_ITEMS = 2

function CareerStatus({ item }: { item: TimelineItem }) {
  const work = item.type === "work"
  const label = item.current ? (work ? "Current role" : "Pursuing") : (work ? "Past role" : "Past studies")
  return <span className="record-status" data-archived={!item.current || undefined}>{label}</span>
}

export default function ExperienceSection() {
  const [track, setTrack] = useState<Track>("all")
  const [selectedYear, setSelectedYear] = useState<number | null>(null)
  const [showAll, setShowAll] = useState(false)

  const filtered = useMemo(
    () =>
      timeline
        .filter((item) => (track === "all" ? true : item.type === track))
        .sort((a, b) => {
          // 1. Current pursuits first
          if (a.current !== b.current) return a.current ? -1 : 1
          // 2. If both are current, put work first then education (latest work & latest education)
          if (a.current && b.current) {
            const typeOrder = { work: 0, education: 1 }
            return typeOrder[a.type] - typeOrder[b.type]
          }
          // 3. For past roles, sort by startYear descending, then endYear descending
          if (b.startYear !== a.startYear) return b.startYear - a.startYear
          return b.endYear - a.endYear
        }),
    [track]
  )

  const years = [...new Set(filtered.flatMap(({ startYear, endYear }) =>
    Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index)
  ))].sort((a, b) => a - b)

  const selectedRoles = useMemo(
    () =>
      selectedYear === null
        ? filtered
        : filtered.filter((item) => selectedYear >= item.startYear && selectedYear <= item.endYear),
    [filtered, selectedYear]
  )

  const selectTrack = (nextTrack: Track) => {
    setTrack(nextTrack)
    setSelectedYear(null)
    setShowAll(false)
  }

  const selectYear = (year: number | null) => {
    setSelectedYear(year)
    setShowAll(false)
  }

  return (
    <section id="experience" tabIndex={-1} className="section-shell overflow-clip border-t border-border">
      <div className="section-container">
        <ChapterHeading title="Experience" accent="& education" />

        <RegistryFilters label="Career track" options={trackOptions} value={track} onChange={selectTrack} years={years} selectedYear={selectedYear} onYearChange={selectYear} />

        <RecordGrid
          records={selectedRoles}
          preview={selectedYear === null ? INITIAL_ITEMS : selectedRoles.length}
          expanded={showAll}
          onExpand={setShowAll}
          empty={selectedYear ? `No entries in ${selectedYear}` : "No matching entries"}
        >
          {item => (
            <article key={item.id} className="career-card" data-track={item.type}>
              <header className="sticker-panel">
                <span className="min-[741px]:sr-only">{item.type === "work" ? "Professional" : "Education"}</span>
                <RecordArt track={item.type} />
              </header>
              <span className="ticket-divider" aria-hidden="true" />
              <div className="career-copy">
                <h3>{item.title}</h3>
                <p>{item.organization}</p>
                <div className="career-meta">
                  <span className="career-date">{item.duration.replace(" (Pursuing)", "").replace(" - ", " – ")}</span>
                  <CareerStatus item={item} />
                </div>
                {!!item.highlights?.length && (
                  <details>
                    <summary>
                      Highlights<span className="sr-only"> for {item.title} at {item.organization}</span>
                    </summary>
                    <ul>
                      {item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </details>
                )}
              </div>
            </article>
          )}
        </RecordGrid>
      </div>
      <Landscape scene="railway" />
    </section>
  )
}
