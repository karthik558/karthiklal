import type { ReactNode } from "react"
import type { SculptureName } from "@/components/home-sculptures"
import EditorialHeading from "@/components/ui/editorial-heading"
import Sculpture from "@/components/ui/sculpture"

interface HeadingProps {
  title: string
  accent: string
}

export default function SectionHeading({ title, accent }: HeadingProps) {
  return (
    <div className="section-heading-copy">
      <EditorialHeading as="h2" title={title} accent={accent} />
      <span className="flight-stop" aria-hidden="true" />
    </div>
  )
}

export function ChapterHeading({ model, children, ...heading }: HeadingProps & {
  model?: SculptureName
  children?: ReactNode
}) {
  return (
    <div className={model ? "section-heading-row illustrated-heading" : "section-heading-row"}>
      <SectionHeading {...heading} />
      {model && <Sculpture name={model} />}
      {children}
    </div>
  )
}
