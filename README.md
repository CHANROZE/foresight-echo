# Foresight Echo

Prototipe aplikasi web interaktif untuk jalur vokasi SLB: pembelajaran berbasis level, profil publik kandidat, lowongan kerja ramah tuli, dan monitoring guru.

## Teknologi

- React 18 + Vite
- Tailwind CSS (palet & font dikustomisasi di `tailwind.config.js`)
- `react-router-dom` (multi-halaman)
- `lucide-react` (ikon)
- Font Google: **Mulish** (heading) & **Radio Canada Big** (body/UI)

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output ke dist/
npm run preview
```

## Deploy ke Vercel

1. Push repository ke GitHub.
2. Import ke Vercel — framework **Vite**, build `npm run build`, output `dist`.
3. `vercel.json` sudah berisi rewrite SPA sehingga setiap route ter-resolve ke `index.html`.

## Struktur

```
src/
  components/   Sidebar (layout), Logo, Modal, Toast, Avatar, VideoPlaceholder, WorkArt
  context/      AppContext (nama pengguna & bahasa isyarat global)
  data/         mockData.js (seluruh data contoh)
  pages/        DaftarAkun, Dashboard, ProfilPublik, PortalLoker, MonitoringGuru
```

## Rute

| Rute          | Halaman            |
| ------------- | ------------------ |
| `/`           | Daftar Akun        |
| `/login`      | Login              |
| `/dashboard`  | Dashboard Belajar  |
| `/profil`     | Profil Publik      |
| `/loker`      | Portal Lowongan    |
| `/monitoring` | Monitoring Guru    |
