import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import Toast from '../components/Toast.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.identifier.trim()) {
      nextErrors.identifier = 'Email atau nomor WhatsApp wajib diisi.'
    }
    if (!form.password.trim()) {
      nextErrors.password = 'Kata sandi wajib diisi.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    login({ identifier: form.identifier.trim(), remember })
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
            Belum punya akun?{' '}
            <Link
              to="/"
              className="font-heading font-extrabold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Daftar
            </Link>
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <div className="mx-auto w-full max-w-[460px]">
          <div className="mb-6 text-center">
            <p className="eyebrow">Masuk Akun</p>
            <h1 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-ink md:text-3xl">
              Masuk ke Foresight Echo
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Lanjutkan belajarmu atau kelola rekrutmen inklusif.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#D9E5E2] bg-white p-6 shadow-card md:p-7"
          >
            <div>
              <label className="field-label" htmlFor="identifier">
                Email atau Nomor WhatsApp
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                  strokeWidth={2.2}
                />
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  value={form.identifier}
                  onChange={handleChange}
                  placeholder="nama@email.com atau 0812-3456-7890"
                  aria-invalid={Boolean(errors.identifier)}
                  className={`field-input py-3.5 pl-11 ${errors.identifier ? 'border-danger' : ''}`}
                />
              </div>
              {errors.identifier && (
                <p className="mt-1.5 text-xs font-semibold text-danger">{errors.identifier}</p>
              )}
            </div>

            <div className="mt-5">
              <label className="field-label" htmlFor="password">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                  strokeWidth={2.2}
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Masukkan kata sandi"
                  aria-invalid={Boolean(errors.password)}
                  className={`field-input py-3.5 pl-11 pr-12 ${
                    errors.password ? 'border-danger' : ''
                  }`}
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
              {errors.password && (
                <p className="mt-1.5 text-xs font-semibold text-danger">{errors.password}</p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-line accent-primary"
                />
                Ingat saya
              </label>
              <button
                type="button"
                onClick={() => setHintOpen(true)}
                className="text-sm font-semibold text-primary underline-offset-4 transition hover:underline"
              >
                Lupa kata sandi?
              </button>
            </div>

            <button type="submit" className="btn-primary mt-6 w-full py-3.5">
              Masuk Sekarang
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-5 text-center text-sm text-ink-soft">
              Belum punya akun?{' '}
              <Link
                to="/"
                className="font-heading font-extrabold text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                Daftar di sini
              </Link>
            </p>
          </form>

          <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-ink-soft">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Sesi aman tanpa panggilan telepon • Chat tertulis & bahasa isyarat
          </p>
        </div>
      </main>

      <footer className="border-t border-line px-5 py-6">
        <p className="mx-auto max-w-6xl text-center text-xs text-ink-soft">
          Foresight Echo • Prototipe pembelajaran vokasi untuk SLB • Jalur Vokasi SLB • Desain Grafis
        </p>
      </footer>

      <Toast
        show={hintOpen}
        tone="info"
        title="Info"
        message="Hubungi guru pendamping SLB kamu untuk mereset kata sandi. Tautan reset dikirim lewat chat tertulis."
        onClose={() => setHintOpen(false)}
      />
    </div>
  )
}
