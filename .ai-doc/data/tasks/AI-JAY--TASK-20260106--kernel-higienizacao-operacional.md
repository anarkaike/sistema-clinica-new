---
type: task
status: in_progress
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
- `scripts/cli-simple.mjs` – versão simplificada do CLI com mesma inconsistência.
- `.ai-doc/kernel/scripts/system/auto-ritual.js` – automatiza boot + health; precisará de ajustes para modo diário e logging.
- `.ai-doc/kernel/scripts/docs/migrate-paths.js` (referência) – guiará novo scanner para detectar `.ai-doc/tasks`.

## 📚 Contexto Herdado (Análise)
*(sem análise prévia além dos relatórios AE citados)*

## ✅ Checklist / Passo a Passo
- [ ] Rodar `npm run ai:auto-ritual` + `npm run ai:health`, registrando evidências no `memory-log`.
- [ ] Refatorar `scripts/cli.mjs` e `scripts/cli-simple.mjs` para:
  - [ ] ler personas dinamicamente e permitir seleção.
  - [ ] usar o template oficial (`___tasks/template.md`) com campos corretos (Contexto, Mapa, Checklist, DoD).
- [ ] Implementar scanner automático de caminhos legados (`.ai-doc/tasks`) gerando relatório em `.ai-doc/data/analysis/findings/YYYYMMDD-path-audit.md`.
- [ ] Registrar alinhamento definitivo sobre uso de emojis no `memory-log` e, se necessário, atualizar `user-preferences.md`.
- [ ] Executar `npm run ai:build` + `npm run ai:health` pós-alterações.
- [ ] Atualizar task checklist, identidade (AI-JAY) e mover arquivo para `tasks/done/`.

## 📏 Definição de Pronto (DoD)
- [ ] Health loop executado e evidenciado (logs + memory-log).
- [ ] CLI atualizado e validado via criação de task de teste (sem diferenças manuais).
- [ ] Scanner gera relatório com links dos arquivos divergentes.
- [ ] Preferências/documentação convergentes e registradas.
- [ ] Kernel recompilado, health final verde e task movida para `done`.

## 📢 Observações Finais
- Garantir que a task de teste criada via novo CLI seja removida após validação para não poluir backlog.
- Registrar os comandos executados e resultados relevantes nos arquivos de log para rastreabilidade.
