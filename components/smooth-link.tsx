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
  "aria-label"?: string
  "aria-current"?: React.AriaAttributes["aria-current"]
}

export default function SmoothLink({ href, children, onClick, ...props }: SmoothLinkProps) {
  const pathname = usePathname()
  const chapter = href.startsWith("/#")
  const handleClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    onClick?.()
    if (chapter && pathname === "/") {
      // A bare fragment navigation loses the App Router history entry when
      // returning from a subpage. pushState keeps it and preserves the query.
      const id = href.slice(2)
      if (!document.getElementById(id)) return
      e.preventDefault()
      const hash = href.slice(1)
      if (window.location.hash !== hash) window.history.pushState(null, "", hash)
      scrollToElement(id)
    } else if (href === pathname) {
      e.preventDefault()
      if (window.location.hash) window.history.pushState(null, "", pathname + window.location.search)
      scrollToTop()
    }
  }

  if (chapter && pathname === "/") {
    return <a href={href.slice(1)} {...props} onClick={handleClick}>{children}</a>
  }

  return (
    <Link href={href} scroll={!chapter} {...props} onClick={handleClick}>
      {children}
    </Link>
  )
}
