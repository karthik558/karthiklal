"use client"

import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useLayoutEffect } from "react"
import { flushSync } from "react-dom"
import { scrollToPosition } from "@/lib/scroll-utils"
import { playClickSound } from "@/lib/sound-fx"

const rays = (
  <svg className="collection-rays" aria-hidden="true" viewBox="0 0 32 44" fill="currentColor">
    <path d="M7 5 10 0 30 16ZM0 20 27 22 1 26ZM6 39 30 28 10 44Z" />
  </svg>
)

type ToggleProps = {
  expanded: boolean
  controls: string
  onExpand: (expanded: boolean) => void
}

type CollectionActionProps = ToggleProps | {
  href: string
  onNavigate?: () => void
}

function toggleCollection(button: HTMLButtonElement, { expanded, controls, onExpand }: ToggleProps) {
  const grid = document.getElementById(controls)
  if (!grid) return
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const animations = grid.getAnimations()
  if (animations.some(animation => animation.id === "fold")) return
  animations.find(animation => animation.id === "settle")?.cancel()
  playClickSound()

  if (expanded) {
    // Fold the last cards away, then swap in the preview at the same screen position.
    // Scrolling through all the removed rows would move the page by several screens.
    const collapse = () => {
      const top = button.getBoundingClientRect().top
      flushSync(() => onExpand(false))
      const destination = window.scrollY + button.getBoundingClientRect().top - top
      scrollToPosition(destination, true)
      if (!reduced) grid.animate([
        { opacity: 0, translate: "0 -24px", scale: ".97" },
        { opacity: 1, translate: "0 0", scale: "1" },
      ], { id: "settle", duration: 350, easing: "cubic-bezier(.2,.85,.3,1.16)" })
    }
    if (reduced) return collapse()
    animations.find(animation => animation.id === "unfold")?.pause()
    const fold = grid.animate([
      { opacity: 1, translate: "0 0", scale: "1" },
      { opacity: 0, translate: "0 24px", scale: ".96" },
    ], { id: "fold", duration: 180, easing: "ease-in", fill: "forwards" })
    fold.onfinish = collapse
    return
  }

  const count = grid.childElementCount
  const before = grid.getBoundingClientRect()
  flushSync(() => onExpand(true))
  const first = grid.children[count] as HTMLElement
  if (!first) return
  const after = grid.getBoundingClientRect()
  // A sticky review can be tucked under the preceding card. Use its natural row.
  const top = getComputedStyle(first).position === "sticky"
    ? after.top + before.height + parseFloat(getComputedStyle(grid).rowGap)
    : first.getBoundingClientRect().top
  const inset = Math.max(100, (window.innerHeight - first.offsetHeight) / 2)
  const destination = window.scrollY + top - inset
  first.tabIndex = -1
  first.focus({ preventScroll: true })
  if (!reduced && after.height > before.height) {
    // Give the first screen the same reveal time even for very long lists.
    const frames: Keyframe[] = [
      { height: `${before.height}px`, overflow: "clip", easing: "cubic-bezier(.22,.74,.4,1)" },
    ]
    const screen = before.height + window.innerHeight
    if (screen < after.height) frames.push({ height: `${screen}px`, overflow: "clip", offset: .75, easing: "ease-in" })
    frames.push({ height: `${after.height}px`, overflow: "clip" })
    grid.animate(frames, { id: "unfold", duration: 540 })
  }
  scrollToPosition(destination, reduced)
}

export default function CollectionAction(props: CollectionActionProps & { children: string }) {
  const expandedGrid = "controls" in props && props.expanded ? props.controls : null
  useLayoutEffect(() => {
    if (!expandedGrid) return
    const grid = document.getElementById(expandedGrid)
    // A filter change can also close the collection during either animation.
    return () => {
      grid?.getAnimations().forEach(animation => {
        if (animation.id === "unfold" || animation.id === "fold") animation.cancel()
      })
    }
  }, [expandedGrid])

  const Arrow = "href" in props ? ArrowRight : ArrowDown
  const label = <>{props.children}<Arrow aria-hidden="true" size={32} strokeWidth={2.8} /></>
  return (
    <div className="collection-action">
      {rays}
      {"href" in props ? (
        <Link className="collection-button" href={props.href} onNavigate={props.onNavigate}>{label}</Link>
      ) : (
        <button
          className="collection-button"
          type="button"
          aria-expanded={props.expanded}
          aria-controls={props.controls}
          onClick={event => toggleCollection(event.currentTarget, props)}
        >
          {label}
        </button>
      )}
      {rays}
    </div>
  )
}
