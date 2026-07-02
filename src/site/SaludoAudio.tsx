import { useEffect, useRef, useState } from 'react'
import { hero } from './content'

function IconoPlay() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="currentColor"
      aria-hidden
      className="shrink-0"
    >
      <path d="M3 2.5v9l8-4.5L3 2.5z" />
    </svg>
  )
}

function OndasAudio() {
  const alturas = [0.55, 1, 0.7, 0.9, 0.45]
  return (
    <span className="flex h-4 w-[1.125rem] shrink-0 items-end justify-between gap-px" aria-hidden>
      {alturas.map((h, i) => (
        <span
          key={i}
          className="onda-barra w-0.5 origin-bottom rounded-full bg-bronce-vivo"
          style={{
            height: `${h * 100}%`,
            animationDelay: `${i * 0.11}s`,
          }}
        />
      ))}
    </span>
  )
}

export function SaludoAudio() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [reproduciendo, setReproduciendo] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onEnd = () => setReproduciendo(false)
    const onPause = () => {
      if (audio.ended) return
      setReproduciendo(false)
    }

    audio.addEventListener('ended', onEnd)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('pause', onPause)
      audio.pause()
    }
  }, [])

  const alternar = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (reproduciendo) {
      audio.pause()
      setReproduciendo(false)
      return
    }

    try {
      audio.currentTime = 0
      await audio.play()
      setReproduciendo(true)
    } catch {
      setReproduciendo(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src={hero.saludo.audio} preload="metadata" />
      <button
        type="button"
        onClick={alternar}
        aria-pressed={reproduciendo}
        aria-label={
          reproduciendo ? hero.saludo.pausar : hero.saludo.etiqueta
        }
        className={`btn-bronce gap-3 transition-shadow duration-300 ${
          reproduciendo ? 'border-bronce-vivo pulso-audio text-bronce-vivo' : ''
        }`}
      >
        {reproduciendo ? <OndasAudio /> : <IconoPlay />}
        <span className="transition-opacity duration-200">
          {reproduciendo ? hero.saludo.reproduciendo : hero.saludo.etiqueta}
        </span>
      </button>
    </>
  )
}
