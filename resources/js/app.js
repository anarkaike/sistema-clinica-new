import './bootstrap';
import 'flowbite';
import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { pinia } from './stores';
import { useAuthStore } from './stores/auth';
import VueApexCharts from 'vue3-apexcharts'

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) });
        app.use(plugin);
        app.use(pinia);
        app.component('apexchart', VueApexCharts)
        useAuthStore(pinia).loadFromStorage();
        app.mount(el);
    },
});