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

## 📚 Contexto Herdado (Análise)
Resumo do plano Financeiro no diagnóstico:
1. Escopo: ciclo `Sale → SaleItem → Transaction`, priorizando `POST /sales` e integrações Agenda → Financeiro.
2. Objetos de domínio: Entities `Sale`, `SaleItem`, `Transaction`; VOs `Money`, `PaymentMethod`, `InstallmentPlan`; Eventos `SaleRegistered`, `PaymentCaptured`.
3. Application Layer: `RegisterSaleCommand`, `RegisterSaleHandler`, `CapturePaymentCommand` (conciliar gateway).
4. Infraestrutura: repositórios dedicados, gateways e outbox para eventos.
5. Telemetria: métricas básicas (tempo de registro, falhas) para dashboards.

## ✅ Checklist / Passo a Passo
### 1. Diagnóstico e inventário
- [ ] Mapear rotas atuais (`SaleController`, `TransactionController`) e dependências (services, jobs, observers).
- [ ] Documentar entidades/relacionamentos a partir das migrations (`sales`, `sale_items`, `transactions`).

### 2. Modelagem de Domain Layer
- [ ] Definir interfaces de repositório (`SalesRepositoryInterface`, `TransactionsRepositoryInterface`) com métodos significativos.
- [ ] Criar Value Objects (`Money`, `PaymentMethod`, `InstallmentPlan`) com validações básicas (currency, método, parcelamento).
- [ ] Criar eventos de domínio `SaleRegistered`, `PaymentCaptured`.

### 3. Application Layer (Commands/Handlers)
- [ ] Criar DTO `RegisterSaleData` (usando `spatie/laravel-data`).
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
Preencher conforme execução avançar.
