"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import PortfolioScrollbar from "@/components/portfolio-scrollbar"
import Preloader from "@/components/preloader"
import ContentWrapper from "@/components/content-wrapper"
import NavBar from "@/components/nav-bar"
import Footer from "@/components/footer"
import ClientEnhancements from "@/components/client-enhancements"
import { Analytics } from "@/components/analytics"
import { scrollToElement } from "@/lib/scroll-utils"
import { HomeSection } from "@/components/smooth-link"
import NetworkStatus from "@/components/network-status"

interface AppWrapperProps {
  children: React.ReactNode
}

export default function AppWrapper({ children }: AppWrapperProps) {
  const [showPreloader, setShowPreloader] = useState(true)
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin') ?? false
  const handlePreloaderComplete = useCallback(() => setShowPreloader(false), [])

  const pendingSection = useRef<string | null>(null)
  useEffect(() => {
    if (pathname !== "/") {
      pendingSection.current = null
      return
    }
    const target = pendingSection.current || window.location.hash.slice(1)
    if (!target) return

    // Sections may arrive after the route. Stop listening on arrival or navigation.
    const observer = new MutationObserver(reveal)
    function reveal() {
      if (!scrollToElement(target)) return
      pendingSection.current = null
      observer.disconnect()
    }
    const frame = requestAnimationFrame(() => {
      const main = document.getElementById("main-content")
      if (main) observer.observe(main, { childList: true, subtree: true })
      reveal()
    })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [pathname])

  return (
    <HomeSection.Provider value={pendingSection}>
      <div className="paper-noise-canvas" aria-hidden="true" />
      {!isAdmin && (
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100000000] -translate-y-24 border-2 border-foreground bg-background px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-foreground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
      )}
      {showPreloader && !isAdmin && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}
      {isAdmin ? (
        children
      ) : (
        <ContentWrapper>
          <NavBar />
          {!pathname.startsWith("/stories/") && <PortfolioScrollbar key={pathname} home={pathname === "/"} />}
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </ContentWrapper>
      )}

      {!isAdmin && <ClientEnhancements />}
      {!isAdmin && <NetworkStatus />}
      <Analytics />
    </HomeSection.Provider>
  )
}
