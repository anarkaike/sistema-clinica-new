---
title: Padrões de Frontend
subtitle: Arquitetura e Diretrizes do Vue.js + Inertia
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Arquitetura](../README.md)

# 🎨 Padrões de Frontend

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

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

*   **Framework UI**: Shadcn UI / Ant Design Vue.
*   **Estilo**: Tailwind CSS 4.0.
*   **Gerenciamento de Estado**: Pinia (Stores) + TanStack Query (Server State).
*   **Comunicação**: Axios customizado (`services/http.ts`).
*   **Rotas**: Inertia.js (file-based routing via Controllers Laravel).
