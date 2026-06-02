---
title: Estratégia de Cache (Cache Services + Invalidação por Tags)
subtitle: Backend Patterns
description: Camada de serviços de cache da aplicação (lookups, permissões, business) com invalidação por tags e fallback gracioso.
author: Architecture Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Estratégia de Cache

# ⚡ Estratégia de Cache (Cache Services)

**Dados quentes e de baixa volatilidade (lookups, permissões, resolução de tenant) são cacheados por serviços dedicados, com invalidação por tags e degradação graciosa quando o driver não suporta tags.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [Performance](../../../40--performance/00--performance-optimizations.md) (infra: Redis/OPcache) • [Redis](../../../../55--tech-stack/redis.md) • [Lookups](../../../00--lookups.md) • [Multi-Tenancy](multi-tenancy.md)

## 🎯 Visão Geral

Esta página cobre a **camada de aplicação** do cache (serviços de domínio). A configuração de **infraestrutura** (Redis, OPcache, hit-rate) está em **[Performance](../../../40--performance/00--performance-optimizations.md)**.

| Serviço | Local | O que cacheia |
| :--- | :--- | :--- |
| `LookupCacheService` | `app/Services/Cache` | Catálogos/`Lookup` por tipo e "todos" |
| `PermissionCacheService` | `app/Services/Cache` | Permissões globais, por role e por usuário |
| `BusinessCacheService` | `app/Services` | Resolução de tenant por `slug`/`domain`/identificador |

## 🏷️ Padrão: tags + fallback gracioso

Os serviços usam **tags de cache** quando o driver suporta (Redis), e caem para chaves simples quando não (ex.: driver `database`/`file`). O guard é `supportsTags()`:

```php
// Padrão recorrente nos cache services
public function rememberByType(string $type, callable $cb, ?int $ttl = null): mixed
{
    $key = $this->getTypeKey($type);
    if ($this->supportsTags()) {
        return Cache::tags([self::TAG_LOOKUPS])->remember($key, $ttl ?? self::TTL, $cb);
    }
    return Cache::remember($key, $ttl ?? self::TTL, $cb);
}

public function forgetByType(string $type): void
{
    $key = $this->getTypeKey($type);
    try {
        $this->supportsTags()
            ? Cache::tags([self::TAG_LOOKUPS])->forget($key)
            : Cache::forget($key);
    } catch (\Throwable) {
        Cache::forget($key); // fallback se tags falharem
    }
}
```

**Tags em uso**: lookups (`TAG_LOOKUPS`), permissões (`TAG_PERMISSIONS`, `TAG_ROLES`, `TAG_USER_PERMISSIONS`). A invalidação granular evita "estourar" todo o cache:
- `LookupCacheService`: `forgetByType($type)`, `forgetAll()`.
- `PermissionCacheService`: `forgetRolePermissions($roleId)`, `forgetUserPermissions($userId)`, `forgetAllRoles()`, `forgetAllPermissions()`.

## 🔑 Convenções de chave e TTL

- **Chaves determinísticas** por método (`getTypeKey`, `getAllKey`, `getAllPermissionsKey`, ...), nunca concatenação ad-hoc espalhada.
- **TTL curto para dados de tenant** (`BusinessCacheService` usa `300s`), pois mudam com onboarding/edição; lookups/permissões usam TTL próprio do serviço.
- **Tenant-aware**: chaves de `BusinessCacheService` incluem o identificador do tenant (slug/domain).

## 🔒 Regras & Boas Práticas

1. **Nunca cachear via `Cache::` solto** para esses domínios — use o serviço, que centraliza chave + tag + invalidação.
2. **Invalidação no ponto de escrita**: ao alterar lookups/roles/permissions/business, chame o `forget*` correspondente (idealmente via Observer — ver [Observers](observers.md)).
3. **Assuma ausência de tags**: todo caminho com tags deve ter fallback (`supportsTags()` + `try/catch`), para funcionar em ambientes sem Redis (testes).
4. **N+1 / eager loading**: a otimização de queries (evitar N+1) é tratada à parte por `QueryOptimizationService` e eager loading nos repositórios.

---

> 🔗 **Veja também**: [Performance](../../../40--performance/00--performance-optimizations.md) • [Lookups](../../../00--lookups.md) • [Authorization](authorization.md)
