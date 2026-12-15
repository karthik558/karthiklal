import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react"
import type { MouseEventHandler } from "react"

const rays = (
  <svg className="collection-rays" aria-hidden="true" viewBox="0 0 32 44" fill="currentColor">
    <path d="M7 5 10 0 30 16ZM0 20 27 22 1 26ZM6 39 30 28 10 44Z" />
  </svg>
)

type CollectionActionProps = {
  href: string
  onNavigate?: () => void
} | {
  expanded: boolean
  controls: string
  onClick: MouseEventHandler<HTMLButtonElement>
}

export default function CollectionAction(props: CollectionActionProps & { children: string }) {
  const Arrow = "href" in props ? ArrowRight : props.expanded ? ArrowUp : ArrowDown
  const label = <>{props.children}<Arrow aria-hidden="true" size={32} strokeWidth={2.8} /></>
  return (
    <div className="collection-action">
      {rays}
      {"href" in props ? (
        <Link className="collection-button" href={props.href} onNavigate={props.onNavigate}>{label}</Link>
      ) : (
        <button
          className="collection-button"
          type="button"
          aria-expanded={props.expanded}
          aria-controls={props.controls}
          onClick={props.onClick}
        >
          {label}
        </button>
      )}
      {rays}
    </div>
  )
}
