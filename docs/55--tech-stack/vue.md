---
title: Vue.js
subtitle: Versão 3.5
description: Framework JavaScript progressivo para construção de interfaces de usuário.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Vue.js]

# 🛠️ Vue.js

**O coração reativo do nosso frontend, oferecendo uma experiência de desenvolvimento intuitiva e performática.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 3.5
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

O Vue 3 consolidou o uso da **Composition API**, aproximando-se da flexibilidade do React, mas mantendo a facilidade do sistema de templates HTML.

### Alternativas Consideradas
*   **React**: Muito popular, mas a gestão de estado e o JSX podem adicionar complexidade desnecessária. O Vue oferece "batteries included" (Router, Style Scoped) que agilizam o setup.
*   **Angular**: Muito verboso e opinativo demais para a velocidade que precisamos.
*   **Svelte**: Promissor, mas ecossistema ainda menor comparado ao Vue/React.

### 🏆 Por que escolhemos Vue.js?
1.  **Curva de Aprendizado**: Mais suave para quem vem do HTML/CSS padrão.
2.  **Performance**: O Virtual DOM do Vue 3 e o compilador otimizado garantem renderizações rápidas.
3.  **Ecossistema Laravel**: Historicamente, Laravel e Vue têm uma "química" perfeita, com suporte oficial de primeira classe.

---

## 🏗️ Implementação no Projeto

Utilizamos exclusivamente a **Composition API** com `<script setup>`, abandonando a Options API legada.

### 📂 Estrutura de Arquivos

```text
resources/js/
├── Pages/          # Páginas (Views) do Inertia
├── Components/     # Componentes Reutilizáveis
├── Composables/    # Lógica de Estado Reutilizável (Hooks)
└── Layouts/        # Wrappers de Página
```

### 🧩 Padrões Adotados
*   **Single File Components (SFC)**: Tudo (HTML, CSS, JS) em um arquivo `.vue`.
*   **Props & Emits**: Comunicação estrita entre Pai e Filho. Nada de `$parent` ou Event Bus global.
*   **Composables**: Lógicas complexas (ex: paginação, filtros) são extraídas para funções `useFeature()` em `resources/js/Composables`.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Reatividade profunda em objetos complexos.
> **Solução**: Uso cuidadoso de `reactive()` vs `ref()`. Padronizamos o uso de `ref()` para quase tudo para manter a consistência (`.value`).

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://vuejs.org/guide/introduction.html)
*   [Vue School](https://vueschool.io/)

### 📘 Documentação Interna Relacionada
*   [Guia de Componentes](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/componentes-reutilizaveis.md)
*   [Padrão de Módulos Frontend](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md)
