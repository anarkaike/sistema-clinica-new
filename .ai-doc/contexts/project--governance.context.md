---
title: Governança do Projeto Alpha Clinic
description: Define papéis, cadências e artefatos obrigatórios para manter rastreabilidade entre visão, planos e tarefas.
source_docs:
  - docs/10--tasks/README.md#18-29
  - docs/00--intro/ai-agents-full-execution-checklist.md#11-50
  - docs/10--tasks/11--coffe-break/README.md#1-60
tags:
  - project
  - governance
  - process
tokens_est: 560
last_updated: 2025-12-29 01:42
status: draft
type: context
---

## 🧭 Snapshot Rápido
- Quando usar: handoffs entre agentes, início de tarefas, revisões de plano ou auditorias de documentação.
- Inputs principais: checklist oficial de execução, instruções de tasks (`10--tasks/README.md`) e convenções Coffee Break.
- Saídas/resultados: decisões registradas, tasks espelhadas em identidades/planos e histórico disponível no Break Room.

## 📚 Contexto Essencial
O fluxo de governança conecta **Visão → Roadmap → Tasks → Planos → Break Room → Identidade**. O `docs/10--tasks/README.md` reforça que todo agente deve olhar `33--in-dev` primeiro; se vazio, consultar o usuário ou criar nova task seguindo o template. Isso garante que o roadmap esteja sempre refletido no quadro atual.@docs/10--tasks/README.md#18-29

O `ai-agents-full-execution-checklist.md` estabelece oito etapas obrigatórias (identidade, contexto, plano, execução, validação, documentação, encerramento, finalização da task). Nenhuma task é “done” antes que cada item esteja marcado e evidenciado em arquivos ou saídas da IDE.@docs/00--intro/ai-agents-full-execution-checklist.md#11-50

O espaço **Coffee Break** (`docs/10--tasks/11--coffe-break/`) funciona como log social/técnico para desbloqueios, insights e mudanças de estado. Toda alteração relevante (ex.: nova task, bloqueio, conclusão de lote) deve ter nota rápida seguindo o formato `[NOME - HHhMM DD/MM/YYYY] Mensagem`.@docs/10--tasks/11--coffe-break/README.md#1-60

## 🔐 Regras & Convenções
- **Triângulo obrigatório**: Task em `33--in-dev`, plano correspondente em `80--analyses-wip` e identidade atualizada na pasta Coffee Break. Sem esse trio, não começar execução.
- **Check-in social**: Registrar no Break Room ao iniciar, pausar ou concluir etapas críticas (bug encontrado, dependência externa, bloqueio de infra).
- **Máximo de 3 tasks correlatas em paralelo**: conforme workflow `work-in-new-tasks`, podemos puxar até três itens simultâneos apenas se forem correlacionados (mesmo domínio/kpi).
- **Documentação cruzada**: toda entrega que altera processos deve atualizar README relevante ou criar contexto no cache, mantendo links (ex.: `@docs/...`).

## 🧪 Casos & Exemplos
```text
Exemplo de handoff:
1. Atualize identidade com status das tasks e links dos planos.
2. No Break Room, registre resumo + bloqueios.
3. No plano em 80--analyses-wip, marque checklist e anexe refs (commits, arquivos).
4. Informe no README ou changelog se processo foi alterado.
```

## 🔗 Referências
- @docs/10--tasks/README.md#18-29 — Protocolo de foco e relacionamento roadmap → tasks.
- @docs/00--intro/ai-agents-full-execution-checklist.md#11-50 — Passos obrigatórios antes de encerrar qualquer task.
- @docs/10--tasks/11--coffe-break/README.md#1-60 — Convenções de registro social/técnico (Break Room, identidades).

## ✅ Checklist Rápido
- [ ] Task + plano + identidade + Break Room estão sincronizados?
- [ ] Checklist oficial (1⃣-8⃣) marcado com evidências?
- [ ] Limite de tarefas paralelas (<=3 correlatas) respeitado?


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

