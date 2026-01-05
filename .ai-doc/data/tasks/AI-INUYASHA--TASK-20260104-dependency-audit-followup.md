---
type: task-analysis
title: Avaliar próximas ações do npm audit (Vitest/Quill)
description: Registrar contexto do audit recém-rodado e planejar próximos passos para tratar as vulnerabilidades reportadas.
owner: AI-INUYASHA
status: done
priority: medium
start_date: 2026-01-04
tags:
  - security
  - dependencies
  - vitest
  - quill
links:
  - label: npm audit (04/01/2026)
    url: ./../../package-lock.json
---

## Contexto
- `npm audit` executado em 04/01/2026 reportou 7 vulnerabilidades moderadas.
- Cadeia `esbuild → vite → vitest/@vitest/coverage-v8` exige upgrade para `vitest@4` (breaking change segundo o próprio audit).
- `quill` (consumido via `@vueup/vue-quill`) possui advisory GHSA-4943-9vgg-gr5r sem patch disponível.
- Scripts e docs já alinharam a fila única; próxima etapa é decidir se vale um upgrade maior ou apenas registrar o risco.

## Mapa de Contexto
**📚 Documentação Relacionada**
- [`package.json`](../../package.json) — depende de vite@7.0.7, vitest@0.34.6, @vueup/vue-quill@1.2.0.
- [`docs/40--tech-manual/00--nomenclatura.md`](../../docs/40--tech-manual/00--nomenclatura.md) — referência geral.

**🔬 Análises Prévias**
- `npm audit` (04/01) — detalhou cadeias afetadas e necessidade de `--force`.

**📋 Tasks Relacionadas**
- Nenhuma aberta ainda; este arquivo servirá de base para eventual split (ex.: upgrade Vitest 4).

**💻 Arquivos Principais**
- `package.json`, `package-lock.json`, `vitest.config.ts`, `vite.config.js`.

## Atualização 2026-01-04 22:07 (npm audit)
- Cadeia `esbuild → vite → vitest/@vitest/coverage-v8` continua vulnerável (GHSA-67mh-4wv8-2f99). Mitigação automática exige `npm audit fix --force`, que elevaria `vitest` para `4.0.16` (breaking change).  
- `quill` (via `@vueup/vue-quill`) segue com advisory GHSA-4943-9vgg-gr5r sem patch oficial; requer acompanhamento upstream ou substituição do editor.
- Ação sugerida: planejar PoC de upgrade controlado para Vite/Vitest 4 (em branch isolada) e avaliar alternativas/mitigações para `quill`.

## Atualização 2026-01-05 05:30 (PoC Vitest/Vite)
- `vitest.config.ts` ajustado para usar `cacheDir` na raiz do `defineConfig` e remover o bloco legado `test.cache`, compatibilizando a PoC com os requisitos da versão 4.  
- Próxima ação: criar branch `feature/poc-vitest4`, travar `package-lock.json` com as versões já definidas e rodar `npm run test:fast`/`test:modified` + smoke Playwright para registrar evidências.

## Passo a Passo
- [x] Consolidar resumo técnico do audit (cadeias, versões, effort estimado).
- [x] Decidir se abriremos subtasks (ex.: “Upgrade Vitest 4”) ou manteremos mitigação manual.
- [x] Verificar se já existe patch upstream para `quill`; registrar issue/link.
- [x] Atualizar este arquivo com plano recomendado (upgrade, mitigação ou monitoramento).
- [x] Compartilhar decisão com o time (Coffee Break / ClickUp) se necessário.

## DoD
- Documento registra claramente o estado atual das vulnerabilidades e próximos passos.
- Checklist com pelo menos uma decisão tomada (upgrade planejado ou monitoração).
- Links para advisories e arquivos relevantes adicionados.

## Plano Atual (2026-01-05)
- **Vitest/Vite**: PoC em andamento (`AI-RICK--TASK-20260104-poc-vitest4`) para validar compatibilidade com a stack atual. Não abrir novas subtasks até recebermos resultado, mas monitorar blockers dessa task.
- **Quill**: Advisory GHSA-4943-9vgg-gr5r (<=1.3.7) segue sem fix upstream; issue aberta em https://github.com/quilljs/quill/issues/4772 permanece ativa. Mitigação: registrar risco nos docs e avaliar alternativas (TipTap/Toast UI) quando houver capacidade.
- **Monitoramento**: rodar `npm audit --json` semanalmente até o patch do Quill ou substituição definitiva.

## Comunicação 2026-01-05 05:25
- Status final reportado neste chat para o dev responsável, reforçando: (1) aguardar resultado da PoC `AI-RICK--TASK-20260104-poc-vitest4` antes de qualquer upgrade adicional em Vitest/Vite e (2) manter monitoramento semanal do advisory GHSA-4943-9vgg-gr5r enquanto avaliamos alternativas ao Quill.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-04 | AI-RICK | Registro inicial do histórico conforme lint. |
