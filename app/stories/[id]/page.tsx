import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"
import { notFound } from "next/navigation"
import storiesData from "@/public/data/stories.json"
import StoryReaderClient from "@/components/stories/story-reader-client"
import type { Story } from "@/components/stories/story-reader"

const stories = (storiesData.stories || []) as Story[]

export const dynamicParams = false

export function generateStaticParams() {
  return stories.filter((s) => s.published !== false).map((s) => ({ id: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const story = stories.find((s) => s.id === id && s.published !== false)
  if (!story) notFound()
  return pageMetadata({
    path: `/stories/${story.id}`,
    title: story.englishTitle ? `${story.title} (${story.englishTitle})` : story.title,
    description: story.excerpt,
    image: story.coverImage,
    published: story.date,
  })
}

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const story = stories.find((s) => s.id === id && s.published !== false)

  if (!story) {
    notFound()
  }

  return <StoryReaderClient story={story} />
}
