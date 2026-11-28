/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // injectManifest (own src/sw.ts) instead of generateSW: workbox's generated template
      // breaks when the project path contains an apostrophe.
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      pwaAssets: { config: true },
      manifest: {
        name: 'KEEL',
        short_name: 'KEEL',
        description: 'Your whole life, one place.',
        theme_color: '#F7F8FA',
        background_color: '#F7F8FA',
        display: 'standalone',
        start_url: '/',
        scope: '/',
      },
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
      },
      devOptions: { enabled: false },
    }),
  ],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
