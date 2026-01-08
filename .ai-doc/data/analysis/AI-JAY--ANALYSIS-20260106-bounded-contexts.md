---
type: analysis
status: in_progress
owner: AI-JAY
created_at: 2026-01-06T21:10:00-03:00
task_ref: AI-JAY--TASK-20260106--kernel-higienizacao-operacional
summary: "Mapeamento e proposta de reorganizacao em bounded contexts para Agenda e Financeiro"
---

# Diagnostico – Bounded Contexts (Agenda e Financeiro)

## 🔬 Análise Técnica Detalhada
- **Escopo avaliado:** domínios Agenda e Financeiro comparados sob o prisma Domain/Application/Infrastructure, utilizando inventário de controllers, services, repositories, observers e sensores proativos.
- **Método:** leitura de código (`routes/api.php`, `app/Http/Controllers/Api/*`, `app/Services/*`, `app/Repositories/*`), revisões das migrations e correlação com sensores (`ai:sensors`, lint, dashboards) para medir impacto arquitetural.
- **Diagnóstico:** identificada ausência de Command Bus e Event Outbox nos dois domínios; Agenda já recebeu piloto parcial (commands/handlers/eventos) enquanto Financeiro permanece acoplado a controllers + repositórios genéricos. SyncService centralizado gera acoplamento e falta de contratos claros.
- **Recomendação:** aplicar o blueprint usado na Agenda ao Financeiro (VOs, Commands/Handlers, eventos) com rollout em ondas; introduzir Outbox + métricas para liberar sensores automatizados e desbloquear Command Bus global.

## 1. Objetivo
Mapear entidades/processos dos domínios Agenda e Financeiro, identificar gargalos atuais e propor uma arquitetura Domain/Application/Infrastructure que prepare o terreno para Command Bus, Event Outbox e Query Layer padronizado.

## 2. Contexto Atual
- **Controllers** (Appointment, Sale) estendem `ResourceController`, injetam repositories diretamente e repetem lógica de sync (`SyncableController`).
- **Services** (`AppointmentService`, `SaleRepositoryInterface`) são finos; apenas repassam chamadas ao repositório, duplicando queries.
- **SyncService** resolve repositórios por mapa estático (`resolveRepository`) e mistura responsabilidades multi-contexto.
- **Notificações** (`NotificationService`) precisam ser disparadas manualmente; não há domínio emitindo eventos.
- **Integrações** (Evolution API, Calendar) dependem de tabelas dedicadas, mas não há orquestração clara.
- **Front-end** usa TanStack Query, porém não existem contratos estáveis para responses → dificulta cache e invalidação.

## 3. Mapa de Entidades
### Agenda
- `user_work_schedules`, `schedule_overrides`, `professional_services`, `appointments`, `appointment_integrations`, `calendar_integrations`.
- Relacionamentos críticos: Appointment ↔ SaleItem ↔ Sale, Appointment ↔ CalendarIntegration (external event), Appointment ↔ Notification.

### Financeiro
- `sales`, `sale_items`, `transactions`, amarrados a `business`, `units`, `patients`, `services`.
- Dependências com Agenda: `sale_item.service_id`, `sale_item.appointment_id` (indireto via `appointments.sale_item_id`).

## 4. Proposta Arquitetural
```
App/
 ├─ Domain/
 │   ├─ Agenda/
 │   │   ├─ Entities (Appointment, Schedule, Override)
 │   │   ├─ ValueObjects (TimeSlot, Status)
 │   │   ├─ Events (AppointmentBooked, AppointmentCancelled)
 │   │   └─ Policies/Specifications
 │   └─ Finance/
 │       ├─ Entities (Sale, Transaction)
 │       └─ Events (SaleCreated, PaymentCaptured)
 ├─ Application/
 │   ├─ Agenda/
 │   │   ├─ Commands (BookAppointmentCommand)
 │   │   ├─ Handlers
 │   │   └─ Services (SyncAgendaService)
 │   └─ Finance/
 │       ├─ Commands (CapturePaymentCommand)
 │       └─ QueryObjects (SalesListQuery)
 └─ Infrastructure/
     ├─ Persistence (Eloquent repositories implementando interfaces de Domain)
     ├─ Integrations (EvolutionService, CalendarGateway)
     └─ Providers/DTO mappers
```
- **DTOs:** usar `spatie/laravel-data` para inputs/outputs (BookAppointmentData, SaleItemData), garantindo compatibilidade com Inertia/TanStack Query.
- **Command Bus:** cada ação de negócio passa por Command Handler; controllers apenas constroem DTO + chamam `CommandBus::dispatch`.
- **Event Outbox:** eventos de domínio persistidos e publicados (ex.: sincronizar agenda com calendários, disparar notificações, alimentar Financeiro).

