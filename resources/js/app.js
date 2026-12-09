import './bootstrap';
import 'flowbite';
import '../css/tailwind.css'
import '../css/app.scss'

// Browser diagnostics are restricted to development builds.
if (import.meta.env.DEV && typeof window !== 'undefined') {
    const originalConsoleLog = console.log;
    const originalConsoleWarn = console.warn;
    const originalConsoleError = console.error;

    const logQueue = [];
    let debounceTimeout = null;

    const sendLogsToBackend = async () => {
        if (logQueue.length === 0) return;

        const logsToSend = [...logQueue];
        logQueue.length = 0; // Limpa a fila

        try {
            await fetch('/api/browser-logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ logs: logsToSend }),
            });
        } catch (error) {
            originalConsoleError('Failed to send logs to backend:', error);
        }
    };

    const debounceSendLogs = () => {
        if (debounceTimeout) {
            clearTimeout(debounceTimeout);
        }
        debounceTimeout = setTimeout(sendLogsToBackend, 1000); // Envia logs a cada 1 segundo
    };

    const captureLog = (level, ...args) => {
        const message = args.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
                try {
                    return JSON.stringify(arg);
                } catch (e) {
                    return '[Circular JSON]';
                }
            }
            return String(arg);
        }).join(' ');

        logQueue.push({ level, message, timestamp: new Date().toISOString() });
        debounceSendLogs();
    };

    console.log = (...args) => {
        originalConsoleLog(...args);
        captureLog('info', ...args);
    };

    console.warn = (...args) => {
        originalConsoleWarn(...args);
        captureLog('warn', ...args);
    };

    console.error = (...args) => {
        originalConsoleError(...args);
        captureLog('error', ...args);
    };
}

// estilos globais são carregados via entrada CSS do Vite

// Configuração simplificada do Day.js
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';
import customParseFormat from 'dayjs/plugin/customParseFormat';

// Configuração básica do Day.js
dayjs.extend(customParseFormat);
dayjs.locale('pt-br');

// Torna o Day.js disponível globalmente
window.dayjs = dayjs;

// console.log('Day.js configurado com sucesso!');

// Agora importamos o Ant Design Vue e suas dependências
import Antd, { ConfigProvider } from 'ant-design-vue';
import ptBR from 'ant-design-vue/es/locale/pt_BR';
import enUS from 'ant-design-vue/es/locale/en_US';
import esES from 'ant-design-vue/es/locale/es_ES';
import jaJP from 'ant-design-vue/es/locale/ja_JP';
import zhCN from 'ant-design-vue/es/locale/zh_CN';
import frFR from 'ant-design-vue/es/locale/fr_FR';
import itIT from 'ant-design-vue/es/locale/it_IT';
import deDE from 'ant-design-vue/es/locale/de_DE';
import 'ant-design-vue/dist/reset.css';
import { createApp, h, watch, defineAsyncComponent } from 'vue';
import { createInertiaApp } from '@inertiajs/vue3';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { pinia } from './stores';
import { useAuthStore } from './stores/auth';
import { useThemeStore } from './stores/theme';
// Otimização: Lazy load ApexCharts - só carrega quando necessário
import '../css/apex-overrides.css'
// Removed: import '@vueup/vue-quill/dist/vue-quill.snow.css' (migrated to TipTap)
import { setupVueQuery } from './app/bootstrap/queryClient'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { useUsersCatalog } from './modules/users/catalog/users.store'
import { useServicesCatalog } from './modules/services/catalog/services.store'
import { useMarketVerticalsCatalog } from './modules/market_verticals/catalog/market_verticals.store'
import { i18n } from './i18n'
import { useLocaleStore } from './stores/locale'
import { getSessionContext } from './modules/auth/data/api'

