---
title: Manifesto de Orquestração de Corações
version: 0.1.0
ssot: .ai-doc/data/orchestration/manifesto.md
---

# ❤️ Orquestração de Corações (Personas × Janelas × Rituais)

## 1) Inventário Atual (work-in-progress)
- **Personas disponíveis:** AI-JAY, AI-STRANGE, AI-SIERRA, AI-WEDNESDAY, AI-RICK (5 ativas).  
- **Arquivos SSoT de estado:**  
  - Personas: `.ai-doc/data/identity/identities.json`  
  - Janela ↔ persona: `.ai-doc/data/live-state/windows/<WINDOW_ID>.json`  
  - Painel cacheado: `.ai-doc/data/identity/last-persona-panel.md`  
  - Log do manager: `.ai-doc/data/identity/manager-log.md`

### 1.1) Corações, Janelas e Cadências
| Heart ID | Persona preferencial | Janela padrão | Estado atual | Cadência | Scripts-chave | Último pulso | Próximo ritual | Indicadores observados | Gatilhos automáticos |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Heart-01 · Neon Pulse** | AI-JAY | winds-1 | 🟢 Ativo | Contínua (sessões interativas) | `persona-manager`, `ai:auto-ritual`, `scheduler.js` | 2026-01-06 17:45 BRT | 2026-01-06 20:00 BRT | Queue estável, auto-mode testado | `queue > 3`, `auto-mode:stale > 2h` |
| **Heart-02 · Upside Down** | AI-STRANGE | cursor-1 | 🟢 Ativo | Diário (janela da tarde) | `persona-manager`, `ai:auto-ritual` | 2026-01-06 18:50 BRT | 2026-01-07 18:00 BRT | Manager-log ok, telemetria ok | `window lock mismatch`, `self-audit alerta` |
| **Heart-03 · Sierra Heist** | AI-SIERRA | trae-1 | 🟢 Ativo | Dias úteis (manhã) | `persona-manager`, `ai:auto-ritual`, `ai:auto` | 2026-01-06 18:51 BRT | 2026-01-07 09:00 BRT | Auto-drive validado (timer) | `persona idle > 72h`, `queue backlog` |
| **Heart-04 · Wednesday Echo** | AI-WEDNESDAY | cursor-2 | 🟢 Ativo | Dias úteis (fim de tarde) | `persona-manager`, `ai:auto-ritual` | 2026-01-06 19:06 BRT | 2026-01-07 18:00 BRT | Presença registrada, telemetria ok | `janela aberta sem persona`, `auto-ritual falho` |
| **Heart-05 · Rick Portal** | AI-RICK | CLI-DEMO | 🟢 Ativo | Sob demanda / testes | `persona-manager`, `ai:auto`, `auto-mode-service` | 2026-01-06 13:10 BRT | Sob demanda | Auto-drive CLI validado | `auto-drive crash`, `CLI lock stale` |
| **Heart-06 · Backfill** | _Persona livre_ | buffer | ⚪ Standby | Sob demanda (failover) | `persona-manager`, `ai:auto` | _nunca_ | Ativar após novo cadastro ou liberação | N/A | `todos os hearts ocupados`, `alerta crítico` |

## 2) Cadências e Rituais Obrigatórios
- **Auto-ritual (queue/memory/telemetria)**: `npm run ai:auto-ritual` (chamado pelo auto-drive).  
- **Persona Manager (multi-janela)**: `node .ai-doc/kernel/scripts/system/persona-manager.js --window <ID>`  
- **Validate identities**: `node .ai-doc/kernel/scripts/system/validate-identities.js`  
- **Presence (single-window/legado)**: `npm run ai:presence`  
- **Painel de personas**: `npm run ai:list-ids` (usado pelo manager, cache em `last-persona-panel.md`)  
- **Auto-drive (timer)**: `npm run ai:auto -- --scope="timer 30m"` (usa auto-mode state em `.ai-doc/data/live-state/auto-mode.json`)

## 3) Playbooks por IDE/Janela
- **Passo padrão (toda janela/chat):**  
  1. `persona-manager.js --window <ID>` → atribui/retoma persona e atualiza painel.  
  2. Executar auto-ritual se necessário (`ai:auto-ritual` ou auto-drive).  
  3. Rodar `validate-identities.js` se houver suspeita de lock inconsistente.  
  4. Ao encerrar janela: `release-persona.js --window <ID>`.
- **Windsurf / Trae / Cursor**: mesmos passos; o ID da janela pode ser escolhido livremente (ex.: `WIN-1`, `CURSOR-1`).  
- **Conflito detectado**: se “persona em uso”, escolher outra janela ou liberar a janela anterior (`release-persona.js`).

