import { resolve } from 'node:path';
import ui from '@nuxt/ui/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const base = process.env.PAGES_BASE || '/';
if (
  !/^\/(?:[A-Za-z0-9._-]+\/)*$/.test(base) ||
  base.split('/').some((part) => part === '.' || part === '..')
) {
  throw new Error('PAGES_BASE must be / or a normalized project subpath.');
}

export default defineConfig({
  base,
  plugins: [
    {
      name: 'public-site-metadata',
      transformIndexHtml() {
        const origin = process.env.PAGES_ORIGIN;
        if (!origin) return [];
        const url = new URL(base, origin);
        return [
          { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: url.href } },
          {
            tag: 'meta',
            attrs: {
              property: 'og:image',
              content: new URL('og.png', url).href,
            },
          },
        ];
      },
    },
    vue(),
    ui({
      components: false,
      autoImport: false,
      dts: false,
      colorMode: false,
      icon: {
        clientBundle: {
          icons: [
            'lucide:arrow-up-right',
            'lucide:clipboard-check',
            'lucide:code-xml',
            'lucide:shield-check',
            'lucide:info',
            'lucide:rotate-ccw',
            'lucide:search',
            'lucide:circle-check',
            'lucide:circle',
            'lucide:calendar-clock',
            'lucide:book-open',
          ],
        },
      },
      experimental: { componentDetection: true },
      ui: { colors: { primary: 'emerald', neutral: 'slate' } },
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@ui-kit': resolve(import.meta.dirname, 'src/shared/ui'),
    },
  },
  build: { sourcemap: false },
});
