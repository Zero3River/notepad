import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      pwaAssets: {
        image: 'public/notepad-512.png',
        preset: 'minimal',
        htmlPreset: 'default',
      },
      manifest: {
        name: 'Notepad',
        short_name: 'Notepad',
        description: '打开就能写，写完可以导出长图的离线记事本。',
        lang: 'zh-CN',
        start_url: './',
        scope: './',
        display: 'standalone',
        theme_color: '#F8F7F3',
        background_color: '#F8F7F3',
      },
      workbox: {
        // 图标生成器会把最终的应用清单加入离线缓存。
        globPatterns: ['**/*.{html,css,js,woff2,png,ico}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
})
