"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { toast } from "sonner"

export function SoundToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const track = audio.current!
    function pauseWhenHidden() {
      if (document.hidden) track.pause()
    }

    document.addEventListener("visibilitychange", pauseWhenHidden)
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden)
      track.pause()
    }
  }, [])

  function playbackFailed() {
    setPlaying(false)
    toast.error("Couldn’t play the music. Try again.", { id: "music-error" })
  }

  function toggleMusic() {
    const track = audio.current
    if (!track) return
    if (!track.paused && !track.error) {
      track.pause()
      return
    }

    // Assign the source during the gesture so even a preload request requires opt-in.
    if (!track.src || track.error) track.src = "/audio/paper-skies.mp3"
    track.play().catch(error => {
      // A second tap can cancel play() while the first notes are loading.
      if (error.name !== "AbortError" && !track.error) playbackFailed()
    })
  }

  const Icon = playing ? Volume2 : VolumeX
  return (
    <>
      <button
        type="button"
        className="music-toggle"
        data-testid="sound-toggle-btn"
        aria-label="Background music"
        aria-pressed={playing}
        title={playing ? "Pause background music" : "Play background music"}
        onClick={toggleMusic}
      >
        <Icon size={17} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <audio
        ref={audio}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPlaying={() => toast.dismiss("music-error")}
        onPause={() => setPlaying(false)}
        onError={playbackFailed}
      />
    </>
  )
}
