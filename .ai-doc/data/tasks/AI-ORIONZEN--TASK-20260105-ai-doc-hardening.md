---
type: docops
status: in_progress
owner: AI-OrionZen
description: Completing the .ai-doc readiness checklist (links, widgets, guides, dashboards, playbook, build).
start_date: 2026-01-05
priority: high
links:
  - .ai-doc/data/reports/docs-health.md
  - .ai-doc/ai-instructions.md
  - .ai-doc/ai-modules/___responses/templates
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

## 🧹 Sanitização & Pré-clone (2026-01-05)
> Resultado do inventário manual — usar como checklist antes de gerar uma “mudinha” da `.ai-doc`.

### `.ai-doc/data/tasks/`
- **Preservar**: `README.md`, convenções e quaisquer templates auxiliares.
- **Limpar**: arquivos `AI-*/DEV-*/AE-*` concluídos (mover para `tasks/done/` ou remover) e relatórios temporários.
- **Regenerar pós-clone**:
  1. `npm run ai:list-ids` → confirmar personas disponíveis.
  2. Criar primeira task ativa usando `docs/doc-templates/03-task-feature.md`.

### `.ai-doc/data/analysis/`
- **Preservar**: `README.md`, `active-state.json`, diretório `insights/` apenas se for documentação evergreen.
- **Limpar**: `findings/` e análises específicas da sprint; remover `insights/` que não sejam guias.
- **Regenerar pós-clone**: criar plano inicial em `analysis/` antes de codar (ex.: `feature-bootstrap-plan.md`).

### `.ai-doc/data/live-state/`
- **Preservar**: somente estrutura (`presence.json`, pasta `windows/`).
- **Limpar**: valores antigos de `presence.json` e `windows/*.json`.
- **Regenerar pós-clone**:
  1. `npm run ai:assign -- --window <WINDOW_ID>`
  2. Atualizar greeting conforme protocolo (painel de personas + dev).

### `.ai-doc/data/reports/`
- **Preservar**: `README.md`, templates (dashboard, lint), arquivos de referência (`docs-health.*`, `project-context-summary.txt`).
- **Limpar**: relatórios datados (`dashboard-report.md`, `lint-report.md`, `tasks-movement*.md`, `ai-doc-snapshot-*`) e diretórios `findings/` / `self-evolution/` específicos da sprint.
- **Regenerar pós-clone**:
  1. `npm run ai:lint` para recriar `lint-report.md`.
  2. `npm run ai:dashboard` (quando aplicável).
  3. Executar o playbook de autoevolução para registrar o novo estado.

### Pós-sanitização obrigatória
1. `node .ai-doc/kernel/build.cjs`
2. `npm run ai:health`
3. Atualizar task ativa + autoevo-log com os resultados.

## DoD
- [ ] `docs-health` zerado (sem links inválidos/READMEs pendentes).
- [ ] Novos artefatos entregues (widget, guia, menu, checklists) com referências reais do projeto.
- [ ] Dashboard DocOps e playbook publicados em `.ai-doc/data/...` e espelhados em `/docs` quando aplicável.
- [ ] Scripts/queue revisados e READMEs correspondentes atualizados.
- [ ] `ai:health` e `ai:build` executados, regras sincronizadas, registro no autoevo-log/changelog.
