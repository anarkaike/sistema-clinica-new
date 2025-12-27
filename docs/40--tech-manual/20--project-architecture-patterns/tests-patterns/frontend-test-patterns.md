---
title: Frontend Test Patterns
subtitle: Padrões de Testes Vitest e Vue
description: Diretrizes para testes frontend com Vitest, Vue Test Utils e MSW.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Test Patterns](README.md) > Frontend Test Patterns

# ⚡ Frontend Test Patterns - Vitest

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [TanStack Query](../frontend-patterns/tanstack-query.md) - Testes de queries
> - [Catalog Pattern](../frontend-patterns/catalog-pattern.md) - Testes de stores
> - [Playwright E2E](playwright.md) - Testes de integração

## Visão Geral

O projeto usa **Vitest** e **Vue Test Utils** para testes frontend. Todos os testes devem seguir padrões consistentes para garantir qualidade e manutenibilidade.

### Stack de Testes

- **Vitest**: Runner de testes (substituto do Jest)
- **Vue Test Utils**: Utilitários para testar componentes Vue
- **MSW (Mock Service Worker)**: Mock de APIs HTTP
- **@vue/test-utils**: Helpers para componentes Vue

## Configuração

### Setup de Testes

Arquivo `resources/js/test/setup.ts` configura o ambiente de testes:

```typescript
import { vi } from 'vitest'
import { config } from '@vue/test-utils'

// Configurações globais
config.global.stubs = {
  // Stubs de componentes globais
}

// Mocks globais
vi.mock('@/services/http', () => ({
  // Mock de HTTP client
}))
```

### Estrutura de Testes

```
resources/js/
├── modules/
│   └── services/
│       ├── __tests__/
│       │   ├── queries.spec.ts
│       │   └── lookups.spec.ts
│       └── ui/
│           └── __tests__/
│               └── ListServices.spec.ts
└── components/
    └── __tests__/
        └── ...
```

## Padrões de Testes

### Testes de Queries (TanStack Query)

#### Setup com MSW

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setupServer } from 'msw/node'
import { rest } from 'msw'
import { renderHook, waitFor } from '@testing-library/vue'
import { useServicesList } from '../queries'

const server = setupServer(
  rest.get('/api/v1/services', (req, res, ctx) => {
    return res(ctx.json({
      data: [
        { id: 1, name: 'Serviço 1', business_id: 1 },
        { id: 2, name: 'Serviço 2', business_id: 1 }
      ],
      meta: { total: 2, per_page: 20, current_page: 1 }
    }))
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('useServicesList', () => {
  it('should fetch and return services', async () => {
    const { result } = renderHook(() => useServicesList(1, { page: 1 }))
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })
    
    expect(result.current.data?.rows).toHaveLength(2)
    expect(result.current.data?.rows[0].name).toBe('Serviço 1')
  })
})
```

#### Testes de Mutations

```typescript
import { useCreateService } from '../queries'

describe('useCreateService', () => {
  it('should create service and update catalog', async () => {
    server.use(
      rest.post('/api/v1/services', (req, res, ctx) => {
        return res(ctx.json({
          data: { id: 3, name: 'Novo Serviço', business_id: 1 }
        }))
      })
    )
    
    const { result } = renderHook(() => useCreateService())
    const store = useServicesCatalog()
    
    await result.current.mutateAsync({
      name: 'Novo Serviço',
      business_id: 1
    })
    
    // Verifica que catalog foi atualizado
    const service = store.records.get(3)
    expect(service).toBeDefined()
    expect(service?.name).toBe('Novo Serviço')
  })
})
```

#### Testes de Sync Delta

```typescript
describe('useServicesSyncDelta', () => {
  it('should sync changed and deleted services', async () => {
    server.use(
      rest.get('/api/v1/services/sync', (req, res, ctx) => {
        return res(ctx.json({
          changed: [
            { id: 1, name: 'Atualizado', business_id: 1 }
          ],
          deleted: [{ id: 2 }],
          serverTime: '2024-01-01T00:00:00Z'
        }))
      })
    )
    
    const { result } = renderHook(() => 
      useServicesSyncDelta(1, { updated_since: '2023-12-01T00:00:00Z' })
    )
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true)
    })
    
    const store = useServicesCatalog()
    
    // Verifica que catalog foi atualizado
    expect(store.records.get(1)?.name).toBe('Atualizado')
    expect(store.records.has(2)).toBe(false)
  })
})
```

### Testes de Catalog Stores

#### Testes de Upsert e Remove

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useServicesCatalog } from '../catalog/services.store'

describe('useServicesCatalog', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  
  it('should upsert service', () => {
    const store = useServicesCatalog()
    
    store.upsert({ id: 1, name: 'Serviço 1', business_id: 1 })
    
    expect(store.records.get(1)).toBeDefined()
    expect(store.records.get(1)?.name).toBe('Serviço 1')
    expect(store.order).toContain(1)
  })
  
  it('should remove service', () => {
    const store = useServicesCatalog()
    
    store.upsert({ id: 1, name: 'Serviço 1', business_id: 1 })
    store.remove(1)
    
    expect(store.records.has(1)).toBe(false)
    expect(store.order).not.toContain(1)
  })
})
```

