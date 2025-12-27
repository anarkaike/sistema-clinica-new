---
title: HTTP Client
subtitle: Axios, Interceptors e Cache
description: Padrões para requisições HTTP, tratamento de erros e cache no frontend.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Frontend Patterns](README.md) > HTTP Client

# 🌐 HTTP Client

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Cliente HTTP padronizado com suporte a ETag, interceptors de autenticação e cancelamento automático.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [TanStack Query](tanstack-query.md) • [Backend Patterns](../backend-patterns/error-handling.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Funcionalidades](#-funcionalidades) • [Uso](#-uso-básico)

## 🔭 Visão Geral

O sistema usa um cliente HTTP único em `resources/js/services/http.ts` que fornece funcionalidades avançadas como cache ETag, interceptors de autenticação e cancelamento de requests.

## Funcionalidades

### 1. Cache Condicional (ETag)

Suporte a `ETag` e `If-None-Match` para cache condicional:

```typescript
// Primeira request retorna dados + ETag
const data1 = await getJSON('/api/v1/services')

// Segunda request com ETag retorna 304 (Not Modified) se não mudou
const data2 = await getJSON('/api/v1/services') // Usa ETag automaticamente
```

### 2. Interceptors de Autenticação

Adiciona token automaticamente:

```typescript
// Token é adicionado automaticamente do store de auth
const data = await getJSON('/api/v1/services')
```

### 3. Cancelamento de Requests

Suporte a AbortController:

```typescript
const controller = new AbortController()
getJSON('/api/v1/services', { signal: controller.signal })
controller.abort() // Cancela request
```

## Funções Disponíveis

### `getJSON(url, options?)`

GET request com cache ETag:

```typescript
const data = await getJSON('/api/v1/services', {
  params: { page: 1, per_page: 20 }
})
```

### `getJSONNoCache(url, options?)`

GET request sem cache (bypass ETag):

```typescript
const data = await getJSONNoCache('/api/v1/services')
```

**Uso:** Quando precisa forçar refresh mesmo com ETag válido.

### `postJSON(url, payload, options?)`

POST request:

```typescript
const data = await postJSON('/api/v1/services', {
  name: 'Novo Serviço',
  business_id: 1
})
```

### `putJSON(url, payload, options?)`

PUT request:

```typescript
const data = await putJSON('/api/v1/services/1', {
  name: 'Atualizado'
})
```

### `deleteJSON(url, options?)`

DELETE request:

```typescript
await deleteJSON('/api/v1/services/1')
```

## Estratégia de Cache

### ETag

O cliente armazena ETags por URL e envia `If-None-Match` em requests subsequentes:

```typescript
// Primeira request
GET /api/v1/services
Response: 200 OK
ETag: "abc123"

// Segunda request (automática)
GET /api/v1/services
If-None-Match: "abc123"
Response: 304 Not Modified (sem corpo)
```

### Invalidação

ETags são invalidados após mutations:

```typescript
// Após POST/PUT/DELETE, ETag é removido
await postJSON('/api/v1/services', {...})
// Próxima GET não usará ETag antigo
```

## Tratamento de Erros

### Erros de Rede

```typescript
try {
  const data = await getJSON('/api/v1/services')
} catch (error) {
  if (error instanceof NetworkError) {
    // Erro de rede
  }
}
```

### Erros HTTP

```typescript
try {
  const data = await getJSON('/api/v1/services')
} catch (error) {
  if (error.status === 401) {
    // Não autenticado
  } else if (error.status === 403) {
    // Sem permissão
  }
}
```

## Boas Práticas

### 1. Usar getJSON para Listagens

✅ **Bom:**
```typescript
const data = await getJSON('/api/v1/services')
```

### 2. Usar getJSONNoCache Quando Necessário

✅ **Bom:**
```typescript
// Forçar refresh
const data = await getJSONNoCache('/api/v1/services')
```

### 3. Tratar Erros Apropriadamente

✅ **Bom:**
```typescript
try {
  const data = await getJSON('/api/v1/services')
} catch (error) {
  // Tratar erro
}
```

## Referências

- **HTTP Client**: `resources/js/services/http.ts`

---

**Última atualização**: 2025-01-XX
