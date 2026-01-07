---
type: task
status: in_progress
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: 868gxmqgt
clickup_url: https://app.clickup.com/t/868gxmqgt
---

# Integração Viva MCP ↔ ClickUp

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Evoluir do sync manual para uma ponte viva MCP/ClickUp: atualizações bidirecionais (checklist, comentários, status, anexos) sem depender de variáveis locais ou passos manuais.

## Contexto
Depois do piloto dos sensores, o script de sync cobre apenas checklist/task `868gxmmgm`. Ainda precisamos: listar tasks, atualizar status, anexar arquivos e publicar comentários diretamente pelo MCP, orquestrando credenciais e cache local (`.ai-doc/data/clickup`).

## 🗺️ Mapa de Contexto
- `.ai-doc/kernel/scripts/analysis/insights-sync-clickup.mjs`
- `.ai-doc/kernel/scripts/quality/clickup-checklist.js`
- `.ai-doc/data/clickup/tasks.json` / `lists.json`
- `.windsurf/workflows/ai-task-execute.md`

## ✅ Deliverables
- [ ] Script/CLI para listar e selecionar tasks via MCP (sem env extra).
- [ ] Helper para anexar relatórios (lint, dashboard, insights) direto no card.
- [ ] Fluxo para atualizar status/comentários via MCP integrado ao `ai:sensors`.
- [ ] Documentação do fluxo no README ClickUp + workflow.

## 🔄 Plano
1. Mapear operações necessárias (listar, comentar, anexar, atualizar status).
2. Criar módulo JS que reutiliza credenciais MCPhook e atualiza cache local.
3. Integrar com `ai:sensors`/checklist para postar automaticamente.
4. Documentar e testar com 2 cards reais.

## 📏 DoD
- Checklist + anexos publicados via MCP sem passos manuais.
- Status de card atualizado diretamente pelo script.
- README/Workflow explicando setup e comandos.
