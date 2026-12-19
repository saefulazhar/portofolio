export const PROFILE = {
  name: 'Nama Kamu',
  handle: '@namakamu',
  role: 'Creative Developer & Builder',
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi & project baru',
  headline: 'Membangun produk web yang rapi, interaktif, dan menyenangkan digunakan.',
  bio: 'Fokus pada antarmuka minimalis dengan detail interaksi yang terasa hidup—mulai dari aplikasi web modern hingga eksperimen visual dan sistem interaktif.',
  email: 'hello@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
  ],
}

export const PROJECTS = [
  {
    id: 'mgrfa',
    title: 'MGRFA',
    category: 'Web Application',
    year: '2026',
    featured: true,
    accent: 'from-indigo-500/15 via-violet-500/10 to-transparent',
    badgeColor:
      'bg-indigo-500/10 text-indigo-600 border-indigo-500/20 dark:text-indigo-400 dark:border-indigo-400/20',
    summary:
      'Platform web modern dengan arsitektur modular, navigasi cepat, dan pengalaman pengguna yang terstruktur.',
    description:
      'MGRFA dirancang untuk menyederhanakan alur kerja kompleks menjadi antarmuka yang bersih dan responsif. Dilengkapi manajemen state yang efisien serta komponen UI yang konsisten di mode terang maupun gelap.',
    highlights: [
      'Arsitektur komponen modular & mudah dikembangkan',
      'Transisi antarmuka responsif dan ringan',
      'Fokus pada keterbacaan data dan efisiensi alur kerja',
    ],
    tags: ['React', 'Tailwind CSS', 'Vite'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'promise-drawing',
    title: 'Promise Drawing',
    category: 'Interactive Canvas',
    year: '2026',
    featured: false,
    accent: 'from-emerald-500/15 via-teal-500/10 to-transparent',
    badgeColor:
      'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400 dark:border-emerald-400/20',
    summary:
      'Eksperimen menggambar interaktif berbasis browser dengan kontrol kuas halus dan alur asinkron yang responsif.',
    description:
      'Promise Drawing menggabungkan kreativitas visual di atas kanvas digital dengan eksekusi terstruktur. Pengguna dapat membuat sketsa, mengatur warna, dan melihat proses rendering secara real-time.',
    highlights: [
      'Kanvas interaktif dengan respons input yang halus',
      'Alur state asinkron untuk undo/redo & ekspor hasil',
      'Antarmuka minimalis agar fokus tetap pada kanvas',
    ],
    tags: ['JavaScript', 'Canvas API', 'UI/UX'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'promise-npc',
    title: 'Promise NPC',
    category: 'Interactive System',
    year: '2026',
    featured: false,
    accent: 'from-amber-500/15 via-orange-500/10 to-transparent',
    badgeColor:
      'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400 dark:border-amber-400/20',
    summary:
      'Sistem simulasi perilaku dan dialog NPC berbasis state & promise yang dinamis dan mudah dikustomisasi.',
    description:
      'Promise NPC memodelkan interaksi karakter non-pemain dengan alur percakapan bercabang, jeda dramatis asinkron, dan pemicu event yang terasa natural di dalam skenario interaktif.',
    highlights: [
      'Dialog bercabang dengan kontrol timing asinkron',
      'Struktur data skenario yang bersih dan mudah diperluas',
      'Visualisasi status interaksi karakter secara langsung',
    ],
    tags: ['Async Logic', 'State Machine', 'React'],
    liveUrl: '#',
    repoUrl: '#',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Frontend & UI',
    items: ['React', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Responsive Design'],
  },
  {
    title: 'Interaksi & Eksperimen',
    items: ['Canvas API', 'Micro-interactions', 'Dark/Light Theming', 'Async State Flows'],
  },
  {
    title: 'Tools & Workflow',
    items: ['Vite', 'Git & GitHub', 'Component Architecture', 'Performance Tuning'],
  },
]
