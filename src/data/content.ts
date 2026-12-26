import type { ClosedTest, SiteContent } from '@/types'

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
// Yopiq testga kirish: avval guruh, keyin opt-in, keyin oʻrnatish.
const closedTest = (packageId: string): ClosedTest => ({
  group: 'https://groups.google.com/g/mobile-testers-app',
  optIn: `https://play.google.com/apps/testing/${packageId}`,
  install: `https://play.google.com/store/apps/details?id=${packageId}`,
})
const CASES = 'https://github.com/Abdulmajidkhan007/Abdulmajidkhan007/blob/main/case-studies'

export const content: SiteContent = {
  profile: {
    name: 'Abdulmajid Sharipov',
    role: {
      uz: 'Full-stack Developer',
      en: 'Full-stack Developer',
      ru: 'Full-stack Developer',
    },
    location: { uz: 'Qoʻqon, Oʻzbekiston', en: 'Qoqon, Uzbekistan', ru: 'Коканд, Узбекистан' },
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
      ru: [
        'Full-stack Developer',
        'Работаю с React и TypeScript',
        'Создаю веб- и мобильные приложения',
        'Оживляю интерфейсы',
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
      ru: [
        'Создаю чистые, переиспользуемые и масштабируемые приложения на React и TypeScript: фронтенд, мобильные приложения на React Native и бэкенд на Node.js/NestJS + PostgreSQL. Архитектура компонентов, управление состоянием и дизайн API — моя ежедневная работа.',
        'Точные до пикселя адаптивные интерфейсы на TailwindCSS, MUI и Bootstrap; плавная анимация на Framer Motion и GSAP. В последних проектах добавились React Native и Three.js.',
        'Делал с нуля до конца приложения реального времени, системы авторизации и админ-панели. Особое внимание уделяю производительности и качеству кода.',
      ],
    },
    // Faqat tekshirsa bo'ladigan raqamlar (2026-12-11): dasturlash 2024-yil
    // sentyabrdan (Pro Teach). "Loyiha va ilovalar" — haqiqiy jonli yoki
    // ishlatilgan sanasi bor 6 ta: ATOYO, Memory Game, Lahza, Gashtak, Organick,
    // shu sayt. Savdo CRM (ishlab chiqilmoqda), Hamyon (jonli havola yo'q) va
    // to'xtatilgan botlar sanalmaydi. Real do'kon — Atoyo (oktabrgacha).
    stats: [
      { value: '2', label: { uz: 'yil dasturlashda', en: 'years of coding', ru: 'года в программировании' } },
      { value: '6', label: { uz: 'loyiha va ilova', en: 'projects and apps', ru: 'проектов и приложений' } },
      { value: '1', label: { uz: 'real doʻkonda ishlatilgan', en: 'real store used it', ru: 'реальный магазин пользовался' } },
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
        ru: 'E-commerce для магазина сантехники в Коканде: сайт, Android-приложение, десктоп, iOS (PWA), Telegram-бот, админ-панель и TV-экран в магазине на одной базе. AI: анализ фото и карточки каталога через Gemini, описания через Anthropic, перевод uz→en/ru. Склад и отчёты, оптовый кабинет, импорт из Excel. ~500 товаров, использовался в магазине; остановлен в октябре 2026.',
      },
      category: 'web',
      kinds: [{ uz: 'Sayt', en: 'Site', ru: 'Сайт' }, { uz: 'Ilova', en: 'App', ru: 'Приложение' }, { uz: 'Bot', en: 'Bot', ru: 'Бот' }, { uz: 'Admin panel', en: 'Admin panel', ru: 'Админ-панель' }, { uz: 'TV ekran', en: 'TV screen', ru: 'TV-экран' }, { uz: 'Toʻxtatilgan', en: 'Stopped', ru: 'Остановлен' }],
      tags: ['Next.js 16', 'React Native', 'Firebase', 'Gemini', 'Anthropic'],
      image: '/images/projects/project-1.svg',
      imageHd: '/images/projects/project-1.webp',
      // Private repo: no code link, only the case study.
      details: `${DOCS}/KEYS-ATOYO.md`,
      year: 2026,
      demo: 'https://nafisoft.uz/demo-atoyo.html',
      links: {
        category: 'services',
        brief: { uz: 'Santexnika doʻkoni tizimi: sayt, ilova, bot va ombor. Namuna maʼlumotli demosini ochib koʻring.', en: 'A plumbing store system: site, app, bot and stock. Open the demo with sample data.', ru: 'Система магазина сантехники: сайт, приложение, бот и склад. Откройте демо с тестовыми данными.' },
        badge: { uz: 'Toʻxtatilgan', en: 'Stopped', ru: 'Остановлен' },
      },
      featured: true,
    },
    {
      id: 'memory-game',
      private: true,
      title: 'Memory Game',
      description: {
        uz: 'Xotira oʻyini: veb (PWA) va Android, bitta umumiy oʻyin dvigateli ustida. Google Playda chiqqan. Reyting jadvali, Google Play Billing, Play Games bulutli saqlash, 3 til (uz/ru/en).',
        en: 'A memory game for web (PWA) and Android on one shared game engine. Released on Google Play. Leaderboard, Google Play Billing, Play Games cloud save, 3 languages (uz/ru/en).',
        ru: 'Игра на память для веба (PWA) и Android на одном общем игровом движке. Опубликована в Google Play. Таблица рекордов, Google Play Billing, облачные сохранения Play Games, 3 языка (uz/ru/en).',
      },
      category: 'mobile',
      kinds: [{ uz: 'Veb (PWA)', en: 'Web (PWA)', ru: 'Веб (PWA)' }, { uz: 'Google Play', en: 'Google Play', ru: 'Google Play' }],
      tags: ['React 19', 'React Native', 'Fastify', 'PostgreSQL'],
      image: '/images/projects/shots/memory-game.webp',
      live: 'https://memory.nafisoft.uz',
      app: 'https://play.google.com/store/apps/details?id=uz.nafi.memorygame',
      year: 2026,
      noIos: true,
      links: {
        category: 'games',
        brief: { uz: 'Xotira oʻyini: bir xil juft kartalarni toping. Telefonda yoki brauzerda.', en: 'A memory game: find the matching pairs. On your phone or in the browser.', ru: 'Игра на память: находите одинаковые пары. На телефоне или в браузере.' },
      },
    },
    {
      id: 'vodiy',
      private: true,
      title: 'Vodiy: Tirik Shahar',
      description: {
        uz: 'Qoʻqon haqida onlayn 3D oʻyin: bozorda savdolashing, taksi haydang, odamlar sizni eslab qoladi. Brauzerda va Telegramda oʻynaladi, Android ilova Google Playda yopiq sinovda.',
        en: 'An online 3D game about Kokand: haggle at the bazaar, drive a taxi, and people remember what you did. Plays in the browser and in Telegram; the Android app is in closed testing on Google Play.',
        ru: 'Онлайн 3D-игра о Коканде: торгуйтесь на базаре, водите такси, а жители запомнят ваши поступки. Работает в браузере и в Telegram; Android-приложение на закрытом тестировании в Google Play.',
      },
      category: '3d',
      kinds: [{ uz: 'Oʻyin', en: 'Game', ru: 'Игра' }, { uz: 'Veb', en: 'Web', ru: 'Веб' }, { uz: 'Yopiq sinovda', en: 'Closed testing', ru: 'Закрытый тест' }],
      tags: ['3D', 'Web', 'Android', 'Telegram'],
      image: '/images/projects/vodiy.svg',
      live: 'https://vodiy.nafisoft.uz',
      video: 'https://youtu.be/W6MZWABv5EY',
      year: 2026,
      closedTest: closedTest('uz.nafi.vodiy'),
      telegramBot: 'https://t.me/VodiyGameBot',
      links: {
        category: 'games',
        brief: { uz: 'Qoʻqon haqida onlayn 3D oʻyin: bozorda savdolashing, taksi haydang, odamlar sizni eslab qoladi.', en: 'An online 3D game about Kokand: haggle at the bazaar, drive a taxi, and people remember what you did.', ru: 'Онлайн 3D-игра о Коканде: торгуйтесь на базаре, водите такси, а жители запоминают ваши поступки.' },
      },
    },
    {
      id: 'savdo-crm',
      private: true,
      title: 'Savdo CRM',
      description: {
        uz: 'Ombor + savdo + kassa tizimi; birinchi mijoz — Atoyo (ulgurji va dona, $ va soʻm). 8 rol va ruxsatlar, kirim, sotuv, toʻlov, qaytarish, kassa smenasi, inkassatsiya, Excel import, oflayn rejim (PIN), Telegram xabarlari, uz/ru/en. Ishlab chiqilmoqda.',
        en: 'A warehouse + sales + cash register system; first client is Atoyo (wholesale and retail, USD and UZS). 8 roles and permissions, receiving, sales, payments, returns, cash shifts, cash collection, Excel import, offline mode (PIN), Telegram alerts, uz/ru/en. In development.',
        ru: 'Система склада, продаж и кассы; первый клиент — Atoyo (опт и розница, USD и сумы). 8 ролей и прав, приход, продажи, оплаты, возвраты, кассовые смены, инкассация, импорт из Excel, офлайн-режим (PIN), уведомления в Telegram, uz/ru/en. В разработке.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app', ru: 'Веб-приложение' }, { uz: 'Ishlab chiqilmoqda', en: 'In development', ru: 'В разработке' }],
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
        ru: 'Социальное приложение в стиле Instagram: лента, stories, reels, директ и админ-панель. Bare React Native CLI, типизированная навигация, серверное состояние с офлайн-кэшем. На закрытом тестировании и в разработке (есть Android APK, в Play Store нет).',
      },
      category: 'mobile',
      kinds: [{ uz: 'Ilova', en: 'App', ru: 'Приложение' }, { uz: 'Veb', en: 'Web', ru: 'Веб' }, { uz: 'Admin panel', en: 'Admin panel', ru: 'Админ-панель' }, { uz: 'Ishlab chiqilmoqda', en: 'In development', ru: 'В разработке' }],
      tags: ['React Native', 'TanStack Query', 'Zustand', 'Firebase'],
      image: '/images/projects/shots/lahza.webp',
      live: 'https://lahza-app.uz',
      details: `${CASES}/lahza.md`,
      year: 2026,
      closedTest: closedTest('uz.nafi.lahza'),
      links: {
        category: 'apps',
        brief: { uz: 'Rasm va qisqa videolarni ulashadigan ijtimoiy ilova.', en: 'A social app for sharing photos and short videos.', ru: 'Социальное приложение для фото и коротких видео.' },
        badge: { uz: 'Ishlab chiqilmoqda', en: 'In development', ru: 'В разработке' },
      },
    },
    {
      id: 'gashtak',
      private: true,
      title: 'Gashtak',
      description: {
        uz: 'Oʻzbek tilidagi messenjer: chat, guruh, kanal va ovozli qoʻngʻiroq. Veb, desktop va Android (beta). Oʻz serverida, real vaqt (Socket.IO) va WebRTC qoʻngʻiroqlar.',
        en: 'An Uzbek-language messenger: chats, groups, channels and voice calls. Web, desktop and Android (beta). Self-hosted, real-time (Socket.IO) and WebRTC calls.',
        ru: 'Мессенджер на узбекском языке: чаты, группы, каналы и голосовые звонки. Веб, десктоп и Android (бета). Свой сервер, реальное время (Socket.IO) и звонки через WebRTC.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb', en: 'Web', ru: 'Веб' }, { uz: 'Desktop', en: 'Desktop', ru: 'Десктоп' }, { uz: 'Android (beta)', en: 'Android (beta)', ru: 'Android (бета)' }],
      tags: ['NestJS', 'PostgreSQL', 'Socket.IO', 'WebRTC', 'React 19', 'Electron', 'React Native'],
      image: '/images/projects/shots/gashtak.webp',
      live: 'https://gashtak-app.uz',
      details: `${CASES}/gashtak.md`,
      year: 2026,
      links: {
        category: 'apps',
        brief: { uz: 'Oʻzbekcha messenjer: yozishmalar, guruhlar va kanallar.', en: 'An Uzbek messenger: chats, groups and channels.', ru: 'Узбекский мессенджер: чаты, группы и каналы.' },
        badge: { uz: 'Ishlab chiqilmoqda', en: 'In development', ru: 'В разработке' },
      },
    },
    {
      id: 'hamyon',
      title: 'Hamyon',
      description: {
        uz: 'Shaxsiy moliya ilovasi: tezkor matnli kiritish (kecha 27000ga taksi), hamyonlar, byudjetlar, hisobotlar; uz/ru, dark/light.',
        en: 'A personal finance app: quick text entry (kecha 27000ga taksi), wallets, budgets, reports; uz/ru, dark/light.',
        ru: 'Приложение для личных финансов: быстрый ввод текстом (kecha 27000ga taksi), кошельки, бюджеты, отчёты; uz/ru, тёмная/светлая тема.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app', ru: 'Веб-приложение' }],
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
        ru: 'Интернет-магазин органических продуктов: интерфейс на трёх языках, вход через Google / email / SMS, тёмная/светлая тема, админ-панель и заказы в Telegram.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb sayt', en: 'Website', ru: 'Веб-сайт' }, { uz: 'Admin panel', en: 'Admin panel', ru: 'Админ-панель' }],
      tags: ['React 19', 'Redux Toolkit', 'Firebase', 'Playwright'],
      image: '/images/projects/project-4.svg',
      imageHd: '/images/projects/project-4.webp',
      live: 'https://organick-e1c5a.web.app',
      details: `${DOCS}/organick_org.md`,
      year: 2026,
      links: {
        category: 'services',
        brief: { uz: 'Organik oziq-ovqat doʻkoni: katalog, savat va admin panel, uch tilda.', en: 'An organic food store: catalog, cart and admin panel in three languages.', ru: 'Магазин органических продуктов: каталог, корзина и админ-панель на трёх языках.' },
      },
    },
    {
      id: 'kidswear',
      private: true,
      title: 'KidsWear',
      description: {
        uz: 'Bolalar kiyimi doʻkoni: veb sayt va Android ilova bitta kod bazasida. Qurilmoqda, katalog hali toʻldirilmoqda.',
        en: 'A kids’ clothing store: a website and an Android app in one codebase. In development; the catalog is still being filled.',
        ru: 'Магазин детской одежды: сайт и Android-приложение в одной кодовой базе. В разработке, каталог ещё наполняется.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb sayt', en: 'Website', ru: 'Веб-сайт' }, { uz: 'Ilova', en: 'App', ru: 'Приложение' }, { uz: 'Qurilmoqda', en: 'In development', ru: 'В разработке' }],
      tags: ['React 19', 'MUI', 'React Native', 'Fastify', 'PostgreSQL'],
      image: '/images/projects/kidswear.svg',
      live: 'https://kidswear.nafisoft.uz',
      year: 2026,
      links: {
        category: 'services',
        brief: { uz: 'Bolalar kiyimi doʻkoni. Katalog hali toʻldirilmoqda.', en: 'A kids’ clothing store. The catalog is still being filled.', ru: 'Магазин детской одежды. Каталог ещё наполняется.' },
        badge: { uz: 'Qurilmoqda', en: 'In development', ru: 'В разработке' },
      },
    },
    {
      id: 'telegram-bots',
      title: 'Telegram Bots',
      description: {
        uz: 'Bitta monorepodagi 16 ta Telegram bot, bitta buyruq bilan ishga tushadi. Hozir toʻxtatilgan, kod ochiq.',
        en: '16 Telegram bots in one monorepo, started with a single command. Currently stopped; the code is public.',
        ru: '16 Telegram-ботов в одном монорепозитории, запускаются одной командой. Сейчас остановлены, код открыт.',
      },
      category: 'tool',
      kinds: [{ uz: 'Bot', en: 'Bot', ru: 'Бот' }, { uz: 'Toʻxtatilgan', en: 'Stopped', ru: 'Остановлен' }],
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
        ru: 'CRM для учебных центров, командный проект: я руковожу фронтендом.',
      },
      category: 'web',
      kinds: [{ uz: 'Veb ilova', en: 'Web app', ru: 'Веб-приложение' }, { uz: 'Jamoaviy', en: 'Team project', ru: 'Командный проект' }],
      tags: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind v4', 'TanStack Query'],
      image: '/images/projects/project-5.svg',
      repo: 'https://github.com/nurulloh-coder-dev/learning-center-front',
      year: 2026,
      live: 'https://alia.uz',
      links: {
        category: 'services',
        brief: { uz: 'Oʻquv markazlari uchun CRM. Jamoaviy loyiha, men frontend qismidaman.', en: 'A CRM for training centers. A team project; I work on the frontend.', ru: 'CRM для учебных центров. Командный проект, я отвечаю за фронтенд.' },
      },
    },
    {
      id: 'uzbek-tg',
      title: 'uzbek-tg',
      description: {
        uz: 'Android uchun uchinchi tomon Telegram mijozi. Prototip.',
        en: 'A third-party Telegram client for Android. Prototype.',
        ru: 'Сторонний Telegram-клиент для Android. Прототип.',
      },
      category: 'mobile',
      kinds: [{ uz: 'Android', en: 'Android', ru: 'Android' }, { uz: 'Prototip', en: 'Prototype', ru: 'Прототип' }],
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
        ru: 'Telegram-бот каталога для магазинов: админ публикует товар (фото + текст) в группу, клиент заказывает в одно касание, операторы подтверждают и доставляют. Использовался в Atoyo; сейчас остановлен.',
      },
      category: 'tool',
      kinds: [{ uz: 'Bot', en: 'Bot', ru: 'Бот' }, { uz: 'Toʻxtatilgan', en: 'Stopped', ru: 'Остановлен' }],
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
        ru: 'Этот самый сайт. Поле частиц на Three.js с собственными шейдерами, анимации GSAP ScrollTrigger и WebGL-бандл вне критического пути.',
      },
      category: '3d',
      kinds: [{ uz: 'Veb sayt', en: 'Website', ru: 'Веб-сайт' }],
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
      role: { uz: 'Frontend team lead', en: 'Frontend team lead', ru: 'Frontend team lead' },
      company: 'A.L.I.A. Learning Center',
      period: { uz: 'Iyun 2026 — hozir', en: 'June 2026 — present', ru: 'Июнь 2026 — сейчас' },
      description: {
        uz: 'Oʻquv markazlari uchun CRM (alia.uz). Butun frontendni JSX dan qatʼiy TypeScriptga oʻtkazdim (repodagi 440+ commitdan 128 tasi meniki). Jamoa uchun kod qoidalari va hujjatlar yozdim, shunda har bir frontend dasturchi bir xil tuzilmada ishlaydi. Ikki bosqichli kirish, developer va super-admin panellari, telefon dublikatini tekshirish va oʻqituvchi KPI ekranlarini yaratdim.',
        en: 'A CRM for training centers (alia.uz). Migrated the whole frontend from JSX to strict TypeScript (128 of the repo\'s 440+ commits are mine). Wrote the team\'s coding rules and docs so every frontend developer follows the same structure. Built two-step login, developer and super-admin panels, duplicate-phone checks and teacher KPI screens.',
        ru: 'CRM для учебных центров (alia.uz). Перевёл весь фронтенд с JSX на строгий TypeScript (128 из 440+ коммитов репозитория — мои). Написал правила кода и документацию для команды, чтобы все фронтенд-разработчики работали в одной структуре. Сделал двухэтапный вход, панели разработчика и супер-админа, проверку дублей телефона и экраны KPI учителей.',
      },
      stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'TanStack Query'],
    },
    {
      id: 'exp-freelance',
      role: { uz: 'Freelance dasturchi — veb, mobil, Telegram botlar', en: 'Freelance developer — web, mobile, Telegram bots', ru: 'Freelance-разработчик — веб, мобильные приложения, Telegram-боты' },
      company: 'Freelance',
      period: { uz: 'May 2025 — hozir', en: 'May 2025 — present', ru: 'Май 2025 — сейчас' },
      description: {
        uz: 'Santexnika doʻkoni uchun e-commerce platformasi: sayt, Android ilova, desktop va doʻkon TV ekrani bitta bazada (~500 mahsulot, 2026-yil oktabrgacha doʻkonda ishlatilgan). AI yordamida mahsulot kiritish: admin rasm yuklaydi, Gemini Vision tayyor katalog kartochkasini qaytaradi.',
        en: 'An e-commerce platform for a plumbing store: website, Android app, desktop and in-store TV screen on one database (~500 products, used in the store until October 2026). AI-assisted product entry: the admin uploads a photo and Gemini Vision returns a ready catalog card.',
        ru: 'E-commerce платформа для магазина сантехники: сайт, Android-приложение, десктоп и TV-экран в магазине на одной базе (~500 товаров, использовалась в магазине до октября 2026). Ввод товаров с AI: админ загружает фото, а Gemini Vision возвращает готовую карточку каталога.',
      },
      stack: ['Next.js', 'React Native', 'Firebase', 'Gemini', 'Telegram'],
    },
    {
      id: 'exp-fullstack',
      role: { uz: 'Fullstack mustaqil loyihalar', en: 'Independent fullstack projects', ru: 'Самостоятельные fullstack-проекты' },
      company: 'GitHub',
      period: { uz: '2026', en: '2026', ru: '2026' },
      description: {
        uz: 'NestJS + PostgreSQL backendli loyihalar (Gashtak, Savdo CRM, Hamyon) va Google Playga chiqqan ilova (Memory Game).',
        en: 'Projects with NestJS + PostgreSQL backends (Gashtak, Savdo CRM, Hamyon) and an app released on Google Play (Memory Game).',
        ru: 'Проекты с бэкендом на NestJS + PostgreSQL (Gashtak, Savdo CRM, Hamyon) и приложение в Google Play (Memory Game).',
      },
      stack: ['NestJS', 'PostgreSQL', 'Prisma', 'React Native'],
    },
    {
      id: 'exp-proteach',
      role: { uz: 'Frontend yoʻnalishi talabasi', en: 'Frontend student', ru: 'Студент frontend-направления' },
      company: 'Pro Teach',
      period: { uz: 'Sentyabr 2024 — Avgust 2025', en: 'September 2024 — August 2025', ru: 'Сентябрь 2024 — Август 2025' },
      description: {
        uz: 'Oʻquv markazda avval kompyuter savodxonligini, keyin frontend dasturlashni oʻrgandim. Shu yerda HTML, CSS, JavaScript va Reactni noldan oʻzlashtirdim.',
        en: 'Studied computer literacy and then frontend development at the training centre. This is where I picked up HTML, CSS, JavaScript and React from scratch.',
        ru: 'Сначала изучал компьютерную грамотность, затем frontend-разработку в учебном центре. Здесь с нуля освоил HTML, CSS, JavaScript и React.',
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

  /**
   * The contact half of /havolalar, in the order it is shown. A group without
   * items stays hidden, so an account appears here once it exists.
   */
  contacts: [
    {
      id: 'personal',
      title: { uz: 'Menga yozing', en: 'Write to me', ru: 'Напишите мне' },
      items: [
        { title: 'Telefon', href: 'tel:+998908545603', label: '+998 90 854 56 03' },
        { title: 'Telegram', href: 'https://t.me/abdulmajid_sharipov', label: '@abdulmajid_sharipov', footer: true },
        {
          title: 'Telegram blog',
          href: 'https://t.me/AbdulmajidSharipov',
          label: '@AbdulmajidSharipov',
          description: { uz: 'IT, AI va shaxsiy fikrlar.', en: 'IT, AI and personal notes.', ru: 'IT, AI и личные заметки.' },
        },
      ],
    },
    {
      id: 'brand',
      title: { uz: 'Brendim: NafiSoft', en: 'My brand: NafiSoft', ru: 'Мой бренд: NafiSoft' },
      items: [
        {
          title: 'nafisoft.uz',
          href: 'https://nafisoft.uz',
          label: 'nafisoft.uz',
          description: { uz: 'Doʻkon va biznes uchun sayt, Telegram bot va ilova: xizmatlar va namunalar.', en: 'Websites, Telegram bots and apps for shops and businesses: services and samples.', ru: 'Сайты, Telegram-боты и приложения для магазинов и бизнеса: услуги и примеры.' },
        },
        {
          title: 'NafiSoft Telegram',
          href: 'https://t.me/NafiSoftUz',
          label: '@NafiSoftUz',
          description: { uz: 'Xizmatlar va yangi ishlar haqida kanal.', en: 'A channel about the services and new work.', ru: 'Канал об услугах и новых работах.' },
        },
      ],
    },
    {
      id: 'social',
      title: { uz: 'Ijtimoiy tarmoqlar', en: 'Social networks', ru: 'Социальные сети' },
      items: [
        {
          title: 'YouTube',
          href: 'https://www.youtube.com/@AbdulmajidkhanUz',
          label: '@AbdulmajidkhanUz',
          description: { uz: 'Oʻyin va ilovalarni qanday qurayotganim haqida videolar.', en: 'Videos on how I build games and apps.', ru: 'Видео о том, как я делаю игры и приложения.' },
          footer: true,
        },
        {
          title: 'LinkedIn',
          href: 'https://linkedin.com/in/abdulmajid-sharipov-profile',
          label: '/in/abdulmajid-sharipov-profile',
          description: { uz: 'Ish tajribam va kasbiy aloqa.', en: 'Work experience and professional contact.', ru: 'Опыт работы и деловые контакты.' },
          footer: true,
        },
        {
          title: 'GitHub',
          href: 'https://github.com/Abdulmajidkhan007',
          label: 'github.com/Abdulmajidkhan007',
          description: { uz: 'Ochiq kodli loyihalarim.', en: 'My open-source projects.', ru: 'Мои проекты с открытым кодом.' },
          footer: true,
        },
      ],
    },
    {
      // Gashtak and Lahza usernames go here once the accounts are open.
      id: 'own-apps',
      title: { uz: 'Meni oʻz ilovalarimdan toping', en: 'Find me in my own apps', ru: 'Найдите меня в моих приложениях' },
      items: [],
    },
  ],
}

export const projectCategories = ['all', 'web', '3d', 'mobile', 'tool'] as const
export type ProjectFilter = (typeof projectCategories)[number]
