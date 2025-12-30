---
title: Task [ID] - [Título da Tarefa]
subtitle: [Subtítulo Opcional]
description: [Descrição curta]
author: [Nome]
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task [ID]

# ✅ Task: [ID] - [Título da Tarefa]

**[Objetivo principal da tarefa em uma frase]**

> ### 🔖 Nomenclatura & Templates
> - Use `AI-NOME--TASK-YYYYMMDD--slug.md` para tasks com agente IA responsável.
> - Use `HUMAN-NOME--TASK-YYYYMMDD--slug.md` para devs humanos.
> - Para AutoEvolutions do `.ai-doc`, utilize **obrigatoriamente** `AE--AI-NOME--TASK-YYYYMMDD--slug.md` (ou `AE--TASK-...` quando não houver dono) e o template dedicado [`TPL--TASK--ae--auto-evolucao-ia-doc.md`](TPL--TASK--ae--auto-evolucao-ia-doc.md).

> 📅 **Criado em**: YYYY-MM-DD | 👤 **Assigned**: [Nome]
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square) <!-- Backlog, In Progress, Review, Done -->
> ![Prioridade](https://img.shields.io/badge/Prioridade-Média-yellow?style=flat-square) <!-- Low, Medium, High, Critical -->

---

> 🔗 **Relacionados**: [Épico Pai](./epic-link.md) • [Design Figma](https://...)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

[Descreva o que precisa ser feito com detalhes suficientes para um dev iniciar sem muitas dúvidas.]

> [!TIP]
> **Contexto de Negócio**: O usuário precisa disso porque...

## 🎯 Objetivos / Acceptance Criteria

**O que define "Pronto" (Definition of Done)?**

- [ ] O usuário deve conseguir realizar a ação X.
- [ ] O sistema deve validar Y.
- [ ] A resposta da API deve ser < 200ms.
- [ ] Testes automatizados cobrindo os cenários de sucesso e erro.

## 🛠 Plano de Implementação

### 1. Backend (Laravel)
- [ ] **Database**: Migration para tabela `[tabela]`
- [ ] **Model**: Criar Model, Factory e Seeder.
- [ ] **API**: Endpoint `POST /api/...`
- [ ] **Testes**: Feature Test para o endpoint.

### 2. Frontend (Vue.js)
- [ ] **UI**: Criar componente visual conforme Figma.
- [ ] **Integração**: Conectar com endpoint da API.
- [ ] **Feedback**: Adicionar toasts de sucesso/erro.

### 3. Validação Final
- [ ] Review de Código.
- [ ] Teste Manual no ambiente de Staging.

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> *   Risco 1: Dependência externa X pode estar instável.

*   **Q**: Como lidar com usuários sem permissão?
    *   **A**: Redirecionar para 403.

## 🔗 Referências

*   [Link para Ticket no Jira/Trello]
*   [Link para Documentação da API Externa]

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| YYYY-MM-DD | 1.0.0 | [Nome] | Criação inicial. |

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Dúvidas de implementação.
> *   **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**: Como deve funcionar.
