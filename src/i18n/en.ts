import type { Dictionary } from './uz'

export const en: Dictionary = {
  pages: {
    home: {
      title: 'Abdulmajid Sharipov | Full-stack Developer',
      description:
        'Full-stack developer: React 19, TypeScript, Next.js, React Native, NestJS and PostgreSQL. An app on Google Play, 5 live projects.',
    },
    about: {
      title: 'About | Abdulmajid Sharipov',
      description:
        'Full-stack developer from Qoqon: web, React Native mobile apps and NestJS + PostgreSQL backends. 2 years of coding, 6 projects and apps.',
    },
    projects: {
      title: 'Projects | Abdulmajid Sharipov',
      description:
        'The Gashtak messenger, Memory Game on Google Play, Lahza, Organick, Hamyon and more: status, stack and live links.',
    },
    skills: {
      title: 'Skills | Abdulmajid Sharipov',
      description:
        'React 19, TypeScript, Next.js 16, React Native (bare CLI), Node.js/NestJS, PostgreSQL/Prisma 7 and Three.js.',
    },
    experience: {
      title: 'Experience | Abdulmajid Sharipov',
      description:
        'Frontend team lead on the A.L.I.A. training-center CRM, freelance e-commerce and independent full-stack projects.',
    },
    contact: {
      title: 'Contact | Abdulmajid Sharipov',
      description: 'Write about a project or a job offer: Telegram, email or phone. I reply within 24 hours.',
    },
    links: {
      title: 'Links | Abdulmajid Sharipov',
      description: "All of Abdulmajid Sharipov's sites, apps, games and channels, each with a line on what it does.",
    },
    lab: {
      title: '3D Lab · Ocean | Abdulmajid Sharipov',
      description: 'An interactive ocean scene built with Three.js: steer the boat and dive under the water.',
    },
    notFound: {
      title: 'Page not found | Abdulmajid Sharipov',
      description: 'This page does not exist.',
      back: 'Back to the home page',
    },
  },

  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
    links: 'Links',
    menu: 'Menu',
    close: 'Close',
    switchLanguage: 'Switch language',
    switchTheme: 'Switch theme',
    lab: '3D Lab',
  },


  loading: {
    booting: 'Booting system',
    ready: 'Ready',
    hint: 'Loading…',
  },

  hero: {
    greeting: "Hi, I'm",
    scroll: 'Scroll down',
    cta: 'View my work',
    ctaSecondary: 'Get in touch',
    available: 'Open to offers',
  },

  work: {
    eyebrow: 'Work',
    title: 'Selected work',
    role: 'My role',
    open: 'Open',
    tech: 'Technologies',
    all: 'All projects',
    ctaTitle: 'Have a task? Let’s talk',
    ctaBody: 'Tell me what you need and I will reply within 24 hours.',
    ctaLink: 'Contact',
    items: [
      { id: 'vodiy', status: 'Closed testing', result: 'A 3D game about Kokand that opens in the browser, nothing to install.', role: 'Game, server and Android app' },
      { id: 'memory-game', status: 'On Google Play', result: 'One game engine runs both in the browser and in the Android app.', role: 'App, server and the Google Play release' },
      { id: 'lahza', status: 'On Google Play', result: 'An app for sharing photos and short videos, taken all the way to Google Play.', role: 'Mobile app, web and admin panel' },
      { id: 'gashtak', status: 'Beta', result: 'An Uzbek messenger on its own server: chats, channels and voice calls.', role: 'Server, web, desktop and Android' },
    ],
  },

  principles: {
    eyebrow: 'Principles',
    title: 'How I work',
    items: [
      { title: 'Strict TypeScript', body: 'No any: one set of types from the frontend to the backend.' },
      { title: 'Checked, then done', body: 'Code that has not passed typecheck, lint and tests is not ready.' },
      { title: 'Phone first', body: 'Every page has to work well on a 375px screen.' },
      { title: 'Code for the team', body: 'Rules and docs, so the next developer gets up to speed fast.' },
    ],
  },

  about: {
    eyebrow: '01 / About',
    title: 'Between code and visual experience',
    skillsTitle: 'Core skills',
    skillsHint: 'Tap or hover an icon',
    avatarBadge: 'AI avatar',
    resume: 'Download resume',
  },

  projects: {
    eyebrow: '02 / Projects',
    title: 'Selected work',
    subtitle: 'Each one built to solve a specific problem.',
    filters: {
      all: 'All',
      web: 'Web',
      '3d': '3D',
      mobile: 'Mobile',
      tool: 'Tools',
    },
    live: 'Live demo',
    app: 'Get the app',
    video: 'Trailer',
    code: 'Code',
    gitlab: 'GitLab',
    private: 'Private',
    privateNote:
      'Most of my projects are commercial products, so their repositories are private to protect the code. Code is available to employers on request.',
    details: 'Details',
    featured: 'Featured',
    empty: 'No projects in this category.',
  },

  skills: {
    eyebrow: '03 / Skills',
    title: 'Technology sphere',
    subtitle: 'Spin the sphere or tap a skill.',
    hint: 'Drag to rotate',
    tabs: {
      skills: 'Skills',
      tools: 'Tools',
    },
  },

  experience: {
    eyebrow: '04 / Experience',
    title: 'My path',
    stack: 'Stack',
  },

  contact: {
    eyebrow: '05 / Contact',
    title: "Let's build something",
    subtitle: 'Tell me about your project — I reply within 24 hours.',
    name: 'Your name',
    namePlaceholder: 'Jane Doe',
    email: 'Email (optional)',
    emailPlaceholder: 'you@example.com',
    phone: 'Phone',
    phonePlaceholder: '+998 90 123 45 67',
    telegram: 'Telegram (optional)',
    telegramPlaceholder: '@username',
    message: 'Message',
    messagePlaceholder: 'A short brief of your project…',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message sent',
    successBody: "Thank you! I'll get back to you shortly.",
    sendAnother: 'Send another',
    errorGeneric: 'Could not send the message. Please try again',
    errorFallback: 'or message me on Telegram:',
    errors: {
      nameRequired: 'Please enter your name',
      emailInvalid: 'That email looks invalid',
      emailDomain: "This email domain can't receive mail",
      phoneRequired: 'Please enter your phone number',
      phoneInvalid: 'Use +998 followed by 9 digits',
      telegramInvalid: 'Username: 5–32 characters, letters, digits, _ (e.g. @username)',
      messageRequired: 'Please write a message',
      messageShort: 'Please write at least 10 characters',
    },
    directTitle: 'Direct',
  },

  links: {
    eyebrow: 'Links',
    title: 'Everything in one place',
    subtitle: 'Projects first, contacts below. Every link of a project sits on one card.',
    all: 'All links',
    projects: 'Projects',
    contact: 'Contact',
    more: 'Other networks and contacts',
    categories: {
      games: 'Games',
      apps: 'Apps',
      services: 'Services',
    },
    web: 'Web',
    play: 'Google Play',
    bot: 'Telegram bot',
    demo: 'Demo',
    noIos: 'No iOS app yet',
    closedTest: 'App in closed testing',
    testSteps: {
      group: 'Join the testers group',
      optIn: 'Press “Become a tester”',
      install: 'Install it from Google Play',
    },
    testNote: 'Use the Google account of your phone for all three steps.',
  },

  footer: {
    tagline: 'Built with React, Three.js and a lot of coffee.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}
