"use client"
import Landscape from "@/components/sections/landscape"
import CategoryFilter from "@/components/ui/category-filter"
import ArchiveToolbar from "@/components/ui/archive-toolbar"
import PageIntro from "@/components/ui/page-intro"
import { useMemo, useState } from "react"
import JournalCover from "@/components/blog/journal-cover"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react"
import data from "@/public/data/blogs.json"
const posts = [...data.blogs].sort((a,b) => Date.parse(b.date)-Date.parse(a.date))
const categories = ["All", ...new Set(posts.map(p => p.category))]
const date = (value: string) => new Date(value).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric",timeZone:"UTC"})
export default function BlogPage() {
  const [query,setQuery] = useState("")
  const [category,setCategory] = useState("All")
  const filtered = useMemo(() => posts.filter(p => (category === "All" || p.category === category) && `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim())), [query,category])
  return <div className="page-shell" data-page-tone="blog"><div className="studio-journal section-container">
    <PageIntro tone="blog" title="The journal" accent="Notes from the field" />
    <section aria-label="Browse articles" className="journal-browse">
    <ArchiveToolbar archive="articles" count={filtered.length}
      query={query} onQuery={setQuery} category={category} onCategory={setCategory}>
      <CategoryFilter label="Article categories" categories={categories} value={category} onChange={setCategory} />
    </ArchiveToolbar>
    <div className="journal-grid archive-journal-grid">
      {filtered.map(post => (
        <article key={post.id} className="journal-card">
          <Link href={`/blog/${post.id}`} prefetch={false} className="journal-card-image" aria-label={`Read ${post.title}`}>
            <JournalCover post={post} ribbon />
          </Link>
          <h3><Link href={`/blog/${post.id}`} prefetch={false}>{post.title}</Link></h3>
          <p className="journal-excerpt">{post.excerpt}</p>
          <Link href={`/blog/${post.id}`} prefetch={false} className="journal-card-bottom ticket-divider">
            <time className="meta-badge" dateTime={post.date}><CalendarDays aria-hidden="true" />{date(post.date)}</time>
            <span className="meta-badge"><Clock3 aria-hidden="true" />{post.readTime}</span>
            <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">Read {post.title}</span>
          </Link>
        </article>
      ))}
    </div>
    </section><div className="journal-endnote"><p>Always learning.<br />Occasionally writing it down.</p><Link href="/contact" className="collection-button">Let’s exchange ideas <ArrowUpRight size={32} aria-hidden="true" /></Link></div>
  </div><Landscape scene="books" /></div>
}
