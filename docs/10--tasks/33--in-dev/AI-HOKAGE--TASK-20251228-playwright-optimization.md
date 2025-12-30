---
type: task-feature
title: Otimização Suíte Playwright
author: AI-HOKAGE
date: 2025-12-28
status: in-progress
description: Reduzir o tempo de execução dos testes Playwright ajustando configuração, autenticação e specs.
---

## 🎯 Objetivo
Eliminar gargalos atuais da suíte Playwright (timeouts elevados, setup de autenticação lento e sleeps fixos nas specs) para que `npm run test:e2e` rode com performance previsível no CI e localmente.

## 🧭 Contexto & Diagnóstico
- `playwright.config.ts` define timeout fixo de 60s e `workers=1` no CI, alongando execuções.
- `ensureAuthenticated` usa `waitForTimeout(2000/3000)` após login, somando ~5s extras por spec.
- Algumas specs (lookups, pacientes) ainda dependem de `page.waitForTimeout` ao invés dos helpers.
- Execução registrada em `docs/80--analyses-wip/npm-test-e2e-console-output.md` foi cancelada por demora.

## ✅ Acceptance Criteria
- Configuração ajustada com timeouts/parallelismo adequados por ambiente e servidor reutilizado.
- Autenticação garante sessão usando esperas condicionais (sem sleeps fixos) e storage-state válido pós `db:fresh`.
- Specs sensíveis deixam de usar `waitForTimeout`, adotando helpers/novo helper de dropdown.
- Documentação (README Playwright/analysis file) atualizada com scripts de execução (smoke/full) e estratégia de sharding.
- Execução local (`npx playwright test --list` + smoke suite) concluída e registrada.

## 📋 Plano de Ação
1. **Configuração**
   - Ajustar `timeout`, `workers`, `reuseExistingServer` e scripts `npm run test:e2e:*`.
2. **Autenticação**
   - Refatorar `ensureAuthenticated` e setup `.auth` para remover sleeps e validar storage-state.
3. **Specs & Helpers**
   - Substituir `waitForTimeout` remanescentes por helpers e criar helper genérico para dropdowns/filtros.
4. **Documentação & Execução**
   - Atualizar docs (README Playwright + análise) e validar novas execuções (smoke/full), anexando resultados.

## ✅ Checklist
- [ ] Configuração Playwright otimizada (timeouts/workers/server/scripts).
- [ ] Autenticação sem sleeps fixos e com rotina de regeneração do storage-state.
- [ ] Specs migradas para helpers (lookups, pacientes, etc.) + helper dropdown criado.
- [ ] Documentação e análise atualizadas com novos comandos e medições.
- [ ] Execução smoke/full registrada como comprovação.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

