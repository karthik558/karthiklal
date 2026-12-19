"use client"
import CategoryFilter from "@/components/ui/category-filter"
import PageIntro from "@/components/ui/page-intro"
import { useMemo, useState } from "react"
import JournalCover from "@/components/blog/journal-cover"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, Clock3, Search, X } from "lucide-react"
import data from "@/public/data/blogs.json"
const posts = [...data.blogs].sort((a,b) => Date.parse(b.date)-Date.parse(a.date))
const categories = ["All", ...new Set(posts.map(p => p.category))]
const date = (value: string) => new Date(value).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric",timeZone:"UTC"})
export default function BlogPage() {
  const [query,setQuery] = useState("")
  const [category,setCategory] = useState("All")
  const filtered = useMemo(() => posts.filter(p => (category === "All" || p.category === category) && `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim())), [query,category])
  const filtering = query.trim() !== "" || category !== "All"
  const visible = filtered
  return <div className="page-shell" data-page-tone="blog"><div className="studio-journal section-container">
    <PageIntro tone="blog" title="The journal" accent="Notes from the field" />
    <section aria-label="Browse articles" className="journal-browse"><div className="journal-toolbar"><h2>All articles<span> / {posts.length.toString().padStart(2,"0")}</span></h2><div className="journal-search"><Search size={18} aria-hidden="true"/><input aria-label="Search articles or tags" placeholder="Search articles or tags" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={16}/></button>}</div></div>
      <CategoryFilter label="Article categories" categories={categories} value={category} onChange={setCategory} />
    <p role="status" className="studio-label journal-results">{filtered.length} {filtered.length===1 ? "article" : "articles"}{filtering ? " found" : " in the journal"}</p>
    <div className="journal-grid archive-journal-grid">
      {visible.map(post => (
        <article key={post.id} className="journal-card">
          <Link href={`/blog/${post.id}`} className="journal-card-image" aria-label={`Read ${post.title}`}>
            <JournalCover post={post} ribbon />
          </Link>
          <h3><Link href={`/blog/${post.id}`}>{post.title}</Link></h3>
          <p className="journal-excerpt">{post.excerpt}</p>
          <Link href={`/blog/${post.id}`} className="journal-card-bottom ticket-divider">
            <time className="meta-badge" dateTime={post.date}><CalendarDays aria-hidden="true" />{date(post.date)}</time>
            <span className="meta-badge"><Clock3 aria-hidden="true" />{post.readTime}</span>
            <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">Read {post.title}</span>
          </Link>
        </article>
      ))}
    </div>
    {filtered.length===0 && <div className="journal-empty"><h2>No notes on that one yet.</h2><p>Try another topic or clear your filters to explore the journal.</p><button className="studio-text-link" onClick={() => {setQuery("");setCategory("All")}}>Show all articles <ArrowUpRight size={18}/></button></div>}
    </section><div className="journal-endnote"><p>Always learning.<br /><em>Occasionally writing it down.</em></p><Link href="/contact" className="collection-button">Let’s exchange ideas <ArrowUpRight size={32} aria-hidden="true" /></Link></div>
  </div></div>
}
