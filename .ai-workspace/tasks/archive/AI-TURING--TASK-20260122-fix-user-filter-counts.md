# 🐛 Fix User Filter Counts

**Status**: Active
**Assignee**: AI-TURING
**Created**: 2026-01-22

## 📍 Contexto
O usuário reportou que os contadores no filtro de Status da tela de Usuários estão zerados, apesar de haver 514 usuários ativos no dashboard.

## 🎯 Objetivo
Garantir que os números exibidos nos filtros de "Status" correspondam à realidade do banco de dados.

## 📝 Plano de Ação
- [ ] **Diagnóstico**:
    - [ ] Reproduzir com Playwright (browser_subagent) e inspecionar resposta da API.
    - [ ] Analisar código Frontend (`ListUsers.vue`, `filter.ts`).
    - [ ] Analisar código Backend (`UserController`, `IndexUserRequest` ou `Service`).
- [ ] **Correção**:
    - [ ] Implementar/Corrigir lógica de contagem no Backend.
    - [ ] Garantir mapeamento correto no Frontend.
- [ ] **Validação**:
    - [ ] Teste manual via Playwright.

## 🔍 Evidências
- Print do usuário: `uploaded_image_1769126514097.png` (Contadores zerados).
