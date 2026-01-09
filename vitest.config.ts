import { defineConfig } from 'vitest/config'
import path from 'path'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  cacheDir: 'node_modules/.vitest',
  test: {
    // Ambiente de teste mais leve
    environment: 'happy-dom',
    globals: true,
    setupFiles: [
      'resources/js/test/setup.ts',
      'tests/setup/inertia.ts',
      'tests/setup/intl.ts',
    ],

    // Excluir testes playwright que necessitam servidor
    exclude: ['**/node_modules/**', '**/playwright/**'],

    // Otimizações de desempenho
    threads: true, // Execução em paralelo
    isolate: true, // Isolamento para evitar conflitos com mocks
    // Configuração de cobertura otimizada
    coverage: {
      provider: 'istanbul',
      enabled: !!process.env.COVERAGE,
      reporter: ['text', 'json', 'html'],
      exclude: [
        '**/node_modules/**',
        '**/dist/**',
        '**/*.d.ts',
        '**/tests/**',
        '**/__mocks__/**',
        '**/*.spec.ts',
        '**/*.test.ts',
        '**/test-utils/**'
      ],
      all: false,
      clean: true,
      cleanOnRerun: true,
      skipFull: true,
      perFile: false,
      lines: 0,
      functions: 0,
      branches: 0,
      statements: 0
    },

    // Exclusões para watch mode
    watchExclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.git/**',
      '**/.idea/**',
    ],

    // Relatórios mínimos para execução rápida
    reporters: process.env.CI ? 'dot' : 'default',
    silent: false,
    logHeapUsage: false,

    // Timeout reduzido para falhas rápidas
    testTimeout: 5000,
  },

  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('v-'),
        },
      },
    }),
  ],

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
      // Adiciona aliases para mocks comuns
      '@test-utils': path.resolve(__dirname, 'tests/unit/utils'),
    },
  },

  // Otimização de build
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
})
