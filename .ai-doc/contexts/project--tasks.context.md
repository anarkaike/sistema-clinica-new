---
title: Gestão de Tasks e Fluxo Kanban
description: Como navegar entre backlog, WIP e conclusão usando as pastas 55--new, 33--in-dev e 77--done com suporte dos planos ativos.
source_docs:
  - docs/10--tasks/README.md#18-140
  - docs/10--tasks/55--new/README.md#1-26
  - docs/10--tasks/33--in-dev/README.md#1-19
  - docs/00--intro/ai-agents-full-execution-checklist.md#20-50
tags:
  - project
  - governance
  - tasks
  - workflow
tokens_est: 560
last_updated: 2025-12-29 02:10
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: toda vez que um agente for assumir, mover ou concluir uma task e precisar entender o fluxo entre backlog → execução → done.
- Inputs principais: README de tasks (estado atual, instruções para IA), arquivos na pasta 55--new (backlog), 33--in-dev (WIP) e planos ativos em 80--analyses-wip.@docs/10--tasks/README.md#18-64
- Saídas/resultados: task corretamente posicionada, com dono definido, plano/checklist associado e rastros atualizados em identidade e Break Room.

## 📚 Contexto Essencial
O documento `docs/10--tasks/README.md` orienta agentes a verificar primeiro `33--in-dev`: se houver arquivos, eles representam o foco atual; se estiver vazio, devemos consultar o usuário ou promover um item de `55--new`, sempre criando/atualizando task e plano antes de codar.@docs/10--tasks/README.md#18-57

O fluxo oficial possui três estágios mapeados em pastas físicas: `55--new` concentra backlog e instruções para iniciar (mover arquivo, ajustar status, criar todos); `33--in-dev` mantém tarefas em desenvolvimento com limite de WIP baixo; `77--done` recebe o arquivo após validação e atualização do changelog.@docs/10--tasks/55--new/README.md#12-24 @docs/10--tasks/33--in-dev/README.md#3-19

Cada movimento de task deve acompanhar o checklist obrigatório: identidade/handshake atualizado, plano ativo em `80--analyses-wip/`, execução controlada, validação e documentação antes de declarar conclusão.@docs/00--intro/ai-agents-full-execution-checklist.md#20-50

## 🔐 Regras & Convenções
- Nunca iniciar código sem task em `33--in-dev`; se necessário, criar usando o template oficial e prefixar com o codinome do agente (AI-NOME).@docs/10--tasks/README.md#33-92
- Ao assumir tarefa existente, atualizar prefixo/nome do arquivo, registrar no plano ativo e notificar no Break Room para manter rastreabilidade.@docs/10--tasks/README.md#70-110
- Concluir task = checklist completo: todos do plano marcados, nota final no arquivo, movimento para `77--done/` sem prefixo e referência no changelog quando aplicável.@docs/10--tasks/README.md#50-64
- Manter alinhamento com KPIs/roadmap: cada task deve apontar qual objetivo do projeto atende e citar o plano correspondente na abertura.@docs/10--tasks/README.md#18-40

## 🧪 Casos & Exemplos
```text
Cenário: usuário pede correção em teste.
1. Checar 33--in-dev. Se não houver task, abrir uma nova copiando o template e nomeando `AI-ORIONZEN--TASK-YYYYMMDD-fix-test.md`.
2. Registrar plano em docs/80--analyses-wip/ com checklist (reprodução, fix, testes).
3. Mover ou criar arquivo em 33--in-dev, listando subtarefas e contexto.
4. Após conclusão e validação, remover prefixo, mover para 77--done e citar resultados no changelog/Break Room.
```

## 🔗 Referências
- @docs/10--tasks/README.md#18-140 — Protocolo completo de tasks e instruções para IA.
- @docs/10--tasks/55--new/README.md#1-26 — Como preparar tarefas vindas do backlog.
- @docs/10--tasks/33--in-dev/README.md#1-19 — Regras de WIP e objetivo da pasta ativa.
- @docs/00--intro/ai-agents-full-execution-checklist.md#20-50 — Checklist obrigatório antes de considerar a task encerrada.

## ✅ Checklist Rápido
- [ ] Task existente em 33--in-dev com prefixo do agente e objetivos claros?
- [ ] Plano correspondente em 80--analyses-wip atualizado e vinculado à task?
- [ ] Execução registrada (todos/checklist) + validação (tests/logs) completadas?
- [ ] Task movida para 77--done e changelog/Break Room atualizados após o handoff?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

