"use client"

import Image from "next/image"
import { Maximize2, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function WorkPreview({ image, title, sizes, panorama = false }: {
  image: string
  title: string
  sizes: string
  panorama?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const tapCount = useRef(0)
  const tapTimer = useRef<number | null>(null)
  const [opened, setOpened] = useState(false)
  const [failedThumbnail, setFailedThumbnail] = useState<string | null>(null)
  const [failedPreview, setFailedPreview] = useState(false)

  useEffect(() => {
    return () => {
      if (tapTimer.current) window.clearTimeout(tapTimer.current)
    }
  }, [])

  if (failedThumbnail === image) {
    return <div className={panorama ? "preview-unavailable" : "work-preview preview-unavailable"}>
      {title} image unavailable
    </div>
  }

  const openPreview = () => {
    setFailedPreview(false)
    setOpened(true)
    dialog.current?.showModal()
  }

  const handlePanoramaTap = () => {
    if (tapTimer.current) window.clearTimeout(tapTimer.current)
    tapCount.current += 1
    if (tapCount.current > 5) {
      tapCount.current = 0
      openPreview()
      return
    }
    tapTimer.current = window.setTimeout(() => {
      tapCount.current = 0
    }, 2500)
  }

  const thumbnail = panorama ? (
    <Image
      src={image}
      alt={title}
      width={1920}
      height={640}
      sizes={sizes}
      unoptimized
      loading="eager"
      draggable={false}
      onClick={handlePanoramaTap}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      onError={() => setFailedThumbnail(image)}
      className="object-contain select-none"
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
  const expand = <Maximize2 size={16} aria-hidden="true" />

  return (
    <>
      {panorama ? thumbnail : (
        <button type="button" className="work-preview"
          aria-label={`View ${title} full screen`} aria-haspopup="dialog"
          onClick={openPreview}>
          {thumbnail}<span className="art-preview-label">{expand}</span>
        </button>
      )}
      <dialog ref={dialog} className={panorama ? "book-preview book-preview-panorama" : "book-preview"} aria-label={title} data-lenis-prevent=""
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        {panorama ? (
          <button
            type="button"
            className="book-preview-close"
            onClick={() => dialog.current?.close()}
            aria-label="Close preview"
          >
            <X size={20} />
          </button>
        ) : (
          <div className="book-controls">
            <span>{title}</span>
            <button onClick={() => dialog.current?.close()} aria-label="Close preview"><X size={22} /></button>
          </div>
        )}
        {failedPreview ? <p role="alert">The full-size image could not be loaded.</p> : opened && (
          <div className="book-preview-image" tabIndex={panorama ? 0 : undefined}>
            <Image src={image} alt={title} fill sizes="95vw" unoptimized={panorama}
              onError={() => setFailedPreview(true)} className={panorama ? "object-cover" : "object-contain"} />
          </div>
        )}
      </dialog>
    </>
  )
}
