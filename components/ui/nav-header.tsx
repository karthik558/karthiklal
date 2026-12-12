"use client"

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { createPortal } from "react-dom"
import { ThemeToggleAnimated } from "@/components/theme-toggle-animated"
import { SoundToggle } from "@/components/ui/sound-toggle"
import Flower from "@/components/ui/flower"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { usePathname } from 'next/navigation'
import SmoothLink from "@/components/smooth-link"
import { useActiveSection } from "@/hooks/use-active-section"

const subscribeToClient = () => () => undefined

export default function NavHeader() {
  const reduced = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const mounted = useSyncExternalStore(subscribeToClient, () => true, () => false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const pathname = usePathname()
  const activeSection = useActiveSection(['home', 'about', 'portfolio', 'services', 'journal'])

  const navItems = [
    { number: '01', label: 'HOME', href: '/', sectionId: 'home' },
    { number: '02', label: 'ABOUT', href: '/#about', sectionId: 'about' },
    { number: '03', label: 'PROJECTS', href: '/#portfolio', sectionId: 'portfolio' },
    { number: '04', label: 'SERVICES', href: '/#services', sectionId: 'services' },
    { number: '05', label: 'BLOG', href: '/#journal', sectionId: 'journal' },
    { number: '06', label: 'CONTACT', href: '/contact', sectionId: '' }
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
    <div className="relative flex w-full items-center justify-center font-mono text-xs uppercase pointer-events-none">
      {/* Unified Desktop Navigation Island (Centered, Paper Style, Compact & Slim) */}
      <div className="studio-navigation pointer-events-auto hidden lg:flex items-center gap-2 px-2 py-0.5">
        <nav aria-label="Desktop navigation">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isItemActive(item)
              return (
                <li key={item.href}>
                  <SmoothLink
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "nav-item relative isolate h-[30px] px-3 flex items-center justify-center font-mono text-[10px] font-bold uppercase tracking-wider transition-colors select-none",
                      active
                        ? "text-background font-black"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/80"
                    )}
                  >
                    {active && <motion.span aria-hidden="true" layoutId="nav-selection"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                      transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }} />}
                    <span className="nav-item-index">{item.number}</span>
                    <span>{item.label}</span>
                  </SmoothLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="h-4 w-px bg-border/80 mx-1" aria-hidden="true" />

        <div className="nav-utilities flex items-center gap-1.5">
          <SoundToggle size="sm" />
          <ThemeToggleAnimated size="sm" />
        </div>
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
        className="pointer-events-auto ml-auto grid size-11 cursor-pointer place-items-center rounded-none border border-border bg-card text-primary transition-transform active:scale-95 motion-reduce:transition-none lg:hidden"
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
                          ? <svg viewBox="-24 -24 48 48" className="ml-auto size-5" aria-hidden="true"><Flower /></svg>
                          : <ArrowUpRight className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />}
                      </SmoothLink>
                    )
                  })}
                </nav>
                <div className="flex items-center justify-between px-4 py-3">
                  <SoundToggle size="default" />
                  <ThemeToggleAnimated size="default" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  )
}