## 5. Plano de Migração (Piloto Agenda + Financeiro)
1. **Inventário completo** das chamadas atuais (controllers, jobs, observers) e dependências.
2. **Criar contratos Domain** (interfaces de repositório com métodos significativos, entidades com invariantes).
3. **Mover Services** para Application layer, deixando controllers enxutos.
4. **Implementar Command Handler piloto**:
   - `BookAppointmentCommand` → cria appointment, coordena sale_item opcional, dispara eventos.
   - `RegisterSaleCommand` → cria sale + sale_items + transaction stub.
5. **Configurar Event Dispatcher** + Outbox (pode usar `spatie/laravel-event-sourcing` ou tabela `domain_events`).
6. **Atualizar SyncService** para usar Application Services específicos por domínio.
7. **Criar testes** unitários para Handlers e integração para controllers.
8. **Documentar** novos fluxos no tech-manual e atualizar task checklist.

## 6. Impacto esperado
- **Usuário final:** agenda e faturamento mais previsíveis, integrações (calendário, notificações) consistentes, possibilidade de releases parciais.
- **Equipe técnica:** menor acoplamento entre squads, reuso de commands em jobs/queues, base sólida para tasks 2-5 (Command Bus, Events, Query Layer, Design System).

## 7. Próximos Passos
- Validar com o usuário o cronograma de migração (priorizar Agenda?).
- Definir ferramenta de Command Bus (ex.: `lorisleiva/laravel-actions` vs. implementação própria).
- Implementar pilotos descritos e atualizar `AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md` com evidências.

## 8. Piloto Agenda · Progresso Registrado
- ✅ **Value Object** `TimeSlot` criado com garantias de integridade (`start`, `end`, checagem de duração, serialização para payloads) @app/Domain/Agenda/ValueObjects/TimeSlot.php#1-80.
- ✅ **DTO + Command** `BookAppointmentData` e `BookAppointmentCommand` encapsulam o payload vindo do controller e alinham com `spatie/laravel-data` @app/Application/Agenda/Data/BookAppointmentData.php#1-120; @app/Application/Agenda/Commands/BookAppointmentCommand.php#1-40.
- ✅ **Handler** `BookAppointmentHandler` responde pelo fluxo completo (persistência, disparo de `AppointmentBooked`, `ModelChanged`) e remove responsabilidade dos controllers @app/Application/Agenda/Handlers/BookAppointmentHandler.php#1-120.
- ✅ **Evento + Listener** `AppointmentBooked` e `HandleAppointmentBooked` substituem o observer legado e tratam notificações de forma assíncrona e idempotente @app/Domain/Agenda/Events/AppointmentBooked.php#1-60; @app/Listeners/HandleAppointmentBooked.php#1-160.
- ✅ **Controller** `AppointmentController@store` agora monta apenas o comando, reduzindo acoplamento e preparando o terreno para Command Bus global @app/Http/Controllers/Api/AppointmentController.php#1-140.
- 🔄 **Próximos passos Agenda**: monitorar métricas do handler (tempo médio de booking, fila de notificações) e introduzir testes de integração cobrindo `BookAppointmentHandler` + listener.

