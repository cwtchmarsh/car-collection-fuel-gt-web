import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const repoBase = '/car-collection-fuel-gt-web/';

export default defineConfig({
  base: repoBase,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'My Garage Telemetry',
        short_name: 'My Garage',
        description: 'Premium automotive garage dashboard.',
        theme_color: '#060a12',
        background_color: '#060a12',
        display: 'standalone',
        start_url: repoBase,
        scope: repoBase,
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
});
