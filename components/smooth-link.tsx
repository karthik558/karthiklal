"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { scrollToElement, scrollToTop } from "@/lib/scroll-utils"

interface SmoothLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
  "aria-current"?: React.AriaAttributes["aria-current"]
}

export default function SmoothLink({ href, children, className, onClick, "aria-current": ariaCurrent }: SmoothLinkProps) {
  const pathname = usePathname()
  
  const handleClick = (e: React.MouseEvent) => {
    // Always call onClick callback first (for closing mobile menu, etc.)
    if (onClick) onClick()

    // If clicking on a link to the exact same pathname (e.g., Home on Home page, Blog on Blog page)
    // we should just scroll to top smoothly and prevent default Next.js navigation
    if (href === pathname || href === "#main-content") {
      e.preventDefault()
      if (href === "#main-content") document.getElementById("main-content")?.focus({ preventScroll: true })
      scrollToTop()
      return
    }

    // Check if it's an anchor link to home page sections
    if (href.startsWith('/#')) {
      const targetId = href.substring(2) // Remove /#
      
      if (pathname === '/') {
        // Same page - prevent default and scroll smoothly
        e.preventDefault()
        scrollToElement(targetId)
      } else {
        // Cross-page navigation - let Next.js handle it with hash
        // Disable scroll restoration temporarily to prevent auto-scroll to top
        if (typeof window !== 'undefined') {
          // Store the intended scroll target
          sessionStorage.setItem('pendingScrollTarget', targetId)
        }
        
        // Next.js Link will handle this automatically
      }
    } else if (href.startsWith('#')) {
      // Same page anchor link without the leading slash
      if (pathname === '/') {
        e.preventDefault()
        const targetId = href.substring(1) // Remove #
        scrollToElement(targetId)
      } else {
        // Convert to full path for cross-page navigation
        e.preventDefault()
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('pendingScrollTarget', href.substring(1))
        }
        window.location.href = `/${href}`
      }
    }
  }

  return (
    <Link href={href} className={className} onClick={handleClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  )
}