#### Testes de Índices

```typescript
describe('useServicesCatalog indexes', () => {
  it('should set and get index', () => {
    const store = useServicesCatalog()
    const key = ['business', 1, 'services', 'list', { page: 1 }]
    
    store.setIndex(key, [1, 2, 3], { total: 10, per_page: 20 })
    
    const index = store.getIndex(key)
    expect(index?.ids).toEqual([1, 2, 3])
    expect(index?.meta.total).toBe(10)
  })
})
```

### Testes de Selectors

```typescript
import { describe, it, expect, beforeEach } from 'vitest'
import { selectList, selectById } from '../catalog/selectors'
import { useServicesCatalog } from '../catalog/services.store'

describe('selectors', () => {
  beforeEach(() => {
    const store = useServicesCatalog()
    store.upsert({ id: 1, name: 'Serviço 1', business_id: 1 })
    store.upsert({ id: 2, name: 'Serviço 2', business_id: 1 })
    store.setIndex(
      ['business', 1, 'services', 'list', { page: 1 }],
      [1, 2],
      { total: 2, per_page: 20, current_page: 1 }
    )
  })
  
  it('selectList should return services from index', () => {
    const { items, meta } = selectList(1, { page: 1 })
    
    expect(items.value).toHaveLength(2)
    expect(meta.value.total).toBe(2)
  })
  
  it('selectById should return service', () => {
    const service = selectById(1)
    
    expect(service.value).toBeDefined()
    expect(service.value?.name).toBe('Serviço 1')
  })
})
```

### Testes de Componentes Vue

#### Setup Básico

```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ListServices from '../ui/ListServices.vue'

describe('ListServices', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  
  it('should render services list', async () => {
    const wrapper = mount(ListServices, {
      props: {
        businessId: 1,
        search: '',
        page: 1,
        per_page: 20
      },
      global: {
        plugins: [createPinia()]
      }
    })
    
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('Serviço 1')
  })
})
```

#### Testes com MSW

```typescript
import { rest } from 'msw'
import { setupServer } from 'msw/node'

const server = setupServer(
  rest.get('/api/v1/services', (req, res, ctx) => {
    return res(ctx.json({
      data: [{ id: 1, name: 'Serviço 1' }],
      meta: { total: 1 }
    }))
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('ListServices with API', () => {
  it('should fetch and display services', async () => {
    const wrapper = mount(ListServices, {
      props: { businessId: 1 }
    })
    
    await waitFor(() => {
      expect(wrapper.text()).toContain('Serviço 1')
    })
  })
})
```

#### Testes de Interações

```typescript
describe('ListServices interactions', () => {
  it('should filter by search', async () => {
    const wrapper = mount(ListServices, {
      props: {
        businessId: 1,
        search: 'Massagem'
      }
    })
    
    await wrapper.vm.$nextTick()
    
    // Verifica que apenas serviços com "Massagem" são exibidos
    const items = wrapper.findAll('[data-testid="service-item"]')
    items.forEach(item => {
      expect(item.text()).toContain('Massagem')
    })
  })
  
  it('should handle pagination', async () => {
    const wrapper = mount(ListServices, {
      props: {
        businessId: 1,
        page: 2
      }
    })
    
    await wrapper.vm.$nextTick()
    
    // Verifica que página 2 é exibida
    expect(wrapper.text()).toContain('Página 2')
  })
})
```

### Testes de Utils

```typescript
import { describe, it, expect } from 'vitest'
import { normalizeText } from '../utils/text'

describe('normalizeText', () => {
  it('should remove accents', () => {
    expect(normalizeText('Ação')).toBe('acao')
    expect(normalizeText('São Paulo')).toBe('sao paulo')
  })
  
  it('should convert to lowercase', () => {
    expect(normalizeText('TESTE')).toBe('teste')
  })
})
```

## MSW (Mock Service Worker)

### Configuração

