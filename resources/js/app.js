import './bootstrap';
import 'flowbite';
import Antd, { ConfigProvider } from 'ant-design-vue'
import ptBR from 'ant-design-vue/es/locale/pt_BR'
import 'ant-design-vue/dist/reset.css'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { pinia } from './stores';
import { useAuthStore } from './stores/auth';
import VueApexCharts from 'vue3-apexcharts'

dayjs.locale('pt-br')

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(ConfigProvider, { locale: ptBR }, () => h(App, props)) });
        app.use(plugin);
        app.use(Antd)
        app.use(pinia);
        app.component('apexchart', VueApexCharts)
        useAuthStore(pinia).loadFromStorage();
        app.mount(el);
    },
});
