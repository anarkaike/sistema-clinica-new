---
type: analysis
status: in_progress
owner: AI-JAY
created_at: 2026-01-06T21:10:00-03:00
task_ref: AI-JAY--TASK-20260106--kernel-higienizacao-operacional
summary: "Mapeamento e proposta de reorganizacao em bounded contexts para Agenda e Financeiro"
---

# Diagnostico – Bounded Contexts (Agenda e Financeiro)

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


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.

