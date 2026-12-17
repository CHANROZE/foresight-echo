export default function Avatar({ className = 'h-24 w-24' }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-surface ring-4 ring-white shadow-card ${className}`}
    >
      <svg viewBox="0 0 96 96" className="h-full w-full" role="img" aria-label="Foto profil Raka Pratama">
        <rect width="96" height="96" fill="#E8F3F0" />
        <circle cx="76" cy="18" r="22" fill="#C5FFCA" opacity="0.7" />
        <path d="M14 96c0-16.6 15.2-30 34-30s34 13.4 34 30Z" fill="#0F766E" />
        <path d="M42 52h12v14H42z" fill="#D9A183" />
        <circle cx="48" cy="42" r="16" fill="#E8B49A" />
        <path
          d="M32 43c0-13 7-20 16-20s16 7 16 20c-1-4-3-6-5-7-5 2-13 3-22 0-2 1-4 3-5 7Z"
          fill="#1E293B"
        />
        <circle cx="42" cy="43" r="1.9" fill="#1E293B" />
        <circle cx="54" cy="43" r="1.9" fill="#1E293B" />
        <path
          d="M44 49c2.4 2.2 5.6 2.2 8 0"
          stroke="#1E293B"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}
