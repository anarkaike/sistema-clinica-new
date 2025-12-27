---
title: Entidade Appointment
subtitle: Agendamentos e Consultas
description: Documentação técnica da entidade Appointment, o coração da agenda clínica.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Appointment

# 📅 Entidade: Appointment

**Representa um agendamento, consulta ou sessão na agenda da clínica.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Patient](patient.entity.md) • [Services](service.entity.md) • [Business](business.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `appointments` |
| **Model Laravel** | `App\Models\Appointment` |
| **Chave Primária** | `appointment_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim (`created_by`, `updated_by`) |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Appointment }o--|| Business : "pertence"
    Appointment }o--|| UserPatient : "do paciente"
    Appointment }o--|| User : "profissional"
    Appointment }o--|| Service : "serviço"
    Appointment {
        bigint appointment_id PK
        bigint business_id FK
        bigint user_patient_id FK
        bigint professional_id FK
        datetime start_at
        datetime end_at
        string status
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `appointment_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `user_patient_id` | `bigint` | ✅ | FK para o Paciente |
| `professional_id` | `bigint` | ✅ | FK para o Profissional (User) |
| `service_id` | `bigint` | ✅ | FK para o Serviço |
| `start_at` | `datetime` | ✅ | Data/Hora de início |
| `end_at` | `datetime` | ✅ | Data/Hora de fim |
| `status` | `enum` | ✅ | `scheduled`, `confirmed`, `completed`, `canceled`, `no_show` |
| `notes` | `text` | ❌ | Observações do agendamento |

## 🔒 Regras de Negócio & Policies

- **Conflito de Agenda**: O sistema não deve permitir agendamentos sobrepostos para o mesmo profissional (validação no `AppointmentRequest`).
- **Status Flow**: `scheduled` -> `confirmed` -> `completed`.
- **Bloqueio**: Não é possível editar agendamentos de meses fechados (regra financeira).

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/appointments.php`**

- `GET /api/v1/appointments` - *Agenda (Filtro por range de datas)*
- `POST /api/v1/appointments` - *Novo agendamento*

### Scopes
- `between($start, $end)`: Filtra por período.
- `forProfessional($id)`: Filtra por médico.

## 🖥 Frontend Implementation

### FullCalendar
A entidade é mapeada para eventos do [FullCalendar](../../../55--tech-stack/fullcalendar.md).

- **Event Object**:
  ```json
  {
    "id": "123",
    "title": "Paciente Fulano - Consulta",
    "start": "2023-10-10T14:00:00",
    "end": "2023-10-10T15:00:00",
    "extendedProps": { "status": "confirmed" }
  }
  ```
