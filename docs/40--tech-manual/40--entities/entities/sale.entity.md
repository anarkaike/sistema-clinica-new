---
title: Entidade Sale
subtitle: Vendas e Financeiro
description: Documentação técnica da entidade Sale, representando transações financeiras e faturamento.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Entidades](../README.md) > Sale

# 💰 Entidade: Sale

**Representa uma venda, fatura ou transação financeira gerada por atendimentos ou pacotes.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)

---

> 🔗 **Relacionados**: [Appointment](appointment.entity.md) • [UserPatient](patient.entity.md) • [Transaction](transaction.entity.md)
> 📑 **Índice**: [Metadados](#-metadados-técnicos) • [Estrutura](#-estrutura-de-dados) • [Regras](#-regras-de-negócio--policies) • [Implementação](#-backend-implementation)

## 📋 Metadados Técnicos

| Atributo | Valor |
| :--- | :--- |
| **Tabela DB** | `sales` |
| **Model Laravel** | `App\Models\Sale` |
| **Chave Primária** | `sale_id` |
| **Tenant Aware?** | ✅ Sim (Trait `TenantOwned`) |
| **Auditoria?** | ✅ Sim |
| **Soft Deletes?** | ✅ Sim |

## 🏗 Estrutura de Dados

### Diagrama de Relacionamento (ERD)

```mermaid
erDiagram
    Sale }o--|| Business : "pertence"
    Sale }o--|| UserPatient : "cliente"
    Sale ||--o{ SaleItem : "itens"
    Sale ||--o{ Transaction : "pagamentos"
    Sale {
        bigint sale_id PK
        bigint business_id FK
        bigint user_patient_id FK
        decimal total_amount
        string status
        date date
    }
```

### Dicionário de Dados

| Coluna | Tipo | Obrigatório | Descrição |
| :--- | :--- | :---: | :--- |
| `sale_id` | `bigint` | ✅ | Identificador único (PK) |
| `business_id` | `bigint` | ✅ | FK para Business (Tenant) |
| `user_patient_id` | `bigint` | ✅ | FK para o Paciente |
| `date` | `date` | ✅ | Data da competência |
| `total_amount` | `decimal` | ✅ | Valor total da venda |
| `status` | `enum` | ✅ | `pending`, `paid`, `canceled`, `refunded` |
| `payment_method` | `string` | ❌ | Método de pagamento principal |

## 🔒 Regras de Negócio & Policies

- **Imutabilidade**: Vendas com status `paid` não podem ter valor alterado, apenas via estorno.
- **Saldo**: O status muda automaticamente para `paid` quando a soma das `Transactions` vinculadas atinge o `total_amount`.

## 💻 Backend Implementation

### Controller & Routes
**`routes/api/v1/sales.php`**

- `GET /api/v1/sales` - *Relatório financeiro*
- `POST /api/v1/sales` - *Lançar venda*

### Observers
- **SaleObserver**: Recalcula saldo e status ao adicionar/remover itens.

## 🖥 Frontend Implementation

### Dashboards
- `FinancialDashboard.vue`: Gráficos de receita.
- `SaleDetail.vue`: Visualização da fatura e pagamentos.
