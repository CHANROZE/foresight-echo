import { Navigate, Route, Routes } from 'react-router-dom'
import DaftarAkun from './pages/DaftarAkun.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import MonitoringGuru from './pages/MonitoringGuru.jsx'
import PortalLoker from './pages/PortalLoker.jsx'
import ProfilPublik from './pages/ProfilPublik.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DaftarAkun />} />
      <Route path="/daftar" element={<DaftarAkun />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profil" element={<ProfilPublik />} />
      <Route path="/loker" element={<PortalLoker />} />
      <Route path="/monitoring" element={<MonitoringGuru />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