```typescript
import { setupServer } from 'msw/node'
import { rest } from 'msw'

const server = setupServer(
  // Handlers aqui
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

### Handlers Comuns

#### GET List

```typescript
rest.get('/api/v1/services', (req, res, ctx) => {
  const businessId = req.url.searchParams.get('business_id')
  
  return res(ctx.json({
    data: [
      { id: 1, name: 'Serviço 1', business_id: parseInt(businessId!) }
    ],
    meta: { total: 1, per_page: 20, current_page: 1 }
  }))
})
```

#### POST Create

```typescript
rest.post('/api/v1/services', async (req, res, ctx) => {
  const body = await req.json()
  
  return res(ctx.json({
    data: {
      id: 1,
      ...body,
      created_at: new Date().toISOString()
    }
  }), ctx.status(201))
})
```

#### PUT Update

```typescript
rest.put('/api/v1/services/:id', async (req, res, ctx) => {
  const { id } = req.params
  const body = await req.json()
  
  return res(ctx.json({
    data: {
      id: parseInt(id),
      ...body,
      updated_at: new Date().toISOString()
    }
  }))
})
```

#### DELETE

```typescript
rest.delete('/api/v1/services/:id', (req, res, ctx) => {
  return res(ctx.json({ id: parseInt(req.params.id) }))
})
```

#### Sync Delta

```typescript
rest.get('/api/v1/services/sync', (req, res, ctx) => {
  return res(ctx.json({
    changed: [
      { id: 1, name: 'Atualizado', business_id: 1 }
    ],
    deleted: [{ id: 2 }],
    serverTime: new Date().toISOString()
  }))
})
```

### Simulando Erros

```typescript
rest.get('/api/v1/services', (req, res, ctx) => {
  return res(ctx.status(500), ctx.json({ error: 'Internal Server Error' }))
})
```

### Simulando Retry

```typescript
let attemptCount = 0

rest.get('/api/v1/services', (req, res, ctx) => {
  attemptCount++
  
  if (attemptCount < 3) {
    return res(ctx.status(500))
  }
  
  return res(ctx.json({ data: [] }))
})
```

## Boas Práticas

### 1. Isolar Testes

✅ **Bom:**
```typescript
beforeEach(() => {
  setActivePinia(createPinia()) // Nova instância por teste
})
```

❌ **Ruim:**
```typescript
// Reutilizar mesma instância entre testes
const pinia = createPinia()
```

### 2. Limpar Handlers MSW

✅ **Bom:**
```typescript
afterEach(() => {
  server.resetHandlers() // Limpa handlers entre testes
})
```

### 3. Usar waitFor para Assíncronos

✅ **Bom:**
```typescript
await waitFor(() => {
  expect(result.current.isSuccess).toBe(true)
})
```

❌ **Ruim:**
```typescript
expect(result.current.isSuccess).toBe(true) // Pode falhar se ainda carregando
```

### 4. Testar Comportamento, Não Implementação

✅ **Bom:**
```typescript
// Testa que serviço aparece na lista
expect(wrapper.text()).toContain('Serviço 1')
```

❌ **Ruim:**
```typescript
// Testa implementação interna
expect(wrapper.vm.services[0].name).toBe('Serviço 1')
```

### 5. Mock Apenas o Necessário

✅ **Bom:**
```typescript
// Mock apenas API
server.use(rest.get('/api/v1/services', ...))
```

❌ **Ruim:**
```typescript
// Mock tudo desnecessariamente
vi.mock('@/stores/auth')
vi.mock('@/i18n')
vi.mock('@/services/http')
```

## Executando Testes

### Todos os Testes

```bash
npm test
```

### Watch Mode

```bash
npm test -- --watch
```

### Arquivo Específico

```bash
npm test -- queries.spec.ts
```

### Com Cobertura

```bash
npm test -- --coverage
```

## Troubleshooting

### Problema: Pinia Store Não Inicializada

**Causa:** Pinia não configurada no teste

**Solução:**
```typescript
beforeEach(() => {
  setActivePinia(createPinia())
})
```

### Problema: MSW Não Intercepta Requests

**Causa:** Server não iniciado ou handler incorreto

**Solução:**
```typescript
beforeAll(() => server.listen())
// Verificar URL do handler
```

### Problema: Testes Assíncronos Falhando

**Causa:** Não aguardando carregamento

**Solução:**
```typescript
await waitFor(() => {
  expect(result.current.isSuccess).toBe(true)
})
```

## Referências

- **Vitest**: https://vitest.dev/
- **Vue Test Utils**: https://test-utils.vuejs.org/
- **MSW**: https://mswjs.io/
- **Exemplos**: 
  - `resources/js/modules/services/__tests__/queries.spec.ts`
  - `resources/js/modules/users/__tests__/queries.spec.ts`

---

**Última atualização**: 2025-01-XX
