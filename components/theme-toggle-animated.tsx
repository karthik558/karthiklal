"use client"

import { useTheme } from "next-themes"
import { useContext, useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { ThemeTransition } from "@/components/theme-provider"
import { playProfileThemeToggleSound } from "@/lib/sound-fx"

const subscribeToClient = () => () => undefined

export function ThemeToggleAnimated() {
  const { resolvedTheme } = useTheme()
  const switchTheme = useContext(ThemeTransition)
  const mounted = useSyncExternalStore(subscribeToClient, () => true, () => false)
  const dark = mounted && resolvedTheme === "dark"

  return (
    <button
      type="button"
      className="sky-toggle"
      role="switch"
      aria-label="Dark mode"
      aria-checked={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => {
        playProfileThemeToggleSound()
        switchTheme(dark ? "light" : "dark")
      }}
    >
      <span aria-hidden="true">{dark ? <Moon fill="currentColor" /> : <Sun fill="#ffcf34" />}</span>
    </button>
  )
}
