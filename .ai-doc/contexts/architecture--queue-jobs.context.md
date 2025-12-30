---
title: Filas & Jobs (Queue Strategy)
description: Padrões para criar jobs Laravel, preservar contexto multi-tenant e garantir observabilidade.
source_docs:
  - docs/40--tech-manual/60--known-errors/README.md#28-37
  - docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110
  - app/Jobs/ProcessModelChangedJob.php#1-48
tags:
  - architecture
  - backend
  - queues
tokens_est: 560
last_updated: 2025-12-29 02:08
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: qualquer processamento pesado/assíncrono (logs, notificações, integrações) ou fluxos que não precisam bloquear a request.
- Inputs principais: `ShouldQueue` jobs, `ProcessModelChangedJob` como referência, regras multi-tenant (passar `business_id` manualmente).
- Saídas/resultados: jobs idempotentes, monitoráveis (Horizon) e com contexto preservado.

## 📚 Contexto Essencial
Jobs implementam `ShouldQueue` (via traits `Dispatchable`, `InteractsWithQueue`, `Queueable`, `SerializesModels`) e são despachados a partir de listeners/services. Exemplo: `ProcessModelChangedJob` registra logs `model.changed` contendo `request_id`, `tenant_id` e `user_id`, garantindo rastreabilidade.@app/Jobs/ProcessModelChangedJob.php#1-48

O erro conhecido **ERR-002** documenta que jobs falham quando `business_id` não é propagado; solução oficial: passar `business_id` no construtor do job e recuperar manualmente durante o `handle()`.@docs/40--tech-manual/60--known-errors/README.md#28-37 Combinado ao `TenantContext`, garante-se que operações tenant-owned continuem seguras mesmo fora do ciclo de request.@docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110

## 🔐 Regras & Convenções
- Sempre incluir os campos necessários no construtor (`$tenantId`, `$userId`, `$requestId`) para rehidratar contexto.
- Jobs devem ser idempotentes; se reexecutados, não podem duplicar efeitos (recalcular totals, reenviar notificações).
- Logar cada job com metadados (`request_id`, `tenant_id`, `user_id`) para facilitar debug e correlação.
- Monitorar filas via Horizon (config padrão) e manter nomes de filas coerentes (ex.: `default`, `notifications`, `sync`).
- Validar entradas antes de processar e proteger contra `null`/registros inexistentes (ex.: checar se Model ainda existe).

## 🧪 Casos & Exemplos
```php
class NotifyUserJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(
        protected int $userId,
        protected string $message,
        protected ?int $tenantId = null,
        protected ?string $requestId = null,
    ) {}

    public function handle(): void
    {
        \Log::info('job.notify_user', [
            'user_id' => $this->userId,
            'tenant_id' => $this->tenantId,
            'request_id' => $this->requestId,
        ]);

        $user = User::find($this->userId);
        if (!$user) {
            return;
        }

        TenantContext::forceTenant($this->tenantId);
        $user->notify(new GenericNotification($this->message));
    }
}
```

## 🔗 Referências
- @docs/40--tech-manual/60--known-errors/README.md#28-37 — ERR-002 documentando falhas quando `business_id` não é passado.
- @docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md#24-110 — Estratégia TenantContext + traits.
- @app/Jobs/ProcessModelChangedJob.php#1-48 — Implementação real de job com contexto.

## ✅ Checklist Rápido
- [ ] Job recebe `tenant_id`/`request_id` e loga antes de executar?
- [ ] `handle()` é idempotente e tolerante a registros inexistentes?
- [ ] Filas estão monitoradas (Horizon/logs) e nomeadas corretamente?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

