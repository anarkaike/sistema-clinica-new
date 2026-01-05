---
title: Painel de Batimentos — Orquestração de Corações
version: 0.1.0
generated_from:
  - .ai-doc/data/orchestration/manifesto.md
  - .ai-doc/data/identity/last-persona-panel.md
  - .ai-doc/data/live-state/windows
  - .ai-doc/data/identity/manager-log.md
updated_at: 2026-01-05T22:50:00.000Z
---

# 📊 Dashboard — Estado dos Corações

> _SSoT_: este painel centraliza leituras dos arquivos de telemetria listados no manifesto. Atualize-o após rodar `ai:auto-ritual` ou sempre que um heart for ativado/desativado.

## 1) Resumo Geral
- **Corações ativos:** 1 / 5
- **Corações em preparação:** 2
- **Corações suspensos/manutenção:** 1
- **Corações livres (failover):** 1
- **Auto-drive:** ❌ Inativo (último scope: `timer 5m`, erro por `require` em ES module)
- **Alertas críticos:** 1 (CLI auto-drive)

## 2) Batimentos Recentes
| Heart | Persona ↔ Janela | Último pulso | Status | Próxima cadência | Observações |
| --- | --- | --- | --- | --- | --- |
| Heart-01 · Neon Pulse | AI-JAY ↔ winds-1 | 2026-01-05 22:30 BRT | 🟢 OK | 2026-01-06 08:00 BRT | Queue dentro do limite |
| Heart-02 · Upside Down | AI-STRANGE ↔ cursor-1 | 2026-01-04 19:00 BRT | 🟡 Aguardando retorno | 2026-01-05 17:00 BRT | Necessário validar locks antes de retomar |
| Heart-03 · Sierra Heist | AI-SIERRA ↔ trae-1 | 2026-01-03 10:00 BRT | 🟡 Em preparação | 2026-01-06 09:00 BRT | Reativar auto-drive com timer diário |
| Heart-04 · Wednesday Echo | AI-WEDNESDAY ↔ cursor-2 | 2026-01-02 18:30 BRT | ⚪ Repouso controlado | 2026-01-06 18:00 BRT | Somente se demandado |
| Heart-05 · Rick Portal | AI-RICK ↔ CLI-DEMO | 2026-01-05 21:40 BRT | 🔴 Suspenso | TBD | Falha `require` em auto-mode (Node 22 + type=module) |
| Heart-06 · Backfill | _Livre_ ↔ JANELA-6 | — | ⚫ Indisponível | — | Aguardando nova persona ou failover |

## 3) Alertas & Pendências
1. **CLI auto-drive** — `npm run ai:auto -- --scope="timer 5m"` falhou (Node 22 + ESM). Corrigir script (`auto-mode-v2.cjs` ou usar `createRequire`).  
2. **Heart-02/03** — executar `persona-manager` e rodar `ai:auto-ritual` para registrar novo pulso nas próximas 24h.  
3. **Dashboard refresh** — automatizar atualização via script quando `ai:auto` terminar cada ciclo.

## 4) Métricas de Telemetria
- **Pulsos nas últimas 24h:** 1 (Heart-01)  
- **Pulsos nos últimos 7 dias:** 6  
- **Tempo médio de liberação de persona:** < 2 min (últimos 3 registros no `manager-log`)  
- **Queue backlog atual:** 0 itens  
- **Self-audit:** última execução 2026-01-05 18:00 BRT (sem alertas)  
- **Scheduler:** ativo, rodou às 22:15 BRT

## 5) Próximas Ações Automatizadas
- Rodar `ai:auto -- --scope="timer 30m"` após corrigir o script ESM/CJS.  
- Adicionar coleta automática deste dashboard ao workflow `/ai-auto-loop`.  
- Registrar storytelling diário usando template em `.ai-doc/ai-modules/___templates`.