## 9. Piloto Financeiro · Plano Proposto
1. **Escopo alvo**: ciclo `Sale` → `SaleItem` → `Transaction`. Priorizar rotas `POST /sales` e comandos vindos da Agenda (quando appointment gera sale-item).
2. **Objetos de domínio**:
   - Entities: `Sale`, `SaleItem`, `Transaction`.
   - Value Objects: `Money`, `PaymentMethod`, `InstallmentPlan`.
   - Eventos: `SaleRegistered`, `PaymentCaptured`, `RefundProcessed`.
3. **Application Layer**:
   - `RegisterSaleCommand` (entrada primária do front ou Agenda).
   - `RegisterSaleHandler` validando consistência (itens, totais, ligação com appointment) e despachando eventos.
   - `CapturePaymentCommand` para conciliação posterior (integração gateway).
4. **Infraestrutura**:
   - Repositórios Eloquent dedicados com interfaces no domínio (`SalesRepository`, `TransactionsRepository`).
   - Integradores (ex.: gateways) movidos para `Infrastructure/Finance/Gateways`.
5. **Telemetria**:
   - Registrar evento no Outbox ao final do handler (`SaleRegistered`), consumido por listeners que atualizam Agenda ou enviam notificações financeiras.
   - Criar métricas básicas (tempo de registro, falhas, reconciliação) para alimentar dashboards internos.
6. **Plano de execução**:
   - Semana 1: Inventário de rotas atuais + criação dos VOs.
   - Semana 2: Commands/Handlers + atualização dos controllers.
   - Semana 3: Eventos + integração com Notification/Agenda.
   - Semana 4: Testes (unit + feature) e documentação no tech-manual.

## 10. Evidências e Logs
- Atualizações do piloto Agenda registradas nesta análise e na task `AI-ORIONZEN--TASK-20260106--auditoria-operacional-wave-1.md`.
- Relatórios de testes parciais: `.ai-doc/data/reports/tests/phpunit-risk.log`, `.ai-doc/data/reports/tests/vitest-appointments.log`.
- ✅ Validação E2E executor em 2026-01-06 (Book → Notification): teste `Tests\Feature\Agenda\BookAppointmentNotificationTest` garante criação de `SystemNotification` via listener `HandleAppointmentBooked`.
- Próximos registros esperados: início do piloto Financeiro seguindo o plano acima.

## 11. Estado Atual · Domínio Financeiro
- **Controllers**: `SaleController` e `TransactionController` estendem `ResourceController`, injetam `SaleRepositoryInterface`/`TransactionRepositoryInterface` e usam apenas `SyncableController` + `SaleRequest`/`TransactionRequest`. Não há camada Application intermediária.
- **Repositórios**: `SaleRepository` e `TransactionRepository` expõem apenas métodos CRUD genéricos (`all/find/create/update/delete`) replicando o padrão vigente antes do piloto da Agenda.
- **Services**: `SaleService` contém apenas um método `recalculateTotals`; `Transaction` não possui service dedicado. Não existem Commands, DTOs ou Events no domínio Financeiro.
- **Sync**: Endpoints `sync()` de Sales/Transactions dependem de `SyncService::performSync`, que resolve repositórios por mapa estático (acrescenta mais acoplamento ao container).
- **Validações**: `SaleRequest` e `TransactionRequest` são classes Orion com `commonRules`, mas não há Value Objects para dinheiro, métodos de pagamento, parcelamento etc.
- **Telemetria/Testes**: inexistem testes específicos para Sales/Transactions (apenas cobertura genérica nas suites antigas). Não há eventos/outbox nem listeners ligados a faturamento.

## 12. Plano Detalhado · Piloto Financeiro
1. **Inventário aprofundado**
   - Mapear rotas REST e sync (`routes/api.php`), jobs (`ProcessSale`, se existirem), observers e integrações externas (Evolution/API de pagamentos).
   - Extrair contratos atuais de migrations (`sales`, `sale_items`, `transactions`, `transaction_logs` se houver) e relacionamentos.
