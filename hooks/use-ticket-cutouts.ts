import { useEffect } from "react"

function circle(x: number, y: number, radius: number) {
  const arc = `a${radius} ${radius} 0 1 0`
  return `M${x - radius} ${y} ${arc} ${2 * radius} 0 ${arc} ${-2 * radius} 0Z`
}

function cutTicket(card: HTMLElement, divider: HTMLElement) {
  const vertical = getComputedStyle(divider).writingMode === "vertical-lr"
  // Layout offsets stay local even when a sticky cover scales or a card tilts.
  let seam = 1 // centre of the 2px dashed border
  let node = divider
  while (node !== card) {
    const parent = node.offsetParent
    if (!(parent instanceof HTMLElement)) return
    seam += vertical ? node.offsetLeft + parent.clientLeft : node.offsetTop + parent.clientTop
    node = parent
  }

  const radius = card.matches(".chapter-card") ? Math.min(10, Math.max(6, innerWidth * 0.008))
    : card.matches(".legal-note") ? 8 : 10
  const width = card.offsetWidth
  const height = card.offsetHeight
  const holes = vertical
    ? circle(seam, 0, radius) + circle(seam, height, radius)
    : circle(0, seam, radius) + circle(width, seam, radius)

  // Subtract only the two holes. Leave space for raised artwork, shadows and focus rings.
  card.style.clipPath = `path(evenodd, "M-100 -100H${width + 100}V${height + 100}H-100Z${holes}")`
}

function isReactHydrated(element: HTMLElement) {
  return Object.keys(element).some(
    key => key.startsWith("__reactFiber$") || key.startsWith("__reactProps$")
  )
}

export function useTicketCutouts() {
  useEffect(() => {
    const main = document.getElementById("main-content")
    if (!main) return

    const tickets = new Map<HTMLElement, () => void>()
    const pending = new Set<HTMLElement>()
    let retryFrame = 0
    let retries = 0

    function register(divider: HTMLElement) {
      if (tickets.has(divider)) return
      const card = divider.closest<HTMLElement>(".service-card, .contact-channels") ?? divider.parentElement
      if (!card) return
      // Wait until React hydrates Suspense / next/dynamic boundaries before mutating class/style.
      if (!isReactHydrated(card) || !isReactHydrated(divider)) {
        pending.add(divider)
        schedulePending()
        return
      }
      pending.delete(divider)
      card.classList.add("ticket-cutout")
      const size = new ResizeObserver(() => cutTicket(card, divider))
      size.observe(card, { box: "border-box" })
      size.observe(divider, { box: "border-box" })
      tickets.set(divider, () => {
        size.disconnect()
        card.classList.remove("ticket-cutout")
        card.style.removeProperty("clip-path")
      })
    }

    function schedulePending() {
      if (retryFrame || pending.size === 0 || retries >= 180) return
      retryFrame = requestAnimationFrame(() => {
        retryFrame = 0
        retries += 1
        for (const divider of Array.from(pending)) {
          if (!divider.isConnected) {
            pending.delete(divider)
            continue
          }
          register(divider)
        }
        if (pending.size > 0 && retries < 180) schedulePending()
      })
    }

    // Streamed sections, filters and expanded lists can add and remove tickets.
    function scan(element: Element) {
      if (element instanceof HTMLElement && element.matches(".ticket-divider")) register(element)
      element.querySelectorAll<HTMLElement>(".ticket-divider").forEach(register)
    }
    scan(main)
    const content = new MutationObserver(records => {
      for (const [divider, dispose] of tickets) {
        if (!divider.isConnected) {
          dispose()
          tickets.delete(divider)
        }
      }
      for (const record of records) {
        record.addedNodes.forEach(node => { if (node instanceof Element) scan(node) })
      }
    })
    content.observe(main, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(retryFrame)
      pending.clear()
      content.disconnect()
      tickets.forEach(dispose => dispose())
    }
  }, [])
}
