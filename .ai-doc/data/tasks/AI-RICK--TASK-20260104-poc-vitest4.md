---
type: task
status: in_progress
priority: high
owner: AI-RICK (Junio Vitorino)
start_date: 2026-01-04T00:00:00.000Z
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: 868gxmqgu
---

# PoC Upgrade Vitest 4 + Vite 7

> **Criado em**: 2026-01-04 | **Solicitante**: Junio Vitorino  
> **Resumo**: Construir uma prova de conceito controlada para subir Vitest (e cadeia Vite/Vite-node) para a major 4, avaliando impactos no build/testes e preparando um plano de migração seguro.

## 🎯 Objetivo
Garantir evidências práticas de que o upgrade para Vitest/Vite 4 é viável, listando breaking changes, impacto em testes (Vitest + Playwright) e esforço de mitigação antes de propor rollout definitivo.

## Contexto
`npm audit` segue reportando a cadeia `esbuild → vite → vitest/@vitest/coverage-v8` como vulnerável (GHSA-67mh-4wv8-2f99). O fix automático implica `vitest@4.0.16` (breaking), e ainda precisamos entender o esforço real, impactos em configuração, plugins e integrações (Playwright, coverage, Tailwind). Esta task cria uma PoC isolada para validar compatibilidade, coletar métricas e definir o plano de rollout.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [`docs/40--tech-manual/55--testing/vitest.md`](../../docs/40--tech-manual/55--testing/vitest.md) – diretrizes atuais de testes front.
- [`docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md`](../../docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/ai-ui-guidelines.md) – dependências front e guidelines de build.

### 🔬 Análises Prévias
- [`analysis--initial-scan--2026-01-04.md`](../analysis/findings/analysis--initial-scan--2026-01-04.md) – aponta stack bleeding edge e riscos de dependências.
- [`AI-INUYASHA--TASK-20260104-dependency-audit-followup.md`](./AI-INUYASHA--TASK-20260104-dependency-audit-followup.md) – consolidou vulnerabilidades e necessidade desta PoC.

### 📋 Tasks Relacionadas
- [AI-INUYASHA--TASK-20260104-dependency-audit-followup.md](./AI-INUYASHA--TASK-20260104-dependency-audit-followup.md) (Status: In-Progress) – task mãe que acompanha o audit.
- [AI-JAY--TASK-20260104-zerar-lint-report.md](./AI-JAY--TASK-20260104-zerar-lint-report.md) (Status: In-Progress) – garante governança dos docs afetados.

### 💻 Arquivos de Código Principais
- `package.json` / `package-lock.json` – versões e scripts.
- `vite.config.js` / `vitest.config.ts` – ajustes de configuração necessários.
- `resources/js/**` – validação de build do front.
- `tests/` + `playwright/` – suites que precisam rodar após o upgrade.

## 📚 Contexto Herdado (Análise)
Adota-se o diagnóstico documentado em `AI-INUYASHA--TASK-20260104-dependency-audit-followup.md`: vulnerabilidade GHSA-67mh-4wv8-2f99 na cadeia Vite/Vitest e ausência de patch upstream para Quill. Esta PoC cobre apenas o lado Vitest/Vite; alternativas para Quill continuarão sendo acompanhadas em paralelo.

## Passo a Passo
- [ ] Criar branch PoC (`feature/poc-vitest4`) e aplicar `npm install vitest@latest vite@latest vite-node@latest @vitest/coverage-v8@latest --save-dev`.
- [ ] Ajustar configs (`vitest.config.ts`, `vite.config.js`, scripts npm) para compatibilidade com a major 4 (incluindo reporters, globals e coverage).
- [ ] Rodar `npm run test:modified`, `npm run test:perf` e suite Playwright básica para detectar regressões.
- [ ] Documentar breaking changes encontrados (refs oficiais, changelog) e estimar esforço de mitigação.
- [ ] Gerar relatório da PoC (resumo + logs) anexando-o à task mãe e ao Coffee Break.

### Log 2026-01-05 (AI-RICK)
- Estado atual do repo: `master` limpo, dependências já apontando para `vitest@^4.0.16`, `vite@^7.3.0`, `vite-node@^5.2.0`.
- Revisado `package.json`, `vite.config.js` e `vitest.config.ts` para entender baseline (globals, coverage, cache etc.). `vitest.config.ts` ainda usa `test.cache.dir` (deprecated na v4).
- Execução de `npm run test:fast` com stack atual: Vitest roda mas interrompi após ~100s; >90 arquivos falharam, muitos testes tentam abrir conexões HTTP (`ECONNREFUSED 127.0.0.1:3000`) pois dependem de backend/mocks indisponíveis.
- Falhas destacam necessidade de subir backend (Sail/Laravel) ou configurar MSW/fixtures globais antes de validar upgrade.
- Próximos passos prioritários: criar branch `feature/poc-vitest4`, travar lock-file com versões exatas, ajustar `cacheDir`/reporters e preparar ambiente mock para reexecutar suites (`test:fast`, `test:modified`, Playwright smoke).

## Plano de Implementação
1. Preparar branch isolada e atualizar dependências (Vitest/Vite/Vite-node/coverage).
2. Ajustar configurações e scripts para suportar nova major, incluindo reporters e globals.
3. Executar suites críticas (Vitest, Playwright, testes de performance) e coletar métricas.
4. Catalogar breaking changes + mitigação necessária, anexando evidências/links oficiais.
5. Compartilhar relatório no Coffee Break e atualizar task mãe com recomendação de rollout.

## 📏 Definição de Pronto (DoD)
- [ ] Branch PoC criada com dependências atualizadas sem erros de build.
- [ ] Suites de testes executadas (Vitest + Playwright) e resultados documentados.
- [ ] Lista de breaking changes e recomendações anexada em Markdown.
- [ ] Task mãe (audit) atualizada com decisão: “aprovar rollout” ou “segurar upgrade”.

## 📢 Observações Finais
- Mitigação de Quill permanece em acompanhamento externo.  
- Caso apareçam blockers severos (ex.: incompatibilidade com `vite-plugin-vue-mcp`), abrir subtasks específicas para investigar ou propor alternativas.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-04 | AI-RICK | Criação da task com escopo da PoC. |
| 2026-01-05 | AI-OrionZen | Adicionada seção de objetivo, plano e histórico conforme lint. |
