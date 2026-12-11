import type { Dictionary } from './uz'

export const en: Dictionary = {
  meta: {
    title: 'Abdulmajid Sharipov | Frontend Developer &amp; 3D Enthusiast',
    description:
      'Frontend developer building modern web applications and 3D experiences with React, TypeScript, Three.js and WebGL.',
  },

  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    skills: 'Skills',
    experience: 'Experience',
    contact: 'Contact',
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
    available: 'Available for new projects',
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

  footer: {
    tagline: 'Built with React, Three.js and a lot of coffee.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}
