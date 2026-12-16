import { useId, type ReactNode } from "react"
import CollectionAction from "@/components/ui/collection-action"

type RecordGridProps<T> = {
  records: T[]
  preview: number
  expanded: boolean
  onExpand: (expanded: boolean) => void
  empty: string
  children: (record: T) => ReactNode
}

export default function RecordGrid<T>({ records, preview, expanded, onExpand, empty, children }: RecordGridProps<T>) {
  const gridId = useId()
  if (!records.length) {
    return <div className="record-empty" role="status">
      <h3>{empty}</h3>
      <p>Choose another year or change the filter.</p>
    </div>
  }
  return (
    <>
      <div className="record-grid" id={gridId}>
        {(expanded ? records : records.slice(0, preview)).map(children)}
      </div>
      {records.length > preview && (
        <CollectionAction
          controls={gridId}
          expanded={expanded}
          onExpand={onExpand}
        >
          {expanded ? "Show fewer" : `Show all ${records.length}`}
        </CollectionAction>
      )}
    </>
  )
}
