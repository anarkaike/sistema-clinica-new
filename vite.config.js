import { defineConfig } from 'vite'
import path from 'path'
import laravel from 'laravel-vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import os from 'os'

function getLocalIPv4() {
  const nets = os.networkInterfaces()
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address
    }
  }
  return null
}
const devHost = process.env.VITE_DEV_HOST || getLocalIPv4() || '0.0.0.0'

export default defineConfig({
    resolve: {
        alias: {
            '@components': path.resolve(__dirname, 'resources/js/components'),
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
    optimizeDeps: {
        include: [
            'vue-gpickr',
            'dayjs',
            'dayjs/plugin/updateLocale',
            'dayjs/plugin/localeData',
            'dayjs/locale/pt-br',
            'dayjs/locale/es',
            'dayjs/locale/ja',
            'dayjs/locale/zh-cn',
            'dayjs/locale/fr',
            'dayjs/locale/it',
            'dayjs/locale/de'
        ]
    },
    plugins: [
        laravel({
            input: ['resources/js/app.js'],
            refresh: true,
        }),
        vue(),
        tailwindcss(),
    ],
    server: {
        host: true,
        port: 5173,
        cors: true,
        hmr: { host: devHost },
    },
});
