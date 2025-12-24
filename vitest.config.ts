import { defineConfig } from 'vitest/config'
import path from 'path'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['resources/js/test/setup.ts'],
  },
  plugins: [vue()],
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
})
