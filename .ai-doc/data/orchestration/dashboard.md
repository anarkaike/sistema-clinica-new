---
title: Painel de Batimentos — Orquestração de Corações
version: 0.2.0
updated_at: 2026-01-06T18:00:46.545Z
---

# 📊 Dashboard — Estado dos Corações

## 1) Resumo Geral
- **Corações ativos:** 1 / 2
- **Watcher / Auto-mode:** 🟡 Pendente (scope: timer 1m)
- **Último heartbeat:** 2026-01-05T23:34:19.048Z
- **Presence atual:** AI-JAY @ auto-ritual (focused)

## 2) Batimentos (Playbooks)
| Heart | Persona ↔ Janela | Status | Cadência | Ritual |
| --- | --- | --- | --- | --- |
| Heart-01 | AI-JAY ↔ winds-1 | 🟢 Ativo | Contínua (sessões interativas) | auto-ritual + auto-mode-service |
| Heart-02 | AI-STRANGE ↔ cursor-1 | 🟡 Preparação | Rituais diários + timers sob demanda | auto-ritual + sessions watcher |

## 3) Janela ↔ Persona
- CLI-DEMO: vazio (idle)
- JANELA-1: AI-INUYASHA (active)
- JANELA-2: AI-STRANGE (active)
- JANELA-3: AI-SIERRA (active)
- JANELA-4: AI-WEDNESDAY (active)
- JANELA-5: vazio (idle)
- JANELA-6: AI-RICK (active)
- winds-1: vazio (idle)

## 4) Alertas & Pendências
- Watcher não está ativo → execute `npm run ai:auto:service`.

## 5) Queue e Persona-manager
**Queue Inbox**
- ✅ Inbox vazia

**Eventos recentes (persona-manager)**
- - Mode: keep
- ## 2026-01-06T13:05:48.213Z
- - Window: JANELA-1
- - Persona: AI-INUYASHA
- - Mode: forced

## 6) Recomendações Automáticas
- `npm run ai:auto:service` (manter watcher ativo)
- `npm run ai:auto-ritual -- --identity AI-JAY --dev "Junio Vitorino" --ide Windsurf` (cadência diária)
- `npm run ai:telemetry` após cada turno para atualizar este painel
