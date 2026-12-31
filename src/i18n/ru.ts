import type { Dictionary } from './uz'

export const ru: Dictionary = {
  pages: {
    home: {
      title: 'Abdulmajid Sharipov | Full-stack Developer',
      description:
        'Full-stack разработчик: React 19, TypeScript, Next.js, React Native, NestJS и PostgreSQL. Приложение в Google Play, 5 живых проектов.',
    },
    about: {
      title: 'Обо мне | Abdulmajid Sharipov',
      description:
        'Full-stack разработчик из Коканда: веб, мобильные приложения на React Native и бэкенд на NestJS + PostgreSQL. 2 года в программировании, 6 проектов и приложений.',
    },
    projects: {
      title: 'Проекты | Abdulmajid Sharipov',
      description:
        'Мессенджер Gashtak, Memory Game в Google Play, Lahza, Organick, Hamyon и другие проекты: статус, стек и живые ссылки.',
    },
    skills: {
      title: 'Навыки | Abdulmajid Sharipov',
      description:
        'React 19, TypeScript, Next.js 16, React Native (bare CLI), Node.js/NestJS, PostgreSQL/Prisma 7 и Three.js.',
    },
    experience: {
      title: 'Опыт | Abdulmajid Sharipov',
      description:
        'Frontend team lead в CRM учебного центра A.L.I.A., freelance e-commerce и самостоятельные full-stack проекты.',
    },
    contact: {
      title: 'Контакты | Abdulmajid Sharipov',
      description: 'Напишите о проекте или предложении работы: Telegram, email или телефон. Отвечаю в течение 24 часов.',
    },
    links: {
      title: 'Ссылки | Abdulmajid Sharipov',
      description: 'Все сайты, приложения, игры и каналы Abdulmajid Sharipov, с кратким описанием каждого.',
    },
    lab: {
      title: '3D Lab · Океан | Abdulmajid Sharipov',
      description: 'Интерактивная сцена океана на Three.js: управляйте лодкой и ныряйте под воду.',
    },
    notFound: {
      title: 'Страница не найдена | Abdulmajid Sharipov',
      description: 'Такой страницы нет.',
      back: 'На главную',
    },
  },

  nav: {
    home: 'Главная',
    about: 'Обо мне',
    projects: 'Проекты',
    skills: 'Навыки',
    experience: 'Опыт',
    contact: 'Контакты',
    links: 'Ссылки',
    menu: 'Меню',
    close: 'Закрыть',
    switchLanguage: 'Сменить язык',
    switchTheme: 'Сменить тему',
    lab: '3D Lab',
  },

  loading: {
    booting: 'Запуск системы',
    ready: 'Готово',
    hint: 'Загрузка…',
  },

  hero: {
    greeting: 'Привет, я',
    scroll: 'Листайте вниз',
    cta: 'Посмотреть работы',
    ctaSecondary: 'Связаться',
    available: 'Открыт к предложениям',
  },

  work: {
    eyebrow: 'Работы',
    title: 'Избранные работы',
    role: 'Моя роль',
    open: 'Открыть',
    tech: 'Технологии',
    all: 'Все проекты',
    ctaTitle: 'Есть задача? Давайте обсудим',
    ctaBody: 'Напишите, что нужно, и я отвечу в течение 24 часов.',
    ctaLink: 'Связаться',
    items: [
      { id: 'vodiy', status: 'Закрытый тест', result: '3D-игра о Коканде открывается в браузере, без установки.', role: 'Игра, сервер и Android-приложение' },
      { id: 'memory-game', status: 'В Google Play', result: 'Один игровой движок работает и в браузере, и в Android-приложении.', role: 'Приложение, сервер и выпуск в Google Play' },
      { id: 'lahza', status: 'В Google Play', result: 'Приложение для фото и коротких видео, доведённое до Google Play.', role: 'Мобильное приложение, веб и админ-панель' },
      { id: 'gashtak', status: 'Бета', result: 'Узбекский мессенджер на своём сервере: чаты, каналы и голосовые звонки.', role: 'Сервер, веб, десктоп и Android' },
    ],
  },

  principles: {
    eyebrow: 'Принципы',
    title: 'Как я работаю',
    items: [
      { title: 'Строгий TypeScript', body: 'Без any: одни типы от фронтенда до бэкенда.' },
      { title: 'Сначала проверка', body: 'Код без typecheck, lint и тестов я не называю готовым.' },
      { title: 'Сначала телефон', body: 'Каждая страница должна быть удобной на экране 375px.' },
      { title: 'Код для команды', body: 'Правила и документация, чтобы следующий разработчик быстро разобрался.' },
    ],
  },

  about: {
    eyebrow: '01 / Обо мне',
    title: 'Между кодом и визуальным опытом',
    skillsTitle: 'Основные навыки',
    skillsHint: 'Нажмите или наведите на иконку',
    avatarBadge: 'AI-аватар',
    resume: 'Скачать резюме',
  },

  projects: {
    eyebrow: '02 / Проекты',
    title: 'Избранные работы',
    subtitle: 'Каждый сделан для решения конкретной задачи.',
    filters: {
      all: 'Все',
      web: 'Веб',
      '3d': '3D',
      mobile: 'Мобильные',
      tool: 'Инструменты',
    },
    live: 'Открыть',
    app: 'Скачать приложение',
    video: 'Трейлер',
    code: 'Код',
    gitlab: 'GitLab',
    private: 'Private',
    privateNote:
      'Большинство моих проектов — коммерческие продукты, поэтому репозитории закрыты (private), чтобы защитить код. Код показываю работодателю по запросу.',
    details: 'Подробнее',
    featured: 'Избранное',
    empty: 'В этой категории проектов нет.',
  },

  skills: {
    eyebrow: '03 / Навыки',
    title: 'Сфера технологий',
    subtitle: 'Вращайте сферу или нажмите на навык.',
    hint: 'Тяните, чтобы вращать',
    tabs: {
      skills: 'Навыки',
      tools: 'Инструменты',
    },
  },

  experience: {
    eyebrow: '04 / Опыт',
    title: 'Мой путь',
    stack: 'Стек',
  },

  contact: {
    eyebrow: '05 / Контакты',
    title: 'Давайте работать вместе',
    subtitle: 'Расскажите о проекте — отвечу в течение 24 часов.',
    name: 'Ваше имя',
    namePlaceholder: 'Имя Фамилия',
    email: 'Email (необязательно)',
    emailPlaceholder: 'you@example.com',
    phone: 'Телефон',
    phonePlaceholder: '+998 90 123 45 67',
    telegram: 'Telegram (необязательно)',
    telegramPlaceholder: '@username',
    message: 'Сообщение',
    messagePlaceholder: 'Коротко о вашем проекте…',
    submit: 'Отправить',
    sending: 'Отправка…',
    successTitle: 'Сообщение отправлено',
    successBody: 'Спасибо! Скоро отвечу.',
    sendAnother: 'Отправить ещё',
    errorGeneric: 'Сообщение не отправлено. Попробуйте ещё раз',
    errorFallback: 'или напишите в Telegram:',
    errors: {
      nameRequired: 'Введите имя',
      emailInvalid: 'Email выглядит неверным',
      emailDomain: 'Этот почтовый домен не принимает письма',
      phoneRequired: 'Введите номер телефона',
      phoneInvalid: 'Введите +998 и 9 цифр',
      telegramInvalid: 'Username: 5–32 символа, буквы, цифры, _ (например @username)',
      messageRequired: 'Напишите сообщение',
      messageShort: 'Минимум 10 символов',
    },
    directTitle: 'Напрямую',
  },

  links: {
    eyebrow: 'Ссылки',
    title: 'Всё в одном месте',
    subtitle: 'Сначала проекты, ниже контакты. Все ссылки проекта на одной карточке.',
    all: 'Все ссылки',
    projects: 'Проекты',
    contact: 'Контакты',
    more: 'Другие сети и контакты',
    categories: {
      games: 'Игры',
      apps: 'Приложения',
      services: 'Сервисы',
    },
    web: 'Веб',
    play: 'Google Play',
    bot: 'Telegram-бот',
    demo: 'Демо',
    noIos: 'iOS пока нет',
    closedTest: 'Приложение на закрытом тесте',
    testSteps: {
      group: 'Вступите в группу тестеров',
      optIn: 'Нажмите «Become a tester»',
      install: 'Установите из Google Play',
    },
    testNote: 'На всех трёх шагах используйте Google-аккаунт вашего телефона.',
  },

  footer: {
    tagline: 'Сделано на React, Three.js и большом количестве кофе.',
    rights: 'Все права защищены.',
    backToTop: 'Наверх',
  },
}
