"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Rotate3D } from "lucide-react"
import { Clouds } from "@/components/ui/sky-art"
import type data from "@/public/data/blogs.json"

type Story = Pick<typeof data.blogs[number], "id" | "title" | "category" | "readTime" | "excerpt" | "image">

export default function JournalShowcase({ posts }: { posts: Story[] }) {
  // Keep the rotation cumulative so the last cover turns straight to the first.
  const [turn, setTurn] = useState(0)
  const count = posts.length
  const active = ((turn % count) + count) % count
  const next = () => setTurn(value => value + 1)

  return (
    <div className="journal-showcase" role="group" aria-label="Latest articles" aria-roledescription="carousel">
      <div className="story-stage">
        <Clouds className="story-clouds" count={2} />
        <button
          type="button"
          className="story-poster"
          aria-label="Rotate artwork to the next article"
          disabled={count === 1}
          onClick={next}
        >
          {posts.map((post, index) => (
            <span key={post.id} className="story-print" aria-hidden="true" data-active={index === active}
              style={{ transform: `translateZ(calc(-1 * var(--depth))) rotateY(${(index - turn) * 360 / count}deg) translateZ(var(--depth))` }}>
              <Image src={post.image} alt="" fill sizes="(min-width: 768px) 44vw, 85vw" className="object-cover" />
            </span>
          ))}
          {count > 1 && <Rotate3D className="story-turn" size={42} aria-hidden="true" />}
        </button>
        {count > 1 && (
          <div className="story-controls">
            <button type="button" aria-label="Previous article" onClick={() => setTurn(value => value - 1)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <span>{active + 1} / {count}</span>
            <button type="button" aria-label="Next article" onClick={next}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <span className="ticket-divider" aria-hidden="true" />
      <div className="story-copy" aria-live="polite" aria-atomic="true">
        {posts.map((post, index) => (
          <article key={post.id} inert={active !== index} aria-hidden={active !== index}>
            <div className="story-meta"><span>{post.category}</span>{post.readTime}</div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <Link className="collection-button" href={`/blog/${post.id}`} aria-label={`Read story: ${post.title}`}>
              Read story <ArrowUpRight size={32} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
