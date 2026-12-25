import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hanjomei.dpdns.org',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          'ja-jp': 'ja-JP',
          'ru-ru': 'ru-RU',
          'uk-ua': 'uk-UA',
          'zh-cn': 'zh-CN',
          'zh-tw': 'zh-TW',
        },
      },
    }),
  ],
  vite: {
    server: {
      host: '127.0.0.1',
    },
  },
});
