export const PROFILE = {
  name: 'Saeful Azhar',
  role: 'Full-Stack Web Developer',
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi & project baru',
  headline: 'Halo, saya Saeful Azhar.',
  bio: 'Full-Stack Web Developer yang fokus membangun aplikasi web fungsional dengan Laravel, React, dan Tailwind CSS.',
  email: 'saefulazhar251203@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/saefulazhar' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saeful-azhar-802174278' },
  ],
}

export const PROJECTS = [
  {
    id: 'promise-npc',
    title: 'Promise NPC',
    category: 'Manufacturing System',
    year: '2026',
    featured: true,
    accent: 'from-indigo-500/15 via-violet-500/10 to-transparent',
    badgeColor:
      'bg-indigo-500/10 text-indigo-600 border-indigo-500/20 dark:text-indigo-400 dark:border-indigo-400/20',
    summary:
      'Sistem New Project Control (NPC) untuk memantau siklus komponen manufaktur baru—mulai dari PO/Event, routing proses produksi, checksheet mutu, ECN, hingga pengiriman.',
    description:
      'Promise NPC mendigitalisasi pemantauan alur produksi komponen baru di lingkungan manufaktur. Sistem ini mengelola master data proses & checkpoint, pelacakan status part lintas divisi (Setup, Production, QC, MGM, Stock), cetak label QR, ECN & revisi, serta approval checksheet terintegrasi Central SSO.',
    highlights: [
      'Production Tracking lintas tahap (Setup, Production hold/resume/rollback, QC, MGM, Stock & Delivery)',
      'Quality Checksheet dinamis, QR label printing, ECN & manajemen revisi part',
      'Dashboard KPI, import/export Excel massal, RBAC berbasis menu, dan audit log aktivitas',
    ],
    tags: ['Laravel 12', 'Tailwind CSS', 'DataTables', 'QR Code', 'Excel'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'promise-drawing',
    title: 'Promise Drawing',
    category: 'Document Control',
    year: '2026',
    featured: false,
    accent: 'from-emerald-500/15 via-teal-500/10 to-transparent',
    badgeColor:
      'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400 dark:border-emerald-400/20',
    summary:
      'Sistem manajemen dokumen & drawing teknik manufaktur dengan kontrol revisi pelanggan, alur approval, stamp format, dan monitoring kapasitas file.',
    description:
      'Promise Drawing mengelola distribusi dan pengendalian gambar teknik (engineering drawing) antar departemen maupun pelanggan. Dilengkapi dashboard monitoring upload/download & storage server, manajemen paket export, file sharing, tanda terima (receipt), serta otentikasi terpusat melalui Central SSO.',
    highlights: [
      'Dashboard monitoring real-time untuk total file, upload/download, user aktif, dan storage server',
      'Upload, preview, share, receipt, dan export drawing dengan label revisi customer & stamp format',
      'Alur approval dokumen, activity log, dan kontrol akses menu berbasis role (RBAC)',
    ],
    tags: ['Laravel 12', 'Tailwind CSS', 'REST API', 'SSO', 'Excel'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'mgrfa',
    title: 'MGRFA',
    category: 'Personal Finance',
    year: '2026',
    featured: false,
    accent: 'from-amber-500/15 via-orange-500/10 to-transparent',
    badgeColor:
      'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400 dark:border-amber-400/20',
    summary:
      'Aplikasi manajemen keuangan pribadi & audit kesehatan finansial dengan fitur akun, anggaran, target tabungan, transaksi, dan diagnostik dana darurat.',
    description:
      'MGRFA membantu pengguna mengelola arus kas harian sekaligus membangun kesadaran finansial secara terukur. Selain pencatatan akun, kategori, transaksi, budget, dan goals, aplikasi ini memiliki modul Kesehatan Finansial (Financial Checkup) berupa kuis diagnostik mandiri, perhitungan runway dana darurat, dan deteksi otomatis pos tabungan darurat.',
    highlights: [
      'Manajemen lengkap Accounts, Categories, Transactions, Budget, dan Financial Goals',
      'Modul Financial Checkup & Audit Mandiri (kuis diagnostik, runway dana darurat, dan rasio cicilan)',
      'Smart suggestion untuk menghubungkan pos tabungan yang terdeteksi sebagai Dana Darurat',
    ],
    tags: ['Laravel 12', 'Tailwind CSS 4', 'Blade', 'Vite'],
    liveUrl: '#',
    repoUrl: '#',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Backend & Systems',
    items: ['Laravel 12 (PHP 8+)', 'REST API & Auth / SSO', 'MySQL & PostgreSQL', 'RBAC & Audit Logging'],
  },
  {
    title: 'Frontend & UI',
    items: ['React & Vite', 'Tailwind CSS', 'Blade Templating', 'JavaScript (ES6+)'],
  },
  {
    title: 'Tools & Integrasi',
    items: ['DataTables & Excel Export/Import', 'QR Code Generation', 'Git & cPanel Deployment', 'Component Architecture'],
  },
]

export const EXPERIENCE = [
  {
    id: 'internship',
    role: 'Full-Stack Developer Intern',
    organization: 'Magang Industri (Promise Systems)',
    period: 'Sept – Des 2026',
  },
  {
    id: 'freelance',
    role: 'Web Developer',
    organization: 'Project Mandiri & Eksplorasi',
    period: '2025 – 2026',
  },
  {
    id: 'education',
    role: 'Mahasiswa Informatika / Sistem Informasi',
    organization: 'Perguruan Tinggi / Organisasi Kampus',
    period: '2022 – Sekarang',
  },
]
