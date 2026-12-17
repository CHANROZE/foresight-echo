import { useRef } from 'react'
import { Check, ChevronRight, Lock, Sparkles } from 'lucide-react'
import Sidebar from '../components/Sidebar.jsx'
import VideoPlaceholder from '../components/VideoPlaceholder.jsx'
import { useApp } from '../context/AppContext.jsx'
import { designGuideSteps, levels, signLanguages } from '../data/mockData.js'

const statusStyles = {
  done: {
    icon: 'bg-success-surface text-success-text',
    badge: 'badge-success',
  },
  active: {
    icon: 'bg-primary text-white',
    badge: 'badge-accent',
  },
  locked: {
    icon: 'bg-surface text-ink-soft',
    badge: 'badge-neutral',
  },
}

export default function Dashboard() {
  const { profile, setSignLanguage } = useApp()
  const previewRef = useRef(null)

  const scrollToPreview = () => {
    previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Sidebar>
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <header className="card p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="eyebrow">Dashboard Belajar</p>
              <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink">
                Halo, {profile.name}!
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
                Lanjutkan Level 3: Keterampilan Desain Grafis. Selesaikan praktik grid dan kontras
                untuk membuka Level 4 komunikasi kerja.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-canvas p-4">
              <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                Bahasa Isyarat Aktif
              </p>
              <div className="mt-2.5 flex rounded-full border border-line bg-white p-1">
                {signLanguages.map((language) => {
                  const active = profile.signLanguage === language
                  return (
                    <button
                      key={language}
                      type="button"
                      onClick={() => setSignLanguage(language)}
                      aria-pressed={active}
                      className={`rounded-full px-5 py-2 font-heading text-xs font-extrabold transition ${
                        active
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-ink-soft hover:text-primary'
                      }`}
                    >
                      {language}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="font-heading text-sm font-extrabold text-ink">Level 3 dari 5 Selesai</p>
              <span className="font-heading text-sm font-extrabold text-primary">60%</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface">
              <div className="h-3 w-[60%] rounded-full bg-primary" />
            </div>
          </div>
        </header>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Jalur Vokasi</p>
              <h2 className="section-title mt-1">5 Level Menuju Kerja Nyata</h2>
            </div>
            <span className="badge-neutral">2 selesai • 1 berjalan • 2 terkunci</span>
          </div>

          <ul className="mt-5 space-y-4">
            {levels.map((level) => {
              const Icon = level.icon
              const styles = statusStyles[level.status]
              return (
                <li
                  key={level.id}
                  className={`card flex flex-col gap-4 p-5 sm:flex-row sm:items-center ${
                    level.status === 'active' ? 'border-primary/45 ring-4 ring-primary/10' : ''
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                        Level {level.id}
                      </span>
                      <span className={styles.badge}>
                        {level.status === 'locked' && <Lock className="h-3 w-3" strokeWidth={2.6} />}
                        {level.status === 'done' && <Check className="h-3 w-3" strokeWidth={3} />}
                        {level.badge}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-base font-extrabold text-ink">
                      {level.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{level.description}</p>
                    <p className="mt-2 text-xs font-semibold text-ink-soft/80">{level.meta}</p>

                    {level.status === 'active' && (
                      <div className="mt-4 max-w-md">
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-ink-soft">Progres materi</span>
                          <span className="text-primary">{level.progress}%</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface">
                          <div className="h-2 w-[75%] rounded-full bg-primary" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:justify-end">
                    {level.status === 'active' && (
                      <button type="button" className="btn-primary" onClick={scrollToPreview}>
                        {level.action}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                    {level.status === 'locked' && (
                      <span className="text-xs font-bold text-ink-soft">Belum terbuka</span>
                    )}
                    {level.status === 'done' && (
                      <span className="text-xs font-bold text-success">Terverifikasi</span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section
          ref={previewRef}
          className="mt-8 scroll-mt-6 rounded-3xl border border-line bg-white p-6 shadow-card md:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Pratinjau Materi Aktif • Level 3</p>
              <h2 className="section-title mt-1.5">Keterampilan Desain Grafis</h2>
            </div>
            <span className="badge-accent">75% Selesai</span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-surface text-accent-text">
                  <Sparkles className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <h3 className="font-heading text-sm font-extrabold text-ink">Infografis Panduan</h3>
              </div>
              <ol className="mt-4 space-y-3">
                {designGuideSteps.map((step) => {
                  const Icon = step.icon
                  return (
                    <li
                      key={step.step}
                      className="flex gap-3 rounded-xl border border-line bg-white p-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                        <Icon className="h-4 w-4" strokeWidth={2.3} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-extrabold text-ink">
                          <span className="text-primary">{step.step}.</span> {step.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>

            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-sm font-extrabold text-ink">
                  Video Instruksi + Teks
                </h3>
                <span className="badge-success">Subtitle & CC aktif</span>
              </div>
              <VideoPlaceholder
                poster="instruction"
                title={`Video Instruksi Bahasa Isyarat (${profile.signLanguage}) + Teks`}
                caption={`Teks: Pada langkah pertama, atur grid 12 kolom sebelum menempatkan elemen. Penjelasan ${profile.signLanguage}.`}
              />
              <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                  Praktik Level 3
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Unggah 1 poster dengan grid rapi, kontras teks minimal 4.5:1, dan ruang kosong yang
                  cukup. Penilaian direkam guru SLB sebagai lencana terverifikasi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Sidebar>
  )
}
