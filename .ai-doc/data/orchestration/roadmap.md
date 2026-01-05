---
title: Roadmap & Critérios de Automação Externa
version: 0.1.0
---

# 🗺️ Roadmap dos Corações (2026Q1)

## Fase 1 — Consolidação Interna (T0)
- ✅ Inventário de personas/janelas/rituais
- ✅ Manifesto v1 + playbooks + telemetria base
- ▶️ Dashboard consolidado (`dashboard.md`) automático via auto-ritual

## Fase 2 — Telemetria Viva (T0 + 1 semana)
1. Automatizar geração do painel (`telemetria.md`) ao final de cada auto-drive
2. Registrar storytelling diário/semanal em `.ai-doc/data/orchestration/journal/`
3. Monitorar auto-mode-service (`ai:auto:service`) para timers >30m

## Fase 3 — Integração Assistida (T0 + 2 semanas)
1. Criar conectores n8n/Cursor Cloud lendo manifesto + painel
2. Sincronizar estados de janela via webhook (quando disponível)
3. Habilitar fallback automatizado (Heart-06) quando alertas críticos > 5min

## Fase 4 — Automação Externa (T0 + 4 semanas)
1. Publicar API ou feed para corações (JSON gerado a partir do manifesto)
2. Orquestrar sessões remotas (Cursor Cloud) usando persona-manager REST
3. Criar cadência automática de storytelling (publicar em docs/blog)

---

# ✅ Checklist de Prontidão por Coração
| Item | Descrição | Responsável | Status |
| --- | --- | --- | --- |
| Manifesto atualizado | Heart aparece na tabela 1.1 com cadências/gatilhos | AI-ORIONZEN | ✅ |
| Playbook publicado | Fluxo específico no diretório da IDE correspondente | AI-ORIONZEN | 🟢 (Heart-01) |
| Telemetria ativa | Dashboard captura pulsos nas últimas 24h | Scheduler | 🟡 |
| Auto-drive estável | `ai:auto` roda sem erro (timer ≥ 10m) | AI-ORIONZEN | 🟠 |
| Storytelling configurado | Registro diário/semanal no journal | Heart owner | 🟡 |
| Ready p/ automação externa | Todos itens acima + API/feed disponível | Core team | ⚪ |

Legenda: ✅ concluído · 🟢 em curso · 🟡 pendente curto prazo · 🟠 precisa fix · ⚪ não iniciado

---

# 📋 Backlog de Ações (prioridade desc)
1. **Fix auto-mode (ESM/CJS)** — garantir `ai:auto` estável antes do service watcher
2. **Automatizar dashboard** — script que lê manifesto + windows e preenche `dashboard.md`
3. **Journal diário** — workflow em `.windsurf/workflows/heart-01-windsurf.md`
4. **API/Feed** — gerar `.json` a partir do manifesto para consumo externo
5. **Webhook locks** — opcional, para notificar quando coração fica silencioso > SLA
