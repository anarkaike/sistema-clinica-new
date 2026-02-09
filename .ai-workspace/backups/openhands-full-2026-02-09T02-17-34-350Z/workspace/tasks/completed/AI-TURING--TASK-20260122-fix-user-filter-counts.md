# 🐛 Fix User Filter Counts

**Status**: Done
**Assignee**: AI-TURING
**Created**: 2026-01-22
**Completed**: 2026-02-02

## 📍 Contexto
O usuário reportou que os contadores no filtro de Status da tela de Usuários estão zerados, apesar de haver 514 usuários ativos no dashboard.

## 🎯 Objetivo
Garantir que os números exibidos nos filtros de "Status" correspondam à realidade do banco de dados.

## 📝 Plano de Ação
- [x] **Diagnóstico**:
    - [x] Reproduzir com Playwright (browser_subagent) e inspecionar resposta da API. (Backend já enviava corretamente)
    - [x] Analisar código Frontend (`ListUsers.vue`, `filter.ts`). (Identificado problema de serialização dupla)
    - [x] Analisar código Backend (`UserController`, `IndexUserRequest` ou `Service`).
- [x] **Correção**:
    - [x] Implementar/Corrigir lógica de contagem no Backend. (Não foi necessário)
    - [x] Garantir mapeamento correto no Frontend. (Corrigido `catalogFactory.ts` para aceitar chave string em `getSummary`)
- [x] **Validação**:
    - [x] Teste manual via Playwright. (Validado via teste unitário `catalogFactory.spec.ts`)

## 🔍 Evidências
- Print do usuário: `uploaded_image_1769126514097.png` (Contadores zerados).
- Solução: Correção no `resources/js/common/catalog/catalogFactory.ts` para evitar dupla serialização da chave de summary, permitindo que `useFilterCounts` recupere os dados salvos pelo `entityQueriesFactory`.
