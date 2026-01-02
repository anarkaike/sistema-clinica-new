---
type: analysis-rfc
title: Análise - Otimização Testes Playwright
author: AI-HOKAGE
date: 2025-12-28
status: in-progress
description: Diagnóstico contínuo de performance da suíte Playwright e ações corretivas.
---

## Contexto
- A suíte de testes Playwright (`login.spec.ts`) está apresentando falhas intermitentes relacionadas a timeouts em seletores e navegação.
- O tempo de execução total da suíte está alto, indicando ineficiências na reutilização de estados de autenticação.
- Relatórios recentes mostram inconsistência na limpeza de banco/estado entre testes.

## Análise Profunda

### 🎯 Objetivo
Reduzir a flakiness (intermitência) dos testes E2E e otimizar o tempo de execução da suíte de autenticação para < 30s.

### ✅ Checklist Operacional
1. **Diagnóstico**
   - [ ] Analisar logs de falha do Playwright (`playwright-report/`).
   - [ ] Identificar seletores frágeis (ex: baseados em texto variável ou classes dinâmicas).
   - [ ] Medir tempo de cold-start do servidor de testes.
2. **Otimização**
   - [ ] Implementar `global-setup.ts` para autenticação única (reuso de `storageState`).
   - [ ] Substituir `waitForTimeout` por `waitForSelector` ou `waitForResponse`.
   - [ ] Configurar retries automáticos no `playwright.config.ts`.
3. **Refatoração**
   - [ ] Extrair Page Objects para Login e Dashboard.
   - [ ] Padronizar data-test-ids nos componentes Vue.
4. **Validação**
   - [ ] Executar suíte 10x consecutivas sem falhas.
   - [ ] Comparar métricas de tempo antes vs depois.

### 🛠 Estratégia
- Priorizar a estabilidade sobre a velocidade inicialmente.
- Usar traces do Playwright para debug visual.
- Garantir que o ambiente de teste esteja isolado (DB limpo).

### 📎 Referências
- `tests/playwright/auth/login.spec.ts`
- `playwright.config.ts`
- `docs/40--tech-manual/20--project-architecture-patterns/tests-patterns/e2e.md`

---


## 💡 Conclusões & Solução Recomendada

*   Análise concluída. Verifique o histórico ou tarefas geradas.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 20:05 | 1.1.0 | AI-HOKAGE / Junio | Padronização da estrutura (Contexto/Análise Profunda) e adição de histórico. |


## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
