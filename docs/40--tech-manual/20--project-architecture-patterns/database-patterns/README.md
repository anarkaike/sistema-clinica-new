---
title: Database Patterns
subtitle: Padrões de Banco de Dados e Modelagem
description: Diretrizes para modelagem de dados, migrations, seeders e soft deletes.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > Database Patterns

# 🗄️ Database Patterns

**Diretrizes para modelagem de dados, migrations, e interações com o banco de dados PostgreSQL.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Backend Patterns](../backend-patterns/README.md) • [Frontend Patterns](../frontend-patterns/README.md)
> 📑 **Índice**: [Conteúdo](#-conteúdo)

## 📑 Conteúdo

| Documento | Descrição |
|-----------|-----------|
| [Migrations](migrations.md) | Estrutura de migrations, tipos de dados e padrões |
| [Factories & Seeders](factories-seeders.md) | Criação de dados de teste e seeds |
| [Memberships](memberships.md) | Relacionamento crítico entre Users e Businesses |
| [Soft Deletes](soft-deletes.md) | Implementação de exclusão lógica |

## 🏗️ Visão Geral

O sistema utiliza **[PostgreSQL](../../../../55--tech-stack/postgresql.md)** como banco de dados principal. A modelagem segue princípios de multi-tenancy com isolamento lógico via `business_id` (Veja **[Multi-Tenancy](../backend-patterns/multi-tenancy.md)**).

### Diretrizes Principais

1.  **UUIDs**: Usados como chaves primárias para facilitar sincronização e evitar conflitos.
2.  **Multi-Tenancy**: Toda tabela de negócio deve ter `business_id`.
3.  **Timestamps**: `created_at` e `updated_at` são obrigatórios.
4.  **Soft Deletes**: Obrigatório para todas as entidades sincronizáveis (Veja **[Soft Deletes](soft-deletes.md)**).
5.  **Constraints**: Foreign keys e constraints de integridade são fundamentais.


> 🔗 **Documentação Relacionada**: 
> - [Backend Patterns](../backend-patterns/README.md) - Integração com Models
> - [Entities](../../40--entities/README.md) - Definição das entidades
