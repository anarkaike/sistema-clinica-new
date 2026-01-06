---
type: task
status: in_progress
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
- [ ] `sensors-matrix.json` com campos extras (`scopes`, `bundles`, `autoTriggers`).
- [ ] `ai:sensors` suportando flags `--run`, `--from-git`, `--bundle=<nome>`, registrando execuções em `last-sensors.json`.
- [ ] Workflow e templates atualizados para exibir checklist automática nas respostas.
- [ ] Script/automation para marcar checklist no ClickUp (via MCP) com sensores obrigatórios.
- [ ] Sensor adicional para logs/insights e integração no piloto.
- [ ] Relatórios (lint/dashboard) + coffee-post documentando o piloto completo.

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
- [ ] Todos os sensores definidos e registrados.
- [ ] Script `ai:sensors` capaz de sugerir/rodar automaticamente.
- [ ] Workflow/resposta/ClickUp sincronizados.
- [ ] Evidências publicadas e comentadas no ClickUp.
- [ ] Task arquivada em `done/`.

## 📜 Histórico
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Task criada para expansão proativa dos sensores. |
