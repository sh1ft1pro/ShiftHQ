export interface StreamerItem {
  name: string;
  channel: string;
  role: string;
  viewers: string;
}

export const siteConfig = {
  siteName: 'ShiftHQ',
  tagline: 'CS2 Esports Portal',
  maintenance: {
    active: true,
    text: 'Ведутся технические работы на платформе ShiftHQ',
  },
  adBanner: {
    active: true,
    title: 'FACELINE LAUNCHER — Сезон 2026',
    subtitle: 'Матчмейкинг с ELO-системой, античитом и кастомными лобби CS2',
    link: 'https://t.me/code_numic',
    cta: 'Перейти →',
  },
  streams: {
    mainChannel: 'sh1ft1pro',
    forcedMajorChannel: '', // Если указать канал (например, 'esl_csgo'), он принудительно встанет в центр
    backupStreamers: [
      { name: 'donk', channel: 'donk666', role: 'Team Spirit', viewers: '18.4K' },
      { name: 'sh1ro', channel: 'sh1ro', role: 'Team Spirit', viewers: '9.2K' },
      { name: 'm0NESY', channel: 'm0nesyof', role: 'Pro Player', viewers: '14.1K' },
      { name: 'ESL CS', channel: 'esl_csgo', role: 'Tournament', viewers: '42.0K' },
      { name: 'BLAST', channel: 'blastpremier', role: 'Broadcast', viewers: '27.6K' },
    ] as StreamerItem[],
  },
  profile: {
    nickname: 'sh1ft1pro',
    role: 'Капитан NEXUS CEC · Снайпер / Автор',
    bio: 'Выступаю в CS2 за команду NEXUS CEC (IGL/AWP), ранг M- на FASTCUP. Делаю разборы тактики, конфиги и киберспортивные инструменты.',
    socials: {
      twitch: 'https://twitch.tv/sh1ft1pro',
      youtube: 'https://www.youtube.com/@sh1ft1pro',
      telegram: 'https://t.me/code_numic',
      faceit: 'https://www.faceit.com',
    },
    cs2Settings: {
      resolution: '1280×960 (4:3 Stretched)',
      sensitivity: '1.15 @ 800 DPI (eDPI 920)',
      zoomSensitivity: '1.0',
      crosshairCode: 'CSGO-O4J7P-t9W2v-X5k8N-r3M6Q-a8B2C',
    },
    devices: {
      mouse: 'Logitech G Pro X Superlight 2',
      keyboard: 'Wooting 60HE+',
      monitor: 'ZOWIE XL2546K (240 Hz)',
    },
  },
  giscus: {
    repo: 'sh1ft1pro/ShiftHQ', // Замени на свой username/repo
    repoId: 'R_kgDO_REPLACE_ME', // Получить на giscus.app после включения Discussions
    category: 'Announcements',
    categoryId: 'DIC_kwDO_REPLACE_ME',
  },
};
