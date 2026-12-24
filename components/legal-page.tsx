"use client"

import Landscape from "@/components/sections/landscape"
import PageIntro, { type PageTone } from "@/components/ui/page-intro"
import ReadingIndex, { type ReadingSection } from "@/components/ui/reading-index"
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, CalendarDays, Files } from "lucide-react"

const legalScenes = { privacy: "fort", cookies: "bakery", terms: "court" } as const

export function LegalPage({
  title,
  outlinedTitle,
  lastUpdated,
  navItems,
  tone = "privacy",
  children,
}: {
  title: string
  outlinedTitle: string
  lastUpdated: string
  navItems: ReadingSection[]
  tone?: Extract<PageTone, "privacy" | "cookies" | "terms">
  children: ReactNode
}) {
  return (
    <div className="page-shell legal-page" data-page-tone={tone}>
      <div className="section-container">
        <Link href="/" className="studio-text-link page-back">
          <ArrowLeft size={15} aria-hidden="true" /> Back to home
        </Link>

        <PageIntro tone={tone} title={title} accent={outlinedTitle} />

        <dl className="article-meta" aria-label="Document details">
          <div className="meta-badge"><dt><Files aria-hidden="true" />Version</dt><dd>01.00</dd></div>
          <div className="meta-badge"><dt><CalendarDays aria-hidden="true" />Updated</dt><dd>{lastUpdated}</dd></div>
        </dl>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(215px,1fr)_3fr] lg:gap-10">
          <ReadingIndex title="On this page" label="On this page" sections={navItems} />
          <div className="min-w-0 space-y-9">
            {children}
          </div>
        </div>
      </div>
      <Landscape scene={legalScenes[tone]} />
    </div>
  )
}

export function LegalSection({
  number,
  id,
  title,
  intro,
  children,
}: {
  number: string
  id: string
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="legal-section">
      <h2><span>{number}</span>{title}</h2>
      {intro && <p className="mt-3 text-base leading-7 text-muted-foreground">{intro}</p>}
      <div className="ticket-divider mt-6 pt-5">{children}</div>
    </section>
  )
}

export function LegalGrid({ children, columns = 2 }: { children: ReactNode; columns?: 2 | 3 }) {
  return (
    <div className={`grid gap-4 ${columns === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
      {children}
    </div>
  )
}

export function LegalCard({ title, children, tag }: { title: string; children: ReactNode; tag?: string }) {
  return (
    <article className="legal-note">
      <div className="flex flex-wrap-reverse items-center gap-2">
        <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h3>
        {tag && <span className="registry-kicker shrink-0 text-primary">{tag}</span>}
      </div>
      <div className="ticket-divider mt-3 pt-3 text-sm leading-6 text-muted-foreground">{children}</div>
    </article>
  )
}

export function LegalList({ items }: { items: Array<{ title?: string; text: string }> }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item, index) => (
        <li key={`${item.title ?? "item"}-${index}`} className="grid gap-2 py-4 sm:grid-cols-[2.25rem_1fr]">
          <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
          <div className="text-sm leading-6 text-muted-foreground">
            {item.title && <strong className="mb-1 block font-display text-base font-semibold text-foreground">{item.title}</strong>}
            {item.text}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function LegalContact({ subject }: { subject: string }) {
  return (
    <div className="page-endnote">
      <div>
        <p>Questions about {subject}?</p>
        <span className="mt-2 block text-sm text-muted-foreground">
          Contact me if you need clarification about this document or want to exercise a related right.
        </span>
      </div>
      <a href="mailto:contact@karthiklal.in" className="collection-button shrink-0">
        Email me <ArrowUpRight size={32} aria-hidden="true" />
      </a>
    </div>
  )
}
