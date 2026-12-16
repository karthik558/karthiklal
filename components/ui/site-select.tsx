"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { Check, ChevronDown } from "lucide-react"

interface SiteSelectProps {
  id?: string
  label: string
  placeholder?: string
  required?: boolean
  invalid?: boolean
  describedBy?: string
  value: string
  options: { value: string; label: string }[]
  onChange: (value: string) => void
}

export default function SiteSelect({ id: inputId, label, placeholder, required, invalid, describedBy, value, options, onChange }: SiteSelectProps) {
  const generatedId = useId()
  const id = inputId ?? generatedId
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [keyboardNavigation, setKeyboardNavigation] = useState(true)
  const selected = options.findIndex(option => option.value === value)
  const selectedIndex = Math.max(0, selected)

  // Keep the list above sticky cards and the plane, including near the bottom of a phone.
  useLayoutEffect(() => {
    const button = trigger.current
    const list = menu.current
    if (!open || !button || !list) return
    list.showPopover?.()
    const place = () => {
      const rect = button.getBoundingClientRect()
      const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      if (!rect.width || rect.bottom < header || rect.top > window.innerHeight) {
        setOpen(false)
        return
      }
      list.style.width = `${rect.width}px`
      list.style.left = `${rect.left}px`
      const above = rect.top - header - 18
      const below = window.innerHeight - rect.bottom - 18
      const up = below < Math.min(list.scrollHeight + 4, 340) && above > below
      list.style.maxHeight = `${Math.min(340, up ? above : below)}px`
      list.style.top = `${up ? rect.top - list.offsetHeight - 8 : rect.bottom + 8}px`
    }
    place()
    window.addEventListener("resize", place)
    window.addEventListener("scroll", place, { passive: true })
    return () => {
      window.removeEventListener("resize", place)
      window.removeEventListener("scroll", place)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  useEffect(() => {
    if (!open || !keyboardNavigation) return
    const list = menu.current
    const option = document.getElementById(`${id}-${active}`)
    if (!list || !option) return
    // Scroll only this menu; never move the page or follow pointer hover.
    const top = option.offsetTop
    const bottom = top + option.offsetHeight
    if (top < list.scrollTop) list.scrollTop = top
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight
  }, [active, id, open, keyboardNavigation])

  const choose = (index: number) => {
    onChange(options[index].value)
    setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  return (
    <div ref={root} className="site-select">
      <button
        id={id}
        ref={trigger}
        type="button"
        role="combobox"
        aria-label={label}
        aria-required={required}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        className="select-trigger"
        onClick={() => { setKeyboardNavigation(true); setActive(selectedIndex); setOpen(current => !current) }}
        onBlur={event => { if (!root.current?.contains(event.relatedTarget)) setOpen(false) }}
        onKeyDown={event => {
          setKeyboardNavigation(true)
          if (event.key === "Escape" || event.key === "Tab") { setOpen(false); return }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault()
            const direction = event.key === "ArrowDown" ? 1 : -1
            if (!open) { setActive(selectedIndex); setOpen(true) }
            else setActive(current => (current + direction + options.length) % options.length)
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault(); setOpen(true); setActive(event.key === "Home" ? 0 : options.length - 1)
          } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            if (open) choose(active)
            else { setActive(selectedIndex); setOpen(true) }
          } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            const match = options.findIndex(option => option.label.toLowerCase().startsWith(event.key.toLowerCase()))
            if (match !== -1) { setOpen(true); setActive(match) }
          }
        }}
      >
        {options[selected]?.label ?? placeholder}
        <ChevronDown aria-hidden="true" className={`transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul ref={menu} id={`${id}-list`} popover="manual" role="listbox" aria-label={label} data-lenis-prevent>
          {options.map((option, index) => (
            <li key={option.value} id={`${id}-${index}`} role="option" aria-selected={value === option.value}
              onPointerMove={event => {
                if (event.pointerType !== "touch") { setKeyboardNavigation(false); setActive(index) }
              }}
              onMouseDown={event => event.preventDefault()}
              onClick={() => choose(index)}
              data-highlighted={active === index || undefined}
            >
              {option.label}{value === option.value && <Check aria-hidden="true" className="h-3.5 w-3.5" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
