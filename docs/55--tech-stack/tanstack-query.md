---
title: TanStack Query
subtitle: Versão 5.0
description: Gerenciamento de estado de servidor assíncrono para TS/JS, React, Solid, Vue e Svelte.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [TanStack Query]

# 🛠️ TanStack Query (Vue Query)

**Diga adeus ao `useEffect` e gerenciamento manual de loading states. O TanStack Query cuida do cache e sincronização de dados.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 5.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Gerenciar dados que vêm do servidor (Server State) é diferente de gerenciar estado da UI (Client State).

### Alternativas Consideradas
*   **Axios Puro no Componente**: Causa "waterfall requests", prop drilling e não tem cache/deduplicação.
*   **Pinia/Vuex para Cache**: Requer muito boilerplate para gerenciar loading, error e re-fetching.
*   **SWR**: Ótima alternativa, mas o TanStack Query é mais robusto e agnóstico de framework.

### 🏆 Por que escolhemos TanStack Query?
1.  **Cache Automático**: Se você navega para outra página e volta, os dados estão lá instantaneamente (stale-while-revalidate).
2.  **Deduplicação**: Se 3 componentes pedem o mesmo dado, apenas 1 request é feito.
3.  **Mutations**: Gerencia o estado de "salvando..." e invalida o cache automaticamente após o sucesso (ex: criar usuário -> recarregar lista).

---

## 🏗️ Implementação no Projeto

Usamos o pacote `@tanstack/vue-query`.

### 📂 Estrutura de Arquivos

```text
resources/js/Composables/
├── usePatients.ts  # Hooks customizados (usePatientsQuery, useCreatePatientMutation)
```

### 🧩 Padrões Adotados
*   **Custom Hooks**: Nunca usamos `useQuery` direto no componente. Sempre encapsulamos em um hook `useRecurso()` para centralizar as chaves de cache (`queryKey`).
*   **Query Keys Factory**: Usamos objetos ou arrays constantes para evitar erros de digitação nas keys.
*   **Integração com Inertia**: Embora o Inertia traga dados iniciais, usamos o Vue Query para dados que precisam de polling ou paginação client-side complexa.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Dados duplicados entre Inertia Props e Vue Query.
> **Solução**: Usamos o Vue Query principalmente para **ações assíncronas secundárias** (ex: carregar detalhes em um modal, search bar autocomplete) ou quando precisamos de cache agressivo. Para dados principais da página, confiamos no Inertia.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://tanstack.com/query/latest/docs/framework/vue/overview)

### 📘 Documentação Interna Relacionada
*   [Padrões de Data Fetching](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/tanstack-query.md)
