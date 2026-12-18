"use client"

import { type CSSProperties, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import CollectionAction from "@/components/ui/collection-action"
import Sculpture from "@/components/ui/sculpture"
import SectionHeading from "@/components/sections/section-heading"
import data from "@/public/data/testimonials.json"

const previewCount = 4

export default function TestimonialsSection() {
  const [expanded, setExpanded] = useState(false)
  const reviews = data.testimonials
  if (!reviews.length) return null
  const visibleReviews = expanded ? reviews : reviews.slice(0, previewCount)

  return (
    <section id="testimonials" tabIndex={-1} className="section-shell border-t border-border">
      <div className="section-container review-layout">
        <div className="review-intro">
          <SectionHeading title="Teamwork" accent="In their words" />
          <Sculpture name="bird" className="messenger-bird" />
        </div>
        <div className="review-cards" id="client-reviews">
          {visibleReviews.map((review, index) => (
            <figure className="review-card" key={review.id} style={{
              "--deck-order": visibleReviews.length - index,
              "--deck-edge": `${Math.max(0, 3 - index) * 8}px`,
            } as CSSProperties}>
              <div className="review-detail" aria-hidden="true">
                <span>“</span>
                <span>{String(index + 1).padStart(2, "0")} / {reviews.length}</span>
              </div>
              <blockquote>
                {review.content}
                <svg className="review-tail" viewBox="0 0 48 26" aria-hidden="true">
                  <path d="M-2 -1V3H4c5 0 4 9-2 17-1 2 0 4 3 3C21 20 29 3 41 3H50V-1" />
                </svg>
              </blockquote>
              <figcaption className="ticket-divider">
                <span className="letter-monogram" aria-hidden="true">{review.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</span>
                <div><strong>{review.name}</strong><p>{review.position} · {review.company}</p></div>
                {review.website && <a href={review.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${review.company}`}><ArrowUpRight size={19} /></a>}
              </figcaption>
            </figure>
          ))}
        </div>
        {reviews.length > previewCount && (
          <CollectionAction
            controls="client-reviews"
            expanded={expanded}
            onExpand={setExpanded}
          >
            {expanded ? "Show fewer" : `View all ${reviews.length}`}
          </CollectionAction>
        )}
      </div>
    </section>
  )
}
