"use client"

export function scrollToElement(targetId: string) {
  const target = document.getElementById(targetId)
  if (!target) return false
  target.focus({ preventScroll: true })

  // A focus change or native scroll can happen before Lenis sees its next frame.
  // Use the same live document coordinate for chapter links and native scrolling.
  scrollToPosition(target.getBoundingClientRect().top + window.scrollY - 100)
  return true
}

export function scrollToPosition(top: number, immediate = window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  if (window.lenis) {
    try {
      // A route change or disclosure may have just changed the page height.
      window.lenis.resize()
      window.lenis.scrollTo(top, { immediate })
      return
    } catch (error) {
      console.warn("Using native scrolling", error)
    }
  }
  window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" })
}

export function scrollToTop() {
  try {
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        duration: 0.65,
        easing: (t: number) => 1 - Math.pow(1 - t, 4)
      })
    } else {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
    }
  } catch (error) {
    console.warn("Error in scrollToTop, using fallback", error)
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
  }
}

export function getCurrentScrollProgress(): number {
  try {
    if (window.lenis) {
      return window.lenis.progress
    } else {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const scrollHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      return Math.min(scrollTop / scrollHeight, 1)
    }
  } catch (error) {
    console.warn('Error getting scroll progress, falling back to window scroll', error)
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const scrollHeight = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    )
    return Math.min(scrollTop / scrollHeight, 1)
  }
}

export function resetScrollPosition() {
  try {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  } catch (error) {
    console.warn("Error resetting scroll position", error)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
}
