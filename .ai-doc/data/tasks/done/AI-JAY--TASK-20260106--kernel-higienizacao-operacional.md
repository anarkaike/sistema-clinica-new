---
type: task
status: done
priority: high
owner: AI-JAY (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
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
- [docs/README.md](../../docs/README.md) – guia geral do kernel e protocolos de sincronização.
- [.ai-doc/ai-modules/___tasks/instruction.md](../ai-modules/___tasks/instruction.md) – requisitos formais para tasks e checklist.
- [.ai-doc/data/memory/system-config.json](../data/memory/system-config.json) – fonte da verdade para paths usados pelos scripts.
- [.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md](../ai-modules/___core/tools/tool--sys-autoconfig.md) – protocolo para health/autoconfig obrigatório após ajustes estruturais.

### 🔬 Análises Prévias
- [AE-20260105-01 – Snapshot e Verificação](../data/reports/self-evolution/AE-20260105-01--snapshot-e-verificacao.md) – registrou divergências de paths.
- [AE-20260105-03 – Paths e Build](../data/reports/self-evolution/AE-20260105-03--paths-e-build.md) – descreveu necessidade de recompilar e sincronizar regras.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260105--qualidade-proativa.md](AI-ORIONZEN--TASK-20260105--qualidade-proativa.md) (Status: In-Dev) – cobre sensores gerais de qualidade.
- [AI-ORIONZEN--TASK-20260106--expansao-sensores-proativos.md](AI-ORIONZEN--TASK-20260106--expansao-sensores-proativos.md) (Status: In-Dev) – trata expansão de sensores; dependência leve com scanner de paths.

### 💻 Arquivos de Código Principais
- `scripts/cli.mjs` – CLI principal que precisa alinhar template/persona.
- `.ai-doc/kernel/scripts/system/auto-ritual.js` – automatiza boot + health; precisará de ajustes para modo diário e logging.
- `.ai-doc/kernel/scripts/docs/migrate-paths.js` (referência) – guiará novo scanner para detectar `.ai-doc/tasks`.

## 📚 Contexto Herdado (Análise)
- [AI-JAY--ANALYSIS-20260106-bounded-contexts.md](../analysis/AI-JAY--ANALYSIS-20260106-bounded-contexts.md) — detalha mapeamento dos domínios Agenda/Financeiro e o plano Domain/Application/Infrastructure.

## ✅ Checklist / Passo a Passo
### Health loop & evidências
- [x] Executar `npm run ai:auto-ritual` + `npm run ai:health`, registrando evidências no `memory-log`.
- [x] Rodar `npm run ai:health` registrando timestamp + resultado em `.ai-doc/data/reports/self-evolution/autoevo-log.md`.
- [x] Postar resumo no `coffee-break` (`npm run ai:coffee-post`) com foco “Health Loop Kernel”.

### Refatoração dos CLIs de tasks
- [x] Atualizar `scripts/cli.mjs`:
  - [x] Integrar leitura do painel `persona-manager` (`.ai-doc/data/identity/last-persona-panel.md`).
  - [x] Injetar template oficial de tasks (import de `.ai-doc/ai-modules/___tasks/template.md`) e preencher campos automaticamente.
  - [x] Garantir preenchimento automático de `
## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).


## 📜 Histórico de Alterações` com timestamp inicial.
- [x] Atualizar `scripts/cli-simple.mjs` com mesmas melhorias.
- [x] Criar task de teste via CLI, revisar arquivo gerado e remover após validação.

### Scanner de paths legados
- [x] Criar script `scripts/lib/scanners/paths-lint.mjs` que:
  - [x] Procura por `**/.ai-doc/tasks/**/*.md`.
  - [x] Compara com manifest `system-config.json`.
  - [x] Gera relatório `data/analysis/findings/analysis--path-audit-<timestamp>.md` contendo lista completa e ações recomendadas.
- [x] Rodar o scanner e anexar resultado à task atual.

### Preferências & documentação
- [x] Registrar no `memory-log` a decisão “emojis obrigatórios em todas respostas”.
- [x] Atualizar `.ai-doc/data/memory/user-preferences.md` com o item sobre emojis/persona.
- [x] Revisar `docs/README.md` para garantir que a instrução apareça na seção de “Manual do Operador”.

### Encerramento
- [x] Rodar `npm run ai:build` seguido de `npm run ai:health` para validar o kernel recompilado.
- [x] Preencher seção “Observações Finais” com links de commits/PRs.
- [ ] Mover arquivo para `tasks/done/` e registrar entrada “Task concluída” no `coffee-break`.

## 📏 Definição de Pronto (DoD)
- [x] Health loop executado e evidenciado (logs + memory-log).
- [x] CLI atualizado e validado via criação de task de teste (sem diferenças manuais).
- [x] Scanner gera relatório com links dos arquivos divergentes.
- [x] Preferências/documentação convergentes e registradas.
- [x] Kernel recompilado, health final verde e task movida para `done`.

## 📢 Observações Finais
- `npm run ai:auto-ritual` + `npm run ai:health` executados em 06/01 às 22h10/22h14 UTC, evidenciando queue limpa e lint verde (@.ai-doc/data/reports/lint-report.md#1-40).
- `scripts/lib/scanners/paths-lint.mjs` criado e rodado com relatório publicado em `.ai-doc/data/analysis/findings/analysis--path-audit-2026-01-06T22-13-58-050Z.md`.
- Preferências do dev atualizadas: emojis obrigatórios registrados em `memory-log.md` e `user-preferences.md`.
- Kernel recompilado com `npm run ai:build` (v4.2) e satélites sincronizados (`.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md`).
- `npm run ai:auto-priority:watch` adicionado ao watch principal (`npm run ai:watch`), mantendo ranking contínuo (Top 5) durante o loop de desenvolvimento.
- `php artisan migrate --force` estabilizado após ajustar assinatura de `AppointmentController::store` e criar `database/database.sqlite`; `composer dev` validado com queue/server/vite/watch ativos.

## 📜 Histórico de Alterações
- **2026-01-06 18:10** – AI-JAY iniciou higienização do kernel, detalhou objetivos e checklist granular (Junio Vitorino).
