import { useEffect, useRef, useState } from 'react'
import {
  BadgeCheck,
  Briefcase,
  ClipboardCheck,
  ClipboardList,
  Eye,
  PenLine,
  Star,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import Toast from '../components/Toast.jsx'
import { assessmentRubric, students, teacher, teacherKpis } from '../data/mockData.js'

const kpiTones = {
  primary: 'bg-primary text-white',
  success: 'bg-success-surface text-success-text',
  accent: 'bg-accent-surface text-accent-text',
  ink: 'bg-surface text-ink-soft',
}

const statusTones = {
  success: 'badge-success',
  accent: 'badge-accent',
  neutral: 'badge-neutral',
}

const kpiIcons = {
  'siswa-aktif': Users,
  'siap-magang': Briefcase,
  'lulusan-bekerja': BadgeCheck,
  'menunggu-nilai': ClipboardList,
}

export default function MonitoringGuru() {
  const navigate = useNavigate()
  const [studentList, setStudentList] = useState(students)
  const [selectedId, setSelectedId] = useState(students[0].id)
  const [rating, setRating] = useState(4)
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)
  const panelRef = useRef(null)

  const selected = studentList.find((student) => student.id === selectedId) ?? studentList[0]

  useEffect(() => {
    if (!saved) return undefined
    const timer = window.setTimeout(() => setSaved(false), 4000)
    return () => window.clearTimeout(timer)
  }, [saved])

  const openAssessment = (student) => {
    setSelectedId(student.id)
    setRating(4)
    setNotes('')
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSave = () => {
    setStudentList((list) =>
      list.map((student) =>
        student.id === selected.id
          ? { ...student, status: 'Terverifikasi', statusTone: 'success' }
          : student,
      ),
    )
    setSaved(true)
  }

  return (
    <Sidebar>
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <header className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-7">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
              <ClipboardCheck className="h-5 w-5" strokeWidth={2.3} />
            </span>
            <div className="min-w-0">
              <span className="badge-accent">{teacher.role}</span>
              <h1 className="mt-2 font-heading text-xl font-extrabold text-ink md:text-2xl">
                {teacher.name}
              </h1>
              <p className="text-sm text-ink-soft">{teacher.school}</p>
            </div>
          </div>
          <button type="button" className="btn-outline shrink-0">
            <Briefcase className="h-4 w-4" />
            Mitra Kerja
          </button>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {teacherKpis.map((kpi) => {
            const Icon = kpiIcons[kpi.id]
            return (
              <article key={kpi.id} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${kpiTones[kpi.tone]}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <span className="font-heading text-3xl font-extrabold text-ink">{kpi.value}</span>
                </div>
                <p className="mt-4 font-heading text-sm font-extrabold text-ink">{kpi.label}</p>
                <p className="mt-1 text-xs text-ink-soft">{kpi.hint}</p>
              </article>
            )
          })}
        </section>

        <section className="mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Progres</p>
              <h2 className="section-title mt-1.5">Daftar Progres Siswa</h2>
            </div>
            <span className="badge-neutral">{studentList.length} siswa terpantau</span>
          </div>

          <div className="card mt-4 overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left">
                <thead>
                  <tr className="border-b border-line bg-surface">
                    <th className="px-5 py-3.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      Siswa
                    </th>
                    <th className="px-4 py-3.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      Sistem Isyarat
                    </th>
                    <th className="px-4 py-3.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      Progres Level
                    </th>
                    <th className="px-4 py-3.5 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      Status Kerja / Magang
                    </th>
                    <th className="px-5 py-3.5 text-right font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {studentList.map((student) => (
                    <tr key={student.id} className="transition hover:bg-surface/50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface font-heading text-xs font-extrabold text-primary">
                            {student.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="font-heading text-sm font-extrabold text-ink">
                              {student.name}
                            </p>
                            <p className="text-xs text-ink-soft">Fokus: {student.focus}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={
                            student.signLanguage === 'BISINDO' ? 'badge-accent' : 'badge-neutral'
                          }
                        >
                          {student.signLanguage}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((step) => (
                            <span
                              key={step}
                              className={`h-2.5 w-2.5 rounded-full ${
                                step <= student.level ? 'bg-primary' : 'bg-line'
                              }`}
                            />
                          ))}
                          <span className="ml-2 font-heading text-xs font-extrabold text-ink-soft">
                            Lv {student.level}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={statusTones[student.statusTone]}>{student.status}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            className="rounded-lg border border-line bg-white px-3 py-2 font-heading text-xs font-extrabold text-ink transition hover:border-primary hover:text-primary"
                            onClick={() => navigate('/profil')}
                          >
                            <Eye className="mr-1.5 inline h-3.5 w-3.5" />
                            Lihat Profil
                          </button>
                          <button
                            type="button"
                            className="rounded-lg bg-primary px-3 py-2 font-heading text-xs font-extrabold text-white transition hover:bg-primary-hover"
                            onClick={() => openAssessment(student)}
                          >
                            <PenLine className="mr-1.5 inline h-3.5 w-3.5" />
                            Nilai Tugas
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section ref={panelRef} className="card mt-6 scroll-mt-6 p-6 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Panel Penilaian Visual</p>
              <h2 className="section-title mt-1.5">Penilaian: {selected.name}</h2>
              <p className="mt-1.5 text-sm text-ink-soft">
                {selected.focus} • Level {selected.level} • Sistem {selected.signLanguage}
              </p>
            </div>
            <span className={statusTones[selected.statusTone]}>{selected.status}</span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas p-5">
              <h3 className="font-heading text-sm font-extrabold text-ink">Rubrik Penilaian</h3>
              <ul className="mt-4 space-y-3">
                {assessmentRubric.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white p-3.5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
                      <ClipboardCheck className="h-4 w-4" strokeWidth={2.3} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-sm font-extrabold text-ink">{item.label}</p>
                      <p className="text-xs text-ink-soft">{item.hint}</p>
                    </div>
                    <div className="h-1.5 w-16 shrink-0 overflow-hidden rounded-full bg-surface">
                      <div className="h-1.5 w-[80%] rounded-full bg-success" />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                Skor rubrik digabung dengan praktik Level 3 untuk menerbitkan lencana terverifikasi.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-heading text-sm font-extrabold text-ink">Rating Tugas Praktik</h3>
              <div className="mt-3 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Beri rating ${star}`}
                    className={`transition duration-200 hover:scale-110 ${
                      star <= rating ? 'text-accent' : 'text-line'
                    }`}
                  >
                    <Star
                      className="h-8 w-8"
                      fill={star <= rating ? 'currentColor' : 'none'}
                      strokeWidth={2}
                    />
                  </button>
                ))}
                <span className="ml-2 font-heading text-sm font-extrabold text-ink">{rating}/5</span>
              </div>

              <label className="field-label mt-5" htmlFor="catatan">
                Catatan Pendampingan Guru
              </label>
              <textarea
                id="catatan"
                rows="4"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Tulis catatan progres, kendala, dan langkah pendampingan berikutnya..."
                className="field-input resize-none"
              />

              <button type="button" className="btn-primary mt-4 w-full" onClick={handleSave}>
                <BadgeCheck className="h-4 w-4" />
                Simpan &amp; Verifikasi
              </button>
            </div>
          </div>
        </section>
      </div>

      <Toast
        show={saved}
        message={`Penilaian ${selected.name} tersimpan dan status siswa menjadi terverifikasi.`}
        onClose={() => setSaved(false)}
      />
    </Sidebar>
  )
}
