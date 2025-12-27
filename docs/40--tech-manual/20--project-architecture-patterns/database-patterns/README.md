---
title: Database Patterns
subtitle: Padrões de Banco de Dados e Modelagem
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Arquitetura](../README.md)

# 🗄️ Database Patterns - Padrões de Banco de Dados

Esta seção documenta as diretrizes para modelagem de dados, migrations, e interações com o banco de dados PostgreSQL.

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## 📑 Conteúdo

| Documento | Descrição |
|-----------|-----------|
| [Migrations](migrations.md) | Estrutura de migrations, tipos de dados e padrões |
| [Factories & Seeders](factories-seeders.md) | Criação de dados de teste e seeds |
| [Memberships](memberships.md) | Relacionamento crítico entre Users e Businesses |
| [Soft Deletes](soft-deletes.md) | Implementação de exclusão lógica |

## 🏗️ Visão Geral

O sistema utiliza PostgreSQL como banco de dados principal. A modelagem segue princípios de multi-tenancy com isolamento lógico via `business_id`.

### Diretrizes Principais

1.  **UUIDs**: Usados como chaves primárias para facilitar sincronização e evitar conflitos.
2.  **Multi-Tenancy**: Toda tabela de negócio deve ter `business_id`.
3.  **Timestamps**: `created_at` e `updated_at` são obrigatórios.
4.  **Soft Deletes**: Obrigatório para todas as entidades sincronizáveis.
5.  **Constraints**: Foreign keys e constraints de integridade são fundamentais.

> 🔗 **Documentação Relacionada**: 
> - [Backend Patterns](../backend-patterns/README.md) - Integração com Models
> - [Entities](../../40--entities/README.md) - Definição das entidades
