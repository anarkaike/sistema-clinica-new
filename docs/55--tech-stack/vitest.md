---
title: Vitest
subtitle: Versão Latest
description: Runner de testes unitários para o Frontend (Vue/TS).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > Vitest

# ⚡ Vitest

**Framework de testes unitários extremamente rápido, nativo do ecossistema Vite.**

> 🏷️ **Categoria**: QA / Testes Frontend | 🚀 **Versão**: Latest
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Com a lógica de frontend crescendo (Composables, Stores Pinia, Utils), precisamos garantir que ela funcione isoladamente.

### Alternativas Consideradas
*   **Jest**: O padrão da indústria por anos. Porém, configurar Jest para trabalhar com TypeScript e Vite (ESM) é complexo e lento.
*   **Mocha/Chai**: Mais verboso e requer configuração de várias bibliotecas separadas.

### 🏆 Por que escolhemos Vitest?
1.  **Velocidade**: Usa a mesma configuração do Vite. Se o build funciona, o teste funciona. É muito rápido por usar ESM nativo.
2.  **Compatibilidade Jest**: A API (`describe`, `it`, `expect`) é quase idêntica ao Jest, facilitando a migração mental.
3.  **DX**: Watch mode instantâneo.

---

## 🏗️ Implementação no Projeto

Focado em testar lógica de negócio no frontend e componentes isolados.

### 📂 Estrutura de Arquivos
Adotamos a **colocação** (colocation). O teste vive ao lado do arquivo testado.

```text
resources/js/
├── Utils/
│   ├── date.ts
│   └── date.test.ts      # Teste unitário da utilitária
├── Components/
│   ├── Button.vue
│   └── __tests__/        # Testes de componentes
│       └── Button.test.ts
```

### 🧩 Padrões Adotados
*   **Testar Lógica, não Framework**: Focamos em testar `Composables` e `Stores` (Pinia), onde reside a regra de negócio do front.
*   **Vue Test Utils**: Usado para montar componentes isoladamente quando necessário verificar renderização condicional ou emissão de eventos.
*   **Mocking**: Mockamos chamadas de API (Axios/Inertia) para que o teste unitário não dependa do backend estar rodando.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Testar componentes que dependem de muitos providers (Pinia, Router, I18n).
> **Solução**: Criamos um helper `renderWithProviders` que monta o componente já injetando mocks dessas dependências globais.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://vitest.dev/)
*   [Vue Test Utils](https://test-utils.vuejs.org/)

### 📘 Documentação Interna Relacionada
*   [Guia de Testes Frontend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/frontend-test-patterns.md)
