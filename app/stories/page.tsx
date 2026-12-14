import { promises as fs } from "fs"
import path from "path"
import { pageMetadata } from "@/lib/seo"
import StoriesClient from "@/components/stories/stories-client"
import type { Story } from "@/components/stories/story-reader"

export const metadata = pageMetadata({
  path: "/stories",
  title: "Stories",
  description: "Read original Malayalam stories by Karthik Lal about relationships, memory and everyday life.",
  image: "/stories/images/before-twelve-o-clock.webp",
})

export default async function StoriesPage() {
  let stories: Story[] = []

  try {
    const filePath = path.join(process.cwd(), "public", "data", "stories.json")
    const fileContents = await fs.readFile(filePath, "utf8")
    const parsed = JSON.parse(fileContents)
    const allStories: Story[] = parsed.stories || []
    // Only pass published stories to the public client
    stories = allStories.filter((s) => s.published !== false)
  } catch (err) {
    console.error("Failed to read stories.json on server:", err)
  }

  return <StoriesClient initialStories={stories} />
}
