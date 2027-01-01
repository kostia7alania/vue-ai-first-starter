import { resolve } from 'node:path';
import ui from '@nuxt/ui/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    vue(),
    ui({
      components: false,
      autoImport: false,
      dts: false,
      colorMode: false,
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
