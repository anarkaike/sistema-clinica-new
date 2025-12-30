---
title: Estratégia de Cache & Invalidação
description: Diretrizes para cachear consultas e invalidar dados ao longo das camadas Domain/Application.
source_docs:
  - app/Observers/LookupObserver.php#1-47
  - app/Observers/PermissionObserver.php#1-42
  - app/Observers/RolePermissionObserver.php#1-42
tags:
  - architecture
  - backend
  - caching
tokens_est: 520
last_updated: 2025-12-29 02:00
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: antes de introduzir novo cache ou ao corrigir dados stale após mutações.
- Inputs principais: Observers responsáveis por invalidar caches (lookup/permissions) e convenções de camadas.
- Saídas/resultados: cache em nível Application (Services/Repositories) com invalidação confiável via Observers/Events.

## 📚 Contexto Essencial
O projeto prioriza caches curtos e específicos (lookups, permissões, configs por tenant). Como regra, escrevemos cache em Services/Repositories, garantindo invalidação automática através de Observers nas entidades críticas:
- **LookupObserver**: limpa caches por tipo sempre que um lookup é criado/atualizado/deletado.@app/Observers/LookupObserver.php#1-47
- **PermissionObserver** e **Role/RolePermission/Membership Observers**: invalidam caches de permissões e roles quando estruturas de acesso mudam.@app/Observers/PermissionObserver.php#1-42 @app/Observers/RolePermissionObserver.php#1-42

Os métodos de invalidação ainda trazem TODOs comentados (`Cache::forget`/`Cache::tags()->flush()`), então, ao ativá-los, devemos implementar de forma consistente (usar `Cache::tags(['permissions'])` ou prefixos padronizados como `lookup:type:{type}`) e garantir que testes cubram esses fluxos (ver tasks de cobertura de lookup).

## 🔐 Regras & Convenções
- **Prefixos**: padronizar chaves com `domínio:contexto:identificador` (ex.: `lookup:type:anamnese`). Quando multi-tenant, prefixar com `tenant:{id}`.
- **Camada**: escrita/leitura de cache ocorre em Services/Repositories; Controllers nunca manipulam o cache diretamente.
- **Invalidadores**: Observers devem ser idempotentes e retornar cedo se parâmetros forem nulos; use `Cache::tags` quando múltiplas entidades compartilharem o mesmo grupo (permissões/roles).
- **Fallback**: sempre que o cache falhar, o serviço deve buscar no banco e repopular automaticamente.
- **Testes**: suites de observers/policies precisam validar que a invalidação foi chamada (ver tasks em `33--in-dev` para lookup/permissions).

## 🧪 Casos & Exemplos
```php
// Service/Repository
$cacheKey = "tenant:{$tenantId}:lookup:type:{$type}";
return Cache::remember($cacheKey, now()->addMinutes(30), fn () => $this->repository->findByType($type));

// Observer
protected function invalidateLookupCache(?string $type): void
{
    if (!$type) {
        return;
    }
    Cache::forget("tenant:{$tenantId}:lookup:type:{$type}");
}
```

## 🔗 Referências
- @app/Observers/LookupObserver.php#1-47 — Invalidação por tipo de lookup.
- @app/Observers/PermissionObserver.php#1-42 — Padrão para permissões globais.
- @app/Observers/RolePermissionObserver.php#1-42 — Invalidação por role.

## ✅ Checklist Rápido
- [ ] Toda leitura cacheada tem chave padronizada + TTL definido?
- [ ] Há Observer/Event responsável por invalidar o cache nas mutações?
- [ ] Testes cobrem cenários com cache vencido/invalidação?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

