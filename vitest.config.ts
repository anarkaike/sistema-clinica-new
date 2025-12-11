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
      '@components': path.resolve(__dirname, 'resources/js/components'),
      '@': path.resolve(__dirname, 'resources/js'),
    },
  },
})
