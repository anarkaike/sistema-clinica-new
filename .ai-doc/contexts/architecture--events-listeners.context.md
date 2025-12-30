---
title: Eventos & Listeners (ModelChanged Pipeline)
description: Como publicar eventos de domínio e processá-los via listeners/jobs para observabilidade e integrações.
source_docs:
  - app/Events/ModelChanged.php#1-34
  - app/Observers/ModelObserver.php#1-43
  - app/Providers/EventServiceProvider.php#1-16
  - app/Listeners/ProcessModelChanged.php#1-14
  - app/Jobs/ProcessModelChangedJob.php#1-48
tags:
  - architecture
  - backend
  - events
  - listeners
tokens_est: 560
last_updated: 2025-12-29 02:04
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: sempre que mudanças em Models precisarem disparar efeitos assíncronos, logs ou integrações externas.
- Inputs principais: `ModelObserver` → `ModelChanged` event → `ProcessModelChanged` listener → `ProcessModelChangedJob` (queue).
- Saídas/resultados: trilha auditável (`model.changed` logs), contexto multi-tenant e possibilidade de plugar novos listeners.

## 📚 Contexto Essencial
O pipeline padrão funciona assim:
1. **ModelObserver** é registrado para modelos críticos e despacha `ModelChanged` em `created/updated/deleted`, incluindo `requestId`, `tenantId` e `userId` coletados do `TenantContext`/request atual.@app/Observers/ModelObserver.php#1-43
2. **ModelChanged event** carrega classe, ação e payload do modelo, além do contexto da requisição.@app/Events/ModelChanged.php#1-34
3. **EventServiceProvider** mapeia `ModelChanged` para o listener `ProcessModelChanged` (padrão).@app/Providers/EventServiceProvider.php#1-16
4. **Listener** apenas despacha `ProcessModelChangedJob`, garantindo que o trabalho pesado ocorra na fila e não bloqueie a request.@app/Listeners/ProcessModelChanged.php#1-14
5. **Job** hoje registra logs estruturados (`model.changed`) e serve de ponto único para futuras integrações (webhooks, ETL, cache warmups).@app/Jobs/ProcessModelChangedJob.php#1-48

Essa arquitetura mantém Controllers/Services limpos e fornece gancho único para rastrear mutações do sistema. Novas integrações devem preferir adicionar listeners extras ou expandir o job, nunca executar lógica pesada dentro do Observer.

## 🔐 Regras & Convenções
- **Observers**: disparem eventos após garantir que as mutações concluíram; não executar lógica pesada dentro do observer.
- **Eventos**: carregam apenas dados necessários (classe, ação, modelo serializável). Evitar anexar grandes coleções; prefira IDs.
- **Listeners**: devem ser stateless e rápidos; deleguem processamento a Jobs (`ShouldQueue`) para não impactar o response time.
- **Jobs**: registram logs com `request_id`, `tenant_id`, `user_id` e podem evoluir para publicar em mensageria ou webhooks.
- **Multi-tenant**: sempre propague `tenantId` via `TenantContext` para que jobs possam rehidratar o contexto se necessário.

## 🧪 Casos & Exemplos
```php
// Dentro de um observer customizado
public function updated(Invoice $invoice): void
{
    ModelChanged::dispatch(
        Invoice::class,
        'updated',
        $invoice,
        request()?->header('X-Request-Id'),
        TenantContext::fromRequest(request())->businessId(),
        request()?->user()?->id
    );
}

// Listener custom
class NotifyInvoiceChanged
{
    public function handle(ModelChanged $event): void
    {
        if ($event->modelClass !== Invoice::class) {
            return;
        }
        NotifyBillingProviderJob::dispatch($event->model, $event->action, $event->tenantId);
    }
}
```

## 🔗 Referências
- @app/Observers/ModelObserver.php#1-43 — Origem do evento `ModelChanged`.
- @app/Events/ModelChanged.php#1-34 — Estrutura do evento.
- @app/Providers/EventServiceProvider.php#1-16 — Registro do listener padrão.
- @app/Listeners/ProcessModelChanged.php#1-14 — Listener que despacha job.
- @app/Jobs/ProcessModelChangedJob.php#1-48 — Job que loga/integra.

## ✅ Checklist Rápido
- [ ] Eventos carregam request/tenant/user IDs para rastreabilidade?
- [ ] Listeners são leves e delegam trabalho a Jobs?
- [ ] Jobs fazem logs estruturados (+ hooks futuros) sem bloquear a request?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

