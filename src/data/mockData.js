import {
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  ChefHat,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  Keyboard,
  LayoutGrid,
  Languages,
  Mail,
  MonitorSmartphone,
  Package,
  Palette,
  PenLine,
  PenTool,
  Phone,
  Presentation,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'

export const defaultProfile = {
  name: 'Raka Pratama',
  school: 'SMALB Negeri Surabaya',
  major: 'Desain Grafis',
  role: 'siswa',
  signLanguage: 'BISINDO',
}

export const roleOptions = [
  {
    id: 'siswa',
    label: 'Siswa / Pencari Kerja',
    description: 'Ikuti jalur vokasi SLB, kumpulkan portofolio, dan lamar kerja tanpa hambatan.',
    icon: GraduationCap,
  },
  {
    id: 'perusahaan',
    label: 'Perusahaan / HRD',
    description: 'Publikasikan lowongan ramah tuli dan terima lamaran lewat profil visual kandidat.',
    icon: Building2,
  },
  {
    id: 'guru',
    label: 'Guru SLB',
    description: 'Pantau progres siswa, beri penilaian praktik, dan verifikasi keterampilan kerja.',
    icon: Presentation,
  },
]

export const signLanguages = ['BISINDO', 'SIBI']

export const levels = [
  {
    id: 1,
    title: 'Kenali Diri & Minat',
    description: 'Refleksi diri, pemetaan minat kerja, dan penetapan tujuan vokasi pribadi.',
    icon: Compass,
    status: 'done',
    badge: 'Selesai • Terverifikasi',
    meta: '12 Materi • 4 Kuis',
  },
  {
    id: 2,
    title: 'Dasar Kerja & K3',
    description: 'Etika kerja, disiplin waktu, keselamatan kerja, dan budaya studio yang aman.',
    icon: ShieldCheck,
    status: 'done',
    badge: 'Selesai • Terverifikasi',
    meta: '10 Materi • 3 Kuis',
  },
  {
    id: 3,
    title: 'Keterampilan Desain Grafis',
    description: 'Grid, tipografi, warna, kontras aksesibel, dan produksi aset visual siap pakai.',
    icon: Palette,
    status: 'active',
    badge: 'Sedang Berjalan',
    meta: '18 Materi • 6 Praktik',
    progress: 75,
    action: 'Lanjut Belajar',
  },
  {
    id: 4,
    title: 'Komunikasi Kerja & Video Isyarat',
    description: 'Bahasa isyarat untuk briefing, rapat tim, presentasi klien, dan umpan balik kerja.',
    icon: Languages,
    status: 'locked',
    badge: 'Terkunci',
    meta: 'Selesaikan Level 3 untuk membuka',
  },
  {
    id: 5,
    title: 'Proyek Nyata Mitra Usaha',
    description: 'Kerjakan proyek nyata bersama mitra usaha dengan pendampingan guru dan penilai.',
    icon: Briefcase,
    status: 'locked',
    badge: 'Terkunci',
    meta: 'Selesaikan Level 4 untuk membuka',
  },
]

export const designGuideSteps = [
  {
    step: '01',
    title: 'Atur Grid Rapi',
    description: 'Gunakan grid 12 kolom agar logo, teks, dan gambar selalu sejajar di semua ukuran.',
    icon: LayoutGrid,
  },
  {
    step: '02',
    title: 'Kontras Teks Jelas',
    description: 'Jaga rasio kontras minimal 4.5:1 supaya teks tetap terbaca oleh semua pengguna.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Beri Ruang Napas',
    description: 'Sisakan margin dan padding yang cukup agar desain tidak terasa padat dan membingungkan.',
    icon: Ruler,
  },
]

export const jobCategories = ['Semua', 'Desain Grafis', 'Administrasi', 'Tata Boga', 'IT']

export const jobFacilities = [
  {
    icon: FileText,
    title: 'Wawancara Tertulis',
    description: 'Seleksi lewat dokumen dan pertanyaan tertulis, tanpa panggilan suara.',
  },
  {
    icon: Languages,
    title: 'Juru Bahasa Isyarat Tersedia',
    description: 'Penerjemah BISINDO/SIBI mendampingi selama proses seleksi dan hari pertama kerja.',
  },
  {
    icon: Calendar,
    title: 'Waktu Tes Tambahan',
    description: 'Durasi tes praktik ditambah 30 menit sesuai kebutuhan kandidat.',
  },
]

export const jobs = [
  {
    id: 'junior-graphic-designer',
    title: 'Junior Graphic Designer',
    company: 'Studio Kanvas Kreatif',
    location: 'Surabaya, Jawa Timur',
    category: 'Desain Grafis',
    type: 'Magang 6 Bulan',
    salary: 'Rp4.500.000 / bulan',
    posted: '2 hari lalu',
    phoneFree: true,
    summary:
      'Buat aset visual untuk klien UMKM Surabaya: kampanye digital, materi cetak, dan panduan visual sederhana. Semua briefing disampaikan tertulis dan lewat video isyarat.',
    tasks: [
      {
        icon: PenTool,
        title: 'Aset Kampanye Digital',
        description: 'Produksi template post, story, dan banner untuk media sosial mitra.',
      },
      {
        icon: LayoutGrid,
        title: 'Materi Cetak & Merch',
        description: 'Susun layout poster, stiker, dan kemasan produk siap cetak.',
      },
      {
        icon: Languages,
        title: 'Briefing Tertulis',
        description: 'Terima arahan lewat dokumen tertulis dan catatan video isyarat.',
      },
      {
        icon: Palette,
        title: 'Jaga Guideline Visual',
        description: 'Pastikan warna, tipografi, dan logo klien konsisten di semua kanal.',
      },
    ],
  },
  {
    id: 'staf-administrasi-visual',
    title: 'Staf Administrasi Visual',
    company: 'PT Cetak Sinar Terang',
    location: 'Surabaya, Jawa Timur',
    category: 'Administrasi',
    type: 'Full Time',
    salary: 'Rp5.200.000 / bulan',
    posted: '4 hari lalu',
    phoneFree: true,
    summary:
      'Kelola arsip desain, rekap order pelanggan, dan koordinasi produksi percetakan. Komunikasi tim memakai pesan tertulis dan rapat berbasis catatan visual.',
    tasks: [
      {
        icon: FileText,
        title: 'Arsip & Dokumen',
        description: 'Rapikan brief, kontrak, dan berkas hasil desain klien.',
      },
      {
        icon: Calculator,
        title: 'Rekap Data Klien',
        description: 'Input dan audit data order secara harian ke sistem internal.',
      },
      {
        icon: Keyboard,
        title: 'Input Order Digital',
        description: 'Ubah permintaan pelanggan menjadi tiket produksi yang jelas.',
      },
      {
        icon: ShieldCheck,
        title: 'Kontrol Berkas',
        description: 'Pastikan versi file final sesuai sebelum dikirim ke percetakan.',
      },
    ],
  },
  {
    id: 'asisten-pastry',
    title: 'Asisten Pastry & Bakery',
    company: 'Dapur Lentera',
    location: 'Surabaya, Jawa Timur',
    category: 'Tata Boga',
    type: 'Full Time',
    salary: 'Rp4.800.000 / bulan',
    posted: '1 minggu lalu',
    phoneFree: true,
    summary:
      'Dampingi produksi harian roti dan kue, jaga standar higiene, serta bantu dokumentasi menu untuk media sosial. Instruksi kerja tersedia dalam teks dan video isyarat.',
    tasks: [
      {
        icon: ChefHat,
        title: 'Produksi Harian',
        description: 'Ikuti resep dan jadwal baking bersama tim dapur.',
      },
      {
        icon: Package,
        title: 'Kelola Bahan Baku',
        description: 'Hitung stok bahan dan catat kebutuhan pengadaan mingguan.',
      },
      {
        icon: PenLine,
        title: 'Plating & Foto Menu',
        description: 'Rapikan presentasi produk dan ambil foto menu katalog.',
      },
      {
        icon: ShieldCheck,
        title: 'Higiene & K3 Dapur',
        description: 'Terapkan standar kebersihan dan keselamatan alat kerja.',
      },
    ],
  },
  {
    id: 'junior-ui-asset',
    title: 'Junior UI & Asset Support',
    company: 'Nusa Digital Labs',
    location: 'Surabaya (Hybrid)',
    category: 'IT',
    type: 'Kontrak 1 Tahun',
    salary: 'Rp6.000.000 / bulan',
    posted: '3 hari lalu',
    phoneFree: true,
    summary:
      'Bantu tim produk menyiapkan ikon, komponen UI, dan dokumentasi aset aplikasi. Seluruh review dilakukan lewat komentar tertulis di Figma.',
    tasks: [
      {
        icon: MonitorSmartphone,
        title: 'Aset Antarmuka',
        description: 'Buat dan rapikan ikon serta ilustrasi untuk aplikasi web.',
      },
      {
        icon: Ruler,
        title: 'Setup Design Token',
        description: 'Petakan warna, jarak, dan tipografi ke variabel desain.',
      },
      {
        icon: Keyboard,
        title: 'Dokumentasi Komponen',
        description: 'Tulis panduan pemakaian komponen untuk developer.',
      },
      {
        icon: Zap,
        title: 'Serah Terima Aset',
        description: 'Ekspor aset sesuai spesifikasi dan unggah ke pustaka tim.',
      },
    ],
  },
  {
    id: 'staf-admin-telepon',
    title: 'Staf Administrasi & Telepon Pelanggan',
    company: 'Klinik Sehat Sejahtera',
    location: 'Surabaya, Jawa Timur',
    category: 'Administrasi',
    type: 'Full Time',
    salary: 'Rp4.200.000 / bulan',
    posted: '6 hari lalu',
    phoneFree: false,
    summary:
      'Posisi ini mensyaratkan komunikasi telepon langsung dengan pasien, sehingga tidak masuk kategori lowongan tanpa telepon.',
    tasks: [
      {
        icon: Phone,
        title: 'Panggilan Pasien',
        description: 'Jawab dan teruskan panggilan masuk setiap hari kerja.',
      },
      {
        icon: Mail,
        title: 'Surat & Konsultasi',
        description: 'Kelola korespondensi dan jadwal konsultasi dokter.',
      },
      {
        icon: Users,
        title: 'Data Registrasi',
        description: 'Input data pasien baru ke sistem rekam medis.',
      },
      {
        icon: Calendar,
        title: 'Jadwal Praktik',
        description: 'Atur jadwal dokter dan konfirmasi lewat telepon.',
      },
    ],
  },
]

export const verifiedBadges = [
  {
    id: 'desain-grafis-dasar',
    title: 'Desain Grafis Dasar',
    level: 'Level 3',
    icon: Palette,
    reviewer: 'Andi Nugraha, S.Kom',
    date: '12 November 2026',
    note: 'Menilai komposisi, hierarki visual, dan ketepatan warna pada 6 tugas praktik.',
  },
  {
    id: 'tata-letak-identitas',
    title: 'Tata Letak & Identitas Merek',
    level: 'Level 3',
    icon: Award,
    reviewer: 'Rina Halim, S.Ds.',
    date: '28 Oktober 2026',
    note: 'Menilai konsistensi logo, tipografi, dan penerapan panduan merek klien.',
  },
  {
    id: 'dasar-kerja-k3',
    title: 'Dasar Kerja & K3 Studio',
    level: 'Level 2',
    icon: Briefcase,
    reviewer: 'Budi Santoso, S.Pd.',
    date: '3 Oktober 2026',
    note: 'Menilai disiplin kerja, keselamatan alat, dan etika komunikasi studio.',
  },
]

export const portfolioWorks = [
  {
    id: 'kopi-nusantara',
    title: 'Identitas Merek Kopi Nusantara',
    category: 'Branding & Kemasan',
    art: 'branding',
    year: '2026',
    tools: 'Illustrator, Figma, Cetak Uji Coba',
    description:
      'Paket identitas merek untuk roastery kopi lokal: logo simbol biji kopi dan pegunungan, palet earthy, serta aplikasi pada kemasan, cup, dan kartu loyalitas.',
    highlight: 'Naik 32% pengenalan merek pada uji cerita merek klien',
    duration: '3 Minggu • Proyek Kelas',
  },
  {
    id: 'poster-inklusif',
    title: 'Seri Poster Kampanye Inklusif',
    category: 'Poster & Kampanye Sosial',
    art: 'poster',
    year: '2026',
    tools: 'Illustrator, Tipografi, Riset Pesan',
    description:
      'Tiga poster kampanye kesetaraan disabilitas dengan ilustrasi geometris tangan berbahasa isyarat, kontras tinggi, dan hierarki pesan yang mudah dipindai.',
    highlight: 'Dipakai sebagai materi sosialisasi 2 sekolah mitra',
    duration: '2 Minggu • Proyek Mandiri',
  },
  {
    id: 'kit-ikon-aplikasi',
    title: 'Kit Ikon & Antarmuka Aplikasi',
    category: 'UI/UX & Sistem Ikon',
    art: 'interface',
    year: '2026',
    tools: 'Figma, Design Token, Grid 24px',
    description:
      'Pustaka 48 ikon garis dan kerangka layar aplikasi pencatatan jurnal dengan token warna, jarak, dan tipografi yang siap diserahkan ke developer.',
    highlight: '48 ikon lolos review aksesibilitas tim produk',
    duration: '4 Minggu • Proyek Tim',
  },
]

export const teacherKpis = [
  {
    id: 'siswa-aktif',
    label: 'Total Siswa Aktif',
    value: 24,
    hint: '+2 siswa semester ini',
    icon: Users,
    tone: 'primary',
  },
  {
    id: 'siap-magang',
    label: 'Siap Magang Level 5',
    value: 8,
    hint: 'Menunggu penempatan mitra',
    icon: Briefcase,
    tone: 'success',
  },
  {
    id: 'lulusan-bekerja',
    label: 'Lulusan Bekerja',
    value: 14,
    hint: '58% dari angkatan 2026',
    icon: BadgeCheck,
    tone: 'accent',
  },
  {
    id: 'menunggu-nilai',
    label: 'Menunggu Penilaian Praktik',
    value: 3,
    hint: 'Tenggat: Jumat',
    icon: ClipboardList,
    tone: 'ink',
  },
]

export const students = [
  {
    id: 1,
    name: 'Raka Pratama',
    initials: 'RP',
    signLanguage: 'BISINDO',
    level: 3,
    status: 'Magang Part-Time',
    statusTone: 'accent',
    focus: 'Desain Grafis',
  },
  {
    id: 2,
    name: 'Nadia Kusuma',
    initials: 'NK',
    signLanguage: 'SIBI',
    level: 5,
    status: 'Siap Magang',
    statusTone: 'success',
    focus: 'Tata Boga',
  },
  {
    id: 3,
    name: 'Dimas Saputra',
    initials: 'DS',
    signLanguage: 'BISINDO',
    level: 4,
    status: 'Menunggu Penilaian',
    statusTone: 'neutral',
    focus: 'Administrasi',
  },
  {
    id: 4,
    name: 'Putri Ayu',
    initials: 'PA',
    signLanguage: 'SIBI',
    level: 2,
    status: 'Menunggu Penilaian',
    statusTone: 'neutral',
    focus: 'Desain Grafis',
  },
  {
    id: 5,
    name: 'Bagas Pratoyo',
    initials: 'BP',
    signLanguage: 'BISINDO',
    level: 1,
    status: 'Menunggu Penilaian',
    statusTone: 'neutral',
    focus: 'IT',
  },
]

export const assessmentRubric = [
  { id: 'ketepatan', label: 'Ketepatan Teknis', hint: 'Grid, warna, dan ekspor berkas' },
  { id: 'komunikasi', label: 'Komunikasi Tertulis', hint: 'Brief, catatan, dan dokumentasi' },
  { id: 'inisiatif', label: 'Inisiatif & Kerja Tim', hint: 'Koordinasi dan penyelesaian tugas' },
]

export const teacher = {
  name: 'Ibu Sari Wijaya, S.Pd.',
  school: 'SMALB Negeri Surabaya',
  role: 'Portal Guru SLB',
}
