import { Clouds } from "@/components/ui/sky-art"
import EditorialHeading from "@/components/ui/editorial-heading"

export default function PageIntro({ title, accent }: { title: string; accent?: string }) {
  return (
    <header className="page-intro">
      <Clouds className="cloud-sky" count={6} />
      <EditorialHeading title={title} accent={accent} />
    </header>
  )
}
