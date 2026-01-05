---
type: docops
status: in_progress
owner: AI-OrionZen
description: >-
  Completing the .ai-doc readiness checklist (links, widgets, guides,
  dashboards, playbook, build).
start_date: 2026-01-05T00:00:00.000Z
priority: high
links:
  - .ai-doc/data/reports/docs-health.md
  - .ai-doc/ai-instructions.md
  - .ai-doc/ai-modules/___responses/templates
clickup_id: 868gxmqgh
---

## Contexto
O usuário pediu para levar o kernel `.ai-doc` até o estado “start pronto”, cobrindo todo o checklist pendente: consertar referências, criar novos artefatos (widget de autoconsciência, guia de estilo, menu dinâmico, checklists IA-friendly), expandir monitoramentos (dashboard DocOps, playbook de autogeração, automação da queue/READMEs) e finalizar com `ai:build` + sincronização das IDEs.

## Mapa de Contexto
- `docs-health` lista links quebrados/READMEs faltantes → precisam ser normalizados antes das novas camadas.
- Instruções recentes exigem widget/autoconsciência, guia de estilo com exemplos, menu via scanner, checklists amigáveis para IA.
- Relatórios e automações (dashboard DocOps, playbook, queue) devem refletir paths reais em `.ai-doc/data/...`.
- Após mudanças em módulos/templates é obrigatório rodar `node .ai-doc/kernel/build.cjs` e sincronizar regras nas IDEs.

## Passo a Passo
- [ ] **Diagnóstico**: revisar `docs-health`, `system-config` e queue para confirmar pendências atuais.
- [ ] **Links & READMEs**: ajustar todos os caminhos para `.ai-doc/data/...`, preencher READMEs referenciados.
- [ ] **Widget Auto-Consciousness**: documentar/compor o widget dentro de `/docs` (ou `.ai-doc/manual`) com instruções e dados reais.
- [ ] **Guia de Estilo**: criar guia com ≥3 exemplos reais (componentes/trechos do repo) e tokens oficiais.
- [ ] **Menu via Scanner**: prototipar menu automático (script + doc) listando seções relevantes do `/docs`.
- [ ] **Checklists IA-Friendly**: incorporar checklists nos templates/READMEs principais para orientar agentes.
- [ ] **Dashboard DocOps**: atualizar/expandir relatório em `.ai-doc/data/reports/` com métricas de documentação.
- [ ] **Playbook de Autogeração**: escrever passo a passo para regenerar docs, incluindo inputs/outputs e scripts.
- [ ] **Queue & READMEs Automation**: garantir scripts (`process-next`, `list`) e READMEs sincronizados, além de gerar faltantes.
- [ ] **Build & Sync**: rodar `npm run ai:health`, `node .ai-doc/kernel/build.cjs`, atualizar regras (Cursor/Windsurf/Trae/Copilot) e registrar no changelog/autoevo log.

## DoD
- [ ] `docs-health` zerado (sem links inválidos/READMEs pendentes).
- [ ] Novos artefatos entregues (widget, guia, menu, checklists) com referências reais do projeto.
- [ ] Dashboard DocOps e playbook publicados em `.ai-doc/data/...` e espelhados em `/docs` quando aplicável.
- [ ] Scripts/queue revisados e READMEs correspondentes atualizados.
- [ ] `ai:health` e `ai:build` executados, regras sincronizadas, registro no autoevo-log/changelog.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-OrionZen | Adiciona seção de histórico conforme lint DocOps. |
