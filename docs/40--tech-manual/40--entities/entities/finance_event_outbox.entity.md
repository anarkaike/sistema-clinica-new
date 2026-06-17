---
title: Entidade FinanceEventOutbox
subtitle: Transactional Outbox Financeiro
description: Documentação técnica da entidade FinanceEventOutbox, que materializa o padrão Transactional Outbox para eventos financeiros.
author: Data Chapter
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > FinanceEventOutbox

# 📤 Entidade: FinanceEventOutbox

**Persiste eventos de domínio financeiro (ex.: venda registrada, pagamento capturado) na mesma transação que altera os dados, garantindo entrega confiável e assíncrona via o padrão _Transactional Outbox_.**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Autor**: Data Chapter
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Sale](sale.entity.md) • [Transaction](transaction.entity.md) • [Padrão Finance Outbox](../../20--project-architecture-patterns/backend-patterns/finance-outbox.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Ciclo de Vida](#-ciclo-de-vida--estados) • [Regras](#-regras-de-negócio) • [Backend](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `finance_event_outbox` |
| **Model Laravel** | `App\Models\FinanceEventOutbox` |
| **Chave Primária** | `id` |
| **Tenant Aware?** | ❌ Não (infra transversal; o tenant viaja no `payload`/`correlation_id`) |
| **Soft Deletes?** | ❌ Não |
| **Timestamps** | `created_at`, `updated_at` |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Sale ||..o{ FinanceEventOutbox : "emite evento"
    Transaction ||..o{ FinanceEventOutbox : "emite evento"
    FinanceEventOutbox {
        bigint id PK
        string event_type
        json payload
        string status
        string correlation_id
        timestamp available_at
        timestamp processed_at
        text last_error
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `id` | `bigint` | ✅ | Identificador único (PK) |
| `event_type` | `string` | ✅ | Tipo do evento (ex.: `sale.registered`, `payment.captured`) — define o handler |
| `payload` | `json` | ✅ | Dados do evento (cast `array`) |
| `status` | `string` | ✅ | `pending`, `processing`, `processed`, `failed` (default `pending`) |
| `correlation_id` | `string` | ❌ | Correlação para rastreio/observabilidade |
| `available_at` | `timestamp` | ❌ | Quando o evento fica elegível ao processamento (backoff). `null` = imediato |
| `processed_at` | `timestamp` | ❌ | Quando foi processado com sucesso |
| `last_error` | `text` | ❌ | Última mensagem de erro (truncada em 2000 chars) |

## 🔄 Ciclo de Vida & Estados

```mermaid
stateDiagram-v2
    [*] --> pending: evento gravado na transação
    pending --> processing: markProcessing()
    failed --> processing: retry (available_at <= now)
    processing --> processed: markProcessed()
    processing --> failed: markFailed(throwable, nextAttemptAt)
    processed --> [*]
```

## 🔒 Regras de Negócio

- **Atomicidade**: o registro é gravado na **mesma transação** que altera Sale/Transaction (via `Listeners/Finance/*`), garantindo que o evento nunca se perca se o commit ocorrer.
- **Elegibilidade** (`scopeReady`): seleciona linhas em `pending`/`failed` cujo `available_at` é nulo ou já passou.
- **Lock otimista** (`markProcessing()`): atualiza para `processing` apenas se o status ainda for `pending`/`failed`, evitando processamento concorrente duplicado (retorna `false` se outro worker já pegou).
- **Backoff em falha** (`markFailed()`): grava `last_error` e adia `available_at` (default `+1 min`) para nova tentativa.
- **Idempotência**: handlers devem ser idempotentes — um mesmo evento pode ser reprocessado após falha.

## 💻 Backend Implementation

### Ecossistema
| Componente | Papel |
| :--- | :--- |
| `Listeners/Finance/WriteSaleRegisteredToOutbox` · `WritePaymentCapturedToOutbox` | Gravam o evento no outbox dentro da transação de domínio |
| `Services/Finance/Outbox/FinanceOutboxDispatcher` | Lê linhas `ready()` e despacha ao handler correspondente |
| `Services/Finance/Outbox/Contracts/OutboxHandler` | Contrato dos handlers |
| `Services/Finance/Outbox/Handlers/*` | `SaleRegisteredOutboxHandler`, `PaymentCapturedOutboxHandler` |
| `Jobs/ProcessFinanceOutboxJob` | Job em fila que aciona o dispatcher |
| `Console/Commands/RequeueFinanceOutboxCommand` | Reenfileira eventos `failed` manualmente |

### Model (trechos-chave)
```php
// app/Models/FinanceEventOutbox.php
public function scopeReady(Builder $query): Builder
{
    return $query
        ->whereIn('status', ['pending', 'failed'])
        ->where(fn (Builder $b) => $b->whereNull('available_at')
            ->orWhere('available_at', '<=', now()));
}

public function markProcessing(): bool   // lock otimista
public function markProcessed(?CarbonInterface $at = null): void
public function markFailed(Throwable $e, ?CarbonInterface $next = null): void
```

> ℹ️ A arquitetura completa (sequência de despacho, garantias e tratamento de erros) está no padrão **[Finance Outbox](../../20--project-architecture-patterns/backend-patterns/finance-outbox.md)**.

---

## 📝 Histórico de Alterações

| Data | Autor | Alteração |
| :--- | :--- | :--- |
| 2026-06-01 | Data Chapter | Criação da ficha (entidade sem ficha; existia apenas o padrão backend). |
