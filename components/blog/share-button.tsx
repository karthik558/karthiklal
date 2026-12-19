"use client"

import { Share2 } from "lucide-react"
import { toast } from "sonner"

interface ShareButtonProps {
  title: string
  excerpt: string
}

export function ShareButton({ title, excerpt }: ShareButtonProps) {
  const handleShare = async () => {
    const shareData = {
      title,
      text: excerpt,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        toast.success("Shared successfully!")
      } else {
        await navigator.clipboard.writeText(window.location.href)
        toast.success("Link copied to clipboard!")
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error sharing:", error)
        toast.error("Failed to share")
      }
    }
  }

  return (
    <button type="button" className="collection-button" onClick={handleShare}>
      Share article <Share2 size={32} aria-hidden="true" />
    </button>
  )
}
