import { vi, beforeEach } from 'vitest'
import { reactive } from 'vue'
import { config } from '@vue/test-utils'

type PageState = {
    component: string
    url: string
    version: string
    props: Record<string, any>
}

const defaultPageState: PageState = {
    component: 'TestComponent',
    url: '/',
    version: '',
    props: {
        auth: {
            user: {
                id: 1,
                name: 'Test User',
                email: 'test@example.com',
                business_id: 1,
            },
        },
        errors: {},
        branding: {},
    }
}

const pageState = reactive({ ...defaultPageState })

declare global {
    // eslint-disable-next-line no-var
    var __setInertiaPage: (next: Partial<PageState>) => void
}

globalThis.__setInertiaPage = (next: Partial<PageState>) => {
    Object.assign(pageState, next)
    if (next.props) {
        Object.assign(pageState.props, next.props)
    }
}

beforeEach(() => {
    Object.assign(pageState, JSON.parse(JSON.stringify(defaultPageState)))
})

beforeEach(() => {
    const inertia = require('@inertiajs/vue3')
    const router = inertia.router
    Object.values(router).forEach((fn: any) => {
        if (typeof fn?.mockReset === 'function') {
            fn.mockReset()
        }
    })
})

vi.mock('@inertiajs/vue3', async (importOriginal) => {
    const actual = (await importOriginal()) as typeof import('@inertiajs/vue3')

    const router = {
        visit: vi.fn(),
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
        reload: vi.fn(),
        replace: vi.fn(),
        remember: vi.fn(),
        restore: vi.fn(),
        on: vi.fn(),
    }

    const LinkStub = {
        name: 'InertiaLink',
        props: {
            href: { type: String, default: '' },
            method: { type: String, default: 'get' },
            data: { type: Object, default: () => ({}) },
            as: { type: String, default: 'a' },
        },
        template: '<component :is="as" :href="href"><slot /></component>',
    }

    const HeadStub = {
        name: 'InertiaHead',
        template: '<template><slot /></template>',
    }

    config.global.components = config.global.components || {}
    config.global.components.Link = LinkStub
    config.global.components.Head = HeadStub

    return {
        ...actual,
        Link: LinkStub,
        Head: HeadStub,
        router,
        usePage: () => pageState,
    }
})
