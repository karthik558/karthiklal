"use client"

import Landscape from "@/components/sections/landscape"
import React, { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import PortfolioScrollbar from "@/components/portfolio-scrollbar"
import ModalPanel from "@/components/ui/modal-panel"
import { toast } from "sonner"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Scroll, 
  List, 
  Share2, 
  Check, 
  Maximize2, 
  Minimize2, 
  Sliders
} from "lucide-react"

export interface StoryPage {
  pageNumber: number
  title?: string
  highlightQuote?: string
  content: string
  image?: string
  imageCaption?: string
}

export interface Story {
  id: string
  title: string
  englishTitle?: string
  subtitle?: string
  excerpt: string
  coverImage: string
  author: string
  date: string
  category: string
  tags: string[]
  readTime: string
  published: boolean
  featured?: boolean
  totalPages: number
  pages: StoryPage[]
}

interface StoryReaderProps {
  story: Story
  onClose: () => void
}

type ReaderTheme = "site" | "midnight" | "sepia" | "light" | "espresso"

interface ThemeConfig {
  name: string
  bg: string
  text: string
  titleText: string
  muted: string
  border: string
  cardBg: string
  accent: string
  highlightBg: string
  highlightBorder: string
  highlightText: string
  btnBg: string
  btnHoverBg: string
  btnText: string
}

const THEMES: Record<ReaderTheme, ThemeConfig> = {
  site: {
    name: "Site theme",
    bg: "hsl(var(--background))",
    text: "hsl(var(--foreground))",
    titleText: "hsl(var(--foreground))",
    muted: "hsl(var(--muted-foreground))",
    border: "hsl(var(--border))",
    cardBg: "hsl(var(--card))",
    accent: "var(--sun)",
    highlightBg: "hsl(var(--blue-paper))",
    highlightBorder: "var(--tomato)",
    highlightText: "hsl(var(--foreground))",
    btnBg: "hsl(var(--card))",
    btnHoverBg: "var(--sun)",
    btnText: "hsl(var(--foreground))",
  },
  midnight: {
    name: "Midnight",
    bg: "#0c0c0e",
    text: "#ededed",
    titleText: "#ffffff",
    muted: "#8e8e96",
    border: "#26262b",
    cardBg: "#16161a",
    accent: "#f59e0b",
    highlightBg: "rgba(245, 158, 11, 0.12)",
    highlightBorder: "rgba(245, 158, 11, 0.5)",
    highlightText: "#fef3c7",
    btnBg: "#1a1a20",
    btnHoverBg: "#26262e",
    btnText: "#ffffff",
  },
  sepia: {
    name: "Parchment",
    bg: "#f5ede2",
    text: "#22170f",
    titleText: "#18100a",
    muted: "#665445",
    border: "#dbcbb7",
    cardBg: "#ebdcc9",
    accent: "#8c4427",
    highlightBg: "rgba(140, 68, 39, 0.12)",
    highlightBorder: "rgba(140, 68, 39, 0.5)",
    highlightText: "#5a2612",
    btnBg: "#ebdcc9",
    btnHoverBg: "#dfceba",
    btnText: "#1c140d",
  },
  light: {
    name: "Editorial",
    bg: "#faf9f6",
    text: "#121214",
    titleText: "#000000",
    muted: "#575760",
    border: "#dededb",
    cardBg: "#f0efea",
    accent: "#18181b",
    highlightBg: "rgba(24, 24, 27, 0.08)",
    highlightBorder: "rgba(24, 24, 27, 0.4)",
    highlightText: "#18181b",
    btnBg: "#eae9e3",
    btnHoverBg: "#dedcd4",
    btnText: "#09090b",
  },
  espresso: {
    name: "Espresso",
    bg: "#1a1614",
    text: "#eae1d8",
    titleText: "#ffffff",
    muted: "#a89b90",
    border: "#38312b",
    cardBg: "#27211d",
    accent: "#fb923c",
    highlightBg: "rgba(251, 146, 60, 0.12)",
    highlightBorder: "rgba(251, 146, 60, 0.5)",
    highlightText: "#ffedd5",
    btnBg: "#27211d",
    btnHoverBg: "#352d27",
    btnText: "#ffffff",
  },
}

