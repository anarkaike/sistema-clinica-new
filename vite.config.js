import { defineConfig } from 'vite'
import path from 'path'
import laravel from 'laravel-vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import os from 'os'
import { VueMcp } from 'vite-plugin-vue-mcp'

function getLocalIPv4() {
  const nets = os.networkInterfaces()
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address
    }
  }
  return null
}
const devHost = process.env.VITE_DEV_HOST || 'localhost'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'resources/js'),
      '@components': path.resolve(__dirname, 'resources/js/components'),
      '@modules': path.resolve(__dirname, 'resources/js/modules'),
      '@common': path.resolve(__dirname, 'resources/js/common'),
      '@composables': path.resolve(__dirname, 'resources/js/composables'),
      '@stores': path.resolve(__dirname, 'resources/js/stores'),
      '@utils': path.resolve(__dirname, 'resources/js/utils'),
      '@i18n': path.resolve(__dirname, 'resources/js/i18n'),
      '@pages': path.resolve(__dirname, 'resources/js/Pages'),
      '@services': path.resolve(__dirname, 'resources/js/services'),
      '@layouts': path.resolve(__dirname, 'resources/js/Layouts'),
      '@buttons': path.resolve(__dirname, 'resources/js/components/ui/buttons'),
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
  build: {
    // Otimização: Code splitting para reduzir bundle inicial
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks - bibliotecas grandes separadas
          'vendor-vue': ['vue', '@inertiajs/vue3'],
          'vendor-antd': ['ant-design-vue'],
          'vendor-charts': ['vue3-apexcharts', 'apexcharts'],
          'vendor-utils': ['dayjs', 'pinia'],
          'vendor-i18n': ['vue-i18n'],
          'vendor-forms': ['vee-validate', '@vee-validate/zod'],
          // Páginas grandes em chunks separados
          'pages-agenda': [
            './resources/js/Pages/Agenda/AgendaPage.vue',
            './resources/js/Pages/Appointments/AppointmentsPage.vue'
          ].filter(p => {
            try { return require.resolve(p); } catch { return false; }
          }),
        },
        // Nomes de chunk mais limpos
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const extType = assetInfo.name.split('.').at(1);
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
            return `images/[name]-[hash][extname]`;
          }
          if (/woff|woff2/i.test(extType)) {
            return `fonts/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        }
      }
    },
    // Aumentar limite de warning para chunks grandes
    chunkSizeWarningLimit: 1500,
    // Minificação otimizada
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log em produção
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug'],
        // Otimizações adicionais
        dead_code: true,
        unused: true,
        passes: 2
      },
      mangle: {
        safari10: true
      }
    },
    // Otimização adicional
    cssCodeSplit: true,
    sourcemap: false, // Desabilitar sourcemaps em produção
    reportCompressedSize: false, // Mais rápido
    // Target moderno para melhor otimização
    target: 'esnext',
    // Compactar CSS
    cssMinify: true,
  },
  plugins: [
    laravel({
      input: ['resources/js/app.js'],
      refresh: true,
    }),
    vue(),
    VueMcp({
      host: devHost,
    }),
    tailwindcss(),
  ],
  server: {
    host: devHost,
    port: 5173,
    cors: true,
    hmr: { host: devHost },
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
