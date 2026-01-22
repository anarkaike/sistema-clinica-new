> 🍞 **Caminho**: [Home](../../README.md) > [Business Flows](../README.md) > Agenda Full Fill

# Fluxo: Agenda Full Fill (Agendamento Completo)
![Status](https://img.shields.io/badge/Status-🟡_Draft-yellow?style=flat-square)

## 🎯 Contexto & Objetivo
- Garantir que recepção e equipe clínica executem agendamentos de forma consistente, desde a verificação de disponibilidade até confirmação e telemetria.
- Público: time de Recepção, Operações clínicas, Desenvolvedores que mantêm Agenda/API.

## 🧩 Entidades & Artefatos
- **Entities**: [Appointment](../../40--tech-manual/40--entities/entities/appointment.entity.md), [Patient](../../40--tech-manual/40--entities/entities/patient.entity.md), [Work Schedule](../../40--tech-manual/40--entities/entities/work_schedule.entity.md).
- **Models**: `App\Models\Appointment`, `App\Models\Business`, `App\Models\UserProfessional`.
- **Controllers**: `App\Http\Controllers\Api\AppointmentController`, `.../AgendaController`.
- **Events/Listeners**: `App\Domain\Agenda\Events\AppointmentBooked`, notificações pós agendamento.
- **Tasks**: use `npm run ai:tasks:view -- --status in-dev` para copiar o link oficial do SSoT `.ai-workspace/tasks/`.

## 🔄 Sequência
1. **Recepção** acessa Agenda.
2. Busca profissional/data → API `appointments/availability`.
3. Seleciona paciente (existing/new) → Entities Patient/Person.
4. Cria Appointment → Controller `AppointmentController::store`.
5. Dispara `AppointmentBooked` (events, notifications).
6. Atualiza dashboards/telemetria (lint/report, sensors).

## ⚖️ Regras de Negócio & Validações
- Garantir disponibilidade (WorkSchedule).
- Bloquear conflitos de horário (Agendamentos simultâneos).
- Verificar status do paciente (ativo, pendências).
- Aplicar políticas de confirmação (alertas, prazos).

## 🛠 Implementação Real
- Controllers API (Laravel Orion / custom): `app/Http/Controllers/Api/AppointmentController.php`.
- Service Layer: `App\Services\Appointments\...`.
- Frontend: `resources/js/Pages/Appointments/...`.
- Policies/Scopes: `AppointmentPolicy`, `scopes/forBusiness`.

## 📊 Telemetria & Alertas
- Sensores: rodar `npm run ai:sensors -- agenda_fullfill ...`.
- Dashboards: `docs/99--metrics/dashboard.md`.
- Insights: liste eventos com `npm run ai:analysis:list -- --type insights` e acesse os arquivos correspondentes em `.ai-workspace/analysis/insights/events/*`.
- Coffee-posts para executar handover (AI-JAY / AI-INUYASHA).

## ✅ Checklists Operacionais
- Antes: executar `ai:auto-ritual` para atualizar queue/lint/presence.
- Durante: garantir `--clickup-task`/`--attachments` no `ai:sensors`.
- Após: atualizar card ClickUp, anexar evidências e registrar coffee-post.

## 🔗 Referências Cruzadas
- Manual do Usuário – [Agendar Paciente](../../30--user-manual/33--flows/README.md#-recepção).
- Entities – Appointment, Patient.
- Tasks – cite o link retornado pelo `ai:tasks:view` para cada item relacionado.
*** End Patch
