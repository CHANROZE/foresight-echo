import { useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import { useApp } from '../context/AppContext.jsx'
import { roleOptions, signLanguages } from '../data/mockData.js'

export default function DaftarAkun() {
  const navigate = useNavigate()
  const { updateProfile } = useApp()
  const [role, setRole] = useState('siswa')
  const [sign, setSign] = useState('BISINDO')
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', school: '', contact: '', password: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    updateProfile({
      name: form.name.trim() || 'Raka Pratama',
      school: form.school.trim() || 'SMALB Negeri Surabaya',
      role,
      signLanguage: sign,
    })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <Link to="/" aria-label="Foresight Echo">
            <Logo />
          </Link>
          <p className="text-sm text-ink-soft">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-heading font-extrabold text-primary underline-offset-4 hover:underline"
            >
              Masuk
            </Link>
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10 md:py-14">
        <div className="mx-auto max-w-2xl text-center">
          <span className="badge-accent">Prototipe • Kurikulum Merdeka</span>
          <p className="eyebrow mt-4">Daftar Akun</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-ink md:text-4xl">
            Mulai jalur vokasimu bersama <span className="text-primary">Foresight Echo</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft md:text-base">
            Satu akun untuk belajar vokasi SLB, membangun portofolio visual, dan melamar ke
            perusahaan ramah tuli di Surabaya.
          </p>
        </div>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-base font-extrabold text-ink">Pilih Peran</h2>
            <span className="text-xs font-semibold text-ink-soft">1 dari 3</span>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {roleOptions.map((option) => {
              const Icon = option.icon
              const active = role === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setRole(option.id)}
                  aria-pressed={active}
                  className={`relative rounded-2xl border-2 p-5 text-left transition ${
                    active
                      ? 'border-primary bg-surface shadow-card'
                      : 'border-line bg-white hover:border-primary/40 hover:bg-surface/50'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                      active ? 'bg-primary text-white' : 'bg-surface text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <p className="mt-4 font-heading text-sm font-extrabold text-ink">{option.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{option.description}</p>
                  {active && (
                    <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="card mt-8 p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="name">
                Nama Lengkap
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Contoh: Raka Pratama"
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="school">
                Asal Sekolah SLB / Instansi
              </label>
              <input
                id="school"
                name="school"
                value={form.school}
                onChange={handleChange}
                placeholder="Contoh: SMALB Negeri Surabaya"
                className="field-input"
              />
            </div>
            <div className="md:col-span-2">
              <label className="field-label" htmlFor="contact">
                Email / Nomor WhatsApp
              </label>
              <input
                id="contact"
                name="contact"
                type="text"
                value={form.contact}
                onChange={handleChange}
                placeholder="Contoh: raka.pratama@email.com atau 0812-3456-7890"
                className="field-input"
              />
            </div>
            <div className="md:col-span-2">
              <label className="field-label" htmlFor="password">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimal 8 karakter"
                  className="field-input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-soft transition hover:bg-surface hover:text-primary"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="field-label">Preferensi Bahasa Isyarat Utama</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {signLanguages.map((language) => {
                const active = sign === language
                return (
                  <button
                    key={language}
                    type="button"
                    onClick={() => setSign(language)}
                    aria-pressed={active}
                    className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition ${
                      active
                        ? 'border-primary bg-surface'
                        : 'border-line bg-white hover:border-primary/40'
                    }`}
                  >
                    <span>
                      <span className="block font-heading text-sm font-extrabold text-ink">
                        {language}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-soft">
                        {language === 'BISINDO'
                          ? 'Bahasa Isyarat Indonesia'
                          : 'Sistem Isyarat Bahasa Indonesia'}
                      </span>
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        active ? 'border-primary bg-primary text-white' : 'border-line'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" strokeWidth={3.2} />}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <button type="submit" className="btn-primary mt-7 w-full py-4 text-base">
            Daftar Sekarang
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ink-soft">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Data hanya dibagikan ke perusahaan yang kamu lamar • Wawancara tertulis tanpa telepon
          </p>
        </form>
      </main>

      <footer className="border-t border-line px-5 py-6">
        <p className="mx-auto max-w-6xl text-center text-xs text-ink-soft">
          Foresight Echo • Prototipe pembelajaran vokasi untuk SLB • Jalur Vokasi SLB • Desain Grafis
        </p>
      </footer>
    </div>
  )
}
