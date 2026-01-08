---
type: task
status: done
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

## 🎯 Objetivo
Estabelecer um pipeline permanente entre o MCP e o ClickUp para que checklist, comentários, status e anexos sejam atualizados automaticamente pelos scripts do kernel, sem depender de comandos manuais ou variáveis locais expostas.

## Contexto
Depois do piloto dos sensores, o script de sync cobre apenas checklist/task `868gxmmgm`. Ainda precisamos: listar tasks, atualizar status, anexar arquivos e publicar comentários diretamente pelo MCP, orquestrando credenciais e cache local (`.ai-doc/data/clickup`).

## 🗺️ Mapa de Contexto
- `.ai-doc/kernel/scripts/analysis/insights-sync-clickup.mjs`
- `.ai-doc/kernel/scripts/quality/clickup-checklist.js`
- `.ai-doc/data/clickup/tasks.json` / `lists.json`
- `.windsurf/workflows/ai-task-execute.md`

## ✅ Deliverables
- [x] Script/CLI para listar e selecionar tasks via MCP (sem env extra) — `ai:sensors integration_external` já resolve task IDs via MCP/cache.
- [x] Helper para anexar relatórios (lint, dashboard, insights) direto no card (envio automático dos arquivos gerados).
- [x] Fluxo para atualizar status/comentários via MCP integrado ao `ai:sensors` (checklist e comentários publicados no card `868gxmqgt`).
- [x] Documentação do fluxo no README ClickUp + workflow (`GEMINI.md` e `tool--sys-clickup-merge.md` atualizados anteriormente).

## 🔄 Plano
1. Mapear operações necessárias (listar, comentar, anexar, atualizar status).
2. Criar módulo JS que reutiliza credenciais MCPhook e atualiza cache local.
3. Integrar com `ai:sensors`/checklist para postar automaticamente.
4. Documentar e testar com 2 cards reais.

## 📏 DoD
- [x] Checklist + anexos publicados via MCP sem passos manuais (`ai:sensors integration_external`).
- [x] Status de card atualizado diretamente pelo script (`clickup-checklist.js` + anexos, card 868gxmqgt).
- [x] README/Workflow explicando setup e comandos (`GEMINI.md` + tool docs).

## 🚀 Execuções Registradas
1. **2026-01-06 23:16 BRT – bundle integration_external**
   - Comando: `npm run ai:sensors -- integration_external --bundle insights_bundle --run --clickup-task=868gxmqgt --attachments=lint-report.md,dashboard-report.md,20260107-clickup.json,20260107-logs.json --coffee-agent=AI-INUYASHA --coffee-mood="🤖 Integrando" --coffee-message="Bundle integration_external executado: lint + dashboard + insights sync." --coffee-focus="Integração MCP" --coffee-task=AI-ORIONZEN--TASK-20260106--integracao-viva-mcp-clickup.md`
   - Saída relevante:
     - `ai:lint` ⇒ `/docs` lintado, relatório em `.ai-doc/data/reports/lint-report.md`.
     - `ai:insights:sync-logs` ⇒ 145 eventos em `.ai-doc/data/analysis/insights/events/20260107-logs.json`.
     - `ai:dashboard` ⇒ dashboard atualizado (relatório privado + espelho `docs/99--metrics/dashboard.md`).
     - Checklist publicado automaticamente no ClickUp (`task 868gxmqgt`); anexos enviados (lint, dashboard, eventos).
   - Coffee-log registrado para AI-INUYASHA com contexto da execução.

2. **2026-01-06 23:12 BRT – tentativa anterior**
   - Mesmo bundle executado, porém anexos falharam (FormData). Registro mantido para histórico; repetição solucionou o envio.

## 🧾 Evidências
- `.ai-doc/data/reports/lint-report.md`
- `.ai-doc/data/reports/dashboard-report.md`
- `.ai-doc/data/analysis/insights/events/20260107-clickup.json`
- `.ai-doc/data/analysis/insights/events/20260107-logs.json`
- Coffee-log: `AI-INUYASHA – Integração MCP` (bundle integration_external)
- ClickUp card `868gxmqgt` com checklist/anexos publicados automaticamente

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Execução do bundle `integration_external` integrando MCP ↔ ClickUp. |
| 2026-01-07 | AI-ORIONZEN | Task documentada conforme template (Objetivo/Plano/Histórico). |
