import { useState } from 'react'
import { BookOpen, Briefcase, ClipboardCheck, LayoutDashboard, LogOut, Menu, User, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import Logo from './Logo.jsx'

const menus = [
  { to: '/dashboard', label: 'Dashboard Belajar', icon: LayoutDashboard },
  { to: '/profil', label: 'Profil & Portofolio', icon: User },
  { to: '/loker', label: 'Lowongan Kerja', icon: Briefcase },
  { to: '/monitoring', label: 'Monitoring Guru', icon: ClipboardCheck },
]

function NavItems({ onNavigate }) {
  return (
    <nav className="flex flex-col gap-1.5">
      {menus.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 font-heading text-sm font-bold transition ${
              isActive
                ? 'bg-surface text-primary'
                : 'text-ink-soft hover:bg-surface/60 hover:text-ink'
            }`
          }
        >
          <Icon className="h-5 w-5 shrink-0" strokeWidth={2.2} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

function InfoBox() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="flex items-center gap-2 text-primary">
        <BookOpen className="h-4 w-4" strokeWidth={2.4} />
        <span className="font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
          Info Kurikulum
        </span>
      </div>
      <p className="mt-2 text-xs font-semibold leading-relaxed text-ink-soft">
        Kurikulum Merdeka • Jalur Vokasi SLB • Desain Grafis
      </p>
    </div>
  )
}

export default function Sidebar({ children }) {
  const navigate = useNavigate()
  const { logout } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    setMobileOpen(false)
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          className="rounded-xl border border-line p-2.5 text-ink transition hover:border-primary hover:text-primary"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="space-y-4 border-b border-line bg-white px-4 py-4 lg:hidden">
          <NavItems onNavigate={() => setMobileOpen(false)} />
          <InfoBox />
          <button type="button" className="btn-danger" onClick={handleLogout}>
            <LogOut className="h-4 w-4" strokeWidth={2.4} />
            Logout
          </button>
        </div>
      )}

      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-line bg-white lg:flex">
          <div className="px-6 py-6">
            <Logo />
          </div>
          <div className="flex-1 overflow-y-auto px-4">
            <NavItems />
          </div>
          <div className="space-y-4 px-4 pb-6 pt-4">
            <InfoBox />
            <button type="button" className="btn-danger" onClick={handleLogout}>
              <LogOut className="h-4 w-4" strokeWidth={2.4} />
              Logout
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}
