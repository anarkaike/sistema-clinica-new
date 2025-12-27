---
title: Entidades do Sistema
subtitle: Catálogo Completo de Models e Tabelas
description: Mapa detalhado de todas as entidades do sistema, seus relacionamentos e regras de negócio.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > Entidades

# 📦 Entidades do Sistema

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

Bem-vindo ao catálogo oficial de entidades (Models) do Sistema Clínica. Aqui você encontra a definição técnica, regras de negócio e estrutura de dados de cada objeto do domínio.

> 📅 **Última Atualização**: 2025-12-27

---

## 🗺️ Mapa de Entidades

### 🏢 Core & Multi-tenancy
A espinha dorsal da arquitetura SaaS. Define quem acessa o quê (**[veja mais](../20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**).

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Business** | O Tenant (Clínica). Entidade raiz de todos os dados isolados. | [📄 Docs](entities/business.entity.md) |
| **User** | O usuário autenticável global. | [📄 Docs](entities/users.entity.md) |
| **Membership** | O elo entre User e Business. Define permissões e acesso. | [📄 Docs](entities/membership.entity.md) |
| **BusinessUnit** | Unidades físicas/filiais de uma clínica. | [📄 Docs](entities/business_unit.entity.md) |
| **Role** | Papéis e perfis de acesso (ex: Médico, Recepcionista). | [📄 Docs](entities/role.entity.md) |

### 🏥 Operacional & Clínico
O dia a dia da clínica: pacientes e atendimentos.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Patient** | O paciente. Implementado via `UserPatient` para isolamento. | [📄 Docs](entities/patient.entity.md) |
| **Appointment** | O agendamento/consulta. Coração da operação. | [📄 Docs](entities/appointment.entity.md) |
| **Anamnesis** | Fichas e questionários médicos. | [📄 Docs](entities/anamnesis.entity.md) |
| **AnamnesisQuestion** | Perguntas e questionários configuráveis. | [📄 Docs](entities/anamnesis_question.entity.md) |
| **UserProfessional** | Dados estendidos de médicos e profissionais. | [📄 Docs](entities/user_professional.entity.md) |
| **ProfessionalService** | Vínculo de serviços habilitados por profissional. | [📄 Docs](entities/professional_service.entity.md) |
| **WorkSchedule** | Escalas de trabalho e horários. | [📄 Docs](entities/work_schedule.entity.md) |
| **ScheduleOverride** | Exceções de agenda (folgas, feriados). | [📄 Docs](entities/schedule_override.entity.md) |
| **AppointmentIntegration** | Integração com calendários externos (Google/Outlook). | [📄 Docs](entities/appointment_integration.entity.md) |

### 🛍️ Catálogo & Serviços
O que a clínica vende ou oferece.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Service** | Serviços agendáveis (consultas, exames). | [📄 Docs](entities/service.entity.md) |
| **ServicePackage** | Pacotes e combos de serviços. | [📄 Docs](entities/service_package.entity.md) |
| **Taxonomy** | Categorias e classificações. | [📄 Docs](entities/taxonomy.entity.md) |

### 💰 Financeiro
Fluxo de caixa e faturamento.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Sale** | Venda ou Orçamento. Agregador de itens financeiros. | [📄 Docs](entities/sale.entity.md) |
| **SaleItem** | Itens individuais de uma venda (snapshot de preço). | [📄 Docs](entities/sale_item.entity.md) |
| **Transaction** | Movimentações financeiras (pagamentos, estornos). | [📄 Docs](entities/transaction.entity.md) |

### ⚙️ Sistema & Configurações
Entidades auxiliares e de configuração global.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **MarketVertical** | Segmento de mercado (ex: Dental, Fisio). | [📄 Docs](entities/market_vertical.entity.md) |
| **Plan** | Planos e Assinaturas SaaS. | [📄 Docs](entities/plan.entity.md) |
| **Module** | Módulos do sistema. | [📄 Docs](entities/module.entity.md) |
| **Permission** | Permissões granulares de acesso. | [📄 Docs](entities/permission.entity.md) |
| **Notification** | Configurações e logs de notificação. | [📄 Docs](entities/notification.entity.md) |
| **SystemNotification** | Notificações in-app geradas pelo sistema. | [📄 Docs](entities/system_notification.entity.md) |
| **UserChangelogView** | Rastreamento de visualização de changelogs. | [📄 Docs](entities/user_changelog_view.entity.md) |
| **Doc** | Gestão de arquivos e documentos (GED). | [📄 Docs](entities/doc.entity.md) |
| **Lookup** | Dicionários de dados e tabelas auxiliares. | [📄 Docs](entities/lookup.entity.md) |

---

## 🏗️ Padrões Gerais

Todas as entidades seguem os padrões definidos no [Backend Patterns](../20--project-architecture-patterns/backend-patterns/README.md).

### Regras Universais
1. **Tenant Aware**: Quase todas as tabelas (exceto `users`, `roles`) possuem `business_id`.
2. **[Soft Deletes](../20--project-architecture-patterns/database-patterns/soft-deletes.md)**: Deleção lógica é padrão para segurança de dados.
3. **Audit**: `created_by`, `updated_by` e `deleted_by` são mantidos automaticamente.
4. **Timestamps**: Todas usam `created_at` e `updated_at`.

### Diagrama Geral (Simplificado)

```mermaid
erDiagram
    User ||--o{ Membership : "possui"
    Business ||--o{ Membership : "tem"
    Business ||--o{ BusinessUnit : "possui"
    Membership }o--|| Role : "tem"
    
    Business ||--o{ Patient : "atende"
    Business ||--o{ Appointment : "agenda"
    Patient ||--o{ Appointment : "solicita"
    
    Business ||--o{ Sale : "fatura"
    Sale ||--o{ SaleItem : "contém"
    Sale ||--o{ Transaction : "recebe"
```
