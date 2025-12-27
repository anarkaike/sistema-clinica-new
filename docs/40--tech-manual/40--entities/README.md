---
title: Entidades do Sistema
subtitle: Visão Geral e Catálogo de Models
description: Documentação dos Models Eloquent e suas relações no banco de dados.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > Entidades

# 📦 Entidades do Sistema

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Documentação dos Models Eloquent e suas relações no banco de dados.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Backend Patterns](../20--project-architecture-patterns/backend-patterns/README.md) • [Database Patterns](../20--project-architecture-patterns/database-patterns/README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Entidades Core](#-entidades-core) • [Agendamento](#-agendamento)


## 🔑 Entidades Core

### 🏢 Business (Antigo Tenant)
A entidade raiz. Representa a clínica/empresa.
*   **Model**: `App\Models\Business`
*   **Tabela**: `businesses`
*   **Relações**: Tem muitos [Users](entities/users.entity.md), Patients, Appointments.

### 👤 User
Usuário do sistema (pode ser médico, recepcionista ou admin).
*   **Model**: `App\Models\User`
*   **Tabela**: `users`
*   **Relações**: Pertence a muitos Businesses (via [Memberships](../20--project-architecture-patterns/database-patterns/memberships.md)).

### 🤒 Patient
O cliente da clínica.
*   **Model**: `App\Models\Patient`
*   **Tabela**: `patients`
*   **Relações**: Pertence a um Business. Tem muitos Appointments.

## 📅 Agendamento

### Appointment
A consulta em si.
*   **Model**: `App\Models\Appointment`
*   **Relações**: `patient_id`, `professional_id` (User), `service_id`.

## 🧠 Inteligência & Dados

### Anamnesis
Fichas de anamnese dinâmicas.
*   **Models**: `AnamnesisQuestion`, `AnamnesisAnswer`, `AnamnesisQuestionScope`.

## 📜 Lista Completa de Models
*(Gerada automaticamente a partir de `app/Models`)*

*   `ApiKey`: Chaves de API para integrações.
*   `BusinessUnit`: Unidades físicas da clínica.
*   `Sale`: Vendas e financeiro.
*   `Transaction`: Movimentações financeiras detalhadas.
*   `ProfessionalService`: Serviços que um profissional específico realiza.
*   `SystemNotification`: Notificações in-app.

## 🔗 Links Relacionados
*   [Template de Documentação de Entidade](../../doc-templates/01-entity.md)

