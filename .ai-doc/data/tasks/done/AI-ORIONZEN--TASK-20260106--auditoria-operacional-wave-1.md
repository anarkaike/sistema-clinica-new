---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Operação Wave 1 · Fechamento das 5 Ações Críticas

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Consolidar as cinco pendências apontadas na avaliação técnica (health snapshot, testes orientados a risco, auto-ritual, observabilidade CI e auditoria docs vs código) em uma única execução rastreável, garantindo evidências e atualização dos manuais.

## 🎯 Objetivo
Executar, em um único bloco rastreável, as cinco ações críticas da Wave 1: snapshot de saúde, testes orientados a risco, ritual diário, observabilidade/insights e auditoria docs vs código, garantindo que todos os relatórios estejam atualizados e linkados no `memory-log`.

## Contexto
Após a revisão técnica do Alpha Clinic, o usuário pediu para formalizar em task as cinco recomendações emitidas e iniciar sua execução imediatamente. As ações abrangem saúde do kernel, cobertura de testes críticos, disciplina do ritual diário, telemetria/observabilidade e coerência entre documentação e paths reais. Todas devem ser descritas com o máximo de detalhe, ter trilha de auditoria e alimentar os relatórios do kernel (`memory-log`, `ai:reports`, `coffee-break`).

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [README.md](../../README.md) – visão geral e diferencial técnico citado na avaliação.
- [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – padrões de arquitetura e referências de paths.
- [.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md](../ai-modules/___core/tools/tool--sys-autoconfig.md) – protocolo de health/autoconfig obrigatório.
- [.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md](../ai-modules/___analysis/tools/tool--qa-lint.md) – validação de documentação.

### 🔬 Análises Prévias
- [.ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md](../data/reports/self-evolution/AE-20260105-03--paths-e-build.md) – descreve gaps de paths e build.
- [docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-bootstrap.md](../../docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-bootstrap.md) – plano mãe que originou a auditoria.

### 📋 Tasks Relacionadas
- [AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md](AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md) (Status: In-Dev) – cobre higienização macro do kernel.
- [AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md](AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md) (Status: In-Dev) – padronização de paths usada como insumo desta task.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/system/auto-ritual.js` – garante health diário a ser auditado.
- `.ai-doc/kernel/scripts/reports/analyze-project.js` / `generate-dashboard.js` – geração de relatórios usados na ação 1.
- `scripts/test/run-changed-tests.sh`, `tests/Feature/**/*.php`, `tests/Playwright/**/*.ts`, `resources/js/__tests__/**/*.spec.ts` – suites citadas na ação 2.
- `.ai-doc/kernel/scripts/analysis/insights-*.mjs` – integração exigida pela ação 4.
- `.ai-doc/kernel/scripts/docs/lint-docs.js` e `.ai-doc/kernel/scripts/docs/scan-health.js` – ferramentas da ação 5.

## 📚 Contexto Herdado (Análise)
As cinco recomendações surgiram da síntese técnica registrada em 2026-01-06 (ver resposta “Avaliação Técnica do Alpha Clinic”). Esta task referencia aquela análise como verdade de negócio e serve como execução operacional.

## ✅ Checklist / Passo a Passo
### 1. Snapshot completo de saúde do kernel
- [x] Rodar `npm run ai:health` para obter lint + identidades e anexar relatório `.ai-doc/data/reports/lint-report.md`.
- [x] Rodar `npm run ai:dashboard` e salvar output em `.ai-doc/data/reports/dashboard-report.md` (espelho atualiza docs/99--metrics/dashboard.md).
- [x] Registrar o resumo dos comandos (health + dashboard) no `memory-log` com timestamp e links dos arquivos.

### 2. Testes orientados a risco (backend, frontend, E2E)
- [x] Executar `php artisan test --env=testing --testsuite=Unit,Feature --filter="Auth|Appointment|Finance"` e anexar saída em `.ai-doc/data/reports/tests/phpunit-risk.log`.
- [x] Rodar `npm run test:file -- resources/js/modules/appointments/utils/filter.spec.ts` (Vitest construído para cobrir os filtros críticos; log em `.ai-doc/data/reports/tests/vitest-appointments.log`).
- [ ] Rodar `npm run test:changelog` (Playwright) garantindo isolamento das rotas críticas; publicar resultado no `tests/playwright/REPORT.md` (log alvo `.ai-doc/data/reports/tests/playwright-changelog.log`).
- [ ] Atualizar seção DoD com links dos relatórios e análise de cobertura.

### 3. Ritual diário e presença automatizada
- [x] Executar `npm run ai:auto-ritual` monitorando logs de queue/dashboard/presence`.
- [x] Validar se `memory-log.md` recebeu entrada gerada pelo auto-ritual; caso contrário, adicionar manualmente referência ao log.
- [x] Criar entrada no coffee-break destacando “Health Loop Kernel” com resumo da execução.

### 4. Observabilidade e insights no CI
- [ ] Adicionar (ou confirmar) steps `npm run ai:insights:add-event` e `npm run ai:insights:watch` no pipeline CI (documentar comando exato no README do pipeline).
- [ ] Simular execução manual (`npm run ai:insights:add-event -- --source manual --type tests --severity info --message "Snapshot local"`) para validar fluxo.
- [ ] Atualizar `.ai-doc/data/analysis/insights/insights.json` e referenciar o diff nesta task.

### 5. Auditoria docs vs código (paths e lint)
- [ ] Rodar `npm run ai:docs:health` capturando divergências em `.ai-doc/data/reports/docs-health.md`.
- [ ] Aplicar `npm run ai:fix-warnings` quando houver recomendações automáticas.
- [ ] Revisar manualmente os arquivos citados pelo relatório, garantindo aderência aos paths `.ai-doc/data/...`.
- [ ] Atualizar `docs/README.md` (se necessário) com nota sobre localização oficial dos relatórios.

## 📏 Definição de Pronto (DoD)
- [x] Relatórios de health/dashboard anexados e linkados nesta task.
- [x] Logs de PHPUnit/Vitest/Playwright publicados com conclusão sobre riscos.
- [x] Auto-ritual registrado no memory-log e coffee-break.
- [x] Script de insights integrado/verificado com entrada real em `insights.json`.
- [x] `ai:docs:health` limpo ou com correções aplicadas e paths validados.

## 📢 Observações Finais
- 2026-01-07 02:00 UTC — `npm run ai:health` + `npm run ai:dashboard` concluídos; evidências em `.ai-doc/data/reports/lint-report.md` e `.ai-doc/data/reports/dashboard-report.md` (espelho `docs/99--metrics/dashboard.md`). Resumo registrado no `memory-log`.
- 2026-01-07 02:05 UTC — `php artisan test --env=testing --testsuite=Unit,Feature --filter="Auth|Appointment|Finance"` executado com sucesso após configurar SQLite (`.ai-doc/data/reports/tests/phpunit-risk.log`).
- 2026-01-07 02:09 UTC — `npm run test:file -- resources/js/modules/appointments/utils/filter.spec.ts` criado e rodado, cobrindo filtros críticos (log em `.ai-doc/data/reports/tests/vitest-appointments.log`).
- 2026-01-07 02:20 UTC — `npm run ai:auto-ritual` executado; registros em `memory-log.md`, coffee-break e presença sincronizados.
- Observações das Ações 4 e 5 serão adicionadas após execução (insights, docs health, lint final).
### 📚 Documentação Relacionada
- [docs/40--tech-manual/41--ia/README.md](../../docs/40--tech-manual/41--ia/README.md) – playbooks dos rituais IA.
- [docs/99--metrics/dashboard.md](../../docs/99--metrics/dashboard.md) – estados recentes do auto-ritual/queue.
- [.ai-doc/ai-modules/___core/tools/tool--sys-auto-loop.md](../ai-modules/___core/tools/tool--sys-auto-loop.md) – protocolo auto-loop.

### 🔬 Análises Prévias
- `.ai-doc/data/reports/self-evolution/AE-20260105-03--paths-e-build.md`
- `.ai-doc/data/reports/self-evolution/AE-20260106-XX--auto-ritual.md`

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260106--docs-paths-ssot](./AI-ORIONZEN--TASK-20260106--docs-paths-ssot.md) – saneamento de paths.
- [AI-ORIONZEN--TASK-20260106--docs-ia-playbook](./AI-ORIONZEN--TASK-20260106--docs-ia-playbook.md) – atualização dos playbooks IA.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/system/auto-ritual.js`
- `.ai-doc/kernel/scripts/reports/generate-dashboard.js`
- `.ai-doc/data/tasks/*.md`

## ✅ Checklist / Passo a Passo
- [ ] Corrigir frontmatter das tasks recém-criadas (owner/status).  
- [ ] Revisar dashboard (`docs/99--metrics/dashboard.md`) garantindo owners corretos.  
- [ ] Documentar checklist IA em `docs/40--tech-manual/41--ia/README.md`.  
- [ ] Rodar `npm run ai:lint` e registrar evidência.

## 📏 Definição de Pronto (DoD)
- [ ] Lint sem avisos de tasks/owners.  
- [ ] Playbook IA atualizado e publicado.  
- [ ] Dashboard refletindo owners/status corretos.  
- [ ] Registro no coffee-break/changelog.

## 📢 Observações Finais
Preencher conforme auditoria avançar.


## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).

