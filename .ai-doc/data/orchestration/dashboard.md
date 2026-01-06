---
title: Painel de Batimentos — Orquestração de Corações
version: 0.2.0
updated_at: 2026-01-06T21:04:21.189Z
---

# 📊 Dashboard — Estado dos Corações

## 1) Resumo Geral
- **Corações ativos:** 2 / 8
- **Watcher / Auto-mode:** 🟢 Ativo (scope: timer 30m)
- **Último heartbeat:** 2026-01-06T20:29:55.266Z
- **Presence atual:** AI-WEDNESDAY @ auto-ritual (focused)

## 2) Batimentos (Playbooks)
| Heart | Persona ↔ Janela | Status | Cadência | Ritual |
| --- | --- | --- | --- | --- |
| Heart-01 | AI-JAY ↔ winds-1 | 🟢 Ativo | Contínua (sessões interativas) | auto-ritual + auto-mode-service |
| Heart-02 | AI-STRANGE ↔ cursor-1 | ⚫ Indefinido | Diária (janela da tarde) | persona-manager + auto-ritual |
| Heart-02 | AI-STRANGE ↔ cursor-1 | 🟡 Preparação | Rituais diários + timers sob demanda | auto-ritual + sessions watcher |
| Heart-03 | AI-SIERRA ↔ trae-1 | ⚫ Indefinido | Dias úteis (manhã) | persona-manager + auto-ritual + ai:auto:service |
| Heart-04 | AI-WEDNESDAY ↔ cursor-2 | ⚫ Indefinido | Dias úteis (fim de tarde) | persona-manager + auto-ritual (modo stealth) |
| Heart-05 | AI-RICK ↔ cli-demo | 🟢 Ativo | Sob demanda • testes CLI / auto-drive | persona-manager + auto-ritual + auto-mode timers |
| Heart-06 | _livre_ ↔ JANELA-5 (buffer) | ⚫ Indefinido | Sob demanda / contingência | persona-manager + auto-ritual (rota curta) |
| Heart-06 | Disponível (failover) ↔ buffer-1 | ⚫ Indefinido | Standby • ativa apenas em incidentes | persona-manager + auto-ritual rápido |

## 3) Janela ↔ Persona
- CLI-DEMO: vazio (idle)
- JANELA-1: AI-INUYASHA (active)
- JANELA-2: vazio (idle)
- JANELA-3: vazio (idle)
- JANELA-4: vazio (idle)
- JANELA-5: vazio (idle)
- JANELA-6: vazio (idle)
- cursor-1: AI-STRANGE (active)
- cursor-2: vazio (idle)
- trae-1: AI-SIERRA (active)
- winds-1: AI-JAY (active)

## 4) Alertas & Pendências
- Nenhum alerta crítico.

## 5) Queue e Persona-manager
**Queue Inbox**
- ✅ Inbox vazia

**Eventos recentes (persona-manager)**
- - Mode: forced
- ## 2026-01-06T19:04:52.831Z
- - Window: CLI-DEMO
- - Persona: AI-RICK
- - Mode: forced

## 6) Recomendações Automáticas
- `npm run ai:auto:service` (manter watcher ativo)
- `npm run ai:auto-ritual -- --identity AI-JAY --dev "Junio Vitorino" --ide Windsurf` (cadência diária)
- `npm run ai:telemetry` após cada turno para atualizar este painel
