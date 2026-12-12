"use client"

export function scrollToElement(targetId: string) {
  try {
    const targetElement = document.getElementById(targetId)

    if (!targetElement) {
      console.warn(`Element with id "${targetId}" not found`)
      return false
    }

    if (window.lenis) {
      window.lenis.scrollTo(targetElement, { offset: -100 })
      return true
    } else {
      const yOffset = -100
      const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
      return true
    }
  } catch (error) {
    console.warn("Error in scrollToElement, using fallback", error)
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      const yOffset = -100
      const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
      return true
    }
    return false
  }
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
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  } catch (error) {
    console.warn("Error resetting scroll position", error)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
}
