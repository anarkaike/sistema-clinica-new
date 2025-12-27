---
title: Entidade PatientFeedback
subtitle: Feedback de Pacientes
description: Documentação técnica da entidade PatientFeedback (Avaliações e Comentários).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > PatientFeedback

# ⭐ Entidade: PatientFeedback

**Armazena avaliações e comentários deixados pelos pacientes após atendimentos.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Appointment](appointment.entity.md) • [Patient](patient.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `patient_feedbacks` |
| **Model Laravel** | `App\Models\PatientFeedback` |
| **Chave Primária** | `patient_feedback_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    PatientFeedback }o--|| Business : "pertence"
    PatientFeedback }o--|| Appointment : "avalia"
    PatientFeedback }o--|| UserPatient : "feito por"
    PatientFeedback {
        bigint patient_feedback_id PK
        bigint business_id FK
        bigint appointment_id FK
        bigint user_patient_id FK
        integer rating
        text comment
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `patient_feedback_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `business_unit_id` | `bigint` | ❌ | FK para Unidade (opcional) |
| `appointment_id` | `bigint` | ✅ | Agendamento avaliado |
| `user_patient_id` | `bigint` | ✅ | Paciente que avaliou |
| `rating` | `integer` | ✅ | Nota (ex: 1-5) |
| `comment` | `text` | ❌ | Comentário textual |

## 🔒 Regras de Negócio & Policies

- **Unicidade**: Um paciente só pode avaliar um agendamento uma vez.
- **Visibilidade**: Feedbacks podem ser públicos ou internos, dependendo da configuração do Tenant.
- **Gatilho**: Geralmente criado via link enviado após a conclusão do agendamento.

## 💻 Backend Implementation

- **Model**: `App\Models\PatientFeedback`
- **Scopes**: `SyncScopes`, `TenantOwned`.
