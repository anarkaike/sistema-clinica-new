---
title: Padrões de Arquitetura
subtitle: Estrutura MVC, Multitenancy, Sincronização e Serviços
description: Visão geral e catálogo dos padrões arquiteturais do sistema (Backend, Frontend, Database, etc.).
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > Arquitetura

# 🏗️ Padrões de Arquitetura

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Guia central dos padrões de design, estrutura de código e decisões arquiteturais do projeto.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Manual do Usuário](../../30--user-manual/README.md) • Fila de Tasks (`npm run ai:tasks:view -- --status in-dev`)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Catálogo](#-catálogo-de-padrões) • [Padrões Principais](#-padrões-principais)

## 📂 Visão Geral

Este projeto segue uma arquitetura baseada em **MVC ([Model](backend-patterns/models.md)-View-[Controller](backend-patterns/controllers.md))** com camadas adicionais de **[Services](backend-patterns/services.md)** para lógica de negócios complexa e **[Resources](backend-patterns/resources.md)** para transformação de API.

> ℹ️ **Filosofia do Projeto**
>
> Manter os **[Controllers](backend-patterns/controllers.md)** magros, **[Models](backend-patterns/models.md)** ricos em escopos e relacionamentos, e lógica complexa isolada em **[Services](backend-patterns/services.md)** reutilizáveis.

## 🗺️ Mapa de Camadas (ponto de partida)

> **[→ architecture-overview.md](architecture-overview.md)** — Mapa completo de todas as camadas e abstrações (backend DDD-lite + frontend Vue/Inertia), com diagramas Mermaid e tabela de responsabilidades. **Comece aqui.**

---

## 📚 Catálogo de Padrões

| Categoria | Descrição | Link |
|-----------|-----------|------|
| **Visão Geral** | Mapa de camadas e abstrações (backend + frontend). | [architecture-overview.md](architecture-overview.md) |
| **Backend** | Controllers, Requests, Policies, Services e Integrações. | [Ver Padrões](backend-patterns/README.md) |
| **Frontend** | Composables, Stores (Pinia), Componentes Vue e TanStack Query. | [Ver Padrões](frontend-patterns/README.md) |
| **Database** | Migrations, Seeders, Factories e Soft Deletes. | [Ver Padrões](database-patterns/README.md) |
| **Tests** | Estratégias de testes unitários, integração e E2E. | [Ver Padrões](tests-patterns/README.md) |
| **Business** | Regras de negócio específicas e fluxos de domínio. | [Ver Padrões](business-patterns/README.md) |
| **Design** | Padrões de design de código (Factory, Strategy, etc.). | [Ver Padrões](design-patterns/README.md) |

## 🔑 Padrões Principais

### 1. Multitenancy (Business)

O sistema é multi-inquilino, onde cada clínica é um `Business`.

*   **Implementação**: `App\Models\Traits\TenantOwned`.
*   **Regra**: Todo Model que pertence a uma clínica deve usar esta trait. O `TenantRequestContext` middleware injeta o escopo global automaticamente.
*   **Refatoração Importante**: Antigamente chamava-se `Tenant`, agora é `Business`. A coluna no banco é `business_id`.

### 2. Sincronização (Syncable)

Para suportar operações offline ou otimizar carregamento, usamos um padrão de sincronização.

*   **Implementação**: `App\Http\Controllers\Api\Concerns\SyncableController`.
*   **Uso**: Endpoints `Sync...Request` permitem enviar apenas o que mudou desde a última sincronização (`last_sync_timestamp`).

### 3. Camada de Serviço (Services)

Lógica de negócio complexa não deve ficar no Controller.

*   **Local**: `App\Services`.
*   **Exemplo**: `BusinessRegistrationService` orquestra a criação de usuário, business e configurações iniciais.

### 4. Abstração de IA (AI Service)

Usamos o padrão Factory para permitir múltiplos provedores de IA.

*   **Interface**: `AiProviderInterface`.
*   **Factory**: `AiProviderFactory` decide se instancia `GeminiProvider` ou `OpenAiProvider` baseado na config.
