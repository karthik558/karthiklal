"use client"

import { useLayoutEffect, useRef, type ReactNode } from "react"

type Props = {
  label: string
  className: string
  onDismiss: () => void
  children: ReactNode
}

// Native dialogs keep focus inside the panel and restore it to the opener.
export default function ModalPanel({ label, className, onDismiss, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`modal-panel ${className}`}
      onCancel={event => { event.preventDefault(); onDismiss() }}
      onClick={event => {
        if (event.target !== event.currentTarget) return
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onDismiss()
      }}
    >
      {children}
    </dialog>
  )
}
