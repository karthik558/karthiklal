"use client"

import PageIntro, { type PageTone } from "@/components/ui/page-intro"
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

export interface LegalNavItem {
  number: string
  label: string
  href: string
}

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
  navItems: LegalNavItem[]
  tone?: Extract<PageTone, "privacy" | "cookies" | "terms">
  children: ReactNode
}) {
  return (
    <div className="page-shell legal-page" data-page-tone={tone}>
      <div className="section-container">
        <Link href="/" className="studio-text-link page-back">
          <ArrowLeft size={15} aria-hidden="true" /> BACK TO HOME
        </Link>

        <PageIntro tone={tone} title={title} accent={outlinedTitle} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(215px,1fr)_3fr] lg:gap-10">
          <aside className="min-w-0">
            <div className="legal-index lg:sticky lg:top-28 space-y-6">
              <div className="min-w-0">
                <p className="studio-label mb-3">DOCUMENT DETAILS</p>
                <dl className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="registry-kicker">VERSION</dt>
                    <dd className="mt-1 font-medium text-foreground">01.00</dd>
                  </div>
                  <div>
                    <dt className="registry-kicker">UPDATED</dt>
                    <dd className="mt-1 font-medium text-foreground">{lastUpdated}</dd>
                  </div>
                </dl>
              </div>

              <div className="min-w-0 ticket-divider pt-5">
                <p className="studio-label mb-3">ON THIS PAGE</p>
                <nav aria-label="On this page" className="divide-y divide-border border-y border-border">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>
                        <span className="mr-3 font-mono text-xs text-primary">{item.number}</span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-9">
            {children}
          </div>
        </div>
      </div>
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
    <section id={id} className="legal-section scroll-mt-24">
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
      <a href="mailto:contact@karthiklal.in" className="studio-text-link shrink-0">
        EMAIL ME <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  )
}
