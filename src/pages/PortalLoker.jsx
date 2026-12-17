import { useMemo, useState } from 'react'
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Send,
  User,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal.jsx'
import Sidebar from '../components/Sidebar.jsx'
import VideoPlaceholder from '../components/VideoPlaceholder.jsx'
import { useApp } from '../context/AppContext.jsx'
import { jobCategories, jobFacilities, jobs } from '../data/mockData.js'

export default function PortalLoker() {
  const navigate = useNavigate()
  const { profile } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')
  const [onlyPhoneFree, setOnlyPhoneFree] = useState(true)
  const [selectedId, setSelectedId] = useState(jobs[0].id)
  const [applyOpen, setApplyOpen] = useState(false)

  const filteredJobs = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return jobs.filter((job) => {
      const matchesKeyword =
        keyword === '' ||
        `${job.title} ${job.company} ${job.location} ${job.category}`.toLowerCase().includes(keyword)
      const matchesCategory = category === 'Semua' || job.category === category
      const matchesPhone = !onlyPhoneFree || job.phoneFree
      return matchesKeyword && matchesCategory && matchesPhone
    })
  }, [query, category, onlyPhoneFree])

  const selected = filteredJobs.find((job) => job.id === selectedId) ?? filteredJobs[0] ?? null

  return (
    <Sidebar>
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Lowongan Kerja Ramah Tuli</p>
            <h1 className="section-title mt-1.5">Portal Lowongan Tanpa Hambatan Telepon</h1>
            <p className="mt-2 max-w-xl text-sm text-ink-soft">
              Semua kandidat diseleksi lewat profil visual, lamaran tertulis, dan video isyarat.
            </p>
          </div>
          <button type="button" className="btn-outline" onClick={() => navigate('/profil')}>
            <User className="h-4 w-4" />
            Profil Saya
          </button>
        </div>

        <div className="card mt-6 p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari posisi atau perusahaan di Surabaya..."
              aria-label="Cari lowongan"
              className="field-input py-3.5 pl-11"
            />
          </div>

          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <button
              type="button"
              role="switch"
              aria-checked={onlyPhoneFree}
              onClick={() => setOnlyPhoneFree((value) => !value)}
              className={`flex items-center gap-3 self-start rounded-full border px-4 py-2.5 transition ${
                onlyPhoneFree
                  ? 'border-primary bg-surface text-primary'
                  : 'border-line bg-white text-ink-soft hover:border-primary/40'
              }`}
            >
              <span
                className={`relative h-5 w-9 shrink-0 rounded-full transition ${
                  onlyPhoneFree ? 'bg-primary' : 'bg-line'
                }`}
              >
                <span
                  className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                    onlyPhoneFree ? 'left-[18px]' : 'left-0.5'
                  }`}
                />
              </span>
              <span className="font-heading text-xs font-extrabold">Hanya Lowongan Tanpa Telepon</span>
            </button>

            <div className="flex flex-wrap gap-2">
              {jobCategories.map((item) => {
                const active = category === item
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-2 font-heading text-xs font-extrabold transition ${
                      active
                        ? 'bg-primary text-white'
                        : 'border border-line bg-white text-ink-soft hover:border-primary/40 hover:text-primary'
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,370px)_minmax(0,1fr)]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">
              {filteredJobs.length} lowongan ditemukan
            </p>

            {filteredJobs.length === 0 ? (
              <div className="card mt-3 flex flex-col items-center px-5 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ink-soft">
                  <Search className="h-5 w-5" />
                </span>
                <p className="mt-4 font-heading text-sm font-extrabold text-ink">
                  Lowongan tidak ditemukan
                </p>
                <p className="mt-1.5 text-xs text-ink-soft">
                  Coba kata kunci lain atau ubah filter kategori.
                </p>
                <button
                  type="button"
                  className="btn-outline mt-4 !py-2.5"
                  onClick={() => {
                    setQuery('')
                    setCategory('Semua')
                    setOnlyPhoneFree(false)
                  }}
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <ul className="mt-3 space-y-3">
                {filteredJobs.map((job) => {
                  const Icon = job.tasks[0].icon
                  const active = selected?.id === job.id
                  return (
                    <li key={job.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(job.id)}
                        aria-pressed={active}
                        className={`w-full rounded-2xl border-2 p-5 text-left transition ${
                          active
                            ? 'border-primary bg-surface shadow-card'
                            : 'border-line bg-white hover:border-primary/40 hover:bg-surface/50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-line">
                            <Icon className="h-5 w-5" strokeWidth={2.2} />
                          </span>
                          {job.phoneFree ? (
                            <span className="badge-success">Tanpa Telepon</span>
                          ) : (
                            <span className="badge-accent">Perlu Telepon</span>
                          )}
                        </div>
                        <h3 className="mt-3 font-heading text-base font-extrabold text-ink">
                          {job.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                          <Building2 className="h-3.5 w-3.5" />
                          {job.company}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="badge-neutral">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </span>
                          <span className="badge-neutral">{job.category}</span>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                          <span className="text-xs font-bold text-ink-soft">{job.type}</span>
                          <span className="font-heading text-sm font-extrabold text-primary">
                            {job.salary}
                          </span>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <div>
            {selected ? (
              <article className="card p-6 md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary">
                        <Briefcase className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-heading text-xl font-extrabold text-ink">
                          {selected.title}
                        </h2>
                        <p className="flex items-center gap-1.5 text-sm text-ink-soft">
                          <Building2 className="h-3.5 w-3.5" />
                          {selected.company}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className={selected.phoneFree ? 'badge-success' : 'badge-accent'}>
                    {selected.phoneFree ? 'Tanpa Telepon' : 'Perlu Telepon'}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="badge-neutral">
                    <MapPin className="h-3 w-3" />
                    {selected.location}
                  </span>
                  <span className="badge-neutral">{selected.category}</span>
                  <span className="badge-neutral">
                    <Clock className="h-3 w-3" />
                    {selected.type}
                  </span>
                  <span className="badge-accent">Diposting {selected.posted}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{selected.summary}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-line bg-canvas p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                      Gaji
                    </p>
                    <p className="mt-1 font-heading text-sm font-extrabold text-ink">
                      {selected.salary}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-canvas p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                      Tipe Kerja
                    </p>
                    <p className="mt-1 font-heading text-sm font-extrabold text-ink">
                      {selected.type}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-canvas p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                      Kategori
                    </p>
                    <p className="mt-1 font-heading text-sm font-extrabold text-ink">
                      {selected.category}
                    </p>
                  </div>
                </div>

                <button type="button" className="btn-primary mt-5 w-full py-3.5" onClick={() => setApplyOpen(true)}>
                  <Send className="h-4 w-4" />
                  Lamar dengan Profil Visual
                </button>

                <div className="mt-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-extrabold text-ink">
                      Video Ringkasan Tugas Visual
                    </h3>
                    <span className="badge-accent">Penjelasan {profile.signLanguage}</span>
                  </div>
                  <div className="mt-3">
                    <VideoPlaceholder
                      poster="instruction"
                      title={`Ringkasan Tugas • ${selected.title} (${profile.signLanguage})`}
                      caption={`Teks: Berikut ringkasan tugas harian posisi ${selected.title}. Penjelasan ${profile.signLanguage}.`}
                    />
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="font-heading text-sm font-extrabold text-ink">
                    Tugas Berbasis Visual
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {selected.tasks.map((task) => {
                      const Icon = task.icon
                      return (
                        <div
                          key={task.title}
                          className="rounded-2xl border border-line bg-canvas p-4"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-line">
                            <Icon className="h-5 w-5" strokeWidth={2.2} />
                          </span>
                          <p className="mt-3 font-heading text-sm font-extrabold text-ink">
                            {task.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                            {task.description}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-7 rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-heading text-sm font-extrabold text-primary">
                    Fasilitas Akomodasi
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {jobFacilities.map((facility) => {
                      const Icon = facility.icon
                      return (
                        <li key={facility.title} className="flex gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-line">
                            <Icon className="h-4 w-4" strokeWidth={2.3} />
                          </span>
                          <div className="min-w-0">
                            <p className="font-heading text-sm font-extrabold text-ink">
                              {facility.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">
                              {facility.description}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </article>
            ) : (
              <div className="card flex h-full flex-col items-center justify-center px-6 py-16 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-ink-soft">
                  <Briefcase className="h-5 w-5" />
                </span>
                <p className="mt-4 font-heading text-sm font-extrabold text-ink">
                  Pilih lowongan untuk melihat detail
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal open={applyOpen} onClose={() => setApplyOpen(false)} label="Konfirmasi lamaran">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-surface text-success-text">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2.3} />
        </span>
        <h2 className="mt-4 font-heading text-lg font-extrabold text-ink">
          Lamaran Terkirim ke {selected?.company}!
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
          Profil visual, portofolio, dan video isyarat {profile.signLanguage} kamu diteruskan untuk
          posisi {selected?.title}. Proses selanjutnya berupa wawancara tertulis, tanpa telepon.
        </p>
        <div className="mt-4 rounded-2xl bg-surface p-4 text-xs text-ink-soft">
          <p className="flex items-center justify-between gap-3">
            Kandidat
            <span className="font-heading font-extrabold text-ink">{profile.name}</span>
          </p>
          <p className="mt-2 flex items-center justify-between gap-3">
            Kanal komunikasi
            <span className="font-heading font-extrabold text-ink">Chat Tertulis</span>
          </p>
        </div>
        <button
          type="button"
          className="btn-primary mt-5 w-full"
          onClick={() => setApplyOpen(false)}
        >
          Selesai
        </button>
      </Modal>
    </Sidebar>
  )
}
