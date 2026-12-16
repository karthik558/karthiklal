import { Clouds } from "@/components/ui/sky-art"
import EditorialHeading from "@/components/ui/editorial-heading"

export type PageTone =
  | "contact"
  | "projects"
  | "blog"
  | "stories"
  | "privacy"
  | "cookies"
  | "terms"

export default function PageIntro({
  title,
  accent,
  tone,
}: {
  title: string
  accent?: string
  tone?: PageTone
}) {
  return (
    <header className="page-intro" data-page-tone={tone}>
      <div className="page-tint" aria-hidden="true" />
      <Clouds className="page-clouds" count={5} />
      <EditorialHeading title={title} accent={accent} />
      {tone && (
        <div className="page-stage" aria-hidden="true">
          <div className="page-stage-art" />
          <i className="sky-cloud page-stage-cloud" />
        </div>
      )}
    </header>
  )
}
