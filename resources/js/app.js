import './bootstrap';
import 'flowbite';
import Antd, { ConfigProvider } from 'ant-design-vue'
import ptBR from 'ant-design-vue/es/locale/pt_BR'
import enUS from 'ant-design-vue/es/locale/en_US'
import 'ant-design-vue/dist/reset.css'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import { createApp, h } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { pinia } from './stores';
import { useAuthStore } from './stores/auth';
import { useThemeStore } from './stores/theme';
import VueApexCharts from 'vue3-apexcharts'
import '../css/apex-overrides.css'
import { setupVueQuery } from './app/bootstrap/queryClient'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { useUsersCatalog } from './modules/users/catalog/users.store'
import { useServicesCatalog } from './modules/services/catalog/services.store'
import { i18n } from './i18n'
import { useLocaleStore } from './stores/locale'

dayjs.locale('pt-br')

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue')),
    setup({ el, App, props, plugin }) {
        const Root = {
            setup() {
                const theme = useThemeStore(pinia)
                theme.init()
                const localeStore = useLocaleStore(pinia)
                localeStore.init()
                try {
                    const serverLocale = props?.initialPage?.props?.locale
                    if (typeof serverLocale === 'string' && serverLocale) {
                        localeStore.setLocale(serverLocale)
                    }
                } catch {}
                const isDev = import.meta.env?.DEV
                const antdLocale = localeStore.locale === 'pt-BR' ? ptBR : enUS
                return () => h(ConfigProvider, { locale: antdLocale, theme: theme.antdTheme }, () => [h(App, props), isDev ? h(VueQueryDevtools) : null])
            }
        }
        const app = createApp(Root);
        app.use(plugin);
        app.use(i18n)
        app.config.globalProperties.t = (...args) => i18n.global.t(...args)
        app.config.warnHandler = (msg, instance, trace) => {
            try {
                if (typeof msg === 'string') {
                    if (msg.includes('Slot "default" invoked outside of the render function')) return
                    if (msg.includes('Slot "arrowContent" invoked outside of the render function')) return
                }
            } catch {}
            // eslint-disable-next-line no-console
            console.warn(msg, trace)
        }
        app.use(Antd)
        app.use(pinia);
        app.component('apexchart', VueApexCharts)
        if (typeof window !== 'undefined') {
            window.Apex = {
                theme: { monochrome: { enabled: false }, mode: 'light' },
                chart: { foreColor: '#0f172a', background: 'transparent' },
                fill: { type: 'solid', opacity: 0.18 },
                stroke: { width: 2 }
            }
        }
        useAuthStore(pinia).loadFromStorage();
        try {
            const auth = useAuthStore(pinia)
            const businessId = auth?.user?.business_id || 'anon'
            const userId = auth?.user?.id || 'guest'
            const fingerprint = `${businessId}:${userId}`
            setupVueQuery(app, fingerprint)
        } catch {}
        try {
            const usersCatalog = useUsersCatalog(pinia)
            const servicesCatalog = useServicesCatalog(pinia)
            Promise.all([usersCatalog.hydrate(), servicesCatalog.hydrate()]).finally(() => app.mount(el))
        } catch {
            app.mount(el)
        }
    },
});
