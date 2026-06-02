---
title: Backlog Técnico
subtitle: Débitos e Melhorias
description: Lista de débitos técnicos, refatorações e melhorias arquiteturais.
last_updated: 2025-12-27
author: Sistema Clínica Team
---

> 🏠 [Docs](../../README.md) > [Tech Manual](../README.md) > Backlog

# 📋 Backlog Técnico

## 📑 Índice

| Categoria | Descrição |
| :--- | :--- |
| [Refatoração](#refatoração) | Melhorias de código e estrutura |
| [Performance](#performance) | Otimizações de desempenho |
| [Testes](#testes) | Aumento de cobertura e novos cenários |

## 📂 Visão Geral
Lista de débitos técnicos, refatorações desejadas e melhorias arquiteturais que não são "features" de produto, mas são necessárias para a saúde do código.

## 📋 Lista de Desejos

### Refatoração
*   [ ] Extrair lógica de `AppointmentController` para `AppointmentService`.
*   [ ] Padronizar respostas de erro da API (RFC-7807).
*   [ ] **[Duplicação dos Repositórios Finance](finance-repository-duplication.md)** ⚠️ risco financeiro — bindings divergentes para o mesmo contrato.

### Performance
*   [ ] Implementar cache em `ServiceCategoryController::index`.
*   [ ] Otimizar query de `UserWorkSchedule`.

### Testes
*   [ ] Aumentar cobertura de testes unitários para `AiService` (Veja **[AI Services](../20--project-architecture-patterns/backend-patterns/ai-services.md)**).
*   [ ] Criar testes E2E para fluxo de agendamento.

## 🤝 Priorização
Itens aqui são priorizados junto com o time técnico via `npm run ai:tasks:view -- --status backlog` (ou workflow `/go-task`). Use o comando para abrir o painel SSoT em `.ai-workspace/tasks/` e copiar o link oficial ao criar/atualizar cada item.
