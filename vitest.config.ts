import { configDefaults, defineConfig } from 'vitest/config'
import { frontendAliases } from './scripts/lib/frontend-aliases.mjs'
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
    exclude: [...configDefaults.exclude, '**/playwright/**', '**/cypress/**'],

    // Otimizações de desempenho
    isolate: true, // Isolamento para evitar conflitos com mocks
    // Configuração de cobertura otimizada
    coverage: {
      provider: 'v8',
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
      clean: true,
      cleanOnRerun: true,
    },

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
    alias: frontendAliases,
  },

  // Otimização de build
  build: {
    target: 'esnext',
    minify: 'terser',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
})
