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
  const [failedThumbnail, setFailedThumbnail] = useState<string | null>(null)
  const [failedPreview, setFailedPreview] = useState(false)
  if (failedThumbnail === image) {
    return <div className={panorama ? "preview-unavailable" : "work-preview preview-unavailable"}>
      {title} image unavailable
    </div>
  }
  const thumbnail = panorama ? (
    <Image
      src={image}
      alt={title}
      width={2172}
      height={724}
      sizes={sizes}
      unoptimized
      loading="eager"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      onError={() => setFailedThumbnail(image)}
      className="object-contain"
    />
  ) : (
    <Image
      src={image}
      alt={title}
      fill
      sizes={sizes}
      onError={() => setFailedThumbnail(image)}
      className="object-contain"
    />
  )
  const expand = <Maximize2 size={panorama ? 19 : 16} aria-hidden="true" />

  return (
    <>
      {panorama && thumbnail}
      <button type="button" className={panorama ? "art-preview-label" : "work-preview"}
        aria-label={`View ${title} full screen`} aria-haspopup="dialog"
        onClick={() => { setFailedPreview(false); setOpened(true); dialog.current?.showModal() }}>
        {panorama ? expand : <>{thumbnail}<span className="art-preview-label">{expand}</span></>}
      </button>
      <dialog ref={dialog} className="book-preview" aria-label={title} data-lenis-prevent=""
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="book-controls">
          <span>{title}</span>
          <button onClick={() => dialog.current?.close()} aria-label="Close preview"><X size={22} /></button>
        </div>
        {failedPreview ? <p role="alert">The full-size image could not be loaded.</p> : opened && (
          <div className="book-preview-image" tabIndex={panorama ? 0 : undefined}>
            <Image src={image} alt={title} fill sizes="95vw" unoptimized={panorama}
              onError={() => setFailedPreview(true)} className="object-contain" />
          </div>
        )}
        {panorama && !failedPreview && <p className="panorama-hint">Swipe sideways to explore</p>}
      </dialog>
    </>
  )
}
