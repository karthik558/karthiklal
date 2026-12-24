import Landscape from "@/components/sections/landscape"
import JournalCover from "@/components/blog/journal-cover"
import PageIntro from "@/components/ui/page-intro"
import ReadingIndex from "@/components/ui/reading-index"
import { ArrowLeft, ArrowUpRight, CalendarDays, Feather, Github } from "lucide-react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { pageMetadata, personId, siteUrl } from "@/lib/seo"
import StructuredData from "@/components/structured-data"
import Image from "next/image"
import Link from "next/link"
import { ShareButton } from "@/components/blog/share-button"
import blogsData from "@/public/data/blogs.json"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: ContentBlock[]
  author: string
  date: string
  category: string
  tags: string[]
  image: string
  readTime: string
  featured: boolean
  repository?: string
}

interface ContentBlock {
  type: 'paragraph' | 'heading' | 'image' | 'code' | 'list' | 'quote'
  text?: string
  level?: number
  src?: string
  alt?: string
  caption?: string
  language?: string
  code?: string
  items?: string[]
}

const blogs = blogsData.blogs as BlogPost[]

export const dynamicParams = false

export function generateStaticParams() {
  return blogs.map((blog) => ({ id: blog.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const post = blogs.find(post => post.id === id)
  if (!post) notFound()
  return pageMetadata({
    path: `/blog/${post.id}`,
    title: post.title,
    description: post.excerpt,
    image: post.image,
    published: post.date,
  })
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const blog = blogs.find((candidate) => candidate.id === id)

  const renderContentBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={index} className="text-muted-foreground leading-relaxed mb-6">
            {block.text}
          </p>
        )

      case 'heading':
        const headingClasses = {
          1: "text-3xl md:text-4xl font-bold mb-6 mt-8",
          2: "text-2xl md:text-3xl font-bold mb-4 mt-8",
          3: "text-xl md:text-2xl font-semibold mb-4 mt-6",
          4: "text-lg md:text-xl font-semibold mb-3 mt-6"
        }
        const className = headingClasses[block.level as keyof typeof headingClasses] || headingClasses[2]

        if (block.level === 1) {
          return <h2 id={`section-${index}`} key={index} className={className}>{block.text}</h2>
        } else if (block.level === 3) {
          return <h3 id={`section-${index}`} key={index} className={className}>{block.text}</h3>
        } else if (block.level === 4) {
          return <h4 id={`section-${index}`} key={index} className={className}>{block.text}</h4>
        } else {
          return <h2 id={`section-${index}`} key={index} className={className}>{block.text}</h2>
        }

      case 'image':
        return (
          <div key={index} className="my-8">
            <div className="relative rounded-lg overflow-hidden shadow-lg group/contentimg">
              <Image
                src={block.src || '/placeholder.svg'}
                alt={block.alt || ''}
                width={800}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
            {block.caption && (
              <p className="text-sm text-muted-foreground text-center mt-2 italic">
                {block.caption}
              </p>
            )}
          </div>
        )

      case 'code':
        return (
          <figure key={index} className="article-code">
            <figcaption>{block.language || "Code"}</figcaption>
            <pre tabIndex={0} aria-label={`${block.language || "Code"} example`}><code>{block.code}</code></pre>
          </figure>
        )

      case 'list':
        return (
          <ul key={index} role="list" className="space-y-2 mb-6 text-muted-foreground">
            {block.items?.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        )

      case 'quote':
        return (
          <blockquote key={index} className="article-pullquote">
            <p className="text-foreground italic text-base">&ldquo;{block.text}&rdquo;</p>
          </blockquote>
        )

      default:
        return null
    }
  }

  if (!blog) notFound()
  const headings = blog.content.flatMap((block, index) =>
    block.type === "heading" && block.text ? [{ id: `section-${index}`, label: block.text }] : []
  )
  const related = blogs.filter(post => post.id !== blog.id).sort((a,b) => Number(b.category === blog.category)-Number(a.category === blog.category) || Date.parse(b.date)-Date.parse(a.date)).slice(0,2)

  return <div className="article-page page-shell" data-page-tone="blog"><div className="section-container">
    <Link href="/blog" className="studio-text-link page-back"><ArrowLeft size={16} /> Back to all articles</Link>
    <article>
      <StructuredData data={{
        "@type": "BlogPosting",
        mainEntityOfPage: new URL(`/blog/${blog.id}`, siteUrl).href,
        headline: blog.title,
        description: blog.excerpt,
        datePublished: blog.date,
        image: new URL(blog.image, siteUrl).href,
        articleSection: blog.category,
        author: { "@type": "Person", "@id": personId, name: blog.author, url: siteUrl.href },
      }} />
      <PageIntro title={blog.title} eyebrow={`${blog.category} · ${blog.readTime}`}>
        <div className="article-cover"><JournalCover post={blog} /></div>
      </PageIntro>
      <div className="article-meta">
        <Link href="/#about" rel="author" className="meta-badge">
          <Feather aria-hidden="true" />{blog.author}
        </Link>
        <time dateTime={blog.date} className="meta-badge">
          <CalendarDays aria-hidden="true" />
          {new Date(blog.date).toLocaleDateString('en-US', { year:'numeric',month:'short',day:'numeric',timeZone:'UTC' })}
        </time>
        {blog.repository && <a href={blog.repository} target="_blank" rel="noopener noreferrer" className="studio-text-link"><Github size={15} /> View source repository</a>}
      </div>
      <div className="article-reading-layout">
        {headings.length > 0 && <ReadingIndex collapsible title="In this article" label="Table of contents" sections={headings} />}
        <div className="article-prose">
          <div className="article-body">{blog.content.map((block,index) => renderContentBlock(block,index))}</div>
          <ul className="tool-badges mt-10" aria-label="Article tags">
            {blog.tags.map(tag => <li key={tag}>#{tag}</li>)}
          </ul>
        </div>
      </div>
      <footer className="article-share">
        <ShareButton title={blog.title} excerpt={blog.excerpt} />
        <Link href="/blog" className="collection-button secondary-action">
          View all articles <ArrowUpRight size={32} aria-hidden="true" />
        </Link>
      </footer>
    </article>
    <section className="article-related">
      <h2>Another rabbit hole.</h2>
      <div>
        {related.map(post => (
          <Link key={post.id} href={`/blog/${post.id}`} prefetch={false}>
            <span className="related-cover"><JournalCover post={post} /></span>
            <span className="studio-label">{post.category} / {post.readTime}</span>
            <ArrowUpRight size={20} aria-hidden="true" />
            <h3 className="ticket-divider">{post.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  </div><Landscape scene="typewriter" /></div>
}
