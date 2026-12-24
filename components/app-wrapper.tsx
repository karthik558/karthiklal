"use client"

import { useCallback, useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import PortfolioScrollbar from "@/components/portfolio-scrollbar"
import Preloader from "@/components/preloader"
import ContentWrapper from "@/components/content-wrapper"
import NavBar from "@/components/nav-bar"
import Footer from "@/components/footer"
import ClientEnhancements from "@/components/client-enhancements"
import { Analytics } from "@/components/analytics"
import { scrollToElement } from "@/lib/scroll-utils"
import NetworkStatus from "@/components/network-status"

interface AppWrapperProps {
  children: React.ReactNode
}

export default function AppWrapper({ children }: AppWrapperProps) {
  const [showPreloader, setShowPreloader] = useState(true)
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin') ?? false
  const handlePreloaderComplete = useCallback(() => setShowPreloader(false), [])

  useEffect(() => {
    if (pathname !== "/") return
    // Restore chapter focus on direct visits, route changes and Back/Forward.
    // A streamed chapter may not exist yet when the route first commits.
    const observer = new MutationObserver(reveal)
    function reveal() {
      const id = window.location.hash.slice(1)
      if (!id || id === "main-content" || scrollToElement(id)) observer.disconnect()
    }
    let frame = requestAnimationFrame(() => {
      const main = document.getElementById("main-content")
      if (main) observer.observe(main, { childList: true, subtree: true })
      reveal()
    })
    function restore() {
      if (window.location.pathname !== "/") return
      // WebKit can restore the old scroll position after dispatching hashchange.
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (window.location.hash) reveal()
        else document.getElementById("main-content")?.focus({ preventScroll: true })
      })
    }
    window.addEventListener("hashchange", restore)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("hashchange", restore)
    }
  }, [pathname])

  return (
    <>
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
          <NavBar ready={!showPreloader} />
          {!pathname.startsWith("/stories/") && <PortfolioScrollbar key={pathname} home={pathname === "/"} />}
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
        </ContentWrapper>
      )}

      {!isAdmin && <ClientEnhancements />}
      {!isAdmin && <NetworkStatus />}
      <Analytics />
    </>
  )
}
