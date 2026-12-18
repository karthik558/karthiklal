"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, X } from "lucide-react"

export function ContactSuccessModal({ onClose, name }: { onClose: () => void; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { dialog.current?.showModal() }, [])

  return (
    <dialog ref={dialog} aria-labelledby="contact-confirmation" aria-describedby="contact-receipt" onClose={onClose}
      className="contact-confirmation"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <div className="receipt-body relative">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
        <div className="receipt-sky" aria-hidden="true" />
        <h2 id="contact-confirmation">Got it{name ? `, ${name}` : ""}!</h2>
        <p id="contact-receipt">Your message has been received. Thanks for reaching out!</p>
        <button type="button" className="collection-button" onClick={() => dialog.current?.close()}>
          Back to contact <ArrowRight aria-hidden="true" size={32} strokeWidth={2.8} />
        </button>
      </div>
    </dialog>
  )
}
