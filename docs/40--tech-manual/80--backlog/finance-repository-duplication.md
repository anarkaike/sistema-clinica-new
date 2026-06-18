---
title: ADR/Débito · Duplicação dos Repositórios Finance
subtitle: 80--backlog
description: Dois bindings divergentes para os contratos de repositório do Finance — risco de comportamento não-determinístico em código financeiro.
author: Architecture Chapter
status: partially-resolved
last_updated: 2026-06-18
---

> 🏠 [Docs](../../../README.md) > [Tech Manual](../../README.md) > [Backlog](README.md) > Finance Repository Duplication

# 🧨 Débito: Duplicação dos Repositórios Finance

> ![Status](https://img.shields.io/badge/Status-Parcialmente_Resolvido-yellow?style=flat-square) · ![Risco](https://img.shields.io/badge/Risco-Alto_(financeiro)-red?style=flat-square)

## ✅ Resolução aplicada (2026-06-18)

Investigação no ambiente confirmou:

1. **Binding ativo determinado**: `app(SalesRepository::class)` resolve para `App\Infrastructure\Finance\Persistence\EloquentSalesRepository` — o `RepositoryServiceProvider` (carregado em `bootstrap/app.php`) sobrescreve o `FinanceServiceProvider`.
2. **O código duplicado está quebrado, não apenas morto**: a versão `Repositories\*` usa `$method->value`, propriedade que **não existe** no VO `PaymentMethod` (apenas `$method->method`). Lançaria fatal error se ativada.
3. **Bug latente corrigido**: a implementação canônica (`Persistence`) aceitava `?InstallmentPlan` mas o **descartava silenciosamente**. Agora `addTransaction` e `buildTransactionAttributes` persistem `payment_metadata` + `installment_plan` via novo helper `buildPaymentMetadata()`.
4. **Cobertura**: `tests/Feature/Finance/EloquentSalesRepositoryTest.php` asserta o binding determinístico e a persistência de `installment_plan`/`payment_metadata`.
5. **Código morto marcado `@deprecated`** apontando para a canônica.

### 🔜 Follow-up pendente (não-destrutivo nesta etapa)

- [ ] **Remoção física** de `app/Infrastructure/Finance/Repositories/` e `app/Providers/FinanceServiceProvider.php` + entrada em `config/app.php` (requer autorização explícita de deleção).

---

## 🔎 Problema

Os contratos `App\Domain\Finance\Contracts\{SalesRepository,TransactionsRepository}` têm **dois** bindings concretos, em **provedores diferentes**, apontando para **implementações divergentes**:

| Provider | Onde é registrado | Binda para |
| :--- | :--- | :--- |
| `RepositoryServiceProvider` | `bootstrap/app.php` (`withProviders`) — **sempre carregado** | `App\Infrastructure\Finance\Persistence\Eloquent*Repository` |
| `FinanceServiceProvider` | `config/app.php` `providers[]` — **carregamento incerto no Laravel 12** | `App\Infrastructure\Finance\Repositories\Eloquent*Repository` |

> ⚠️ No Laravel 12 os providers vêm de `bootstrap/providers.php` (que **não** lista `FinanceServiceProvider`). O array `providers` de `config/app.php` pode não ser carregado, tornando o binding efetivo **dependente de ordem/ambiente** — ou seja, **não-determinístico**.

## ⚖️ Divergências de comportamento (não é cópia idêntica)

`Persistence\EloquentSalesRepository` vs `Repositories\EloquentSalesRepository`:

| Aspecto | `Persistence` (via RepositoryServiceProvider) | `Repositories` (via FinanceServiceProvider) |
| :--- | :--- | :--- |
| `payment_method` na transação | `$method->method` | `$method->value` |
| `payment_metadata` / `installment_plan` | **não** grava | grava `array_merge($metadata, ['installment_plan' => ...])` |
| `status_lookup_id` | grava (de `metadata`) | **não** grava |
| `created_by` | grava (`$sale->created_by`) | **não** grava |
| `transaction_date` | resolve de `metadata` ou `now()` | `now()` |
| Estilo | injeta models + métodos helper | `Model::create()` direto |

Ou seja, **qual classe está ativa muda o que é persistido em vendas/transações** — risco financeiro real.

## ✅ Decisão recomendada

1. **Determinar a implementação ativa** com segurança antes de tocar: em ambiente com dependências, `app(\App\Domain\Finance\Contracts\SalesRepository::class)::class` (tinker) ou um teste que asserta a classe resolvida.
2. **Eleger uma canônica** reconciliando os campos (o conjunto mais completo parece ser uma união: `installment_plan` **e** `created_by`/`status_lookup_id`). Confirmar com regra de negócio do Financeiro.
3. **Remover** a outra implementação e o binding redundante (apagar `FinanceServiceProvider` **ou** a pasta duplicada), deixando **um único** binding.
4. **Cobrir com teste** `RegisterSaleHandler`/`CapturePaymentHandler` asserindo os campos persistidos (incl. `installment_plan` e `payment_method`).

## 🚫 Por que não foi resolvido agora

É código **financeiro** e a escolha errada quebra persistência de pagamento silenciosamente. O ambiente atual **não roda a suíte** (composer.lock incompatível com o PHP local), então a mudança não pode ser validada. Resolver sem teste seria irresponsável — daí este registro de decisão.

---

> 🔗 **Veja também**: [Arquitetura em Camadas](../20--project-architecture-patterns/backend-patterns/layered-architecture.md) • [Finance Outbox](../20--project-architecture-patterns/backend-patterns/finance-outbox.md)
