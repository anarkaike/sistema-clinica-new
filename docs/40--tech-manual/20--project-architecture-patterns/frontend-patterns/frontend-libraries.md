---
title: Bibliotecas Frontend
subtitle: Stack Tecnológico e Dependências
description: Visão geral das principais bibliotecas e frameworks utilizados no frontend.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > Bibliotecas

# 📦 Bibliotecas Frontend

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Stack tecnológico, frameworks e dependências principais do frontend.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Componentes](componentes-reutilizaveis.md) • [HTTP Client](http-client.md)
> 📑 **Índice**: [Principais](#-principais-bibliotecas) • [Utilitários](#-utilitários)

## 📚 Principais Bibliotecas

### Vue (^3.5.24)

Framework JavaScript reativo.

**Documentação:** https://vuejs.org/

### Inertia Vue3 (^2.2.18)

Cliente Vue para Inertia.

**Documentação:** https://inertiajs.com/vue

### TanStack Query (^5.0.0)

Gerenciamento de estado de servidor e cache.

**Documentação:** https://tanstack.com/query/latest

**Uso:** Todas as queries usam `entityQueriesFactory`.

#### TanStack Query - Estratégias

**Cache e StaleTime:**
- Dados são cached automaticamente
- `staleTime` define quando dados são considerados frescos
- `cacheTime` define quando cache é limpo

**Invalidação:**
```typescript
queryClient.invalidateQueries(['services', 'list'])
```

**PlaceholderData:**
- Usa dados do catalog enquanto carrega
- Melhora UX com dados instantâneos

**Otimismo:**
- Atualizações otimistas para melhor UX
- Rollback automático em caso de erro

### Ant Design Vue (^4.2.6)

Biblioteca de componentes UI.

**Documentação:** https://www.antdv.com/

**Uso:** Componentes de UI padronizados.

### Tailwind CSS (^4.0.0)

Framework CSS utility-first.

**Documentação:** https://tailwindcss.com/

**Uso:** Estilização de componentes.

### Pinia (^3.0.4)

State management para Vue.

**Documentação:** https://pinia.vuejs.org/

**Uso:** Catalog stores.

#### Pinia Stores

**Catalog Stores:**
- Estado normalizado por entidade
- Persistência IndexedDB
- Operações: `upsert`, `remove`, `setIndex`, `setSummary`

**Exemplo:**
```typescript
import { defineStore } from 'pinia'
import { catalogFactory } from '@/common/catalog/catalogFactory'

export const useServicesStore = catalogFactory('services', 'services')
```

**Uso:**
```typescript
const store = useServicesStore()
store.upsert([service1, service2])
const service = store.getById(1)
const list = store.getList()
```

### Vue I18n (^9.14.2)

Internacionalização.

**Documentação:** https://vue-i18n.intlify.dev/

**Uso:** Traduções do frontend.

### Zod (^3.23.8)

Validação de schemas TypeScript.

**Documentação:** https://zod.dev/

**Uso:** Validação de dados no frontend.

#### Zod Schemas

**Criação de Schema:**
```typescript
import { z } from 'zod'

export const serviceSchema = z.object({
  id: z.number().optional(),
  business_id: z.number(),
  name: z.string().min(1).max(255),
  description: z.string().nullable().optional(),
  price: z.number().min(0),
  is_active: z.boolean(),
})
```

**Validação:**
```typescript
const result = serviceSchema.safeParse(data)
if (result.success) {
  // Dados válidos
  const service = result.data
} else {
  // Erros de validação
  const errors = result.error.errors
}
```

**Uso em Forms:**
```typescript
const form = reactive({
  name: '',
  price: 0,
})

const validate = () => {
  const result = serviceSchema.safeParse(form)
  return result.success
}
```

### MSW (Mock Service Worker) (^2.6.7)

Mock de APIs HTTP para testes.

**Documentação:** https://mswjs.io/

**Uso:** Mock de APIs em testes frontend.

#### MSW para Testes

**Setup:**
```typescript
import { setupServer } from 'msw/node'
import { rest } from 'msw'

const server = setupServer(
  rest.get('/api/v1/services', (req, res, ctx) => {
    return res(ctx.json({ data: [...] }))
  })
)

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

**Handlers:**
- `rest.get()` - Mock GET requests
- `rest.post()` - Mock POST requests
- `rest.put()` - Mock PUT requests
- `rest.delete()` - Mock DELETE requests

**Simular Erros:**
```typescript
rest.get('/api/v1/services', (req, res, ctx) => {
  return res(ctx.status(500), ctx.json({ error: 'Server Error' }))
})
```

## Referências

- **package.json**: Lista completa de dependências
- **Documentação de Testes**: [Padrões de Testes Frontend](../tests-patterns/frontend.md)

---

**Última atualização**: 2025-01-XX
