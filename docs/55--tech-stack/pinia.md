---
title: Pinia
subtitle: Versão 3.0
description: O Store oficial do Vue.js. Intuitivo, seguro e leve.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Pinia]

# 🛠️ Pinia

**Gerenciamento de estado global reativo. O sucessor espiritual (e oficial) do Vuex.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 3.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Gerenciar estado compartilhado (ex: usuário logado, carrinho de compras, tema) passando props entre componentes (Prop Drilling) é insustentável.

### Alternativas Consideradas
*   **Vuex (Legacy)**: Verboso, complexo (Mutations vs Actions) e suporte a TypeScript ruim. Pinia mata o Vuex.
*   **Provide/Inject**: Bom para escopos pequenos, mas difícil de rastrear em apps grandes.
*   **Composables (useState)**: Válido, mas o Pinia oferece DevTools, HMR (Hot Module Replacement) e SSR support de graça.

### 🏆 Por que escolhemos Pinia?
1.  **Simplicidade**: Parece apenas um objeto simples. Sem `mutations`, apenas `actions` que são funções normais.
2.  **TypeScript**: Inferência de tipos automática. O VS Code sabe exatamente o que tem no seu store.
3.  **Modularidade**: Criamos stores pequenos e focados (`useAuthStore`, `useThemeStore`) em vez de uma árvore gigante de estado.

---

## 🏗️ Implementação no Projeto

Usamos Pinia para estados **globais**. Para estados de servidor (cache de API), preferimos TanStack Query.

### 📂 Estrutura de Arquivos

```text
resources/js/Stores/
├── authStore.ts    # Usuário logado
├── uiStore.ts      # Controle de Sidebar, Modais globais
└── cartStore.ts    # (Exemplo) Carrinho
```

### 🧩 Padrões Adotados
*   **Setup Stores**: Preferimos a sintaxe de Setup Stores (similar a componentes `script setup`) pela flexibilidade.
*   **Persistência**: Usamos plugins (ex: `pinia-plugin-persistedstate`) para salvar certos estados (como tema dark/light) no LocalStorage automaticamente.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Resetar o estado ao fazer logout.
> **Solução**: O Pinia não tem reset nativo fácil em Setup Stores. Criamos um padrão onde cada store exporta uma função `$reset` ou recarregamos a aplicação (full reload) no logout para limpar a memória.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://pinia.vuejs.org/)

### 📘 Documentação Interna Relacionada
*   [Padrão de Catálogo e Estado](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md)
