import { pageMetadata } from "@/lib/seo"
import StoriesClient from "@/components/stories/stories-client"
import storiesData from "@/public/data/stories.json"
import type { Story } from "@/components/stories/story-reader"

export const metadata = pageMetadata({
  path: "/stories",
  title: "Stories",
  description: "Read original Malayalam stories by Karthik Lal about relationships, memory and everyday life.",
  image: "/stories/images/before-twelve-o-clock.webp",
})

const publishedStories = ((storiesData.stories || []) as Story[]).filter(
  (s) => s.published !== false
)

export default function StoriesPage() {
  return <StoriesClient initialStories={publishedStories} />
}
