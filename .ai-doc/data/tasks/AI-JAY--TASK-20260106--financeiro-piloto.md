---
type: task
status: in_progress
priority: high
owner: AI-JAY (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Piloto Financeiro · Domain/Application/Infrastructure

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Estruturar o domínio Financeiro (Sales/Transactions) no mesmo padrão aplicado ao contexto de Agenda: Commands + Handlers + DTOs + Eventos, preparando terreno para Command Bus, Outbox e Query Layer unificados.

## 🎯 Objetivo
- Replicar no Financeiro o blueprint Domain/Application/Infrastructure validado com a Agenda.
- Garantir que fluxos críticos (`sales/*`, `transactions/*`) passem por Commands/Handlers, com eventos Outbox e métricas associadas.
- Preparar terreno para expansão futura (Command Bus global e Query Layer dedicada).

## Contexto
O piloto da Agenda foi concluído com fluxo end-to-end validado (`BookAppointmentCommand` → listener `HandleAppointmentBooked`). O próximo passo do programa de bounded contexts é replicar a abordagem no domínio Financeiro, garantindo separação clara entre Domain, Application e Infrastructure. Este piloto cobre os endpoints críticos de vendas e transações que suportam faturamento e conciliação.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [AI-JAY--ANALYSIS-20260106-bounded-contexts.md](../analysis/AI-JAY--ANALYSIS-20260106-bounded-contexts.md) – plano macro (Agenda + Financeiro).
- [docs/40--tech-manual/20--project-architecture-patterns/ddd.md](../../docs/40--tech-manual/20--project-architecture-patterns/ddd.md) – princípios aplicados ao piloto.
- [docs/55--tech-stack/laravel.md](../../docs/55--tech-stack/laravel.md) – convenções sobre aplicação de Commands e Jobs.

### 🔬 Análises Prévias
- `.ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md` – dependências e paths consolidados.
- `.ai-doc/data/analysis/AI-JAY--ANALYSIS-20260106-bounded-contexts.md#90` – plano específico para Financeiro.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260106--auditoria-operacional-wave-1.md](./done/AI-ORIONZEN--TASK-20260106--auditoria-operacional-wave-1.md) – evidências do piloto da Agenda.
- (Next) Task futura para Command Bus global (a ser aberta após este piloto).

### 💻 Arquivos de Código Principais
- `app/Http/Controllers/Api/SaleController.php`
- `app/Repositories/SaleRepository.php` e `TransactionRepository.php`
- `app/Models/Sale.php`, `SaleItem.php`, `Transaction.php`
- `app/Services/SaleService.php`

## 🧭 Passo a Passo Detalhado (Pré-Implementação)

### 1. Radiografia do estado atual
1. **Rotas e controllers**
   - Revisar `routes/api.php` para mapear os endpoints `sales/*` e `transactions/*`.
   - Ler `app/Http/Controllers/Api/SaleController.php` e `TransactionController.php`, anotando cada método exposto (index/show/store/update/destroy/sync) e as dependências (Repository, Requests, Resources).
2. **Regras de validação**
   - Catalogar regras em `SaleRequest`, `TransactionRequest`, `SyncSalesRequest`, `SyncTransactionsRequest`.
3. **Services & Jobs**
   - Inspecionar `app/Services/SaleService.php` e qualquer job associado (ex.: processamento de faturamento) para entender lógica já consolidada.
4. **Models & relacionamentos**
   - Mapear atributos e casts de `Sale`, `SaleItem`, `Transaction` e relacionamentos (belongsTo/hasMany).
5. **Migrations seeds**
   - Conferir migrations `create_sales_table`, `create_sale_items_table`, `create_transactions_table` para saber colunas obrigatórias/índices.
6. **Fluxos integrados**
   - Identificar gatilhos que cruzam Agenda/Financeiro (ex.: listeners atuais, observers, notificações).

### 2. Domain Layer (Entities, Aggregates, Value Objects)
1. **Value Objects**
   - Validar/reutilizar `App\Domain\Finance\ValueObjects\Money`.
   - Criar `PaymentMethod` (enum/VO) e `InstallmentPlan` (parcelas com validação de quantidade/intervalo).
