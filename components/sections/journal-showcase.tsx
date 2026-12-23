"use client"

import { useState } from "react"
import JournalCover from "@/components/blog/journal-cover"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Clouds } from "@/components/ui/sky-art"

type Story = {
  id: string
  title: string
  summary: string
  author: string
  category: string
  image: string
}

export default function JournalShowcase({ posts }: { posts: Story[] }) {
  const [active, setActive] = useState(0)
  const count = posts.length
  const next = () => setActive(index => (index + 1) % count)
  const post = posts[active]

  return (
    <div className="journal-showcase" role="group" aria-label="Latest articles" aria-roledescription="carousel">
      <Clouds className="story-clouds" count={2} />
      <div className="story-stage">
        <button
          type="button"
          className="story-poster"
          aria-label="Rotate artwork to the next article"
          disabled={count === 1}
          onClick={next}
        >
          {posts.map((item, index) => (
            <span key={item.id} data-active={index === active}><JournalCover post={item} /></span>
          ))}
        </button>
        <div className="story-copy" aria-live="polite" aria-atomic="true">
          {posts.map((item, index) => (
            <article key={item.id} inert={active !== index}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <span className="story-author">{item.author}</span>
            </article>
          ))}
        </div>
        <Link className="story-link" href={`/blog/${post.id}`} prefetch={false} aria-label={`Read article: ${post.title}`}>
          <span>Read article <ArrowUpRight size={16} strokeWidth={3} aria-hidden="true" /></span>
        </Link>
        {count > 1 && (
          <div className="story-controls ticket-divider">
            <button type="button" aria-label="Previous article" onClick={() => setActive(index => (index + count - 1) % count)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            {posts.map((item, index) => (
              <button key={item.id} type="button" aria-label={`Show ${item.title}`}
                aria-current={index === active || undefined} onClick={() => setActive(index)} />
            ))}
            <button type="button" aria-label="Next article" onClick={next}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