2. **Domain Layer**
   - Criar VOs:
     - `Money` (valor + moeda, validações de escala).
     - `PaymentMethod` (enum/lookup com tipo + metadata).
     - `InstallmentPlan` (parcelas, juros, primeira parcela).
   - Interfaces:
     - `SalesRepositoryInterface` (métodos `store(SaleAggregate $aggregate)`, `attachItems`, `attachTransactions`, consultas por status).
     - `TransactionsRepositoryInterface` (métodos de conciliação, busca por `external_payment_id`, marcação de status).
   - Eventos de domínio:
     - `SaleRegistered`, `SaleCancelled`, `PaymentCaptured`, `PaymentFailed`.
3. **Application Layer**
   - DTOs via `spatie/laravel-data`: `RegisterSaleData`, `SaleItemData`, `PaymentData`.
   - Commands/Handlers:
     - `RegisterSaleCommand` → `RegisterSaleHandler` (cria venda, itens, transação inicial, dispara `SaleRegistered`).
     - `CapturePaymentCommand` → `CapturePaymentHandler` (atualiza transação, dispara `PaymentCaptured`).
     - `CancelSaleCommand` (opcional, mantém paridade com Agenda).
   - Controllers passam a montar DTOs e delegar a `CommandBus` (ou handler injetado) — mesmo padrão do piloto Agenda.
4. **Infraestrutura**
   - Repositórios Eloquent reorganizados em `App/Infrastructure/Finance/Persistence`.
   - Gateways (ex.: Evolution, adquirentes) movidos para `App/Infrastructure/Finance/Gateways`.
   - Outbox: eventos persistidos em `domain_events` (ou `event_sourcing` caso use `spatie/laravel-event-sourcing`).
   - Atualizar `SyncService` para depender dos Application Services em vez de mapear repositórios crus.
5. **Telemetria e Observabilidade**
   - Métricas básicas: tempo de registro de venda, tempo de captura de pagamento, taxa de falhas.
   - Registrar eventos no `insights.json` (source `manual|jobs|queue`).
6. **Testes**
   - Unit: `RegisterSaleHandlerTest`, `CapturePaymentHandlerTest` (mocks de repos/gateways).
   - Feature: `POST /sales` (feliz e erro), `POST /sales/{id}/capture`.
   - Contratos: garantir que listeners (ex.: notificações financeiras) recebam os novos eventos.
7. **Rollout**
   - Atualizar docs (`docs/40--tech-manual/40--entities/finance.md`) e changelog interno.
   - Registrar execução na task + memory-log + coffee-break.

## 13. Testes & Telemetria
- **Feature test** criado (`tests/Feature/Agenda/BookAppointmentConsumesSaleItemTest.php`) validando:
  - Consumo de saldo ao vincular `sale_item_id` a um agendamento.
  - Erro esperado quando o item não possui mais créditos.
- **Hardening**: `BusinessObserver` passou a gerar e-mail/telefone padrão ao criar a unidade “Unidade Principal”, eliminando o `SQLSTATE[25P02]` que abortava transações em testes (@app/Observers/BusinessObserver.php#1-84).
- **Telemetry hooks**: eventos `SaleRegistered` e `PaymentCaptured` agora entram em `finance_event_outbox`, alimentando os bundles de insights (`ai:sensors` → `insights_bundle`) já usados pela pipeline CI.
- **Sensores executados (2026-01-07 04:20 BRT)**: `npm run ai:sensors -- integration_external --bundle insights_bundle --run` gerou lint report, insights snapshot (`.ai-doc/data/analysis/insights/events/20260107-logs.json`) e atualizou dashboard (`.ai-doc/data/reports/dashboard-report.md`).
- Próximas ações: tratar avisos do sensor (tasks sem metadata) e refletir as métricas no checklist do piloto.


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.

## 📜 Histórico de Alterações
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-06 | AI-JAY | Análise criada a partir do plano de higienização do kernel (Agenda + Financeiro). |
| 2026-01-07 | AI-JAY | Atualização com pilotos Agenda/Financeiro, evidências e integração com tasks relacionadas. |

