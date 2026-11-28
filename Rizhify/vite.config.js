import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        id: '/Rizhify/',
        name: 'rhythm. — твоя музыка',
        short_name: 'rhythm.',
        description: 'Твоя музыка. Твой ритм.',
        lang: 'ru',
        start_url: '/Rizhify/',
        scope: '/Rizhify/',
        display: 'standalone',
        orientation: 'any',
        theme_color: '#09090c',
        background_color: '#09090c',
        icons: [
          {
            src: 'pwa-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,ico,webmanifest}'],
        navigateFallback: '/Rizhify/index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  base: '/Rizhify/',
})