2. **Entities**
   - Modelar `SaleAggregate` contendo `Sale`, itens (`SaleItemCollection`) e `Money` helpers.
   - Criar eventos de domínio `SaleRegistered` e `PaymentCaptured` (em `App\Domain\Finance\Events\`).
3. **Interfaces de Repositório**
   - Definir contratos ricos (`SalesRepositoryInterface`, `TransactionsRepositoryInterface`) em `App\Domain\Finance\Contracts`.
   - Métodos esperados: `registerSale(SaleAggregate)`, `findByExternalId`, `capturePayment(TransactionData)` etc.

### 3. Application Layer (Commands/Handlers/DTOs)
1. **DTOs com spatie/laravel-data**
   - `app/Application/Finance/Data/RegisterSaleData.php`
   - `app/Application/Finance/Data/CapturePaymentData.php`
2. **Commands**
   - `RegisterSaleCommand`, `CapturePaymentCommand`, `CancelSaleCommand` (quando aplicável).
3. **Handlers**
   - `RegisterSaleHandler` (persistência + evento `SaleRegistered`).
   - `CapturePaymentHandler` (integra gateway + `PaymentCaptured`).
   - Todos sob `app/Application/Finance/Handlers`.
4. **Controller Adapter**
   - Atualizar `SaleController@store` para despachar `RegisterSaleCommand` via Command Bus (ou container).
   - `TransactionController@store` passa a chamar `CapturePaymentCommand`.

### 4. Infrastructure Layer
1. **Eloquent implementations**
   - `app/Infrastructure/Finance/Repositories/EloquentSalesRepository.php`
   - `app/Infrastructure/Finance/Repositories/EloquentTransactionsRepository.php`
2. **Gateways/Clients**
   - `app/Infrastructure/Finance/Gateways/PaymentGatewayInterface`
   - Adapters para Evolution API / adquirentes (mock para piloto).
3. **Outbox + Eventos**
   - Registrar eventos em `.ai-doc/data/changelog/changelog.json`.
   - Implementar dispatch para fila (listeners em `app/Listeners/Finance`).
4. **Bindings**
   - Atualizar `AppServiceProvider` (ou provider específico) para registrar contratos → implementações.

### 5. Integrações e Telemetria
1. **Queue/Listeners**
   - Listener `NotifyAgendaOfSaleRegistered`.
   - Listener `SyncPaymentStatus`.
2. **Telemetria**
   - Métricas básicas (`sales_registered_total`, `payment_captured_latency_ms`) via logs ou `insights`.
   - Registrar eventos manualmente com `npm run ai:insights:add-event`.

### 6. Testes
1. **Unit Tests**
   - `tests/Unit/Domain/Finance/MoneyTest.php` (casos adicionais).
   - `tests/Unit/Application/Finance/RegisterSaleHandlerTest.php`.
2. **Feature Tests**
   - `tests/Feature/Api/Finance/RegisterSaleTest.php` cobrindo fluxo `/sales`.
3. **E2E opcional**
   - Atualizar Playwright/Flows quando interface estiver disponível.

### 7. Documentação & Rollout
1. **Docs**
   - Atualizar `docs/40--tech-manual/40--entities/finance.md` com o novo fluxo.
   - Acrescentar seção no `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/README.md` explicando Domain/Application/Infrastructure do Financeiro.
2. **Changelog**
   - Inserir entrada em `.ai-doc/data/changelog/changelog.json`.
3. **Rituais**
   - Registrar no `memory-log`/coffee-break após deploy local.
4. **ClickUp**
   - Adicionar checklist/resumo no card relacionado.

## ✅ Checklist Final (Execução)
- [ ] (1) Radiografia completa da stack atual registrada na seção de Observações (rotas, controllers, services, models, migrations).
- [ ] (2) Definir/implementar VOs e eventos de domínio (`Money`, `PaymentMethod`, `InstallmentPlan`, `SaleRegistered`, `PaymentCaptured`).
- [ ] (3) Criar DTOs + Commands + Handlers (`RegisterSale*`, `CapturePayment*`) e adaptar controllers.
- [ ] (4) Implementar repositórios Eloquent e gateways sob `App\Infrastructure\Finance`.
- [ ] (5) Configurar listeners/outbox e registrar métricas/insights.
- [ ] (6) Cobrir o fluxo com testes unitários e feature (Unit: handlers/VOs; Feature: POST /sales).
- [ ] (7) Atualizar documentação técnica + changelog + registros rituais.

## 📚 Contexto Herdado (Análise)
Resumo do plano Financeiro no diagnóstico:
1. Escopo: ciclo `Sale → SaleItem → Transaction`, priorizando `POST /sales` e integrações Agenda → Financeiro.
2. Objetos de domínio: Entities `Sale`, `SaleItem`, `Transaction`; VOs `Money`, `PaymentMethod`, `InstallmentPlan`; Eventos `SaleRegistered`, `PaymentCaptured`.
3. Application Layer: `RegisterSaleCommand`, `RegisterSaleHandler`, `CapturePaymentCommand` (conciliar gateway).
4. Infraestrutura: repositórios dedicados, gateways e outbox para eventos.
5. Telemetria: métricas básicas (tempo de registro, falhas) para dashboards.

## ✅ Checklist / Passo a Passo
### 1. Diagnóstico e inventário
- [x] Mapear rotas atuais (`SaleController`, `TransactionController`) e dependências (services, jobs, observers).
- [x] Documentar entidades/relacionamentos a partir das migrations (`sales`, `sale_items`, `transactions`).

### 2. Modelagem de Domain Layer
- [x] Definir interfaces de repositório (`SalesRepositoryInterface`, `TransactionsRepositoryInterface`) com métodos significativos.
- [x] Criar Value Objects (`Money`, `PaymentMethod`, `InstallmentPlan`) com validações básicas (currency, método, parcelamento).
- [x] Criar eventos de domínio `SaleRegistered`, `PaymentCaptured`.

### 3. Application Layer (Commands/Handlers)
- [x] Criar DTO `RegisterSaleData` (usando `spatie/laravel-data`).
- [ ] Implementar `RegisterSaleCommand` + `RegisterSaleHandler` (persistência + disparo de eventos/outbox).
- [ ] Adicionar `CapturePaymentCommand` (gateway/conciliação) com handler dedicado.
- [ ] Atualizar controllers (`SaleController`) para usar handlers em vez de services diretos.

### 4. Infraestrutura & Integrações
- [ ] Implementar repositórios Eloquent aderentes às interfaces novas.
- [ ] Adaptar integrações/gateways (ex.: Evolution API, adquirentes) para ficarem na camada `Infrastructure/Finance`.
- [ ] Conectar eventos às filas/listeners (ex.: atualizar Agenda ou enviar notificações financeiras).

### 5. Telemetria e Testes
- [ ] Criar testes unitários para handlers (`RegisterSaleHandlerTest`, `CapturePaymentHandlerTest`).
- [ ] Criar teste de feature cobrindo `POST /sales` com Command Bus.
- [ ] Registrar métricas básicas (tempo de criação, falhas) e publicar em `insights.json`.

### 6. Documentação e rollout
- [ ] Atualizar `docs/40--tech-manual/40--entities/finance.md` com o novo fluxo.
- [ ] Incluir seção Financeiro no changelog interno (`.ai-doc/data/changelog/changelog.json`).
- [ ] Registrar evidências (task, memory-log, coffee-break) ao finalizar.

## 📏 Definição de Pronto (DoD)
- [ ] Controllers de Financeiro desacoplados de services/Repositories diretos e chamando Commands.
- [ ] Handlers com eventos registrados no outbox e listeners configurados.
- [ ] Testes unitários + feature cobrindo os novos fluxos.
- [ ] Documentação atualizada (tech-manual + changelog) e registros nos rituais (memory-log, coffee-break).

## 📢 Observações Finais
- 2026-01-07 04:20 BRT — Execução de `npm run ai:sensors -- integration_external --bundle insights_bundle --run` com saída positiva. Relatórios anexos:
  - `.ai-doc/data/reports/lint-report.md`
  - `.ai-doc/data/analysis/insights/events/20260107-logs.json`
  - `.ai-doc/data/reports/dashboard-report.md` + `docs/99--metrics/dashboard.md`
  - `.ai-doc/data/quality/last-sensors.json` (registro automático)
- 2026-01-07 04:23 BRT — Teste `vendor/bin/phpunit tests/Feature/Agenda/BookAppointmentConsumesSaleItemTest.php` executado após hardening do `BusinessObserver`, garantindo consumo de créditos.

## 📜 Histórico de Alterações
- 2026-01-07 — AI-STRANGE — Normalização do template com Objetivo e seção de histórico para atender ao lint report.
