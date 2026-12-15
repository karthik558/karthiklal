"use client"

import Image from "next/image"
import { Maximize2, X } from "lucide-react"
import { useRef, useState } from "react"

export default function WorkPreview({ image, title, sizes, panorama = false }: {
  image: string
  title: string
  sizes: string
  panorama?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [opened, setOpened] = useState(false)
  const thumbnail = <Image src={image} alt={title} fill sizes={sizes} unoptimized={panorama} className="object-contain" />
  const expand = <Maximize2 size={panorama ? 19 : 16} aria-hidden="true" />

  return (
    <>
      {panorama && thumbnail}
      <button type="button" className={panorama ? "art-preview-label" : "work-preview"}
        aria-label={`View ${title} full screen`} aria-haspopup="dialog"
        onClick={() => { setOpened(true); dialog.current?.showModal() }}>
        {panorama ? expand : <>{thumbnail}<span className="art-preview-label">{expand}</span></>}
      </button>
      <dialog ref={dialog} className="book-preview" aria-label={title} data-lenis-prevent=""
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="book-controls">
          <span>{title}</span>
          <button onClick={() => dialog.current?.close()} aria-label="Close preview"><X size={22} /></button>
        </div>
        {opened && <div className="book-preview-image" tabIndex={panorama ? 0 : undefined}>
          <Image src={image} alt={title} fill sizes="95vw" unoptimized={panorama} className="object-contain" />
        </div>}
        {panorama && <p className="panorama-hint">Swipe sideways to explore</p>}
      </dialog>
    </>
  )
}
