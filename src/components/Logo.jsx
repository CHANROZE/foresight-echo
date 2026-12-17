import { Eye, Waves } from 'lucide-react'

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
        <Eye className="h-6 w-6" strokeWidth={2.2} />
        <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-lg bg-accent ring-2 ring-white">
          <Waves className="h-3 w-3" strokeWidth={2.6} />
        </span>
      </span>
      {!compact && (
        <span className="font-heading text-lg font-extrabold leading-tight text-ink">
          Foresight <span className="text-primary">Echo</span>
        </span>
      )}
    </div>
  )
}
