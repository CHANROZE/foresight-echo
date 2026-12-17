import { useEffect, useRef, useState } from 'react'
import { Maximize, Pause, Play, Volume2 } from 'lucide-react'

const TOTAL_SECONDS = 252

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
}

function InstructionArt() {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="640" height="360" fill="#0F766E" />
      <circle cx="570" cy="52" r="150" fill="#0d655e" />
      <circle cx="70" cy="336" r="130" fill="#0d655e" />
      <path
        d="M64 92c16-16 34-16 50 0M64 124c16-16 34-16 50 0"
        stroke="#F59E0B"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="230" cy="142" r="46" fill="#E8B49A" />
      <path d="M182 140a46 46 0 0 1 92 0c-4-28-21-40-46-40s-42 12-46 40Z" fill="#1E293B" />
      <path d="M166 320c0-35 29-64 64-64s64 29 64 64Z" fill="#FAF9F6" />
      <circle cx="436" cy="164" r="40" fill="#E8B49A" />
      <path d="M394 162a40 40 0 0 1 80 0c-4-24-19-35-40-35s-36 11-40 35Z" fill="#1E293B" />
      <path d="M382 320c0-30 25-54 54-54s54 24 54 54Z" fill="#FFEEDE" />
      <rect x="300" y="206" width="22" height="62" rx="11" fill="#F59E0B" transform="rotate(-20 311 237)" />
      <rect x="346" y="196" width="22" height="68" rx="11" fill="#F59E0B" transform="rotate(16 357 230)" />
    </svg>
  )
}

function IntroArt() {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="640" height="360" fill="#FAF9F6" />
      <circle cx="86" cy="66" r="126" fill="#E8F3F0" />
      <rect x="384" y="146" width="222" height="132" rx="12" fill="#1E293B" />
      <rect x="396" y="158" width="198" height="96" rx="6" fill="#0F766E" />
      <circle cx="495" cy="196" r="24" fill="#E8B49A" />
      <path d="M455 254c0-22 18-40 40-40s40 18 40 40Z" fill="#FFEEDE" />
      <rect x="362" y="284" width="266" height="14" rx="7" fill="#3C475A" />
      <circle cx="228" cy="150" r="52" fill="#E8B49A" />
      <path d="M176 148a52 52 0 0 1 104 0c-5-31-24-45-52-45s-47 14-52 45Z" fill="#1E293B" />
      <path d="M154 336c0-41 33-74 74-74s74 33 74 74Z" fill="#0F766E" />
      <rect x="286" y="196" width="24" height="74" rx="12" fill="#E8B49A" transform="rotate(14 298 233)" />
      <rect x="326" y="184" width="24" height="80" rx="12" fill="#E8B49A" transform="rotate(-12 338 224)" />
      <path
        d="M78 268c14-14 30-14 44 0M78 298c14-14 30-14 44 0"
        stroke="#F59E0B"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

const posters = {
  instruction: InstructionArt,
  intro: IntroArt,
}

export default function VideoPlaceholder({ title, caption, poster = 'instruction' }) {
  const [playing, setPlaying] = useState(false)
  const [captionsOn, setCaptionsOn] = useState(true)
  const [progress, setProgress] = useState(14)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!playing) return undefined
    timerRef.current = window.setInterval(() => {
      setProgress((value) => (value >= 100 ? 0 : value + 1))
    }, 420)
    return () => window.clearInterval(timerRef.current)
  }, [playing])

  const PosterArt = posters[poster] ?? InstructionArt
  const elapsed = Math.round((progress / 100) * TOTAL_SECONDS)

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink shadow-card">
      <div className="relative aspect-video w-full">
        <PosterArt />

        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Jeda video' : 'Putar video'}
          className="group absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary shadow-pop transition duration-300 group-hover:scale-105 group-hover:bg-white">
            {playing ? (
              <Pause className="h-6 w-6 fill-current" />
            ) : (
              <Play className="ml-1 h-6 w-6 fill-current" />
            )}
          </span>
        </button>

        {captionsOn && caption && (
          <div className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center px-6">
            <p className="rounded-lg bg-black/70 px-3 py-1.5 text-center text-xs font-medium leading-snug text-white md:text-sm">
              {caption}
            </p>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3 pt-10">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 text-white">
            <p className="truncate font-heading text-xs font-bold md:text-sm">{title}</p>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden text-[11px] tabular-nums text-white/70 sm:inline">
                {formatTime(elapsed)} / {formatTime(TOTAL_SECONDS)}
              </span>
              <button
                type="button"
                onClick={() => setCaptionsOn((value) => !value)}
                aria-pressed={captionsOn}
                className={`rounded-md px-2 py-1 font-heading text-[11px] font-extrabold transition ${
                  captionsOn ? 'bg-accent text-accent-text' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                CC
              </button>
              <button
                type="button"
                aria-label="Volume"
                className="rounded-md p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <Volume2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Layar penuh"
                className="rounded-md p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <Maximize className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
