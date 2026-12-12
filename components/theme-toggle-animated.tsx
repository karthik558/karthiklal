"use client"

import { useTheme } from "next-themes"
import { ThemeBloom } from "@/components/theme-provider"
import { useContext, useSyncExternalStore } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Moon, Sun } from "lucide-react"
import { playProfileThemeToggleSound } from "@/lib/sound-fx"

import { cn } from "@/lib/utils"

const subscribeToClient = () => () => undefined

interface ThemeToggleAnimatedProps {
  size?: "default" | "sm"
  className?: string
}

export function ThemeToggleAnimated({ size = "default", className }: ThemeToggleAnimatedProps = {}) {
  const { resolvedTheme } = useTheme()
  const bloom = useContext(ThemeBloom)
  const mounted = useSyncExternalStore(subscribeToClient, () => true, () => false)
  const prefersReducedMotion = useReducedMotion()

  const isSm = size === "sm"

  if (!mounted) {
    return (
      <div
        className={cn(
          isSm ? "h-[30px] w-[58px] border border-border bg-card" : "h-11 w-[84px] border border-border bg-card",
          className
        )}
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === "dark"

  const changeTheme = (nextTheme: "light" | "dark") => {
    if ((nextTheme === "dark") === isDark) return
    playProfileThemeToggleSound()
    bloom(nextTheme)
  }

  return (
    <div
      className={cn(
        "relative flex items-center overflow-hidden transition-colors select-none",
        isSm ? "h-[30px] w-[58px] shrink-0 border border-border bg-card p-px" : "h-11 w-[84px] shrink-0 border border-border bg-card p-px",
        className
      )}
      role="group"
      aria-label="Color theme"
    >
      <motion.div
        className={cn(
          "absolute left-px top-px z-0 bg-foreground",
          isSm ? "h-[28px] w-[28px] shrink-0" : "h-10 w-10 shrink-0"
        )}
        initial={false}
        animate={{ x: isDark ? (isSm ? 28 : 40) : 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
      />

      <button
        type="button"
        onClick={() => changeTheme("light")}
        aria-label="Light mode"
        aria-pressed={!isDark}
        className={cn(
          "relative z-10 grid place-items-center transition-colors cursor-pointer",
          isSm ? "h-[28px] w-[28px] shrink-0" : "h-10 w-10 shrink-0",
          !isDark ? "text-background" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <motion.span
          initial={false}
          animate={{ rotate: isDark ? -55 : 0, scale: isDark ? 0.78 : 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <Sun className={isSm ? "h-3 w-3" : "h-4 w-4"} />
        </motion.span>
      </button>

      <button
        type="button"
        onClick={() => changeTheme("dark")}
        aria-label="Dark mode"
        aria-pressed={isDark}
        className={cn(
          "relative z-10 grid place-items-center transition-colors cursor-pointer",
          isSm ? "h-[28px] w-[28px] shrink-0" : "h-10 w-10 shrink-0",
          isDark ? "text-background" : "text-muted-foreground hover:text-foreground"
        )}
      >
        <motion.span
          initial={false}
          animate={{ rotate: isDark ? 0 : 55, scale: isDark ? 1 : 0.78 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <Moon className={isSm ? "h-3 w-3" : "h-4 w-4"} />
        </motion.span>
      </button>
    </div>
  )
}
