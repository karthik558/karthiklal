"use client"

import { useEffect, useRef, useState } from "react"
import { Music2, Volume2, VolumeX } from "lucide-react"
import { toast } from "sonner"

export function SoundToggle({ ready }: { ready: boolean }) {
  const [showInvite, setShowInvite] = useState(() => {
    if (typeof window === "undefined") return false
    if (new URLSearchParams(window.location.search).get("music") === "ask") return true
    try {
      return !localStorage.getItem("music-invite-declined")
    } catch {
      return true
    }
  })
  const speaker = useRef<HTMLButtonElement>(null)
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

  function chooseMusic(play: boolean) {
    if (play) {
      if (audio.current?.paused || audio.current?.error) toggleMusic()
    } else {
      // Cancel a pending play request if the visitor changes their mind.
      audio.current?.pause()
      setShowInvite(false)
      try {
        localStorage.setItem("music-invite-declined", "1")
      } catch {
        // The current visit still respects the choice if storage is blocked.
      }
    }
    speaker.current?.focus({ preventScroll: true })
  }

  const Icon = playing ? Volume2 : VolumeX
  return (
    <>
      <button
        type="button"
        ref={speaker}
        className="music-toggle"
        data-testid="sound-toggle-btn"
        aria-label="Background music"
        aria-pressed={playing}
        title={playing ? "Pause background music" : "Play background music"}
        onClick={toggleMusic}
      >
        <Icon size={17} strokeWidth={2.5} aria-hidden="true" />
      </button>
      {ready && showInvite && (
        <div className="music-invite" role="group" aria-labelledby="music-question">
          <p id="music-question"><Music2 aria-hidden="true" size={21} /> Start with music?</p>
          <div>
            <button type="button" onClick={() => chooseMusic(true)}>
              <Volume2 size={17} aria-hidden="true" /> Play music
            </button>
            <button type="button" onClick={() => chooseMusic(false)}>
              <VolumeX size={17} aria-hidden="true" /> No, thanks
            </button>
          </div>
        </div>
      )}
      <audio
        ref={audio}
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPlaying={() => {
          setShowInvite(false)
          toast.dismiss("music-error")
        }}
        onPause={() => setPlaying(false)}
        onError={playbackFailed}
      />
    </>
  )
}