try { useAuthStore(pinia).loadFromStorage() } catch { }

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, import.meta.glob('./Pages/**/*.vue', { eager: true })),
    setup({ el, App, props, plugin }) {
        const theme = useThemeStore(pinia);
        theme.init();

        const localeStore = useLocaleStore(pinia);
        localeStore.init();

        const Root = {
            setup() {
                const dayjs = window.dayjs;

                // Mapeamento de idiomas
                const localeMap = {
                    'pt-BR': 'pt-br',
                    'en-US': 'en',
                    'es-ES': 'es',
                    'ja-JP': 'ja',
                    'zh-CN': 'zh-cn',
                    'fr-FR': 'fr',
                    'it-IT': 'it',
                    'de-DE': 'de'
                };

                // Atualiza o locale do dayjs baseado no store (reativo)
                const initialDayjsLocale = localeMap[localeStore.current.value] || 'en';
                try {
                    dayjs.locale(initialDayjsLocale);
                    // console.log(`Day.js locale atualizado para: ${initialDayjsLocale}`);
                } catch (err) {
                    console.warn(`Falha ao definir o locale do Day.js para: ${initialDayjsLocale}`, err);
                    dayjs.locale('en');
                }
                watch(() => localeStore.current.value, (newLocale) => {
                    const dl = localeMap[newLocale] || 'en';
                    try {
                        dayjs.locale(dl);
                    } catch {
                        dayjs.locale('en');
                    }
                });

                // Se houver um idioma vindo do servidor, sobrescreve
                try {
                    const serverLocale = props?.initialPage?.props?.locale
                    const saved = typeof window !== 'undefined' ? localStorage.getItem('userLocale') : null
                    if (typeof serverLocale === 'string' && serverLocale && !saved) {
                        localeStore.setLocale(serverLocale)
                    }
                } catch (error) {
                    console.error('Error setting server locale:', error)
                }

                const isDev = import.meta.env?.DEV;

                return () => {
                    // Configura o locale do Ant Design Vue (reativo)
                    const current = localeStore.current.value;
                    const antdLocale =
                        current === 'pt-BR' ? ptBR :
                            current === 'es-ES' ? esES :
                                current === 'ja-JP' ? jaJP :
                                    current === 'zh-CN' ? zhCN :
                                        current === 'fr-FR' ? frFR :
                                            current === 'it-IT' ? itIT :
                                                current === 'de-DE' ? deDE : enUS;

                    return h(
                        ConfigProvider,
                        {
                            locale: antdLocale,
                            theme: theme.antdTheme,
                            componentSize: 'middle',
                            autoInsertSpaceInButton: true,
                            prefixCls: 'ant',
                            iconPrefixCls: 'anticon',
                            getPopupContainer: () => document.body,
                            input: {
                                autoComplete: 'off',
                            },
                            form: {
                                validateMessages: {
                                    required: 'Este campo é obrigatório',
                                    types: {
                                        email: 'Por favor, insira um e-mail válido',
                                        number: 'Por favor, insira um número válido',
                                    },
                                    number: {
                                        min: 'O valor não pode ser menor que ${min}',
                                        max: 'O valor não pode ser maior que ${max}',
                                        range: 'O valor deve estar entre ${min} e ${max}',
                                    },
                                    string: {
                                        len: 'Deve ter exatamente ${len} caracteres',
                                        min: 'Deve ter pelo menos ${min} caracteres',
                                        max: 'Não pode ter mais que ${max} caracteres',
                                        range: 'Deve ter entre ${min} e ${max} caracteres',
                                    },
                                    pattern: {
                                        mismatch: 'Formato inválido',
                                    },
                                },
                            },
                        },
                        () => [h(App, props), isDev ? null : null] // h(VueQueryDevtools)
                    )
                }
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
            } catch { }
            // eslint-disable-next-line no-console
            console.warn(msg, trace)
        }
        app.use(Antd)
        app.use(pinia);

        // Otimização: Lazy load ApexCharts component
        app.component('apexchart', defineAsyncComponent(() =>
            import('vue3-apexcharts').then(m => m.default)
        ))
        if (typeof window !== 'undefined') {
            window.Apex = {
                theme: { monochrome: { enabled: false }, mode: 'light' },
                chart: { foreColor: '#0f172a', background: 'transparent' },
                fill: { type: 'solid', opacity: 0.18 },
                stroke: { width: 2 }
            }
        }
        useAuthStore(pinia).loadFromStorage();

        // Aguarda tenant context antes de hydration
        async function initializeApp() {
            try {
                const auth = useAuthStore(pinia)

                // Otimização: Usar dados do Inertia props ao invés de nova requisição
                // Se autenticado mas sem business/membership completo, busca contexto
                if (auth.isAuthenticated && (!auth.business?.name || !auth.membership)) {
                    try {
                        // Primeiro tenta usar dados já disponíveis via Inertia
                        const inertiaAuth = props?.initialPage?.props?.auth
                        if (inertiaAuth?.user && inertiaAuth.user.business_id) {
                            // Dados já disponíveis, não precisa fazer requisição
                            const u = inertiaAuth.user
                            const business = u.business_id ? { business_id: Number(u.business_id), name: u.name } : undefined
                            auth.setSession({ user: u, business, businessUnit: undefined, membership: undefined })
                        } else {
                            // Fallback: busca contexto apenas se realmente necessário
                            const bid = Number(auth?.user?.business_id ?? auth?.business?.business_id ?? 0) || undefined
                            const ctx = await getSessionContext(bid)
                            const u = (ctx || {}).user || null
                            const biz = (ctx || {}).business || null
                            const bu = (ctx || {}).business_unit || null
                            const mem = (ctx || {}).membership || null
                            const business = biz && (biz.business_id != null) ? { business_id: Number(biz.business_id), name: biz.name } : undefined
                            const businessUnit = bu && (bu.business_unit_id != null) ? { business_unit_id: Number(bu.business_unit_id), business_id: Number(bu.business_id ?? u?.business_id ?? 0), name: bu.name } : undefined
                            auth.setSession({ user: u, business, businessUnit, membership: mem })
                        }
                    } catch { }
                }

                // Obtém business_id válido para isolamento
                const businessId = auth?.business?.business_id ?? auth?.user?.business_id ?? 0
                const userId = auth?.user?.id || 'guest'
                const fingerprint = `${businessId || 'anon'}:${userId}`

                // Configura Vue Query com fingerprint isolado
                setupVueQuery(app, fingerprint)

                // Inicializa broadcast channel para sincronização entre abas
                if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
                    const { initBroadcastChannel } = await import('./common/storage/broadcastChannel')
                    initBroadcastChannel(businessId)
                } else {
                    // Import estático se BroadcastChannel não estiver disponível
                    try {
                        const { initBroadcastChannel } = await import('./common/storage/broadcastChannel')
                        initBroadcastChannel(businessId)
                    } catch { }
                }

                // Hidrata catalogs com business_id para isolamento
                const usersCatalog = useUsersCatalog(pinia)
                const servicesCatalog = useServicesCatalog(pinia)
                const marketCatalog = useMarketVerticalsCatalog(pinia)

                // Define business_id nos catalogs antes de hydration
                usersCatalog.setBusinessId(businessId)
                servicesCatalog.setBusinessId(businessId)
                marketCatalog.setBusinessId(businessId)

                // Otimização: Montar app imediatamente, hydration em background
                app.mount(el)

                // Hydration em background após mount (não bloqueia renderização)
                setTimeout(() => {
                    const hydrationStart = typeof performance !== 'undefined' ? performance.now() : Date.now()

                    Promise.all([
                        usersCatalog.hydrate(businessId),
                        servicesCatalog.hydrate(businessId),
                        marketCatalog.hydrate(businessId)
                    ]).then(() => {
                        const hydrationTime = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - hydrationStart
                        if (hydrationTime > 1000) {
                            console.warn(`[Performance] Catalog hydration took ${hydrationTime.toFixed(2)}ms`)
                        }
                    }).catch((error) => {
                        console.warn('[App] Catalog hydration failed:', error)
                    })
                }, 100)  // Pequeno delay para garantir que o mount complete primeiro
            } catch (error) {
                console.error('Error initializing app:', error)
                // Monta mesmo com erro
                app.mount(el)
            }
        }

        initializeApp()
    },
});
