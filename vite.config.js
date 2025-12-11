import { defineConfig } from 'vite';
import path from 'path';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    resolve: {
        alias: {
            '@components': path.resolve(__dirname, 'resources/js/components'),
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
    optimizeDeps: {
        include: [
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
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        vue(),
        tailwindcss(),
    ],
});
