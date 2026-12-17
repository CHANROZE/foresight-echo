import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  FolderKanban,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react'
import Avatar from '../components/Avatar.jsx'
import Modal from '../components/Modal.jsx'
import Sidebar from '../components/Sidebar.jsx'
import VideoPlaceholder from '../components/VideoPlaceholder.jsx'
import WorkArt from '../components/WorkArt.jsx'
import { useApp } from '../context/AppContext.jsx'
import { portfolioWorks, verifiedBadges } from '../data/mockData.js'

export default function ProfilPublik() {
  const { profile } = useApp()
  const [inviteOpen, setInviteOpen] = useState(false)
  const [selectedWork, setSelectedWork] = useState(null)

  return (
    <Sidebar>
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Profil Publik</p>
            <h1 className="section-title mt-1.5">Profil Publik & Portofolio Visual Kandidat</h1>
          </div>
          <button type="button" className="btn-primary" onClick={() => setInviteOpen(true)}>
            <MessageCircle className="h-4 w-4" />
            Undang Chat
          </button>
        </div>

        <section className="card mt-6 p-6 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
            <Avatar className="h-28 w-28" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-heading text-2xl font-extrabold text-ink">{profile.name}</h2>
                <span className="badge-success">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Siap Kerja
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                {profile.school} • Jurusan {profile.major}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="badge-accent">
                  Komunikasi: {profile.signLanguage} / Chat Tertulis
                </span>
                <span className="badge-neutral">Seleksi Tanpa Telepon</span>
                <span className="badge-neutral">Basis: Surabaya</span>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 lg:w-72">
              <div className="rounded-2xl border border-line bg-surface p-4 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary">
                  <Award className="h-5 w-5" />
                </span>
                <p className="mt-2 font-heading text-2xl font-extrabold text-ink">3</p>
                <p className="text-xs font-semibold text-ink-soft">Lencana Terverifikasi</p>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4 text-center">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <p className="mt-2 font-heading text-2xl font-extrabold text-ink">6</p>
                <p className="text-xs font-semibold text-ink-soft">Karya Portofolio</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Video Perkenalan Diri</p>
              <h2 className="section-title mt-1.5">Perkenalan dalam {profile.signLanguage}</h2>
            </div>
            <span className="badge-success">Subtitle otomatis aktif</span>
          </div>
          <div className="mt-4">
            <VideoPlaceholder
              poster="intro"
              title={`Video Perkenalan Diri (${profile.signLanguage}) + Teks`}
              caption={`Halo, saya ${profile.name}, jurusan ${profile.major}. Siap magang dan kerja dengan komunikasi tertulis.`}
            />
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Lencana</p>
              <h2 className="section-title mt-1.5">3 Lencana Terverifikasi</h2>
            </div>
            <span className="badge-neutral">Diverifikasi guru SLB & penilai industri</span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {verifiedBadges.map((badge) => {
              const Icon = badge.icon
              return (
                <article key={badge.id} className="card flex flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-surface text-accent-text">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                    <span className="badge-success">{badge.level}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-extrabold text-ink">
                    {badge.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-soft">{badge.note}</p>
                  <div className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs">
                    <p className="flex items-center justify-between gap-2 text-ink-soft">
                      Penilai
                      <span className="font-heading font-extrabold text-ink">{badge.reviewer}</span>
                    </p>
                    <p className="flex items-center justify-between gap-2 text-ink-soft">
                      Tanggal
                      <span className="font-heading font-extrabold text-ink">{badge.date}</span>
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Portofolio</p>
              <h2 className="section-title mt-1.5">Galeri Karya Visual</h2>
            </div>
            <span className="badge-accent">
              <Sparkles className="h-3.5 w-3.5" />
              3 karya unggulan
            </span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioWorks.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => setSelectedWork(work)}
                className="card group overflow-hidden p-0 text-left transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-pop"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-line">
                  <WorkArt variant={work.art} />
                </div>
                <div className="p-5">
                  <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary">
                    {work.category}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-extrabold text-ink">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold text-ink-soft">{work.duration}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-extrabold text-primary">
                    Lihat detail karya
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} label="Undangan wawancara">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-surface text-success-text">
          <Send className="h-6 w-6" strokeWidth={2.3} />
        </span>
        <h2 className="mt-4 font-heading text-lg font-extrabold leading-snug text-ink">
          Undangan Wawancara Tertulis Terkirim ke {profile.name}!
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
          Perusahaan akan mengirim pertanyaan tertulis lewat chat. Tanpa panggilan telepon, juru
          bahasa isyarat tetap tersedia saat sesi wawancara.
        </p>
        <button type="button" className="btn-primary mt-5 w-full" onClick={() => setInviteOpen(false)}>
          Siap, Terima Kasih
        </button>
      </Modal>

      <Modal
        open={Boolean(selectedWork)}
        onClose={() => setSelectedWork(null)}
        label="Detail karya"
      >
        {selectedWork && (
          <div>
            <div className="-mx-1 overflow-hidden rounded-2xl border border-line">
              <div className="aspect-[16/10]">
                <WorkArt variant={selectedWork.art} />
              </div>
            </div>
            <p className="mt-4 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary">
              {selectedWork.category} • {selectedWork.year}
            </p>
            <h2 className="mt-1.5 font-heading text-lg font-extrabold text-ink">
              {selectedWork.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              {selectedWork.description}
            </p>
            <div className="mt-4 space-y-2 rounded-2xl bg-surface p-4 text-xs">
              <p className="flex items-center justify-between gap-3 text-ink-soft">
                Alat
                <span className="text-right font-heading font-extrabold text-ink">
                  {selectedWork.tools}
                </span>
              </p>
              <p className="flex items-center justify-between gap-3 text-ink-soft">
                Durasi
                <span className="text-right font-heading font-extrabold text-ink">
                  {selectedWork.duration}
                </span>
              </p>
              <p className="flex items-center justify-between gap-3 text-ink-soft">
                Capaian
                <span className="text-right font-heading font-extrabold text-success">
                  {selectedWork.highlight}
                </span>
              </p>
            </div>
            <button
              type="button"
              className="btn-primary mt-5 w-full"
              onClick={() => setSelectedWork(null)}
            >
              Tutup Detail
            </button>
          </div>
        )}
      </Modal>
    </Sidebar>
  )
}
