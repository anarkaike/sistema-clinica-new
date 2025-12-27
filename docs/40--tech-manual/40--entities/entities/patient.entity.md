---
title: Entidade Patient (UserPatient)
subtitle: Pacientes da Clínica
description: Documentação técnica da entidade UserPatient, que representa o vínculo de um User como Paciente de uma Clínica.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Patient

# 🤒 Entidade: Patient (UserPatient)

**Representa o perfil de Paciente de um usuário. Um usuário pode ser paciente em várias clínicas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Users](users.entity.md) • [Appointments](appointment.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `user_patients` |
| **Model Laravel** | `App\Models\UserPatient` |
| **Chave Primária** | `user_patient_id` |
| **Tenant Aware?** | ✅ Sim (Pertence a uma clínica - *via contexto*) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    UserPatient }o--|| User : "é perfil de"
    UserPatient ||--o{ Appointment : "possui"
    UserPatient ||--o{ AnamnesisAnswer : "respondeu"
    UserPatient {
        bigint user_patient_id PK
        bigint user_id FK
        string emergency_contact
        text notes_private
        timestamp created_at
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `user_patient_id` | `bigint` | ✅ | Identificador único (PK) |
| `user_id` | `bigint` | ✅ | FK para tabela Users |
| `emergency_contact_name` | `string` | ❌ | Nome do contato de emergência |
| `emergency_contact_phone` | `string` | ❌ | Telefone de emergência |
| `notes_private` | `text` | ❌ | Anotações internas da clínica (não visível ao paciente) |
| `notes_public` | `text` | ❌ | Observações gerais |
| `origin` | `string` | ❌ | Origem do paciente (Marketing, Indicação) |

## 🔒 Regras de Negócio & Policies

- **Isolamento**: Um `UserPatient` contém dados médicos sensíveis e deve ser estritamente isolado por contexto.
- **Vinculação**: Ao cadastrar um paciente, o sistema cria um `User` (se não existir) e vincula um `UserPatient`.

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/patients.php`**

- `GET /api/v1/patients` - *Listagem de pacientes da clínica*
- `POST /api/v1/patients` - *Cadastrar paciente*

### Relações Chave
- `user()`: Acesso aos dados pessoais (Nome, CPF).
- `appointments()`: Histórico de consultas.
- `sales()`: Histórico financeiro.

## 🖥 Frontend Implementation

### Componentes
- `PatientList.vue`: Tabela com filtros avançados.
- `PatientForm.vue`: Wizard de cadastro (Dados Pessoais + Anamnese).
