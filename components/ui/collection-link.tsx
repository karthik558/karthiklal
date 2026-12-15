import Link from "next/link"
import { ArrowRight } from "lucide-react"

const rays = (
  <svg className="collection-rays" aria-hidden="true" viewBox="0 0 32 44" fill="currentColor">
    <path d="M7 5 10 0 30 16ZM0 20 27 22 1 26ZM6 39 30 28 10 44Z" />
  </svg>
)

export default function CollectionLink({ href, children, onNavigate }: {
  href: string
  children: string
  onNavigate?: () => void
}) {
  return (
    <div className="collection-action">
      {rays}
      <Link href={href} onNavigate={onNavigate}>
        {children}
        <ArrowRight aria-hidden="true" size={32} strokeWidth={2.8} />
      </Link>
      {rays}
    </div>
  )
}
