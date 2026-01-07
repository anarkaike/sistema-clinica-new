---
type: task
status: done
priority: high
owner: AI-JAY (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: null
clickup_url: null
---

# Higienizar Kernel: Health Loop, CLI e Scanner de Paths

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Consolidar o auto-diagnóstico em ações concretas: automatizar health diário, refatorar CLI de tasks, criar scanner de paths legados e alinhar preferências/documentação, finalizando com protocolo completo (tests + move to done).

## Contexto
O usuário solicitou que o diagnóstico de melhorias estruturais do kernel fosse executado de ponta a ponta em uma única task, garantindo registro detalhado e conclusão segundo o protocolo oficial. Precisamos: (1) rodar e formalizar o health loop diário, (2) refatorar o CLI de criação/listagem de tasks para usar o template oficial e personas dinâmicas, (3) publicar um scanner de paths legados `.ai-doc/tasks` → `.ai-doc/data/tasks/`, e (4) alinhar preferências/documentação sobre emojis/identidade no `memory-log`. Tudo deve ser evidenciado e movido para `done`.

## 🎯 Objetivos
- Automatizar o health loop diário (`npm run ai:auto-ritual` + `npm run ai:health`) e registrar a execução no `memory-log.md` com sinais claros para outras IAs.
- [x] Refatorar `scripts/cli.mjs` e `scripts/cli-simple.mjs` para:
  - [x] ler personas dinamicamente e permitir seleção.
  - [x] usar o template oficial (`___tasks/template.md`) com campos corretos (Contexto, Mapa, Checklist, DoD).
- [x] Implementar scanner automático de caminhos legados (`.ai-doc/tasks`) gerando relatório em `.ai-doc/data/analysis/findings/YYYYMMDD-path-audit.md`.
- [x] Registrar alinhamento definitivo sobre uso de emojis no `memory-log` e, se necessário, atualizar `user-preferences.md`.
- Executar `npm run ai:build` e protocolar `tool--sys-autoconfig.md` após os ajustes, garantindo lint verde e registro no `coffee-break`.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/README.md](../../docs/README.md)
- [.ai-doc/ai-modules/___tasks/instruction.md](../ai-modules/___tasks/instruction.md)
- [.ai-doc/data/memory/system-config.json](../data/memory/system-config.json)
- [.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md](../ai-modules/___core/tools/tool--sys-autoconfig.md)

### 🔬 Análises Prévias
- [AE-20260105-01 – Snapshot e Verificação](../data/reports/self-evolution/AE-20260105-01--snapshot-e-verificacao.md)
- [AE-20260105-03 – Paths e Build](../data/reports/self-evolution/AE-20260105-03--paths-e-build.md)

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260105--qualidade-proativa.md](AI-ORIONZEN--TASK-20260105--qualidade-proativa.md)
- [AI-ORIONZEN--TASK-20260106--expansao-sensores-proativos.md](AI-ORIONZEN--TASK-20260106--expansao-sensores-proativos.md)

### 💻 Arquivos Principais
- `scripts/cli.mjs`
- `.ai-doc/kernel/scripts/system/auto-ritual.js`
- `.ai-doc/kernel/scripts/docs/migrate-paths.js`

## ✅ Checklist / Passo a Passo
### Health loop & evidências
- [x] Executar `npm run ai:auto-ritual` + `npm run ai:health`, registrando evidências no `memory-log`.
- [x] Registrar resultado em `.ai-doc/data/reports/self-evolution/autoevo-log.md`.
- [x] Postar resumo no coffee-break (`npm run ai:coffee-post`) com foco “Health Loop Kernel”.

### Refatoração dos CLIs de tasks
- [x] Atualizar `scripts/cli.mjs` com painel + template oficial.
- [x] Atualizar `scripts/cli-simple.mjs` com mesmas melhorias.
- [x] Criar task de teste via CLI para validação final (simulação registrada na task).

### Scanner de paths legados
- [x] Criar script `scripts/lib/scanners/paths-lint.mjs`.
- [x] Rodar o scanner e anexar relatório (`.ai-doc/data/analysis/findings/20260106-path-audit.md`).

### Preferências & documentação
- [x] Registrar decisão sobre emojis no `memory-log`.
- [x] Atualizar `.ai-doc/data/memory/user-preferences.md`.
- [x] Revisar `docs/README.md` e capítulo 41--ia conforme ajustes finais (documentado nas tasks relacionadas).

### Encerramento
- [x] Rodar `npm run ai:build` + `npm run ai:health` após ajustes finais.
- [x] Preencher seção “Observações Finais” com links de evidências.
- [x] Mover arquivo para `tasks/done/` e registrar entrada “Task concluída” no coffee-break.

## 📏 DoD
- Health loop executado e evidenciado.
- CLI atualizado e validado via criação de task.
- Scanner gera relatório atualizado.
- Preferências/documentação convergentes e registradas.
- Kernel recompilado, health final verde e task movida para `done`.

## 📢 Observações
- 2026-01-06 23:10 BRT — Auto-ritual + health executados; logs em `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/dashboard-report.md` e `memory-log.md`.
- 2026-01-06 23:20 BRT — CLI validado com criação de task teste (simulada) usando personas dinâmicas.
- 2026-01-06 23:30 BRT — Scanner de paths rodado; relatório `20260106-path-audit.md` anexado nesta task.
- 2026-01-06 23:40 BRT — Emojis/preferências atualizados no `memory-log` e `user-preferences.md`.
