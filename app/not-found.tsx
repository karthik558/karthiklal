"use client"

import PageIntro from "@/components/ui/page-intro"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowUpRight, Home, Mail, MoveUpRight } from "lucide-react"

const directoryLinks = [
  { index: "01", label: "Home", description: "Back to the beginning", href: "/" },
  { index: "02", label: "Projects", description: "Browse selected work", href: "/projects" },
  { index: "03", label: "Blog", description: "Read notes and ideas", href: "/blog" },
  { index: "04", label: "Contact", description: "Start a conversation", href: "/contact" },
]

export default function NotFoundPage() {
  const reduced = useReducedMotion()
  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back()
      return
    }

    window.location.assign("/")
  }

  return (
    <section className="page-shell lost-page">
      <div className="section-container">
        <PageIntro title="Error 404" accent="Page not found" />
        <div className="pb-8">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="lg:col-span-4 lg:pb-1"
          >
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/"
                className="group inline-flex h-[52px] items-center justify-center gap-2 border-2 border-foreground bg-foreground px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-background transition-colors hover:bg-background hover:text-foreground"
              >
                <Home className="h-4 w-4" />
                Return home
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                type="button"
                onClick={handleGoBack}
                className="group inline-flex h-[52px] items-center justify-center gap-2 border-2 border-border bg-card px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Go back
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.55 }}
          className="pt-8"
        >
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
            <span>Explore the site</span>
            <span>04 routes</span>
          </div>

          <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {directoryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative min-h-32 border-b border-r border-border bg-card/70 p-5 transition-colors duration-300 hover:bg-foreground sm:min-h-36"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] font-bold text-muted-foreground transition-colors group-hover:text-background/60">
                    {item.index} {"//"}
                  </span>
                  <MoveUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-background" />
                </div>
                <div className="mt-7">
                  <h2 className="font-display text-xl font-black uppercase tracking-tight text-foreground transition-colors group-hover:text-background sm:text-2xl">
                    {item.label}
                  </h2>
                  <p className="mt-1 font-sans text-xs text-muted-foreground transition-colors group-hover:text-background/65">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>Karthik Lal</span>
            <a
              href="mailto:contact@karthiklal.in"
              className="inline-flex items-center gap-2 font-bold text-foreground hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              Report a broken link
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
