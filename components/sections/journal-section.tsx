import { ChapterHeading } from "@/components/sections/section-heading"
import JournalShowcase from "@/components/sections/journal-showcase"
import CollectionAction from "@/components/ui/collection-action"
import data from "@/public/data/blogs.json"

export default function JournalSection() {
  const posts = [...data.blogs]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 3)
    .map(({ id, title, excerpt, image, author, journal }) => ({
      id, image, author,
      title: journal?.title ?? title,
      summary: journal?.summary ?? excerpt,
      icon: journal?.icon ?? "Code2",
    }))

  return (
    <section className="section-shell" id="journal" tabIndex={-1}>
      <div className="section-container">
        <ChapterHeading title="The journal" accent="Notes from the field" />
      </div>
      <div className="section-container journal-spread">
        {posts.length > 0 && <JournalShowcase posts={posts} />}
        <CollectionAction href="/blog">Read all articles</CollectionAction>
      </div>
    </section>
  )
}
