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
A espinha dorsal da arquitetura SaaS. Define quem acessa o quê.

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

### 🛍️ Catálogo & Serviços
O que a clínica vende ou oferece.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Service** | Serviços agendáveis (consultas, exames). | [📄 Docs](entities/service.entity.md) |

### 💰 Financeiro
Fluxo de caixa e faturamento.

| Entidade | Descrição | Link |
| :--- | :--- | :--- |
| **Sale** | Venda ou Orçamento. Agregador de itens financeiros. | [📄 Docs](entities/sale.entity.md) |
| **SaleItem** | Itens individuais de uma venda (snapshot de preço). | [📄 Docs](entities/sale_item.entity.md) |
| **Transaction** | Movimentações financeiras (pagamentos, estornos). | [📄 Docs](entities/transaction.entity.md) |

---

## 🏗️ Padrões Gerais

Todas as entidades seguem os padrões definidos no [Backend Patterns](../20--project-architecture-patterns/backend-patterns/README.md).

### Regras Universais
1. **Tenant Aware**: Quase todas as tabelas (exceto `users`, `roles`) possuem `business_id`.
2. **Soft Deletes**: Deleção lógica é padrão para segurança de dados.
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
