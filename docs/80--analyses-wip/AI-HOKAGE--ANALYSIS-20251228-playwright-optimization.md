---
type: analysis-rfc
title: Análise - Otimização Testes Playwright
author: AI-HOKAGE
date: 2025-12-28
status: in-progress
description: Diagnóstico contínuo de performance da suíte Playwright e ações corretivas.
---

## 🎯 Objetivo
Mapear gargalos de execução dos testes Playwright (setup, autenticação, timeouts e paralelização) e definir passos concretos para reduzir o tempo total de `npm run test:e2e`.

## ✅ Contexto Relevante
- Configuração atual em `playwright.config.ts` usa timeout fixo de 60s e workers=1 no CI.
- `ensureAuthenticated` aguarda `waitForTimeout` (2s + 3s) após o login, impactando cada spec.
- Algumas specs (ex.: `lookups/lookup-components.spec.ts`) ainda dependem de `page.waitForTimeout`.
- Execução CI foi cancelada por demora (ver `docs/80--analyses-wip/npm-test-e2e-console-output.md`).

## 📋 Checklist de Ações
- [x] Ajustar configuração (timeouts/workers/reuseExistingServer) no `playwright.config.ts`.
- [x] Refatorar `ensureAuthenticated` para usar esperas condicionais (URL/Inertia) eliminando `waitForTimeout` fixo.
- [ ] Padronizar specs restantes para usar helpers (sem sleeps), incluindo helper genérico de dropdown.
- [ ] Documentar scripts/estratégia de sharding e smoke suites no README Playwright e tarefa correspondente.
- [ ] Validar execução local (`npx playwright test --list` + smoke) e atualizar registros de análise.

### Execuções Registradas
- `2025-12-28 16:12 BRT` — `npx playwright test --list` ✅ (195 testes listados em 13 arquivos). Ainda falta rodar smoke/full para medir tempos.
