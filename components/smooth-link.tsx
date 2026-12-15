"use client"

import React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { scrollToElement, scrollToTop } from "@/lib/scroll-utils"

// Keep section intent out of the router's cached URL for the home page.
export const HomeSection = React.createContext<React.RefObject<string | null> | null>(null)

interface SmoothLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
  "aria-current"?: React.AriaAttributes["aria-current"]
}

export default function SmoothLink({ href, children, className, onClick, "aria-current": ariaCurrent }: SmoothLinkProps) {
  const pathname = usePathname()
  const router = useRouter()
  const sectionRef = React.useContext(HomeSection)
  
  const handleClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    onClick?.()
    if (sectionRef) sectionRef.current = null

    if (href === pathname || href === "#main-content") {
      e.preventDefault()
      if (href === "#main-content") document.getElementById("main-content")?.focus({ preventScroll: true })
      scrollToTop()
      return
    }

    if (!href.startsWith("/#")) return
    const id = href.slice(2)
    if (pathname === "/") {
      e.preventDefault()
      scrollToElement(id)
    } else if (sectionRef) {
      e.preventDefault()
      sectionRef.current = id
      router.push("/")
    }
  }

  return (
    <Link href={href} className={className} onClick={handleClick} aria-current={ariaCurrent}>
      {children}
    </Link>
  )
}
