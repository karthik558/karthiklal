import type { ReactNode } from "react"
import { playClickSound } from "@/lib/sound-fx"

type RecordGridProps<T> = {
  records: T[]
  preview: number
  expanded: boolean
  onExpand: (expanded: boolean) => void
  empty: string
  children: (record: T) => ReactNode
}

export default function RecordGrid<T>({ records, preview, expanded, onExpand, empty, children }: RecordGridProps<T>) {
  if (!records.length) {
    return <div className="record-empty" role="status">
      <h3>{empty}</h3>
      <p>Choose another year or change the filter.</p>
    </div>
  }
  return (
    <>
      <div className="record-grid">
        {(expanded ? records : records.slice(0, preview)).map(children)}
      </div>
      {records.length > preview && (
        <div className="record-more">
          <button
            type="button" className="review-toggle" aria-expanded={expanded}
            onClick={event => {
              playClickSound()
              const section = event.currentTarget.closest("section")
              onExpand(!expanded)
              if (expanded && section) {
                section.querySelector<HTMLButtonElement>('.registry-tabs [aria-pressed="true"]')?.focus({ preventScroll: true })
                section.scrollIntoView({ block: "start", behavior: "instant" })
              }
            }}
          >
            {expanded ? "Show fewer" : `Show all ${records.length}`}
          </button>
        </div>
      )}
    </>
  )
}
