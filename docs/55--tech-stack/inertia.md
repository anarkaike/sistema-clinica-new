---
title: Inertia.js
subtitle: Versão 2.0
description: Construa SPAs monolíticas modernas usando roteamento server-side clássico.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Inertia.js]

# 🛠️ Inertia.js

**O elo perdido entre o Monolito e a SPA. Permite criar apps Vue.js modernos sem construir uma API REST complexa.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 2.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Tradicionalmente, você tinha duas escolhas: SSR (Blade/Twig) com recarregamento de página (lento) ou SPA (React/Vue) via API (complexo). O Inertia oferece o melhor dos dois mundos.

### Alternativas Consideradas
*   **Livewire**: Ótimo para stacks puramente PHP, mas o Inertia nos dá o poder total do Vue.js no cliente, o que preferimos para interações complexas de UI.
*   **API REST + SPA Separada**: Adiciona overhead de autenticação (OAuth), CORS, e duplicidade de rotas. O Inertia elimina isso.
*   **Nuxt.js**: Excelente, mas para este projeto, o backend Laravel é a fonte da verdade, não precisamos de um servidor Node intermediário para SSR.

### 🏆 Por que escolhemos Inertia.js?
1.  **Produtividade de Monolito**: Usamos Controllers e Rotas do Laravel (`web.php`), sem precisar de serializers ou API Versioning.
2.  **UX de SPA**: Navegação via `Link` é instantânea, sem refresh, preservando o estado da página.
3.  **Dados Compartilhados**: Props globais (Auth user, Flash messages) são injetados automaticamente em todas as páginas.

---

## 🏗️ Implementação no Projeto

O Inertia v2 traz melhorias de performance e SSR (se necessário).

### 📂 Estrutura de Arquivos

```text
resources/js/Pages/   # Cada arquivo aqui corresponde a uma View de Controller
app/Http/Middleware/HandleInertiaRequests.php # Injeta dados globais
```

### 🧩 Padrões Adotados
*   **Controllers**: Retornam `Inertia::render('Pasta/Componente', ['dados' => ...])`.
*   **Formulários**: Usamos o `useForm()` do Inertia para submissões, que já lida com loading state e erros de validação automaticamente.
*   **Partial Reloads**: Usamos `only: ['dados_pesados']` para recarregar apenas partes da página quando necessário.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Excesso de dados no payload inicial (JSON grande).
> **Solução**: Uso de `Inertia::lazy()` para carregar dados pesados apenas sob demanda ou quando o componente é montado.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://inertiajs.com/)
*   [PingCRM (Demo App)](https://github.com/inertiajs/pingcrm)

### 📘 Documentação Interna Relacionada
*   [Fluxo de Interação Híbrida](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/interaction-flow.md)
