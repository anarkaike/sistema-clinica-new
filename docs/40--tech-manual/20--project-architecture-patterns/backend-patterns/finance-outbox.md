---
title: Finance Outbox Dispatcher
subtitle: Padrão de integração assíncrona do contexto Financeiro
description: Define o fluxo de escrita de eventos financeiros no outbox, dispatcher assíncrono, comandos de manutenção e telemetria.
status: active
updated_at: 2026-01-07
---

> 📚 Caminho: [Tech Manual](../../README.md) ▸ [Backend Patterns](README.md) ▸ Finance Outbox Dispatcher

# ⚙️ Visão Geral

O contexto Financeiro passou a utilizar o **padrão Outbox** para publicar eventos externos de forma resiliente. Os eventos são persistidos em `finance_event_outbox` e processados em lotes pelo `ProcessFinanceOutboxJob`, que delega a entrega para handlers específicos. A partir de 2026‑01‑07 o pipeline também gera telemetria no SSoT `.ai-doc/data/analysis/insights/events`.

## Fluxo resumido

| Etapa | Responsável | Descrição |
| --- | --- | --- |
| 1. Gatilho de domínio | `SaleRegistered`, `PaymentCaptured` (Domain events) | Eventos de domínio são disparados a partir do contexto Financeiro. |
| 2. Persistência no outbox | `WriteSaleRegisteredToOutbox`, `WritePaymentCapturedToOutbox` | Listeners `ShouldQueue` gravam payloads em `finance_event_outbox` com status `pending`. |
| 3. Dispatcher assíncrono | `ProcessFinanceOutboxJob` (`finance:outbox:process`) | Busca registros “ready”, marca como `processing`, resolve o handler e atualiza o status para `processed` ou `failed`. |
| 4. Manutenção e requeue | `finance:outbox:requeue` | Restaura eventos `failed|processing|pending` para `pending` de forma individual ou em massa. |
| 5. Observabilidade | `App\Services\Telemetry\InsightsRecorder` | Cada batch gera um evento `finance_outbox/dispatcher` com métricas (processed/failed/skipped/remaining) no pipeline de insights. |

## Componentes principais

- **Tabela `finance_event_outbox`**: colunas `event_type`, `payload (jsonb)`, `status`, `correlation_id`, `available_at`, `processed_at`, `last_error`.
- **Configuração `config/finance.php`**:
  - `outbox.chunk`: tamanho padrão do lote (env `FINANCE_OUTBOX_CHUNK`).
  - `outbox.handlers`: mapeamento `event_type => handler`. Há um fallback `'*' => LogOutboxHandler`.
- **Dispatcher Service** (`App\Services\Finance\Outbox\FinanceOutboxDispatcher`): resolve o handler via container/SIoC e executa `handle($event)`.
- **Handlers concretos**:
  - `SaleRegisteredOutboxHandler`: atualmente loga o payload (ponto de extensão para integrações externas).
  - `PaymentCapturedOutboxHandler`: idem.
  - `LogOutboxHandler`: fallback para eventos não mapeados.
- **Jobs & Commands**:
  - `ProcessFinanceOutboxJob` (fila `finance-outbox`, `tries=3`, `backoff=30s`).
  - `finance:outbox:process` → dispara o job imediatamente (`dispatchSync`).
  - `finance:outbox:requeue` → reprocessa eventos por ID ou em massa (`--all --only=failed`).

## Estratégia de Telemetria (2026-01-07)

1. `Config/insights.php` define:
   - `INSIGHTS_ENABLED` (default `true` em `APP_DEBUG`).
   - `INSIGHTS_EVENTS_PATH` (SSoT: `.ai-doc/data/analysis/insights/events`).
2. `InsightsRecorder::record()` agrega eventos diários (`YYYYMMDD-<source>.json`) com:
   - `source`: `finance_outbox`
   - `type`: `dispatcher`
   - `severity`: `high` quando `failed > 0`, caso contrário `info`
   - `metadata`: `processed`, `failed`, `skipped`, `remaining`, `chunk`.
3. Os arquivos alimentam o watcher `node .ai-doc/kernel/scripts/analysis/insights-watcher.mjs`, que atualiza `insights.json`, dashboards e bundles (`insights_bundle`).

## Testes e Resiliência

- **Cobertura atual**: `tests/Unit/Jobs/ProcessFinanceOutboxJobTest.php`
  - Processamento feliz.
  - Tratamento de exceções (marca `failed` + registra telemetria).
  - Auto‑dispatch quando há eventos restantes.
- **Itens pendentes/opcionais**:
  - Testes de CLI (`finance:outbox:process` e `finance:outbox:requeue`).
  - Integração e2e em cima de handlers reais quando integrações externas forem conectadas.

## Operação

- **Job Scheduler**: adicione `ProcessFinanceOutboxJob::dispatch()` ao cron (por exemplo, a cada minuto) ou use Horizon para dispatch contínuo.
- **Monitoramento**:
  - `storage/logs/laravel.log` linhas `[FinanceOutbox]`.
  - `.ai-doc/data/analysis/insights/events/YYYYMMDD-finance_outbox.json`.
  - `insights.json` / `insights-recommend.mjs` para alertas automáticos.
- **Requeue manual**:
  ```bash
  php artisan finance:outbox:requeue 123        # evento único
  php artisan finance:outbox:requeue --all      # todos os failed
  php artisan finance:outbox:requeue --all --only=processing
  ```

---

> ℹ️ Sempre que novos handlers ou integrações forem adicionados, atualizar:
> - `config/finance.php` (handlers e chunk)
> - Esta página (componentes & telemetria)
> - Changelog (`.ai-doc/data/changelog/changelog.json`)