## 4) Telemetria e Entradas/Saídas (SSoT)
- **Scheduler/Queue**: `.ai-doc/data/queue/` (scripts em `kernel/scripts/system/auto-ritual.js`).  
- **Presence/Windows**: `.ai-doc/data/live-state/presence.json` (legado) e `live-state/windows/*.json`.  
- **Painel de personas**: `.ai-doc/data/identity/last-persona-panel.md` (consumido pelo formatter).  
- **Logs**: `.ai-doc/data/identity/manager-log.md`, `.ai-doc/data/memory/memory-log.md`.  
- **Auto-mode state**: `.ai-doc/data/live-state/auto-mode.json` (status do auto-drive).  
- **Dashboard consolidado**: `.ai-doc/data/orchestration/dashboard.md` (último batimento, alertas ativos, cadências cumpridas).

### 4.1) Indicadores recomendados para o dashboard
- Último batimento por coração (timestamp + status).
- Pulsos nas últimas 24h / 7 dias.
- Alertas abertos (scheduler, self-audit, queue backlog).
- Tempo médio para liberar persona após encerramento de janela.
- Status do auto-drive (ativo/parado/erro) e último scope usado.

### 4.2) Estratégia de atualização automática pós `ai:auto`
1. **Hook no auto-mode** — implementado  
   - `auto-mode.cjs` aciona `orchestration-dashboard-update.mjs` ao final de cada ciclo/timer.  
   - O hook roda `generate-telemetry.js` e atualiza dashboard + journal automaticamente.
2. **Script de atualização** — implementado  
   - Lê `auto-mode.json`, `manager-log.md`, `live-state/windows/*.json`.  
   - Recalcula últimos batimentos por heart e escreve em `.ai-doc/data/orchestration/dashboard.md` + `journal/*.md`.  
3. **Fallback manual**  
   - Usar `node .ai-doc/kernel/scripts/system/orchestration-dashboard-update.mjs --reason=<motivo>` se precisar forçar refresh manual.

## 5) Storytelling / Relatórios
- **Diário/Semanal (markdown)**: gerar snapshot com:  
  - Corações ativos (janela ↔ persona) + cadência executada.  
  - Sinais de scheduler/self-audit (última execução, erros).  
  - Eventos do `manager-log.md` (trocas/liberações).  
- **Gatilho rápido**: usar `ai:auto` (timer) para rodar auto-ritual periódico e depois compilar resumo a partir dos arquivos SSoT acima.
- **Template curto (diário):**
  ```
  ## Batimento Diário
  - Corações: <janela ↔ persona> (status)
  - Auto-ritual: <hora, sucesso/erro>
  - Eventos do manager-log: <trocas/liberações>
  - Pendências/alertas: <itens>
  ```
- **Template semanal (resumo + hipóteses):**
  ```
  ## Batimento Semanal
  - Corações ativos e cadências cumpridas
  - Incident/alertas (scheduler/self-audit)
  - Ações tomadas (locks liberados, reassign)
  - Hipóteses/decisões para próxima semana
  ```

## 6) Critérios de Prontidão (futuras integrações externas)
- Manifesto versionado (este arquivo) e atualizado a cada mudança de heart/rotina.  
- IDs consistentes: personas em `identities.json`, janelas em `live-state/windows/*.json`.  
- Painel cacheado sempre presente (`last-persona-panel.md`) para qualquer formatter/worker.  
- Auto-mode funcionando (`ai:auto`) com estado em `auto-mode.json` e leitura no formatter (AUTO_MODE_*).  
- Telemetria mínima disponível em markdown (painel cacheado + logs + windows state) para ingestão por n8n/Cursor Cloud/Codex.
- Relatórios prontos em markdown (diário/semanal) baseados nos templates acima.
- Checklist de readiness preenchido por coração (ver seção 6.1) antes de habilitar integrações externas.

### 6.1) Checklist de Readiness por Coração
| Item | Descrição | Status | Evidência |
| --- | --- | --- | --- |
| Manifesto atualizado | Heart documentado com cadências, gatilhos e scripts | ✅ | Seção 1.1 (atualizado 2026-01-06) |
| Playbook publicado | Passo a passo disponível em `.windsurf/.trae/.cursor` | ✅ Todos os hearts com playbook em `data/orchestration/playbooks/` |
| Telemetria ativa | Dashboard registra batimentos nas últimas 24h | ✅ Telemetria 2026-01-06 (dashboard + journal) |
| Auto-drive estável | `npm run ai:auto` executa sem erro | ✅ Timer 1m concluído (reason: timer_complete) |
| Logs sincronizados | `manager-log.md` reflete trocas e releases | ✅ Últimos eventos registrados (2026-01-06) |
| Storytelling configurado | Template aplicado ao último ciclo | ✅ Hook gera `journal/telemetry-*.md`; diário 2026-01-06 atualizado |

## 7) Backlog Operacional Imediato
- **Inventário vivo das janelas** – manter `journal/YYYY-MM-DD.md` via hook (já gerando `telemetry-*.md` a cada batimento).  
- **Playbooks** – revisar apenas se mudarem cadências; todos os hearts já possuem playbook publicado.  
- **Telemetria diária** – seguir com `ai:auto-ritual`/`ai:auto:service` + hook (pós-batimento).  
- **Storytelling** – usar o template da seção 5 ao registrar entradas diárias/semanais (hook já escreve o diário base).  
