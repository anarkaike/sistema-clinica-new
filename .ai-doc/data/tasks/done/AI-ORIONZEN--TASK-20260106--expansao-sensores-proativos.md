---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: null
clickup_id: null
clickup_url: null
---

# Expandir Sensores Proativos de Qualidade

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Evoluir a matriz de sensores para oferecer detecção automática por tipo de entrega, integração com ClickUp e geração de bundles executáveis, garantindo rastreabilidade completa sem interação manual.

## 🎯 Objetivos
1. **Matriz enriquecida**: adicionar metadados (módulos, triggers, bundles) em `sensors-matrix.json`.
2. **Sugestões inteligentes**: script `ai:sensors` deve inferir sensores via git diff/presets e registrar histórico.
3. **Integrações**: atualizar workflow/respostas, criar checklist no ClickUp e anexar logs automáticos.
4. **Observabilidade**: incluir sensores de insights/logs e publicar dashboards atualizados ao final.

## 🗺️ Contexto
- Matriz atual cobre apenas “obrigatório/recomendado” por tipo.
- `ai:sensors` lista comandos, mas não executa bundles nem infere componentes alterados.
- Não há checklist sincronizada com ClickUp, dificultando auditoria.

## 📚 Referências
- `.ai-doc/data/quality/sensors-matrix.json`
- `.ai-doc/kernel/scripts/quality/run-sensors.js`
- `.windsurf/workflows/ai-task-execute.md`
- `.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md`
- `.ai-doc/data/clickup/tasks.json`

## ✅ Deliverables
- [x] `sensors-matrix.json` enriquecido (`scopes`, `bundles`, `autoTriggers`, `telemetry`) — versão `schema_version 2.1.0` atualizada em `2026-01-06T20:45:00Z`.
- [x] `ai:sensors` aceita `--run`, `--bundle`, `--from-git`, `--clickup-task`, `--attachments`, `--coffee-*` e registra execuções em `.ai-doc/data/quality/last-sensors.json`.
- [x] Workflow/README atualizados com seção “Sensores Automatizados + Checklist ClickUp” (ver `docs/40--tech-manual/41--ia/README.md`).
- [x] Automação ClickUp ativa via `publish-clickup-checklist.mjs` + `clickup-client.mjs` (axios/form-data); checklist publicado e anexos enviados para task `868gxmqgt`.
- [x] Sensor/log extra: `ai:insights:sync-logs` integrado ao bundle `insights_bundle` (arquivos `.ai-doc/data/analysis/insights/events/20260107-logs.json`).
- [x] Relatórios anexados (`lint-report.md`, `dashboard-report.md`) + coffee-post parametrizado no comando de sensores.

## 🔄 Plano de Execução
1. **Design & documentação**
   - Mapear escopos principais (frontend, backend, e2e, insights, docs).
   - Definir bundles e triggers automáticos.
   - Atualizar task/planos com diagramas/texto.
2. **Implementação**
   - Expandir JSON + script `ai:sensors`.
   - Criar helper para `git diff` → sensores.
   - Gerar checklist ClickUp via MCP (`mcp2_clickup_*`).
   - Atualizar workflow/templates.
3. **Piloto**
   - Executar `ai:sensors --bundle release_bundle --run`.
   - Rodar sensores e salvar evidências.
   - Coffee-post automático com status final.
4. **Encerramento**
   - Atualizar task + ClickUp com logs.
   - Mover para `tasks/done/` após conferência do solicitante.

## 📏 Definição de Pronto (DoD)
- [x] Sensores documentados/registrados em `sensors-matrix.json` e `last-sensors.json`.
- [x] CLI `ai:sensors` executando bundles automaticamente com logging + coffee-post + registro.
- [x] Workflow/docs atualizados e checklist ClickUp automático operacional.
- [x] Evidências publicadas: `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/dashboard-report.md`, `.ai-doc/data/analysis/insights/events/20260107-logs.json`, comentário + anexos no ClickUp `868gxmqgt`.
- [x] Task pronta para mover para `done/` após este registro.

## 📢 Observações Finais
- 2026-01-07 00:55 BRT — `npm run ai:sensors -- integration_external --bundle insights_bundle --run ...` executado com `--clickup-task=868gxmqgt` (ver comando na doc 41--ia). Checklist publicado e anexos enviados após ajuste no `clickup-client.mjs`.
- Logs relevantes: `.ai-doc/data/quality/last-sensors.json`, `.ai-doc/data/analysis/insights/events/20260107-logs.json`, `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/dashboard-report.md`.
- Coffee-post automático apontando para “Integração MCP” registrado via `ai:coffee-post`.
- Próximo incremento (fora desta task): adicionar presets específicos por módulo (ex.: `sensors_bundle_finance`) se necessário.

## 📜 Histórico
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Task criada para expansão proativa dos sensores. |
| 2026-01-07 | AI-ORIONZEN | Bundle integration_external executado, checklist/attachments no ClickUp e docs atualizadas. |
