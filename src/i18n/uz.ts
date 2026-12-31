export const uz = {
  /** Har sahifaning <title> va description'i (route'lar: src/routes.ts). */
  pages: {
    home: {
      title: 'Abdulmajid Sharipov | Full-stack Developer',
      description:
        'Full-stack dasturchi: React 19, TypeScript, Next.js, React Native, NestJS va PostgreSQL. Google Playda ilova, 5 ta jonli loyiha.',
    },
    about: {
      title: 'Men haqimda | Abdulmajid Sharipov',
      description:
        'Qoʻqonlik full-stack dasturchi: veb, React Native mobil ilova va NestJS + PostgreSQL backend. 2 yil dasturlashda, 6 ta loyiha va ilova.',
    },
    projects: {
      title: 'Loyihalar | Abdulmajid Sharipov',
      description:
        'Gashtak messenjeri, Google Playdagi Memory Game, Lahza, Organick, Hamyon va boshqa loyihalar: holati, stack va jonli havolalar.',
    },
    skills: {
      title: 'Koʻnikmalar | Abdulmajid Sharipov',
      description:
        'React 19, TypeScript, Next.js 16, React Native (bare CLI), Node.js/NestJS, PostgreSQL/Prisma 7 va Three.js.',
    },
    experience: {
      title: 'Tajriba | Abdulmajid Sharipov',
      description:
        'A.L.I.A. oʻquv markazi CRM frontend team lead, freelance e-commerce va mustaqil full-stack loyihalar.',
    },
    contact: {
      title: 'Bogʻlanish | Abdulmajid Sharipov',
      description: 'Loyiha yoki ish taklifi boʻyicha yozing: Telegram, email yoki telefon. 24 soat ichida javob beraman.',
    },
    links: {
      title: 'Havolalar | Abdulmajid Sharipov',
      description: 'Abdulmajid Sharipovning barcha saytlari, ilovalari, oʻyinlari va kanallari: har biri nima ekani bilan.',
    },
    lab: {
      title: '3D Lab · Okean | Abdulmajid Sharipov',
      description: 'Three.js bilan qurilgan interaktiv okean sahnasi: qayiqni boshqaring, suv ostiga shoʻngʻing.',
    },
    notFound: {
      title: 'Sahifa topilmadi | Abdulmajid Sharipov',
      description: 'Bunday sahifa yoʻq.',
      back: 'Bosh sahifaga qaytish',
    },
  },

  nav: {
    home: 'Bosh sahifa',
    about: 'Men haqimda',
    projects: 'Loyihalar',
    skills: 'Koʻnikmalar',
    experience: 'Tajriba',
    contact: 'Bogʻlanish',
    links: 'Havolalar',
    menu: 'Menyu',
    close: 'Yopish',
    switchLanguage: 'Tilni almashtirish',
    switchTheme: 'Mavzuni almashtirish',
    lab: '3D Lab',
  },


  loading: {
    booting: 'Tizim ishga tushmoqda',
    ready: 'Tayyor',
    hint: 'Yuklanmoqda…',
  },

  hero: {
    greeting: 'Salom, men',
    scroll: 'Pastga suring',
    cta: 'Mening ishlarimni koʻrish',
    ctaSecondary: 'Bogʻlanish',
    available: 'Ish takliflariga ochiqman',
  },

  work: {
    eyebrow: 'Ishlar',
    title: 'Tanlangan ishlar',
    role: 'Mening rolim',
    open: 'Ochish',
    tech: 'Texnologiyalar',
    all: 'Barcha loyihalar',
    ctaTitle: 'Vazifangiz bormi? Gaplashamiz',
    ctaBody: 'Nima kerakligini yozing, 24 soat ichida javob beraman.',
    ctaLink: 'Bogʻlanish',
    items: [
      { id: 'vodiy', status: 'Yopiq sinovda', result: 'Qoʻqon haqidagi 3D oʻyin brauzerda, oʻrnatmasdan ochiladi.', role: 'Oʻyin, server va Android ilova' },
      { id: 'memory-game', status: 'Google Playda', result: 'Bitta oʻyin dvigateli ham brauzerda, ham Android ilovada ishlaydi.', role: 'Ilova, server va Google Playga chiqarish' },
      { id: 'lahza', status: 'Google Playda', result: 'Rasm va qisqa video ulashadigan ilova Google Playgacha yetkazildi.', role: 'Mobil ilova, veb va admin panel' },
      { id: 'gashtak', status: 'Beta', result: 'Oʻzbekcha messenjer oʻz serverida ishlaydi: chat, kanal va ovozli qoʻngʻiroq.', role: 'Server, veb, desktop va Android' },
    ],
  },

  principles: {
    eyebrow: 'Tamoyillar',
    title: 'Qanday ishlayman',
    items: [
      { title: 'Qatʼiy TypeScript', body: 'any yoʻq: tiplar frontenddan backendgacha bitta.' },
      { title: 'Tekshirilgan natija', body: 'Typecheck, lint va testdan oʻtmagan kodni tayyor demayman.' },
      { title: 'Avval telefon', body: 'Har bir sahifa 375px ekranda ham qulay boʻlishi kerak.' },
      { title: 'Jamoa uchun kod', body: 'Qoidalar va hujjat bor, keyingi dasturchi tez tushunadi.' },
    ],
  },

  about: {
    eyebrow: '01 / Men haqimda',
    title: 'Kod va vizual tajriba oraligʻida',
    skillsTitle: 'Asosiy koʻnikmalar',
    skillsHint: 'Ikonka ustiga bosing yoki suring',
    avatarBadge: 'AI avatar',
    resume: 'Rezyumeni yuklab olish',
  },

  projects: {
    eyebrow: '02 / Loyihalar',
    title: 'Tanlangan ishlar',
    subtitle: 'Har biri alohida muammoni yechish uchun qurilgan.',
    filters: {
      all: 'Barchasi',
      web: 'Veb',
      '3d': '3D',
      mobile: 'Mobil',
      tool: 'Asboblar',
    },
    live: 'Jonli koʻrish',
    app: 'Ilovani yuklab olish',
    video: 'Treyler',
    gitlab: 'GitLab',
    private: 'Private',
    privateNote:
      'Koʻp loyihalarim tijorat mahsuloti — kodni nusxalashdan himoya qilish uchun repolar yopiq (private). Kodni ish beruvchiga soʻrov boʻyicha koʻrsataman.',
    code: 'Kod',
    details: 'Batafsil',
    featured: 'Tanlangan',
    empty: 'Bu kategoriyada loyiha yoʻq.',
  },

  skills: {
    eyebrow: '03 / Koʻnikmalar',
    title: 'Texnologiyalar sferasi',
    subtitle: 'Sferani aylantiring yoki koʻnikma ustiga bosing.',
    hint: 'Sudrab aylantiring',
    tabs: {
      skills: 'Koʻnikmalar',
      tools: 'Asboblar',
    },
  },

  experience: {
    eyebrow: '04 / Tajriba',
    title: 'Yoʻlim',
    stack: 'Stack',
  },

  contact: {
    eyebrow: '05 / Bogʻlanish',
    title: 'Keling, birga ishlaymiz',
    subtitle: 'Loyihangiz haqida yozing — 24 soat ichida javob beraman.',
    name: 'Ismingiz',
    namePlaceholder: 'Ism Familya',
    email: 'Email (ixtiyoriy)',
    emailPlaceholder: 'siz@example.com',
    phone: 'Telefon',
    phonePlaceholder: '+998 90 123 45 67',
    telegram: 'Telegram (ixtiyoriy)',
    telegramPlaceholder: '@username',
    message: 'Xabar',
    messagePlaceholder: 'Loyihangiz haqida qisqacha…',
    submit: 'Yuborish',
    sending: 'Yuborilmoqda…',
    successTitle: 'Xabar yuborildi',
    successBody: 'Rahmat! Tez orada javob beraman.',
    sendAnother: 'Yana yuborish',
    errorGeneric: 'Xabar yuborilmadi. Iltimos, qayta urinib koʻring',
    errorFallback: 'yoki Telegramda yozing:',
    errors: {
      nameRequired: 'Ismingizni kiriting',
      emailInvalid: 'Email notoʻgʻri koʻrinadi',
      emailDomain: 'Bu email domeni pochta qabul qilmaydi',
      phoneRequired: 'Telefon raqamini kiriting',
      phoneInvalid: '+998 va 9 ta raqam kiriting',
      telegramInvalid: 'Username 5–32 belgi: harf, raqam, _ (masalan @username)',
      messageRequired: 'Xabar yozing',
      messageShort: 'Kamida 10 ta belgi kiriting',
    },
    directTitle: 'Toʻgʻridan-toʻgʻri',
  },

  links: {
    eyebrow: 'Havolalar',
    title: 'Hammasi bir joyda',
    subtitle: 'Avval loyihalar, pastda aloqa. Har loyihaning hamma havolasi bitta kartada.',
    all: 'Barcha havolalar',
    projects: 'Loyihalar',
    contact: 'Aloqa',
    more: 'Boshqa tarmoqlar va aloqa',
    categories: {
      games: 'Oʻyinlar',
      apps: 'Ilovalar',
      services: 'Xizmatlar',
    },
    web: 'Veb',
    play: 'Play Market',
    bot: 'Telegram bot',
    demo: 'Demo',
    noIos: 'iOS hozircha yoʻq',
    closedTest: 'Ilova yopiq testda',
    testSteps: {
      group: 'Testerlar guruhiga qoʻshiling',
      optIn: '«Become a tester» ni bosing',
      install: 'Play Marketdan oʻrnating',
    },
    testNote: 'Uchala qadamda ham telefoningizdagi Google akkaunt boʻlsin.',
  },

  footer: {
    tagline: 'React, Three.js va juda koʻp qahva bilan qurilgan.',
    rights: 'Barcha huquqlar himoyalangan.',
    backToTop: 'Yuqoriga',
  },
}

/** The Uzbek dictionary defines the shape; every other language must satisfy it. */
export type Dictionary = typeof uz
