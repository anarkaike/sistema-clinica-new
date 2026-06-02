---
title: Utilitários de Suporte (app/Support)
subtitle: Backend Patterns
description: Utilitários transversais consolidados — busca, validação de sync, resolução de chaves de log e debug assistido por IA.
author: Architecture Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Utilitários de Suporte

# 🧰 Utilitários de Suporte (`app/Support`)

**Pequenos utilitários transversais, reutilizados em vários pontos do backend. Use-os em vez de reimplementar a mesma lógica nos controllers/services.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Architecture Chapter

---

> 🔗 **Relacionados**: [Controllers](controllers.md) • [Sync Endpoints](sync-endpoints.md) • [AI Services](ai-services.md) • [Entity Scaffold](../../../40--entities/entity-scaffold.md)

## 🔎 `SearchBuilder` — busca por LIKE multi-coluna

`App\Support\SearchBuilder::applyLike(Builder $query, array $columns, string $term): Builder`

Aplica um filtro `LIKE` em várias colunas de uma vez (busca textual padrão das listagens). Centraliza o agrupamento `where(fn => orWhere(...))` para evitar variações ad-hoc.

```php
$query = SearchBuilder::applyLike($query, ['name', 'email', 'cpf'], $term);
```

## 🔄 `SyncValidator` — validação de requisições de sync

`App\Support\SyncValidator::validate(Request $request, bool $requireBusiness = true): array`

Valida o contrato dos endpoints offline-first: `updated_since` (date), `exclude_ids` (array) e `business_id` (obrigatório por padrão; opcional quando `requireBusiness=false`). Retorna os dados validados.

```php
$validated = SyncValidator::validate($request); // exige business_id
```

> 📘 Faz parte do protocolo de **[Sync Endpoints](sync-endpoints.md)** (consumido pelos `sync()` dos controllers via `SyncableController`).

## 🗝️ `LoggingKeyResolver` — chaves de operação para logs

`App\Support\LoggingKeyResolver extends Orion\Drivers\Standard\KeyResolver`

Sobrescreve a resolução de chaves do **[Laravel Orion](../../../../55--tech-stack/laravel-orion.md)** (`resolveStandardOperationKey`, `resolveRelationOperationParentKey`, `resolveRelationOperationRelatedKey`) para padronizar a chave usada no log/rastreio de cada operação de API (incl. operações de relação aninhada — ver [Nested Resources](nested-resources.md)).

## 🤖 `DebugWithAi` — debug assistido por IA

`App\Support\DebugWithAi` + helpers em `app/Helpers/ai_helper.php`:

| Helper | Uso |
| :--- | :--- |
| `debug_ai($value): DebugWithAi` | Envolve um valor; `->dump()` retorna o valor (encadeável), `->suggest()` pede sugestão de correção à IA; `__call` repassa métodos ao valor |
| `ai_suggest(string $error, array $context = []): ?string` | Gera sugestão de correção para um erro via [AI Services](ai-services.md) |

```php
debug_ai($response)->suggest();          // sugestão da IA sobre o valor
$hint = ai_suggest($exception->getMessage(), ['context' => ...]);
```

> [!NOTE]
> `debug_ai`/`ai_suggest` são auxílios de **desenvolvimento/diagnóstico**; dependem do provider de IA configurado e degradam para `null` quando indisponível.

## 🏗️ `EntityScaffold\EntityBlueprint`

`App\Support\EntityScaffold\EntityBlueprint` é a base do gerador de entidades — documentado em **[Entity Scaffold](../../../40--entities/entity-scaffold.md)** e no **[Guia: Criar Nova Entidade](../../../40--entities/11--new-entity-guide.md)**.

## 🔒 Boas Práticas

1. **Reutilize antes de reescrever**: busca textual → `SearchBuilder`; validação de sync → `SyncValidator`.
2. **Utilitário = sem estado de negócio**: métodos estáticos/puros; nada de regra de domínio aqui.
3. **IA é opcional**: nunca torne um fluxo de produção dependente de `debug_ai`/`ai_suggest`.

---

> 🔗 **Veja também**: [Sync Endpoints](sync-endpoints.md) • [Controllers](controllers.md) • [Entity Scaffold](../../../40--entities/entity-scaffold.md)