export default function StoryReader({ story, onClose }: StoryReaderProps) {
  const reduced = useReducedMotion()
  // Page index (0-based)
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0)
  const [theme, setTheme] = useState<ReaderTheme>("site")
  const [fontSize, setFontSize] = useState<number>(19) // px
  const [lineHeight, setLineHeight] = useState<"normal" | "relaxed" | "loose">("relaxed")
  const [fontFamily, setFontFamily] = useState<"sans" | "serif">("sans")
  // Reading mode: "scroll" (Continuous novella) vs "book" (Single-page view)
  const [readingMode, setReadingMode] = useState<"scroll" | "book">("scroll")
  const [scrollProgress, setScrollProgress] = useState<number>(0)
  
  // UI Panels
  const [tocOpen, setTocOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const readerContainerRef = useRef<HTMLDivElement>(null)
  const contentScrollRef = useRef<HTMLDivElement>(null)

  const pages = story.pages || []
  const totalPages = pages.length || 1
  const currentPage = pages[currentPageIndex] || {
    pageNumber: 1,
    title: "",
    highlightQuote: "",
    content: "",
  }

  const progressKey = `karthiklal_story_${story.id}_page`
  const [resumeNotice, setResumeNotice] = useState(() => {
    try {
      const page = Number(localStorage.getItem(progressKey))
      return Number.isInteger(page) && page > 1 && page <= totalPages ? page : null
    } catch {
      return null
    }
  })

  // Lock body scroll and pause Lenis smooth scroll while reader is active
  useEffect(() => {
    if (typeof document === "undefined") return

    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = "hidden"
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.stop()
    }

    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
      if (typeof window !== "undefined" && window.lenis) {
        window.lenis.start()
      }
    }
  }, [])

  // Keep the bookmark until the reader resumes, dismisses, or turns a page.
  useEffect(() => {
    if (resumeNotice !== null && currentPageIndex === 0) return
    try {
      localStorage.setItem(progressKey, String(currentPageIndex + 1))
    } catch {
      // Reading still works when storage is disabled.
    }
  }, [currentPageIndex, progressKey, resumeNotice])

  // In scroll mode: track continuous scroll progress (0-100%) and active chapter in view
  const updateProgress = useCallback(() => {
    const container = contentScrollRef.current
    if (!container) return

    const maxScroll = container.scrollHeight - container.clientHeight
    const currentScroll = container.scrollTop
    const rawPercent = maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0
    const clampedProgress = Math.min(100, Math.max(0, Math.round(rawPercent * 10) / 10))
    setScrollProgress(clampedProgress)

    const pageElements = container.querySelectorAll<HTMLElement>(".story-page-section")
    if (pageElements.length === 0) return

    const containerRect = container.getBoundingClientRect()
    const containerTop = containerRect.top
    const viewportThreshold = Math.max(100, container.clientHeight * 0.35)

    let activeIdx = 0
    if (maxScroll > 0 && currentScroll >= maxScroll - 60) {
      activeIdx = Math.max(0, totalPages - 1)
    } else {
      pageElements.forEach((el, index) => {
        const rect = el.getBoundingClientRect()
        if (rect.top - containerTop <= viewportThreshold) {
          activeIdx = index
        }
      })
    }

    if (activeIdx > 0) setResumeNotice(null)
    setCurrentPageIndex(activeIdx)
  }, [totalPages])

  useEffect(() => {
    if (readingMode !== "scroll") return
    const container = contentScrollRef.current
    if (!container) return

    const frame = requestAnimationFrame(updateProgress)
    container.addEventListener("scroll", updateProgress, { passive: true })
    window.addEventListener("resize", updateProgress, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      container.removeEventListener("scroll", updateProgress)
      window.removeEventListener("resize", updateProgress)
    }
  }, [readingMode, updateProgress, fontSize, lineHeight, fontFamily])

  // Navigation handlers for book mode
  const goToNextPage = useCallback(() => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex((prev) => prev + 1)
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = 0
      }
    }
  }, [currentPageIndex, totalPages])

  const goToPrevPage = useCallback(() => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex((prev) => prev - 1)
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = 0
      }
    }
  }, [currentPageIndex])

  // Mode switcher handler: smoothly switch between Scroll and Book mode
  const handleSetMode = (mode: "scroll" | "book") => {
    if (mode === readingMode) return
    setReadingMode(mode)
    if (mode === "scroll") {
      requestAnimationFrame(() => {
        document.getElementById(`story-page-${currentPageIndex + 1}`)?.scrollIntoView({ behavior: "instant", block: "start" })
      })
    } else if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0
    }
  }

  // Jump to specific chapter from TOC drawer
  const handleJumpToPage = (idx: number) => {
    setCurrentPageIndex(idx)
    setTocOpen(false)
    if (readingMode === "scroll") {
      setTimeout(() => {
        const el = document.getElementById(`story-page-${idx + 1}`)
        if (el) {
          el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" })
        }
      }, 50)
    } else {
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = 0
      }
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return

      if (tocOpen || settingsOpen || e.defaultPrevented) return
      if (e.key === "Escape") {
        if (!document.fullscreenElement) onClose()
      } else if (readingMode === "book") {
        if (e.key === "ArrowRight") goToNextPage()
        if (e.key === "ArrowLeft") goToPrevPage()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [goToNextPage, goToPrevPage, onClose, tocOpen, settingsOpen, readingMode])

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await readerContainerRef.current?.requestFullscreen()
    } catch {
      toast.error("Full screen is unavailable.")
    }
  }

  // Sync fullscreen state if user exits via Esc key or system gesture
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener("fullscreenchange", handleFsChange)
    document.addEventListener("webkitfullscreenchange", handleFsChange)
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange)
      document.removeEventListener("webkitfullscreenchange", handleFsChange)
    }
  }, [])

  // Copy share link
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + "/stories/" + story.id)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      toast.error("Copy the story link from the address bar.")
    }
  }

  const currentTheme = THEMES[theme]
  const bookModePercent = Math.round(((currentPageIndex + 1) / totalPages) * 100)
  const activeProgress = readingMode === "scroll" ? scrollProgress : bookModePercent
  const displayPercent = Math.round(activeProgress)

  // Typography font-family string
  const activeFontFamily = fontFamily === "serif"
    ? "'Noto Serif Malayalam', 'Noto Serif', Georgia, 'Times New Roman', serif"
    : "'Manjari', var(--font-sans), system-ui, -apple-system, sans-serif"

  return (
    <motion.div
      ref={readerContainerRef}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      data-lenis-prevent="true"
      data-reader-theme={theme}
      style={{
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
      }}
      className="story-reader fixed inset-0 z-[999990] flex flex-col transition-colors duration-300 overflow-hidden font-sans select-text isolate"
    >
      {readingMode === "book" && <h1 className="sr-only" lang="ml">{story.title}</h1>}
      <header
        style={{
          backgroundColor: currentTheme.cardBg,
          borderColor: currentTheme.border,
        }}
        className="reader-header relative h-16 sm:h-[72px] px-4 sm:px-6 md:px-8 border-b-2 flex items-center justify-between shrink-0 select-none z-30"
      >
        {/* Left: Close Button & (on Desktop) Title */}
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <button
            onClick={onClose}
            style={{
              backgroundColor: currentTheme.btnBg,
              color: currentTheme.titleText,
              borderColor: currentTheme.border,
            }}
            className="reader-icon-btn w-10 h-10 flex items-center justify-center border-2 transition-all shrink-0"
            title="Exit Reader (Esc)"
            aria-label="Close reader"
            id="story-reader-close-btn"
          >
            <X className="w-4 h-4 shrink-0" />
          </button>

          {/* Desktop Title & Subtitle */}
          <div className="hidden sm:block truncate min-w-0">
            <p
              style={{ color: currentTheme.titleText }}
              className="reader-header-title font-display font-bold text-sm md:text-base lg:text-lg truncate tracking-tight"
            >
              {story.title}
            </p>
            <div 
              style={{ color: currentTheme.muted }}
              className="flex items-center gap-2 font-sans font-bold text-[11px] uppercase tracking-wider"
            >
              <span>{story.englishTitle || "Story"}</span>
              <span aria-hidden="true">•</span>
              <span style={{ color: currentTheme.titleText }}>
                PAGE {currentPageIndex + 1} OF {totalPages}
              </span>
              <span>({displayPercent}%)</span>
            </div>
          </div>
        </div>

        {/* Center on Mobile: Progress Pill */}
        <div className="sm:hidden flex items-center justify-center">
          <div 
            style={{
              backgroundColor: currentTheme.bg,
              borderColor: currentTheme.border,
              color: currentTheme.titleText,
            }}
            className="reader-page-pill px-3 py-1 border-2 text-xs font-sans font-extrabold tracking-wide"
          >
            {currentPageIndex + 1} / {totalPages}
          </div>
        </div>

        {/* Right: Symmetrical Comic Pill Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Reading Mode Switcher Button */}
          <button
            onClick={() => handleSetMode(readingMode === "scroll" ? "book" : "scroll")}
            style={{
              backgroundColor: currentTheme.btnBg,
              borderColor: currentTheme.border,
              color: currentTheme.titleText,
            }}
            className="reader-pill-btn h-10 px-3 sm:px-4 flex items-center gap-1.5 border-2 transition-all font-sans font-extrabold text-xs tracking-wide"
            title={readingMode === "scroll" ? "Switch to Book Mode" : "Switch to Scroll Mode"}
            id="story-reader-mode-toggle"
          >
            {readingMode === "scroll" ? (
              <>
                <Scroll className="w-4 h-4 shrink-0" />
                <span className="hidden md:inline">SCROLL</span>
              </>
            ) : (
              <>
                <BookOpen className="w-4 h-4 shrink-0" />
                <span className="hidden md:inline">BOOK</span>
              </>
            )}
          </button>

          {/* Chapter / Pages Drawer Toggle */}
          <button
            onClick={() => setTocOpen(!tocOpen)}
            data-active={tocOpen || undefined}
            style={{
              backgroundColor: tocOpen ? undefined : currentTheme.btnBg,
              color: tocOpen ? undefined : currentTheme.titleText,
              borderColor: currentTheme.border,
            }}
            className="reader-icon-btn w-10 h-10 flex items-center justify-center border-2 transition-all"
            aria-expanded={tocOpen}
            aria-haspopup="dialog"
            title="Chapters Navigation"
            id="story-reader-toc-toggle"
          >
            <List className="w-4 h-4 shrink-0" />
          </button>

          {/* Settings Menu Toggle */}
          <div className="relative">
            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              data-active={settingsOpen || undefined}
              style={{
                backgroundColor: settingsOpen ? undefined : currentTheme.btnBg,
                color: settingsOpen ? undefined : currentTheme.titleText,
                borderColor: currentTheme.border,
              }}
              className="reader-icon-btn w-10 h-10 flex items-center justify-center border-2 transition-all"
              aria-expanded={settingsOpen}
              aria-haspopup="dialog"
              title="Reader Settings (Themes, Font size, Font style)"
              id="story-reader-settings-toggle"
            >
              <Sliders className="w-4 h-4 shrink-0" />
            </button>

            {/* Settings Dropdown Popover */}
            {settingsOpen && (
              <ModalPanel label="Reader preferences" className="reader-settings" onDismiss={() => setSettingsOpen(false)}>
                <div
                    style={{
                      backgroundColor: currentTheme.cardBg,
                      color: currentTheme.text,
                    }}
                    className="reader-settings-card w-full p-5 font-sans text-xs space-y-4"
                  >
                    <div 
                      style={{ borderColor: currentTheme.border }}
                      className="reader-panel-head flex items-center justify-between border-b-2 border-dashed pb-3"
                    >
                      <h2
                        style={{ color: currentTheme.titleText }}
                        className="reader-panel-title font-display text-lg tracking-normal"
                      >
                        Reader Preferences
                      </h2>
                      <button onClick={() => setSettingsOpen(false)} aria-label="Close reader settings" className="reader-close-btn w-9 h-9 flex items-center justify-center transition-transform">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Paper Theme Switcher */}
                    <div className="space-y-2">
                      <label 
                        style={{ color: currentTheme.muted }}
                        className="reader-setting-label block text-[11px] uppercase tracking-wider font-extrabold"
                      >
                        Paper Theme
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(Object.keys(THEMES) as ReaderTheme[]).map((tKey) => {
                          const t = THEMES[tKey]
                          const isSelected = theme === tKey
                          return (
                            <button
                              key={tKey}
                              aria-pressed={isSelected}
                              data-selected={isSelected || undefined}
                              onClick={() => setTheme(tKey)}
                              style={{
                                backgroundColor: isSelected ? t.cardBg : t.bg,
                                color: t.text,
                                borderColor: currentTheme.border,
                              }}
                              className="reader-theme-btn px-3 py-2.5 border-2 text-left flex items-center justify-between gap-2 font-bold transition-all"
                            >
                              <span className="truncate">{t.name}</span>
                              <span
                                style={{ backgroundColor: t.bg, borderColor: t.text }}
                                className="reader-theme-swatch w-4 h-4 border-2 shrink-0" 
                              />
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Font Size Adjuster */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label 
                          style={{ color: currentTheme.muted }}
                          className="reader-setting-label text-[11px] uppercase tracking-wider font-extrabold"
                        >
                          Font Size
                        </label>
                        <span
                          style={{
                            backgroundColor: currentTheme.bg,
                            borderColor: currentTheme.border,
                            color: currentTheme.titleText,
                          }}
                          className="reader-size-badge px-2.5 py-0.5 border-2 font-extrabold text-[11px]"
                        >
                          {fontSize}PX
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => setFontSize(Math.max(16, fontSize - 2))}
                          disabled={fontSize <= 16}
                          style={{
                            backgroundColor: currentTheme.bg,
                            color: currentTheme.text,
                            borderColor: currentTheme.border,
                          }}
                          className="reader-choice-btn flex-1 py-2 border-2 font-extrabold text-xs transition-all disabled:opacity-40 disabled:pointer-events-none"
                        >
                          A- Smaller
                        </button>
                        <button
                          onClick={() => setFontSize(Math.min(28, fontSize + 2))}
                          disabled={fontSize >= 28}
                          style={{
                            backgroundColor: currentTheme.bg,
                            color: currentTheme.text,
                            borderColor: currentTheme.border,
                          }}
                          className="reader-choice-btn flex-1 py-2 border-2 font-extrabold text-xs transition-all disabled:opacity-40 disabled:pointer-events-none"
                        >
                          A+ Larger
                        </button>
                      </div>
                    </div>

                    {/* Font Family Choice - Guaranteed to switch to authentic Noto Serif Malayalam */}
                    <div className="space-y-2">
                      <label 
                        style={{ color: currentTheme.muted }}
                        className="reader-setting-label block text-[11px] uppercase tracking-wider font-extrabold"
                      >
                        Typography
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          aria-pressed={fontFamily === "sans"}
                          data-selected={fontFamily === "sans" || undefined}
                          onClick={() => setFontFamily("sans")}
                          style={{
                            backgroundColor: fontFamily === "sans" ? undefined : currentTheme.bg,
                            color: fontFamily === "sans" ? undefined : currentTheme.text,
                            borderColor: currentTheme.border,
                            fontFamily: "'Manjari', var(--font-sans), sans-serif",
                          }}
                          className="reader-choice-btn py-2 px-3 border-2 font-extrabold transition-all"
                        >
                          Modern Sans
                        </button>
                        <button
                          aria-pressed={fontFamily === "serif"}
                          data-selected={fontFamily === "serif" || undefined}
                          onClick={() => setFontFamily("serif")}
                          style={{
                            backgroundColor: fontFamily === "serif" ? undefined : currentTheme.bg,
                            color: fontFamily === "serif" ? undefined : currentTheme.text,
                            borderColor: currentTheme.border,
                            fontFamily: "'Noto Serif Malayalam', 'Noto Serif', Georgia, serif",
                          }}
                          className="reader-choice-btn py-2 px-3 border-2 font-extrabold transition-all"
                        >
                          Classic Serif
                        </button>
                      </div>
                    </div>

                    {/* Line Height */}
                    <div className="space-y-2">
                      <label 
                        style={{ color: currentTheme.muted }}
                        className="reader-setting-label block text-[11px] uppercase tracking-wider font-extrabold"
                      >
                        Line Spacing
                      </label>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        {(["normal", "relaxed", "loose"] as const).map((lh) => (
                          <button
                            key={lh}
                            aria-pressed={lineHeight === lh}
                            data-selected={lineHeight === lh || undefined}
                            onClick={() => setLineHeight(lh)}
                            style={{
                              backgroundColor: lineHeight === lh ? undefined : currentTheme.bg,
                              color: lineHeight === lh ? undefined : currentTheme.text,
                              borderColor: currentTheme.border,
                            }}
                            className="reader-choice-btn py-2 border-2 capitalize font-extrabold transition-all"
                          >
                            {lh}
                          </button>
                        ))}
                      </div>
                    </div>
                </div>
              </ModalPanel>
            )}
          </div>

          {/* Fullscreen Toggle */}
          <button
            hidden={!document.fullscreenEnabled}
            onClick={toggleFullscreen}
            style={{
              backgroundColor: currentTheme.btnBg,
              color: currentTheme.titleText,
              borderColor: currentTheme.border,
            }}
            className="reader-icon-btn w-10 h-10 hidden sm:flex items-center justify-center border-2 transition-all"
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            style={{
              backgroundColor: currentTheme.btnBg,
              color: currentTheme.titleText,
              borderColor: currentTheme.border,
            }}
            className="reader-icon-btn w-10 h-10 hidden sm:flex items-center justify-center border-2 transition-all"
            title="Share Story Link"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Real-time Reading Progress Bar pinned at the bottom edge of the Header */}
        <div 
          style={{ backgroundColor: currentTheme.border }}
          className={`absolute bottom-0 left-0 right-0 h-[4px] w-full overflow-hidden pointer-events-none z-40 ${readingMode === "scroll" ? "reader-progress" : ""}`}
        >
          <div
            style={{
              width: `${Math.max(activeProgress, 0.5)}%`,
              backgroundColor: currentTheme.accent || "var(--sun)",
            }}
            className="h-full transition-[width] duration-75 ease-out"
          />
        </div>
      </header>

      {/* Resume Notice Toast */}
      <AnimatePresence>
        {resumeNotice !== null && currentPageIndex === 0 && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            style={{
              backgroundColor: currentTheme.cardBg,
              borderColor: currentTheme.border,
              color: currentTheme.text,
            }}
            className="reader-resume-toast mx-auto mt-4 max-w-[calc(100vw-24px)] flex-wrap px-4 py-3 border-2 font-sans text-xs font-bold flex items-center gap-3.5 z-40"
          >
            <span>You were previously on page {resumeNotice}.</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  handleJumpToPage(resumeNotice - 1)
                  setResumeNotice(null)
                }}
                className="reader-cta-btn px-3.5 py-1.5 font-extrabold text-[11px] uppercase tracking-wide"
              >
                Resume
              </button>
              <button
                onClick={() => setResumeNotice(null)}
                style={{
                  backgroundColor: currentTheme.bg,
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                }}
                className="reader-pill-btn px-3.5 py-1.5 border-2 font-extrabold text-[11px] uppercase tracking-wide"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table of Contents / Pages Drawer */}
      {tocOpen && (
        <ModalPanel label="Story chapters" className="panel-left" onDismiss={() => setTocOpen(false)}>
          <div
              data-lenis-prevent="true"
              style={{
                backgroundColor: currentTheme.cardBg,
                color: currentTheme.text,
              }}
              className="reader-toc-panel h-full w-full p-6 flex flex-col font-sans text-xs"
            >
              <div 
                style={{ borderColor: currentTheme.border }}
                className="reader-panel-head flex items-center justify-between border-b-2 border-dashed pb-4 mb-4 shrink-0"
              >
                <div>
                  <div 
                    style={{ color: currentTheme.muted }}
                    className="reader-setting-label text-[11px] uppercase tracking-wider font-extrabold"
                  >
                    Chapter Navigation
                  </div>
                  <h2
                    style={{ color: currentTheme.titleText }}
                    className="reader-panel-title font-display text-xl"
                  >
                    All Pages ({totalPages})
                  </h2>
                </div>
                <button
                  aria-label="Close chapters"
                  onClick={() => setTocOpen(false)}
                  className="reader-close-btn w-9 h-9 flex items-center justify-center transition-transform"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                data-lenis-prevent="true"
                className="flex-1 overflow-y-auto space-y-3 px-2 py-2"
                style={{ overscrollBehavior: "contain", WebkitOverflowScrolling: "touch" }}
              >
                {pages.map((p, idx) => {
                  const isActive = currentPageIndex === idx
                  const previewSnippet = (p.content || "").slice(0, 80).replace(/\n/g, " ")
                  return (
                    <button
                      key={idx}
                      aria-current={isActive ? "page" : undefined}
                      data-active={isActive || undefined}
                      onClick={() => handleJumpToPage(idx)}
                      style={{
                        backgroundColor: isActive ? undefined : currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: isActive ? undefined : currentTheme.text,
                      }}
                      className="reader-toc-item block w-full text-left p-3.5 border-2 cursor-pointer transition-all"
                    >
                      <span className="flex gap-2 items-center justify-between text-xs mb-1.5">
                        <span className="reader-page-tag font-extrabold uppercase tracking-wide whitespace-nowrap">
                          PAGE {idx + 1}
                        </span>
                        <span
                          style={{ color: isActive ? "inherit" : currentTheme.muted }}
                          className="text-[11px] font-semibold truncate"
                        >
                          {p.title || `Scene ${idx + 1}`}
                        </span>
                      </span>
                      <span
                        style={{ color: isActive ? "inherit" : currentTheme.muted }}
                        className="text-xs line-clamp-2 font-normal leading-relaxed"
                      >
                        {previewSnippet || "..."}
                      </span>
                    </button>
                  )
                })}
              </div>
          </div>
        </ModalPanel>
      )}

      {/* Main Reading Canvas - Clean natural scroll container with zero wheel hijacking */}
      <div
        role="region"
        aria-label="Story text"
        tabIndex={0}
        ref={contentScrollRef}
        data-lenis-prevent="true"
        style={{
          overscrollBehavior: "contain",
          WebkitOverflowScrolling: "touch",
        }}
        className="flex-1 overflow-y-auto relative px-4 sm:px-6 md:px-8 py-8 md:py-16 flex flex-col items-center select-text"
      >
        <div className="w-full max-w-2xl lg:max-w-3xl space-y-10">
          
          {/* MODE 1: SCROLL MODE (Continuous Reading View - Natural, Fluid, Highly Legible) */}
          {readingMode === "scroll" && (
            <div className="space-y-16">
              {/* Novella Hero Heading */}
              <div 
                style={{ borderColor: currentTheme.border }}
                className="reader-hero border-b-2 border-dashed pb-10 space-y-4"
              >
                <span className="reader-kicker-pill inline-block font-sans text-xs tracking-wider uppercase font-extrabold">
                  പൂർണ്ണ നോവൽ // {story.category}
                </span>
                <h1 lang="ml"
                  style={{ color: currentTheme.titleText }}
                  className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight"
                >
                  {story.title}
                </h1>
                {story.englishTitle && (
                  <p
                    style={{ color: currentTheme.muted }}
                    className="font-sans text-base sm:text-lg uppercase tracking-wider font-bold"
                  >
                    {story.englishTitle}
                  </p>
                )}
                <div 
                  style={{ color: currentTheme.muted }}
                  className="font-sans font-bold text-xs pt-2 flex items-center justify-center gap-3"
                >
                  <span>എഴുതിയത്: {story.author}</span>
                  <span>•</span>
                  <span>{story.readTime}</span>
                  <span>•</span>
                  <span>{totalPages} PAGES</span>
                </div>
              </div>

              {/* Story Cinematic Artwork */}
              {story.coverImage && (
                <div 
                  style={{ borderColor: currentTheme.border }}
                  className="reader-cover reader-media-card w-full border-2 overflow-hidden space-y-0"
                >
                  <div className="relative w-full aspect-video">
                    <Image
                      src={story.coverImage}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 800px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div 
                    style={{ 
                      backgroundColor: currentTheme.cardBg,
                      borderColor: currentTheme.border, 
                      color: currentTheme.muted 
                    }}
                    className="px-4 py-2.5 text-[11px] font-sans font-extrabold uppercase tracking-wider border-t-2 border-dashed flex items-center justify-between"
                  >
                    <span>കഥാ ചിത്രം // Story Artwork</span>
                    <span>{story.englishTitle || "Cover"}</span>
                  </div>
                </div>
              )}

              {/* All Pages Rendered Sequentially without interruptions */}
              {pages.map((p, idx) => (
                <article
                  key={idx}
                  id={`story-page-${idx + 1}`}
                  data-page-index={idx}
                  style={{ borderColor: currentTheme.border }}
                  className="story-page-section space-y-6 border-b-2 border-dashed pb-14 scroll-mt-24"
                >
                  <div 
                    style={{ borderColor: currentTheme.border }}
                    className="reader-page-divider flex items-center justify-between font-sans text-xs uppercase tracking-wider border-b-2 border-dashed pb-3"
                  >
                    <span className="reader-page-tag font-extrabold">
                      PAGE {idx + 1} OF {totalPages}
                    </span>
                    <span
                      style={{ color: currentTheme.muted }}
                      className="text-xs font-bold"
                    >
                      {p.title || `Chapter ${idx + 1}`}
                    </span>
                  </div>

                  {p.highlightQuote && (
                    <div 
                      style={{
                        backgroundColor: currentTheme.highlightBg,
                        borderLeftColor: currentTheme.highlightBorder,
                        borderColor: currentTheme.border,
                        color: currentTheme.highlightText,
                        fontFamily: activeFontFamily,
                      }}
                      className={`reader-quote border-2 border-l-4 p-4 md:p-5 my-5 text-sm md:text-base italic leading-relaxed ${
                        fontFamily === "serif" ? "story-font-serif" : "story-font-sans"
                      }`}
                    >
                      &ldquo;{p.highlightQuote}&rdquo;
                    </div>
                  )}

                  {/* Chapter Scene Artwork */}
                  {p.image && (
                    <div 
                      style={{ borderColor: currentTheme.border }}
                      className="reader-media-card w-full border-2 overflow-hidden my-8 space-y-0"
                    >
                      <div className="relative w-full aspect-video">
                        <Image
                          src={p.image}
                          alt={p.title || `Scene illustration`}
                          fill
                          sizes="(max-width: 768px) 100vw, 800px"
                          className="object-cover"
                        />
                      </div>
                      {p.imageCaption && (
                        <div 
                          style={{ 
                            backgroundColor: currentTheme.cardBg,
                            borderColor: currentTheme.border, 
                            color: currentTheme.muted 
                          }}
                          className="px-4 py-2.5 text-[11px] font-sans font-extrabold uppercase tracking-wider border-t-2 border-dashed flex items-center justify-between"
                        >
                          <span>രംഗം // Scene Artwork</span>
                          <span>{p.imageCaption}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    style={{
                      color: currentTheme.text,
                      fontSize: `${fontSize}px`,
                      lineHeight: lineHeight === "normal" ? 1.75 : lineHeight === "relaxed" ? 2.0 : 2.3,
                      fontFamily: activeFontFamily,
                    }}
                    className={`space-y-6 whitespace-pre-line leading-relaxed ${
                      fontFamily === "serif" ? "story-font-serif" : "story-font-sans"
                    }`}
                  >
                    {p.content}
                  </div>
                </article>
              ))}

              {/* Story Conclusion Card */}
              <div 
                style={{
                  backgroundColor: currentTheme.cardBg,
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                }}
                className="reader-end-card border-2 p-8 sm:p-10 text-center space-y-4 font-sans text-xs"
              >
                <div className="reader-kicker-pill inline-block font-extrabold uppercase tracking-[0.2em] text-xs">
                  ശുഭം // The End
                </div>
                <h2
                  style={{ color: currentTheme.titleText }}
                  className="reader-panel-title font-display text-2xl sm:text-3xl font-bold"
                >
                  {story.title}
                </h2>
                <p
                  style={{ color: currentTheme.muted }}
                  className="font-sans text-sm sm:text-base max-w-md mx-auto"
                >
                  കഥ വായിച്ചതിന് നന്ദി. കൂടുതൽ കഥകൾക്കായി ആർക്കൈവ് സന്ദർശിക്കുക.
                </p>
                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="reader-cta-btn px-7 py-3 font-extrabold text-xs uppercase tracking-wider transition-all"
                  >
                    Back to Stories Shelf
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODE 2: BOOK MODE (Single Page View with Footer Navigation) */}
          {readingMode === "book" && (
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPageIndex}
                initial={reduced ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
                className="space-y-8"
              >
                {/* Page Header */}
                <div 
                  style={{ borderColor: currentTheme.border }}
                  className="reader-book-header text-center space-y-2.5 border-b-2 border-dashed pb-6"
                >
                  <div 
                    style={{ color: currentTheme.muted }}
                    className="font-sans font-extrabold text-[11px] tracking-wider uppercase flex items-center justify-center gap-2"
                  >
                    <span>{story.englishTitle || "STORY"}</span>
                    <span aria-hidden="true">·</span>
                    <span className="reader-page-tag font-extrabold">
                      PAGE {currentPageIndex + 1} OF {totalPages}
                    </span>
                  </div>

                  {currentPage.title && (
                    <h2
                      style={{ color: currentTheme.titleText }}
                      className="reader-panel-title font-display text-2xl sm:text-3xl font-bold tracking-tight"
                    >
                      {currentPage.title}
                    </h2>
                  )}
                </div>

                {/* Story Cover Artwork on Opening Page */}
                {currentPageIndex === 0 && story.coverImage && (
                  <div 
                    style={{ borderColor: currentTheme.border }}
                    className="reader-cover reader-media-card w-full border-2 overflow-hidden my-6"
                  >
                    <div className="relative w-full aspect-video">
                      <Image
                        src={story.coverImage}
                        alt={story.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>
                )}

                {/* Highlight Pull-Quote (if present) */}
                {currentPage.highlightQuote && (
                  <motion.div
                    initial={reduced ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                      backgroundColor: currentTheme.highlightBg,
                      borderLeftColor: currentTheme.highlightBorder,
                      borderColor: currentTheme.border,
                      color: currentTheme.highlightText,
                      fontFamily: activeFontFamily,
                    }}
                    className={`reader-quote border-2 border-l-4 p-4 md:p-5 my-6 text-sm md:text-base italic leading-relaxed ${
                      fontFamily === "serif" ? "story-font-serif" : "story-font-sans"
                    }`}
                  >
                    &ldquo;{currentPage.highlightQuote}&rdquo;
                  </motion.div>
                )}

                {/* Chapter Scene Artwork for Current Page */}
                {currentPage.image && (
                  <div 
                    style={{ borderColor: currentTheme.border }}
                    className="reader-media-card w-full border-2 overflow-hidden my-6 space-y-0"
                  >
                    <div className="relative w-full aspect-video">
                      <Image
                        src={currentPage.image}
                        alt={currentPage.title || "Scene illustration"}
                        fill
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="object-cover"
                      />
                    </div>
                    {currentPage.imageCaption && (
                      <div 
                        style={{ 
                          backgroundColor: currentTheme.cardBg,
                          borderColor: currentTheme.border, 
                          color: currentTheme.muted 
                        }}
                        className="px-4 py-2.5 text-[11px] font-sans font-extrabold uppercase tracking-wider border-t-2 border-dashed flex items-center justify-between"
                      >
                        <span>രംഗം // Scene Artwork</span>
                        <span>{currentPage.imageCaption}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Page Paragraphs Content */}
                <div
                  style={{
                    color: currentTheme.text,
                    fontSize: `${fontSize}px`,
                    lineHeight: lineHeight === "normal" ? 1.75 : lineHeight === "relaxed" ? 2.0 : 2.3,
                    fontFamily: activeFontFamily,
                  }}
                  className={`space-y-6 tracking-normal whitespace-pre-line ${
                    fontFamily === "serif" ? "story-font-serif" : "story-font-sans"
                  }`}
                >
                  {currentPage.content}
                </div>

                {/* Bottom Page Break Marker */}
                <div 
                  style={{ color: currentTheme.muted }}
                  className="pt-10 pb-4 text-center font-mono text-xs tracking-[0.3em] flex items-center justify-center gap-3"
                >
                  <div style={{ backgroundColor: currentTheme.border }} className="w-12 h-[1px]" />
                  <span style={{ color: currentTheme.titleText }} className="font-bold">{currentPageIndex + 1}</span>
                  <div style={{ backgroundColor: currentTheme.border }} className="w-12 h-[1px]" />
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {(readingMode === "scroll" || currentPageIndex === totalPages - 1) && <Landscape scene="camp" />}
        </div>
      </div>

      <PortfolioScrollbar scrollRef={contentScrollRef} />

      {/* Bottom Footer Page Turn Bar (in Book Mode) */}
      {readingMode === "book" && (
        <footer
          style={{
            backgroundColor: currentTheme.cardBg,
            borderColor: currentTheme.border,
          }}
          className="reader-footer h-[72px] px-4 md:px-8 border-t-2 flex items-center justify-between shrink-0 select-none z-30"
        >
          {/* Previous Page Button */}
          <button
            aria-label="Previous page"
            onClick={goToPrevPage}
            disabled={currentPageIndex === 0}
            style={{
              backgroundColor: currentTheme.btnBg,
              color: currentTheme.btnText,
              borderColor: currentTheme.border,
            }}
            className="reader-pill-btn flex items-center gap-1.5 px-4 py-2 border-2 font-sans text-xs uppercase font-extrabold tracking-wide transition-all disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Interactive Page Jumper / Slider */}
          <div className="flex items-center gap-2.5 sm:gap-3 font-sans text-xs font-extrabold">
            <span
              style={{ color: currentTheme.titleText }}
            >
              PAGE {currentPageIndex + 1}
            </span>
            <input
              type="range"
              aria-label="Story page"
              aria-valuetext={`Page ${currentPageIndex + 1} of ${totalPages}`}
              min={0}
              max={totalPages - 1}
              value={currentPageIndex}
              onChange={(e) => {
                setCurrentPageIndex(Number(e.target.value))
                if (contentScrollRef.current) {
                  contentScrollRef.current.scrollTop = 0
                }
              }}
              className="reader-slider w-20 sm:w-44 cursor-pointer"
            />
            <span style={{ color: currentTheme.muted }}>
              / {totalPages}
            </span>
          </div>

          {/* Next Page Button */}
          <button
            aria-label="Next page"
            onClick={goToNextPage}
            disabled={currentPageIndex === totalPages - 1}
            style={{
              borderColor: currentTheme.border,
            }}
            className="reader-cta-btn flex items-center gap-1.5 px-4 py-2 border-2 font-sans text-xs uppercase font-extrabold tracking-wide transition-all disabled:opacity-35 disabled:pointer-events-none"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>
      )}
    </motion.div>
  )
}
