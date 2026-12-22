import type { SiteContent } from '@/types'

/**
 * Single source of truth for everything personal on the site.
 * Edit this file to make the portfolio yours — no component needs to change.
 *
 * Swapping in generated/real imagery:
 *   drop files into public/images/... and point `image`, `avatarImage` or
 *   `hero.videoSrc` at them. `null` keeps the procedural 3D version.
 *
 * `imageHd` / `avatarImageHd` are the Higgsfield-generated versions, fetched
 * during the build by scripts/fetch-assets.mjs rather than committed. They are
 * preferred when they load; `image` (a committed SVG) and the 3D avatar are
 * the fallbacks. Set `avatarImageHd: null` to keep the 3D avatar always.
 */
// Har loyihaning to'liq tavsifi profil reposida yuritiladi — kartada qisqasi.
const DOCS = 'https://github.com/Abdulmajidkhan007/Abdulmajidkhan007/blob/main/docs'
const CASES = 'https://github.com/Abdulmajidkhan007/Abdulmajidkhan007/blob/main/case-studies'

export const content: SiteContent = {
  profile: {
    name: 'Abdulmajid Sharipov',
    role: {
      uz: 'Full-stack Developer',
      en: 'Full-stack Developer',
    },
    location: { uz: 'Qoʻqon, Oʻzbekiston', en: 'Qoqon, Uzbekistan' },
    email: 'abdulmajidsharipovish@gmail.com',
    phone: '+998 90 854 56 03',
    resume: '/Abdulmajid_Sharipov_Fullstack_CV.pdf',
    avatarImage: null,
    // No generated portrait: a photoreal AI face reads as a picture of a real
    // person, which this is not. The 3D neon avatar renders instead (2026-10-09).
  },

  hero: {
    videoSrc: null,
    videoPoster: null,
    typewriter: {
      uz: [
        'Full-stack Developer',
        'React va TypeScript bilan ishlayman',
        'Veb va mobil ilovalar quraman',
        'Interfeyslarni jonlantiraman',
      ],
      en: [
        'Full-stack Developer',
        'I work with React & TypeScript',
        'I build web and mobile apps',
        'I bring interfaces to life',
      ],
    },
  },

  about: {
    bio: {
      uz: [
        'React va TypeScript asosida toza, qayta ishlatiluvchi va miqyoslanuvchi veb-ilovalar yarataman: frontend, React Native mobil ilova va Node.js/NestJS + PostgreSQL backend. Komponentlar arxitekturasi, holatni boshqarish va API dizayni kundalik ishim.',
        'TailwindCSS, MUI va Bootstrap yordamida piksel darajasida aniq responsiv interfeyslar; Framer Motion va GSAP bilan silliq animatsiyalar. Soʻnggi loyihalarimda React Native va Three.js ham qoʻshildi.',
        'Real vaqt rejimidagi ilovalar, autentifikatsiya tizimlari va admin panellarni noldan toʻliq ishlab chiqqanman. Performans va kod sifatiga alohida eʼtibor beraman.',
      ],
      en: [
        'I build clean, reusable and scalable applications on React and TypeScript: the frontend, React Native mobile apps and Node.js/NestJS + PostgreSQL backends. Component architecture, state management and API design are my daily work.',
        'Pixel-accurate responsive interfaces with TailwindCSS, MUI and Bootstrap; smooth motion with Framer Motion and GSAP. React Native and Three.js joined the toolkit on recent projects.',
        'I have shipped realtime applications, authentication systems and admin panels end to end. Performance and code quality get particular attention.',
      ],
    },
    // Faqat tekshirsa bo'ladigan raqamlar (2026-12-11): dasturlash 2024-yil
    // sentyabrdan (Pro Teach). "Loyiha va ilovalar" — haqiqiy jonli yoki
    // ishlatilgan sanasi bor 6 ta: ATOYO, Memory Game, Lahza, Gashtak, Organick,
    // shu sayt. Savdo CRM (ishlab chiqilmoqda), Hamyon (jonli havola yo'q) va
    // to'xtatilgan botlar sanalmaydi. Real do'kon — Atoyo (oktabrgacha).
    stats: [
      { value: '2', label: { uz: 'yil dasturlashda', en: 'years of coding' } },
      { value: '6', label: { uz: 'loyiha va ilova', en: 'projects and apps' } },
      { value: '1', label: { uz: 'real doʻkonda ishlatilgan', en: 'real store used it' } },
    ],
  },

  projects: [
    {
      id: 'atoyo',
      private: true,
      title: 'ATOYO Santexnika',
      description: {
        uz: 'Qoʻqondagi santexnika doʻkoni uchun e-commerce: sayt, Android ilova, desktop, iOS (PWA), Telegram bot, admin panel va doʻkon TV ekrani bitta bazada. AI: Gemini rasm tahlili va katalog kartochkasi, Anthropic tavsifi, uz→en/ru tarjima. Ombor va hisobot, optom kabinet, Excel import. ~500 mahsulot, doʻkonda ishlatilgan; 2026-yil oktabrda toʻxtatilgan.',
        en: 'E-commerce for a plumbing store in Qoqon: website, Android app, desktop, iOS (PWA), Telegram bot, admin panel and an in-store TV screen on one database. AI: Gemini image analysis and catalog cards, Anthropic descriptions, uz→en/ru translation. Stock and reports, wholesale cabinet, Excel import. ~500 products, used in the store; paused in October 2026.',
      },
      category: 'web',
      kinds: [{ uz: 'Sayt', en: 'Site' }, { uz: 'Ilova', en: 'App' }, { uz: 'Bot', en: 'Bot' }, { uz: 'Admin panel', en: 'Admin panel' }, { uz: 'TV ekran', en: 'TV screen' }, { uz: 'Toʻxtatilgan', en: 'Stopped' }],
      tags: ['Next.js 16', 'React Native', 'Firebase', 'Gemini', 'Anthropic'],
      image: '/images/projects/project-1.svg',
      imageHd: '/images/projects/project-1.webp',
      // Private repo: no code link, only the case study.
      details: `${DOCS}/KEYS-ATOYO.md`,
      year: 2026,
      featured: true,
    },
    {
      id: 'memory-game',
      private: true,
      title: 'Memory Game',
      description: {
        uz: 'Xotira oʻyini: veb (PWA) va Android, bitta umumiy oʻyin dvigateli ustida. Google Playda chiqqan. Reyting jadvali, Google Play Billing, Play Games bulutli saqlash, 3 til (uz/ru/en).',
        en: 'A memory game for web (PWA) and Android on one shared game engine. Released on Google Play. Leaderboard, Google Play Billing, Play Games cloud save, 3 languages (uz/ru/en).',
      },
      category: 'mobile',
      kinds: [{ uz: 'Veb (PWA)', en: 'Web (PWA)' }, { uz: 'Google Play', en: 'Google Play' }],
      tags: ['React 19', 'React Native', 'Fastify', 'PostgreSQL'],
      image: '/images/projects/shots/memory-game.webp',
      live: 'https://memory.nafisoft.uz',
      app: 'https://play.google.com/store/apps/details?id=uz.nafi.memorygame',
      year: 2026,
    },
    {
      id: 'savdo-crm',
      private: true,
      title: 'Savdo CRM',
      description: {
        uz: 'Ombor + savdo + kassa tizimi; birinchi mijoz — Atoyo (ulgurji va dona, $ va soʻm). 8 rol va ruxsatlar, kirim, sotuv, toʻlov, qaytarish, kassa smenasi, inkassatsiya, Excel import, oflayn rejim (PIN), Telegram xabarlari, uz/ru/en. Ishlab chiqilmoqda.',
        en: 'A warehouse + sales + cash register system; first client is Atoyo (wholesale and retail, USD and UZS). 8 roles and permissions, receiving, sales, payments, returns, cash shifts, cash collection, Excel import, offline mode (PIN), Telegram alerts, uz/ru/en. In development.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app' }, { uz: 'Ishlab chiqilmoqda', en: 'In development' }],
      tags: ['NestJS', 'Prisma', 'PostgreSQL', 'React', 'Vite', 'Redux Toolkit', 'shadcn/ui', 'Zod', 'pnpm'],
      image: '/images/projects/project-5.svg',
      year: 2026,
    },
    {
      id: 'lahza',
      private: true,
      title: 'Lahza',
      description: {
        uz: 'Instagram uslubidagi ijtimoiy ilova: lenta, stories, reels, direct xabarlar va admin panel. Bare React Native CLI, tipli navigatsiya, oflayn saqlanuvchi server holati. Yopiq testda, ishlab chiqilmoqda (Android APK bor, Play Marketda yoʻq).',
        en: 'An Instagram-style social app: feed, stories, reels, direct messages and an admin panel. Bare React Native CLI, typed navigation, offline-persisted server state. In closed testing and in development (Android APK exists, not on Play Store).',
      },
      category: 'mobile',
      kinds: [{ uz: 'Ilova', en: 'App' }, { uz: 'Veb', en: 'Web' }, { uz: 'Admin panel', en: 'Admin panel' }, { uz: 'Ishlab chiqilmoqda', en: 'In development' }],
      tags: ['React Native', 'TanStack Query', 'Zustand', 'Firebase'],
      image: '/images/projects/shots/lahza.webp',
      live: 'https://lumina-007app.web.app',
      details: `${CASES}/lahza.md`,
      year: 2026,
    },
    {
      id: 'gashtak',
      private: true,
      title: 'Gashtak',
      description: {
        uz: 'Oʻzbek tilidagi messenjer: chat, guruh, kanal va ovozli qoʻngʻiroq. Veb, desktop va Android (beta). Oʻz serverida, real vaqt (Socket.IO) va WebRTC qoʻngʻiroqlar.',
        en: 'An Uzbek-language messenger: chats, groups, channels and voice calls. Web, desktop and Android (beta). Self-hosted, real-time (Socket.IO) and WebRTC calls.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb', en: 'Web' }, { uz: 'Desktop', en: 'Desktop' }, { uz: 'Android (beta)', en: 'Android (beta)' }],
      tags: ['NestJS', 'PostgreSQL', 'Socket.IO', 'WebRTC', 'React 19', 'Electron', 'React Native'],
      image: '/images/projects/shots/gashtak.webp',
      live: 'https://web.gashtak-app.uz',
      details: `${CASES}/gashtak.md`,
      year: 2026,
    },
    {
      id: 'hamyon',
      title: 'Hamyon',
      description: {
        uz: 'Shaxsiy moliya ilovasi: tezkor matnli kiritish (kecha 27000ga taksi), hamyonlar, byudjetlar, hisobotlar; uz/ru, dark/light.',
        en: 'A personal finance app: quick text entry (kecha 27000ga taksi), wallets, budgets, reports; uz/ru, dark/light.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app' }],
      tags: ['Vue 3', 'TypeScript', 'NestJS', 'Prisma 7', 'PostgreSQL', 'Docker', 'GitLab CI'],
      image: '/images/projects/project-3.svg',
      repo: 'https://github.com/Abdulmajidkhan007/hamyon',
      gitlab: 'https://gitlab.com/AbdulmajidSharipov/hamyon',
      year: 2026,
    },
    {
      id: 'organick',
      private: true,
      title: 'Organick',
      description: {
        uz: 'Organik oziq-ovqat onlayn-doʻkoni: 3 tilli interfeys, Google / email / SMS kirish, dark/light rejim, admin panel, buyurtmalar Telegramga.',
        en: 'Organic food store: a trilingual interface, Google / email / SMS sign-in, dark/light mode, an admin panel and orders sent to Telegram.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb sayt', en: 'Website' }, { uz: 'Admin panel', en: 'Admin panel' }],
      tags: ['React 19', 'Redux Toolkit', 'Firebase', 'Playwright'],
      image: '/images/projects/project-4.svg',
      imageHd: '/images/projects/project-4.webp',
      live: 'https://organick-e1c5a.web.app',
      details: `${DOCS}/organick_org.md`,
      year: 2026,
    },
    {
      id: 'telegram-bots',
      title: 'Telegram Bots',
      description: {
        uz: 'Bitta monorepodagi 16 ta Telegram bot, bitta buyruq bilan ishga tushadi. Hozir toʻxtatilgan, kod ochiq.',
        en: '16 Telegram bots in one monorepo, started with a single command. Currently stopped; the code is public.',
      },
      category: 'tool',
      kinds: [{ uz: 'Bot', en: 'Bot' }, { uz: 'Toʻxtatilgan', en: 'Stopped' }],
      tags: ['Node.js', 'Python', 'TypeScript', 'Gemini API'],
      image: '/images/projects/project-2.svg',
      repo: 'https://github.com/Abdulmajidkhan007/telegram-bots',
      details: `${DOCS}/telegram-bots.md`,
      year: 2026,
    },
    {
      id: 'alia-crm',
      title: 'A.L.I.A. CRM',
      description: {
        uz: 'Oʻquv markazlari uchun CRM, jamoaviy loyiha: frontendni men boshqaraman.',
        en: 'A CRM for training centers, a team project where I lead the frontend.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app' }, { uz: 'Jamoaviy', en: 'Team project' }],
      tags: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind v4', 'TanStack Query'],
      image: '/images/projects/project-5.svg',
      repo: 'https://github.com/nurulloh-coder-dev/learning-center-front',
      year: 2026,
    },
    {
      id: 'uzbek-tg',
      title: 'uzbek-tg',
      description: {
        uz: 'Android uchun uchinchi tomon Telegram mijozi. Prototip.',
        en: 'A third-party Telegram client for Android. Prototype.',
      },
      category: 'mobile',
      kinds: [{ uz: 'Android', en: 'Android' }, { uz: 'Prototip', en: 'Prototype' }],
      tags: ['React Native (bare CLI)', 'TDLib', 'TypeScript'],
      image: '/images/projects/project-2.svg',
      repo: 'https://github.com/Abdulmajidkhan007/uzbek-tg',
      year: 2026,
    },
    {
      id: 'katalog-bot',
      private: true,
      title: 'Katalog-bot',
      description: {
        uz: 'Doʻkonlar uchun Telegram katalog boti: admin guruhga mahsulot (rasm + matn) joylaydi, mijoz bir bosishda buyurtma beradi, operator tasdiqlab yetkazadi. Atoyoda ishlatilgan; hozir toʻxtatilgan.',
        en: 'A Telegram catalog bot for shops: the admin posts a product (photo + text) to a group, customers order with one tap, operators confirm and deliver. Used for Atoyo; currently stopped.',
      },
      category: 'tool',
      kinds: [{ uz: 'Bot', en: 'Bot' }, { uz: 'Toʻxtatilgan', en: 'Stopped' }],
      tags: ['TypeScript', 'grammY', 'Zod'],
      image: '/images/projects/project-2.svg',
      year: 2026,
    },
    {
      id: 'portfolio-3d',
      title: '3D Portfolio',
      description: {
        uz: 'Shu saytning oʻzi. Three.js zarrachalar maydoni, oʻz shaderlarim, GSAP ScrollTrigger animatsiyalari va WebGL bundleni kritik yoʻldan chiqarib tashlash.',
        en: 'This very site. A Three.js particle field with hand-written shaders, GSAP ScrollTrigger motion and a WebGL bundle kept off the critical path.',
      },
      category: '3d',
      kinds: [{ uz: 'Veb sayt', en: 'Website' }],
      tags: ['React 19', 'Three.js', 'GSAP', 'Tailwind v4'],
      image: '/images/projects/project-6.svg',
      imageHd: '/images/projects/project-6.webp',
      live: 'https://abdulmajid.uz',
      repo: 'https://github.com/Abdulmajidkhan007/portfolio-3d',
      details: `${DOCS}/portfolio-3d.md`,
      year: 2026,
    },
  ],

  skills: [
    // Languages and frameworks — the "Skills" pill.
    { name: 'React', group: 'core', tab: 'skills', short: 'Re', color: '#61dafb' },
    { name: 'TypeScript', group: 'core', tab: 'skills', short: 'TS', color: '#3178c6' },
    { name: 'JavaScript', group: 'core', tab: 'skills', short: 'JS', color: '#f7df1e' },
    { name: 'React Native', group: 'core', tab: 'skills', short: 'RN', color: '#61dafb' },
    { name: 'Next.js', group: 'core', tab: 'skills', short: 'Nx', color: '#e8ecf4' },
    { name: 'Redux Toolkit', group: 'core', tab: 'skills', short: 'RTK', color: '#764abc' },
    { name: 'TailwindCSS', group: 'core', tab: 'skills', short: 'TW', color: '#38bdf8' },
    { name: 'HTML5', group: 'core', tab: 'skills', short: 'H5', color: '#e34f26' },
    { name: 'CSS3', group: 'core', tab: 'skills', short: 'C3', color: '#1572b6' },
    { name: 'MUI', group: 'core', tab: 'skills', short: 'MUI', color: '#007fff' },
    { name: 'Framer Motion', group: 'threed', tab: 'skills', short: 'FM', color: '#a78bfa' },
    { name: 'GSAP', group: 'threed', tab: 'skills', short: 'GS', color: '#88ce02' },
    { name: 'Three.js', group: 'threed', tab: 'skills', short: '3JS', color: '#00ff88' },
    { name: 'React Three Fiber', group: 'threed', tab: 'skills', short: 'R3F', color: '#00d4ff' },
    { name: 'NestJS', group: 'core', tab: 'skills', short: 'Nest', color: '#e0234e' },
    { name: 'PostgreSQL', group: 'core', tab: 'skills', short: 'PG', color: '#4169e1' },
    { name: 'Prisma', group: 'core', tab: 'skills', short: 'Pri', color: '#5a67d8' },
    { name: 'Drizzle', group: 'core', tab: 'skills', short: 'Dz', color: '#c5f74f' },
    { name: 'Hono', group: 'core', tab: 'skills', short: 'Hono', color: '#ff6a2b' },
    { name: 'Vue', group: 'core', tab: 'skills', short: 'Vue', color: '#42b883' },
    { name: 'Socket.IO', group: 'core', tab: 'skills', short: 'WS', color: '#e8ecf4' },
    { name: 'Jest', group: 'core', tab: 'skills', short: 'Jest', color: '#c21325' },
    { name: 'Vitest', group: 'core', tab: 'skills', short: 'Vit', color: '#6e9f18' },
    { name: 'Playwright', group: 'core', tab: 'skills', short: 'PW', color: '#2ead33' },

    // Everything I reach for around the code — the "Tools" pill.
    { name: 'Firebase', group: 'tooling', tab: 'tools', short: 'FB', color: '#ffca28' },
    { name: 'Git', group: 'tooling', tab: 'tools', short: 'Git', color: '#f05033' },
    { name: 'GitHub', group: 'tooling', tab: 'tools', short: 'GH', color: '#e8ecf4' },
    { name: 'Vite', group: 'tooling', tab: 'tools', short: 'Vt', color: '#bd34fe' },
    { name: 'Node.js', group: 'tooling', tab: 'tools', short: 'Nd', color: '#5fa04e' },
    { name: 'Expo', group: 'tooling', tab: 'tools', short: 'Ex', color: '#e8ecf4' },
    { name: 'Turborepo', group: 'tooling', tab: 'tools', short: 'Tb', color: '#ef4444' },
    { name: 'TanStack Query', group: 'tooling', tab: 'tools', short: 'TQ', color: '#ff4154' },
    { name: 'Zustand', group: 'tooling', tab: 'tools', short: 'Zu', color: '#f59e0b' },
    { name: 'Zod', group: 'tooling', tab: 'tools', short: 'Zod', color: '#3068b7' },
    { name: 'Cloud Functions', group: 'tooling', tab: 'tools', short: 'CF', color: '#ffa000' },
    { name: 'VS Code', group: 'tooling', tab: 'tools', short: 'VSC', color: '#007acc' },
    { name: 'Figma', group: 'tooling', tab: 'tools', short: 'Fig', color: '#f24e1e' },
    { name: 'Docker', group: 'tooling', tab: 'tools', short: 'Dk', color: '#2496ed' },
    { name: 'GitLab CI', group: 'tooling', tab: 'tools', short: 'GL', color: '#fc6d26' },
    { name: 'GitHub Actions', group: 'tooling', tab: 'tools', short: 'GA', color: '#2088ff' },
    { name: 'Cloudflare', group: 'tooling', tab: 'tools', short: 'CF', color: '#f38020' },
    { name: 'pm2', group: 'tooling', tab: 'tools', short: 'pm2', color: '#2b037a' },
    { name: 'Claude Code', group: 'tooling', tab: 'tools', short: 'CC', color: '#d97757' },
  ],

  experience: [
    {
      id: 'exp-alia',
      role: { uz: 'Frontend team lead', en: 'Frontend team lead' },
      company: 'A.L.I.A. Learning Center',
      period: { uz: 'Iyun 2026 — hozir', en: 'June 2026 — present' },
      description: {
        uz: 'Oʻquv markazlari uchun CRM (alia.uz). Butun frontendni JSX dan qatʼiy TypeScriptga oʻtkazdim (repodagi 440+ commitdan 128 tasi meniki). Jamoa uchun kod qoidalari va hujjatlar yozdim, shunda har bir frontend dasturchi bir xil tuzilmada ishlaydi. Ikki bosqichli kirish, developer va super-admin panellari, telefon dublikatini tekshirish va oʻqituvchi KPI ekranlarini yaratdim.',
        en: 'A CRM for training centers (alia.uz). Migrated the whole frontend from JSX to strict TypeScript (128 of the repo\'s 440+ commits are mine). Wrote the team\'s coding rules and docs so every frontend developer follows the same structure. Built two-step login, developer and super-admin panels, duplicate-phone checks and teacher KPI screens.',
      },
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query'],
    },
    {
      id: 'exp-freelance',
      role: { uz: 'Freelance dasturchi — veb, mobil, Telegram botlar', en: 'Freelance developer — web, mobile, Telegram bots' },
      company: 'Freelance',
      period: { uz: 'May 2025 — hozir', en: 'May 2025 — present' },
      description: {
        uz: 'Santexnika doʻkoni uchun e-commerce platformasi: sayt, Android ilova, desktop va doʻkon TV ekrani bitta bazada (~500 mahsulot, 2026-yil oktabrgacha doʻkonda ishlatilgan). AI yordamida mahsulot kiritish: admin rasm yuklaydi, Gemini Vision tayyor katalog kartochkasini qaytaradi.',
        en: 'An e-commerce platform for a plumbing store: website, Android app, desktop and in-store TV screen on one database (~500 products, used in the store until October 2026). AI-assisted product entry: the admin uploads a photo and Gemini Vision returns a ready catalog card.',
      },
      stack: ['Next.js', 'React Native', 'Firebase', 'Gemini', 'Telegram'],
    },
    {
      id: 'exp-fullstack',
      role: { uz: 'Fullstack mustaqil loyihalar', en: 'Independent fullstack projects' },
      company: 'GitHub',
      period: { uz: '2026', en: '2026' },
      description: {
        uz: 'NestJS + PostgreSQL backendli loyihalar (Gashtak, Savdo CRM, Hamyon) va Google Playga chiqqan ilova (Memory Game).',
        en: 'Projects with NestJS + PostgreSQL backends (Gashtak, Savdo CRM, Hamyon) and an app released on Google Play (Memory Game).',
      },
      stack: ['NestJS', 'PostgreSQL', 'Prisma', 'React Native'],
    },
    {
      id: 'exp-proteach',
      role: { uz: 'Frontend yoʻnalishi talabasi', en: 'Frontend student' },
      company: 'Pro Teach',
      period: { uz: 'Sentyabr 2024 — Avgust 2025', en: 'September 2024 — August 2025' },
      description: {
        uz: 'Oʻquv markazda avval kompyuter savodxonligini, keyin frontend dasturlashni oʻrgandim. Shu yerda HTML, CSS, JavaScript va Reactni noldan oʻzlashtirdim.',
        en: 'Studied computer literacy and then frontend development at the training centre. This is where I picked up HTML, CSS, JavaScript and React from scratch.',
      },
      stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
  ],

  // `href: null` renders the handle as plain text instead of a dead link — fill in
  // the real profile URL and it turns into a link with no component change.
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Abdulmajidkhan007',
      handle: '@Abdulmajidkhan007',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/abdulmajid-sharipov-profile',
      handle: '/in/abdulmajid-sharipov-profile',
    },
    {
      label: 'Telefon',
      href: 'tel:+998908545603',
      handle: '+998 90 854 56 03',
    },
    {
      label: 'Telegram',
      href: 'https://t.me/abdulmajid_sharipov',
      handle: '@abdulmajid_sharipov',
    },
    {
      label: 'Email',
      href: 'mailto:abdulmajidsharipovish@gmail.com',
      handle: 'abdulmajidsharipovish@gmail.com',
    },
  ],
}

export const projectCategories = ['all', 'web', '3d', 'mobile', 'tool'] as const
export type ProjectFilter = (typeof projectCategories)[number]
