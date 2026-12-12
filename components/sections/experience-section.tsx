"use client"

import SectionHeading from "@/components/sections/section-heading"
import { useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Briefcase, CalendarRange, GraduationCap } from "lucide-react"
import RegistryFilters from "@/components/ui/registry-filters"
import experiencesData from "@/public/data/experiences.json"
import educationData from "@/public/data/education.json"
import { playClickSound } from "@/lib/sound-fx"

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

const years = Array.from({ length: 10 }, (_, index) => 2018 + index)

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
    endYear: item.duration.includes("Present") ? 2027 : yearMatches.at(-1) ?? yearMatches[0],
    current: item.duration.includes("Present") || item.duration.includes("Pursuing"),
  }
})

const trackOptions: { value: Track; label: string }[] = [
  { value: "all", label: "All roles" },
  { value: "work", label: "Professional" },
  { value: "education", label: "Education" },
]

const INITIAL_ITEMS = 2

export default function ExperienceSection() {
  const reduced = useReducedMotion()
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

  const selectedRoles = useMemo(
    () =>
      selectedYear === null
        ? filtered
        : filtered.filter((item) => selectedYear >= item.startYear && selectedYear <= item.endYear),
    [filtered, selectedYear]
  )

  const visible =
    selectedYear !== null || showAll
      ? selectedRoles
      : selectedRoles.slice(0, INITIAL_ITEMS)
  const hiddenCount = selectedRoles.length - visible.length

  const selectTrack = (nextTrack: Track) => {
    playClickSound()
    setTrack(nextTrack)
    setShowAll(false)
  }

  const selectYear = (year: number | null) => {
    playClickSound()
    setSelectedYear((current) => (current === year ? null : year))
    setShowAll(false)
  }

  return (
    <section id="experience" className="section-shell overflow-hidden border-t border-border">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <SectionHeading title="Learning by doing." accent="Growing with every role." />
          </div>
        </div>

        <RegistryFilters label="Career track" options={trackOptions} value={track} onChange={selectTrack} years={years} selectedYear={selectedYear} onYearChange={selectYear} count={selectedRoles.length} />

        {/* Roles List */}
        <AnimatePresence mode="wait">
          {visible.length > 0 ? (
            <motion.div
              key={`${track}-${selectedYear ?? "all"}`}
              initial={{ opacity: 0, y: reduced ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -6 }}
              className="registry-list"
            >
              {visible.map((item) => {
                const Icon = item.type === "work" ? Briefcase : GraduationCap

                return (
                  <article
                    key={item.id}
                    className="registry-entry"
                    data-current={item.current || undefined}
                  >
                    <div className="registry-entry-meta">
                      <span className="registry-node"><Icon className="h-4 w-4" /></span>
                      <span>{item.duration}</span>
                      {item.current && <span className="registry-status">Current</span>}
                    </div>
                    <div className="registry-entry-detail">
                      <p className="registry-kicker">{item.type === "work" ? "PROFESSIONAL EXPERIENCE" : "EDUCATION"}</p>
                      <h3>{item.title}</h3>
                      <p>{item.organization}</p>
                      {item.highlights && (
                        <details className="mt-3">
                          <summary className="w-fit cursor-pointer py-2 text-sm font-semibold text-primary">
                            Role highlights<span className="sr-only"> for {item.title} at {item.organization}</span>
                          </summary>
                          <ul className="max-w-prose list-disc space-y-2 pl-5 pt-1 text-sm leading-relaxed marker:text-primary">
                            {item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                          </ul>
                        </details>
                      )}
                    </div>
                  </article>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid min-h-[220px] place-items-center border border-border bg-card/50 p-8 text-center"
            >
              <div>
                <CalendarRange className="mx-auto h-6 w-6 text-muted-foreground" />
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
                  No roles recorded in {selectedYear}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Select another year or choose all roles.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load More Button */}
        {(hiddenCount > 0 || showAll) && selectedRoles.length > INITIAL_ITEMS && selectedYear === null && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="review-toggle"
              onClick={() => {
                playClickSound()
                setShowAll((current) => !current)
              }}
            >
              {showAll ? "Show fewer" : "Load more"} <span>{showAll ? "−" : `(${hiddenCount})`}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
