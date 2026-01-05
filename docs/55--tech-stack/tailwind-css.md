---
title: Tailwind CSS
subtitle: Versão 4.0
description: Framework CSS utility-first para construção rápida de designs customizados.
author: Time Alpha Clinic
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Tailwind CSS]

# 🛠️ Tailwind CSS

**Estilização atômica e rápida. Escrevemos menos CSS e construímos mais UI.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 4.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

O Tailwind mudou o paradigma de "CSS Semântico" (classes como `.btn-primary`) para "CSS Utilitário" (classes como `bg-blue-500 p-4 rounded`).

### Alternativas Consideradas
*   **Bootstrap**: Muito opinativo. Sites Bootstrap tendem a parecer todos iguais. Difícil de customizar profundamente.
*   **CSS/SASS Puro**: Difícil de manter em equipes grandes (conflitos de nomes, arquivos gigantes).
*   **CSS-in-JS (Styled Components)**: Adiciona runtime overhead no JS. O Tailwind é zero-runtime (compilado).

### 🏆 Por que escolhemos Tailwind CSS?
1.  **Velocidade**: Não precisamos inventar nomes de classes (`.wrapper-inner-container-left`). Apenas estilizamos.
2.  **Consistência**: O Design System (cores, espaçamentos) é configurado no tema e imposto pelas classes utilitárias.
3.  **Tailwind v4**: A nova versão (Oxide engine) é instantânea, sem necessidade de configuração complexa de `content` paths.

---

## 🏗️ Implementação no Projeto

Usamos o Tailwind como base para o nosso Design System.

### 📂 Estrutura de Arquivos

```text
resources/css/app.css  # Diretivas @tailwind
tailwind.config.js     # (Opcional na v4, mas usado para temas customizados)
```

### 🧩 Padrões Adotados
*   **Utility-First**: Evitamos criar classes CSS customizadas (`.minha-classe`). Preferimos compor utilitários no HTML.
*   **Componentes**: Se um conjunto de classes se repete muito, extraímos para um componente Vue (`<Button>`), não para uma classe CSS (`@apply`).
*   **Dark Mode**: Suporte nativo via classe `dark:`, integrado com nosso store de tema.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: HTML poluído com muitas classes (`class="flex items-center justify-between p-4 bg-white..."`).
> **Solução**: É o preço da flexibilidade. Mitigamos extraindo componentes pequenos e reutilizáveis (Atomic Design).

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://tailwindcss.com/docs)
*   [Tailwind UI (Referências)](https://tailwindui.com/)

### 📘 Documentação Interna Relacionada
*   [Guia de UI](../40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md)
