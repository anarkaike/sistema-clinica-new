---
title: Padrões de Frontend
subtitle: Arquitetura e Diretrizes do Vue.js + Inertia
description: Diretrizes completas para desenvolvimento frontend com Vue 3, Inertia, Pinia e TanStack Query.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > Frontend Patterns

# 🎨 Padrões de Frontend

**Diretrizes completas para desenvolvimento frontend com Vue 3, Inertia, Pinia e TanStack Query.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Backend Patterns](../backend-patterns/README.md) • [Database Patterns](../database-patterns/README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Conteúdo](#-conteúdo)

## 📂 Visão Geral

Este diretório contém as diretrizes e padrões para o desenvolvimento do frontend do sistema (Vue.js + Inertia).

## 📚 Conteúdo

| Arquivo | Descrição |
|:--- |:--- |
| **[Bibliotecas Frontend](./frontend-libraries.md)** | Lista das principais bibliotecas utilizadas e suas versões (Vue, AntDv, Tailwind, etc). |
| **[Estrutura de Módulos](./estrutura-modulos.md)** | Organização de pastas para cada entidade (`data`, `catalog`, `domain`, `ui`). |
| **[Catalog Pattern](./catalog-pattern.md)** | Arquitetura de gerenciamento de estado normalizado com Pinia e IndexedDB. |
| **[TanStack Query](./tanstack-query.md)** | Estratégias de cache, queries e integração com o backend. |
| **[Componentes Reutilizáveis](./componentes-reutilizaveis.md)** | Documentação dos componentes de UI (Buttons, Modals) e Layouts de página. |
| **[HTTP Client](./http-client.md)** | Cliente HTTP centralizado com suporte a ETag, interceptors e cancelamento. |

## 🧩 Resumo Técnico

*   **Framework UI**: Shadcn UI / **[Ant Design Vue](../../../../55--tech-stack/ant-design-vue.md)**.
*   **Estilo**: **[Tailwind CSS 4.0](../../../../55--tech-stack/tailwind-css.md)**.
*   **Gerenciamento de Estado**: **[Pinia](../../../../55--tech-stack/pinia.md)** (Stores) + **[TanStack Query](../../../../55--tech-stack/tanstack-query.md)** (Server State).
*   **Comunicação**: **[Axios](http-client.md)** customizado (`services/http.ts`).
*   **Rotas**: **[Inertia.js](../../../../55--tech-stack/inertia.md)** (file-based routing via Controllers Laravel).

