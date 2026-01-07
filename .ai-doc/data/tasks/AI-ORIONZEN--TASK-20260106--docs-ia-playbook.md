---
type: task
status: in_progress
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Preencher capítulo 41--ia com playbooks reais

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Substituir o placeholder de `docs/40--tech-manual/41--ia/README.md` por conteúdo concreto do kernel (auto-ritual, sensores, pipelines IA) e relacionar com scripts `.ai-doc`.

## Contexto
O capítulo 41--ia descreve apenas intenções (“placeholder”), enquanto o kernel já possui fluxos detalhados (auto-ritual, auto-loop, memory-log). Isso desorienta novos devs e impede que o módulo seja usado como referência. Precisamos consolidar os rituais reais, comandos (`npm run ai:auto-ritual`, `ai:auto`), sensores (queue, dashboard, lint, presence), integrações MCP e diretrizes de segurança.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/40--tech-manual/41--ia/README.md](../../docs/40--tech-manual/41--ia/README.md) – arquivo a ser atualizado.
- [.ai-doc/ai-modules/___analysis/instruction.md](../../.ai-doc/ai-modules/___analysis/instruction.md) – descreve scanners e integrações.
- [.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md](../../.ai-doc/ai-modules/___core/tools/tool--sys-autoconfig.md) – cita auto-ritual e sincronização.
- [`package.json`](../../package.json) – scripts `ai:auto`, `ai:auto-ritual`, `ai:health`.

### 🔬 Análises Prévias
- Plano AI-OrionZen e auditorias de 2026-01-04 que expuseram lacuna na doc pública.

### 📋 Tasks Relacionadas
- [AI-ORIONZEN--TASK-20260106--docs-generator-hardening](./AI-ORIONZEN--TASK-20260106--docs-generator-hardening.md) – garante publicação consistente após atualizar o capítulo.

### 💻 Arquivos de Código Principais
- `docs/40--tech-manual/41--ia/README.md`
- `.ai-doc/kernel/scripts/system/auto-ritual.js`
- `.ai-doc/kernel/scripts/system/auto-loop.js`
- `.windsurf/workflows/ai-auto-loop.md`, `.ai-doc/ai-modules/___core/tools/tool--sys-auto-loop.md`

## 📚 Contexto Herdado (Análise)
Sem análise dedicada.

## ✅ Checklist / Passo a Passo
- [ ] Mapear rituais obrigatórios (auto-ritual, auto-loop, scheduler) e descrever fluxo completo na doc.
- [ ] Referenciar comandos CLI e parâmetros (identity/dev flags, modos skip).
- [ ] Adicionar seção de telemetria (onde ficam dashboards, lint, memory-log).
- [ ] Citar integrações MCP (Laravel Boost, ClickUp) e quando usar.
- [ ] Incluir links para tasks/análises relevantes no Mapa de Contexto.
- [ ] Rodar lint de docs para validar formatação.

## 📏 Definição de Pronto (DoD)
- [ ] Capítulo 41--ia com conteúdo atualizado (visão geral, fluxos, checklist operacional).
- [ ] Todos os comandos citados funcionam e apontam para scripts reais.
- [ ] Doc menciona onde ficam as evidências (docs/99--metrics, .ai-doc/data/...).
- [ ] Lint aprovado e link registrado no dashboard/coffee break.

## 📢 Observações Finais
Opcional: criar subcapítulos para pipelines futuros (train/deploy IA) e deixar estrutura pronta.


## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).

