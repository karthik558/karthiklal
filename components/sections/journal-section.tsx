import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ChapterHeading } from "@/components/sections/section-heading"
import CollectionAction from "@/components/ui/collection-action"
import data from "@/public/data/blogs.json"

export default function JournalSection() {
  const posts = [...data.blogs].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 3)
  return (
    <section className="section-shell journal-preview" id="journal" tabIndex={-1}>
      <div className="section-container">
        <ChapterHeading title="The journal" accent="Notes from the field" model="camera" />
        <div className="journal-grid">
          {posts.map(post => (
            <Link key={post.id} href={`/blog/${post.id}`} className="journal-card">
              <div className="journal-card-image">
                <Image src={post.image} alt="" fill sizes="(min-width: 901px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="journal-byline">
                <span>{post.category}</span>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                </time>
              </div>
              <h3>{post.title}</h3>
              <div className="ticket-divider">
                <span>{post.readTime}</span>
                <span>Read the story <ArrowUpRight size={16} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
        <CollectionAction href="/blog">Read all articles</CollectionAction>
      </div>
    </section>
  )
}
