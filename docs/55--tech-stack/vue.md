---
title: Vue.js
subtitle: Versão 3.5
description: Framework progressivo usado com Composition API e `<script setup>` para toda a camada de apresentação.
author: Time Alpha Clinic
status: in_use
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Vue.js]

# 🛠️ Vue.js

**Frontend SPA controlado por Inertia com forte uso de componentes atômicos.**

> 🏷️ **Categoria**: frontend | 🚀 **Versão**: 3.5
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-blue?style=flat-square)
> ![Licença](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue?style=flat-square)

> 📄 _Gerado automaticamente a partir de `.ai-workspace/memory/tech-stack-items.json`._

---

## 🌍 Contexto de Mercado & Alternativas

Vue 3 oferece curva suave, tipagem aprimorada e performance competitiva com React/Svelte.

### Alternativas Consideradas
* **React**: Ecossistema gigante, porém demandaria Next/Remix; preferimos integração direta com Laravel.
* **Angular**: Robusto porém pesado e opinativo em demasia para nosso monorepo.

### 🏆 Por que escolhemos Vue.js?
* Integração fluida com Inertia e Laravel
* Composition API e `<script setup>` facilitam organização de estado
* Comunidade sólida e excelente suporte a TypeScript

---

## 🏗️ Implementação no Projeto



### 📂 Estrutura de Arquivos

```text
resources/js/
├── Components/ (átomos e moléculas)
├── Layouts/
├── Pages/
└── composables/
```

### 🧩 Padrões Adotados
* Componentes atômicos reutilizáveis em Components/ui
* Layouts Inertia para cascas globais
* Pinia como store padrão; composables para estados locais

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Evitar desorganização de componentes e estados globais.
>
> **Solução**: Adoção de convenções atômicas + Pinia modular e testes visuais em Storybook interno.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
* [Documentação](https://vuejs.org/guide/introduction.html)

### 📘 Documentação Interna Relacionada
* [Guia UI/Frontend](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md)
* [Estado Global](docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/state-management.md)

---

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2026-01-05 | 1.0.0 | AI-INUYASHA | Registro inicial alinhado ao template tech-stack. |

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> * **[Tech Stack](../55--tech-stack/README.md)** — visão geral.
> * **[Manual Técnico](../40--tech-manual/README.md)** — padrões e arquiteturas relacionadas.
