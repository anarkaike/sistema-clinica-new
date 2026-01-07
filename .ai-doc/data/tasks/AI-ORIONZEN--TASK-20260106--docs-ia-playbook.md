---
type: task
status: in_progress
priority: medium
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: null
clickup_url: null
---

# Atualizar capítulo 41--ia com fluxos automatizados (2026-01)

> **Reaberta em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: incorporar no capítulo `docs/40--tech-manual/41--ia/README.md` os novos playbooks automáticos (sensores com checklist ClickUp, coffee-post parametrizado, helper `ai:clickup:list`) e alinhar o SSoT com as últimas automações.

## 🎯 Objetivos
1. Documentar o fluxo de sensores automatizados (`ai:sensors -- ... --clickup-task --attachments --coffee-*`).
2. Referenciar o helper `ai:clickup:list` e os scripts MCP associados.
3. Atualizar o mapa de evidências (lint, dashboard, insights) com paths e anexos reais.
4. Garantir que o capítulo cita as tasks/epics atuais (integração viva, orquestração de corações).

## ✅ Deliverables
- [ ] Seção “Sensores & Checklist Automático” descrevendo parâmetros e exemplo completo.
- [ ] Tabela CLI atualizada com `ai:clickup:list` e flags relevantes.
- [ ] Mapa de telemetria apontando últimos relatórios (lint/dashboard/insights de 2026-01-07).
- [ ] Lint (`npm run ai:lint`) sem avisos referentes ao capítulo.

## 🛠 Plano
1. Revisar `docs/40--tech-manual/41--ia/README.md` e inserir os novos playbooks.
2. Checar seções existentes (rituais, telemetria) para evitar duplicidade.
3. Rodar lint de docs e anexar evidências à task/ClickUp quando aplicável.

## 📏 DoD
- Conteúdo publicado em `docs/40--tech-manual/41--ia/README.md`.
- Lint verde para o capítulo.
- Referências atualizadas para tasks/relatórios mais recentes.
- Checklist registrado no ClickUp (quando aplicável).

## 📜 Histórico
| Data | Autor | Descrição |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Task reaberta para incluir novos playbooks automáticos. |
