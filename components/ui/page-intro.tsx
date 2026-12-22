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
  eyebrow,
  children,
}: {
  title: string
  accent?: string
  tone?: PageTone
  eyebrow?: string
  children?: React.ReactNode
}) {
  return (
    <header className="page-intro" data-page-tone={tone}>
      <div className="page-tint" aria-hidden="true">
        <Clouds className="page-clouds" count={2} />
      </div>
      {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
      <EditorialHeading title={title} accent={accent} />
      {children}
      {tone && (
        <div className="page-stage" aria-hidden="true">
          <Clouds className="stage-clouds" count={2} />
          <div className="page-stage-art" />
        </div>
      )}
    </header>
  )
}
