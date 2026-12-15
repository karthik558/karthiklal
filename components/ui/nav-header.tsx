"use client"

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { createPortal } from "react-dom"
import { ThemeToggleAnimated } from "@/components/theme-toggle-animated"
import { SoundToggle } from "@/components/ui/sound-toggle"
import { Wordmark } from "@/components/ui/sky-art"
import { Menu, X, ArrowUpRight, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from 'next/navigation'
import SmoothLink from "@/components/smooth-link"
import { useActiveSection } from "@/hooks/use-active-section"

const subscribeToClient = () => () => undefined

export default function NavHeader() {
  const [position, setPosition] = useState<"top" | "hidden" | "floating">("top")
  const reduced = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const mounted = useSyncExternalStore(subscribeToClient, () => true, () => false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const pathname = usePathname()
  const activeSection = useActiveSection(['home', 'about', 'portfolio', 'services', 'journal'])

  useEffect(() => {
    // Ignore small direction changes and elastic scrolling at the page edges.
    const scrollOffset = () => Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight))
    let anchor = scrollOffset()
    const update = () => {
      const y = scrollOffset()
      if (y <= 12) setPosition("top")
      else if (y < anchor - 8) setPosition("floating")
      else if (y > anchor + 12) setPosition("hidden")
      else return
      anchor = y
    }
    const initial = requestAnimationFrame(() => {
      anchor = scrollOffset()
      setPosition(anchor <= 12 ? "top" : "floating")
    })
    window.addEventListener("scroll", update, { passive: true })
    return () => {
      cancelAnimationFrame(initial)
      window.removeEventListener("scroll", update)
    }
  }, [pathname])

  const navItems = [
    { number: '01', label: 'Home', href: '/', sectionId: 'home' },
    { number: '02', label: 'About', href: '/#about', sectionId: 'about' },
    { number: '03', label: 'Projects', href: '/#portfolio', sectionId: 'portfolio' },
    { number: '04', label: 'Services', href: '/#services', sectionId: 'services' },
    { number: '05', label: 'Blog', href: '/#journal', sectionId: 'journal' },
    { number: '06', label: 'Contact', href: '/contact', sectionId: '' }
  ]

  const isItemActive = (item: typeof navItems[0]) => {
    if (pathname === '/') {
      if (item.sectionId && activeSection === item.sectionId) return true
      if (!activeSection && item.href === '/') return true
      return false
    }
    if (item.sectionId === "portfolio") return /^\/projects(?:\/|$)/.test(pathname)
    if (item.sectionId === "journal") return /^\/(blog|stories)(?:\/|$)/.test(pathname)
    return pathname === item.href
  }

  useEffect(() => {
    if (!isOpen) return

    const drawer = drawerRef.current
    if (!drawer) return

    const menuButton = menuButtonRef.current
    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia("(min-width: 1024px)")
    const closeOnDesktop = () => { if (desktop.matches) setIsOpen(false) }
    desktop.addEventListener("change", closeOnDesktop)
    const focusableSelector = [
      'a[href]',
      'button:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(",")

    const focusFirstControl = () => {
      drawer.querySelector("button")?.focus({ preventScroll: true })
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setIsOpen(false)
        return
      }

      if (event.key !== "Tab") return

      const focusableControls = Array.from(
        drawer.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((element) => !element.hasAttribute("disabled"))

      if (focusableControls.length === 0) {
        event.preventDefault()
        drawer.focus()
        return
      }

      const firstControl = focusableControls[0]
      const lastControl = focusableControls[focusableControls.length - 1]

      if (event.shiftKey && document.activeElement === firstControl) {
        event.preventDefault()
        lastControl.focus()
      } else if (!event.shiftKey && document.activeElement === lastControl) {
        event.preventDefault()
        firstControl.focus()
      }
    }

    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", handleKeyDown)
    const focusFrame = requestAnimationFrame(focusFirstControl)

    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener("change", closeOnDesktop)
      menuButton?.focus({ preventScroll: true })
    }
  }, [isOpen])

  return (
    <div
      data-floating={position !== "top" || undefined}
      data-retracted={(position === "hidden" && !isOpen) || undefined}
      onFocus={event => {
        // Reveal on keyboard entry without pinning the bar after closing the drawer.
        if (position === "hidden" && event.target.matches(":focus-visible")) setPosition("floating")
      }}
      className="comic-header relative flex w-full items-center font-mono text-xs uppercase pointer-events-none"
    >
      <SmoothLink href="/" className="comic-logo pointer-events-auto">
        <Wordmark />
      </SmoothLink>
      <nav className="cover-nav pointer-events-auto hidden lg:flex" aria-label="Desktop navigation">
        {navItems.filter(item => item.sectionId && item.sectionId !== "home").map(item => (
          <SmoothLink key={item.href} href={item.href} aria-current={isItemActive(item) ? "page" : undefined}>
            {item.label}
          </SmoothLink>
        ))}
      </nav>
      <div className="cover-controls pointer-events-auto ml-auto flex">
        <SoundToggle size="sm" />
        <ThemeToggleAnimated />
        <SmoothLink className="cover-contact" href="/contact">Contact <Send size={16} aria-hidden="true" /></SmoothLink>
      </div>

      <button
        ref={menuButtonRef}
        type="button"
        inert={isOpen}
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-none border border-border bg-card text-primary transition-transform active:scale-95 motion-reduce:transition-none lg:hidden"
      >
        <Menu size={22} aria-hidden="true" />
      </button>

      {mounted && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 z-[10000] bg-black/40 px-4 pt-2.5 sm:pt-3.5 md:px-6 lg:hidden"
              data-lenis-prevent=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.16 }}
              onClick={event => { if (event.target === event.currentTarget) setIsOpen(false) }}
            >
              <motion.div
                ref={drawerRef}
                id="mobile-navigation"
                role="dialog"
                aria-modal="true"
                aria-label="Main navigation"
                tabIndex={-1}
                initial={reduced ? false : { y: -8 }}
                animate={{ y: 0 }}
                transition={{ duration: reduced ? 0 : 0.22 }}
                className="mobile-nav-panel ml-auto max-w-sm overflow-y-auto overscroll-contain"
              >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card pl-4">
                  <a href="mailto:contact@karthiklal.in" className="flex min-h-11 items-center normal-case tracking-normal hover:text-primary">
                    contact@karthiklal.in
                  </a>
                  <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)}
                    className="grid size-11 cursor-pointer place-items-center text-primary">
                    <X size={22} aria-hidden="true" />
                  </button>
                </div>
                <nav aria-label="Mobile navigation" className="px-4">
                  {navItems.map(item => {
                    const active = isItemActive(item)
                    return (
                      <SmoothLink key={item.href} href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setIsOpen(false)}
                        className={cn("flex min-h-14 items-center gap-4 border-b border-border py-2 hover:text-primary",
                          active ? "text-primary" : "text-foreground")}>
                        <span aria-hidden="true" className="text-primary">{item.number}</span>
                        <span className="font-display text-2xl font-bold tracking-tight">{item.label}</span>
                        {active
                          ? <Send className="ml-auto size-5 fill-yellow-300 text-slate-950" aria-hidden="true" />
                          : <ArrowUpRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />}
                      </SmoothLink>
                    )
                  })}
                </nav>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
