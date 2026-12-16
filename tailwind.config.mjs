import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: '#f8fafc',        // Светлый холодный фон страницы (Slate 50)
        surface: '#ffffff',   // Чисто белые карточки
        border: '#e2e8f0',    // Аккуратная рамка (Slate 200)
        primary: '#1d4ed8',   // Официальный глубокий синий (Blue 700)
        primaryHover: '#1e40af',
        primarySoft: '#eff6ff', // Мягкий голубой фон для бейджей и тегов
      },
    },
  },
  plugins: [typography],
};
