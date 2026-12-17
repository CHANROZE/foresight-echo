import { CheckCircle2, Info } from 'lucide-react'

const tones = {
  success: 'border-success/30 bg-success',
  info: 'border-primary/30 bg-primary',
}

export default function Toast({ show, message, title = 'Berhasil', tone = 'success', onClose }) {
  if (!show) return null

  const Icon = tone === 'info' ? Info : CheckCircle2

  return (
    <div
      role="status"
      className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-2xl border px-5 py-4 text-white shadow-pop ${
        tones[tone] ?? tones.success
      }`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2.4} />
      <div className="min-w-0 flex-1">
        <p className="font-heading text-sm font-extrabold">{title}</p>
        <p className="text-sm text-white/90">{message}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="font-heading text-xs font-bold uppercase tracking-wide text-white/80 transition hover:text-white"
      >
        Tutup
      </button>
    </div>
  )
}
