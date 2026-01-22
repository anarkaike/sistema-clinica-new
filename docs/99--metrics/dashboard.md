# Dashboard da Fila Única

**Gerado em:** 11/01/2026, 11:39:41
**Executor:** junio
**Branch:** master
**Ambiente:** local
**Tasks em Progresso:** 4

> Este painel é gerado automaticamente pelo script `kernel/scripts/reports/generate-dashboard.js`.

---

## ⚠️ Alertas e Contexto
- ❓ 2 tasks sem owner definido (campo `owner`).
- ⚠️ **Personas locked > 8h**: AI-JAY, AI-STRANGE, AI-SIERRA, AI-INUYASHA. Execute `npm run ai:scheduler --force` para liberar.

---

## 📊 Resumo Executivo
- **Tasks ativas**: 4
- **Owners ativos**: 3
- **Status principais**: in_progress (1), unknown (2), done (1)
- **Personas**: 2 idle, 4 locked

---

## 📈 Gráficos e Métricas
```mermaid
pie title Distribuição por Status
  "in_progress" : 1
  "unknown" : 2
  "done" : 1
```

```mermaid
pie title Personas: Idle vs Locked
  "Idle" : 2
  "Locked" : 4
```

---

## 🤖 Auto Consciência
- Registros analisados: **7**
- Tasks criadas automaticamente: **7**
- Análises criadas automaticamente: **5**

### # 🧠 Auto Consciência Log
- Tasks:
    - Nenhuma task
- Análises:
    - Nenhuma análise
- Resumo:


### 2026-01-05T00:43:45.955Z
- Tasks:
    - Task: @.ai-workspace/tasks/AI-JAY--TASK-20260104-zerar-lint-report.md
    - Task: @.ai-workspace/tasks/AI-JAY--TASK-20260104-processar-queue.md
- Análises:
    - Nenhuma análise
- Resumo:
- 1. ⚠️ Lint report ainda aponta avisos — rodar `npm run ai:lint` e zerar pendências (.ai-workspace/analysis/lint-report.md). → Task: @.ai-workspace/tasks/AI-JAY--TASK-20260104-zerar-lint-report.md
- 2. 📥 Queue ainda tem 0 itens na playlist e 1 arquivos no inbox — priorizar processamento. → Task: @.ai-workspace/tasks/AI-JAY--TASK-20260104-processar-queue.md
- 3. ✅ Fila única sem tasks ativas — aproveitar para rodar manutenções preventivas.

### 2026-01-05T19:18:58.326Z
- Tasks:
    - Task: @.ai-workspace/tasks/AI-JAY--TASK-20260105-zerar-lint-report.md → Analysis: @.ai-workspace/analysis/AI-JAY--ANALYSIS-20260105-health-check-lint.md
- Análises:
    - Analysis: @.ai-workspace/analysis/AI-JAY--ANALYSIS-20260105-health-check-lint.md
- Resumo:
- 1. ⚠️ Lint report ainda aponta avisos — rodar `npm run ai:lint` e zerar pendências (.ai-workspace/analysis/lint-report.md). → Task: @.ai-workspace/tasks/AI-JAY--TASK-20260105-zerar-lint-report.md → Analysis: @.ai-workspace/analysis/AI-JAY--ANALYSIS-20260105-health-check-lint.md
- 2. ✅ Queue está vazia — nada bloqueando a esteira de automações.
- 3. ✅ Fila única sem tasks ativas — aproveitar para rodar manutenções preventivas.


---

## 📝 Detalhamento das Entregas
### AI-INUYASHA--TASK-20260108--corrigir-paths-kernel
- Status: **unknown**
- Owner: N/A
- Atualizado em: 09/01/2026, 01:18:58
- Arquivo: `AI-INUYASHA--TASK-20260108--corrigir-paths-kernel.md`

### AI-WINDSURF--TASK-20260108--cypress-login-fix
- Status: **done**
- Owner: AI-JAY | Prioridade: high | Epic: cypress
- Atualizado em: 08/01/2026, 06:33:09
- Arquivo: `AI-WINDSURF--TASK-20260108--cypress-login-fix.md`

### AI-INUYASHA--TASK-20260108--corrigir-falhas-phpunit-transacoes-ativas-sqlite
- Status: **in_progress**
- Owner: AI-INUYASHA (Junio Vitorino) | Prioridade: medium | Epic: EPIC-slug
- Atualizado em: 08/01/2026, 03:06:42
- Arquivo: `AI-INUYASHA--TASK-20260108--corrigir-falhas-phpunit-transacoes-ativas-sqlite.md`

### AI-WINDSURF--TASK-20260108--cypress-implementation
- Status: **unknown**
- Owner: N/A
- Atualizado em: 08/01/2026, 02:05:43
- Arquivo: `AI-WINDSURF--TASK-20260108--cypress-implementation.md`


---

<!--
RAW_LOGS:
{
  "statusCounts": {
    "in_progress": 1,
    "unknown": 2,
    "done": 1
  },
  "ownerCounts": {
    "AI-INUYASHA (Junio Vitorino)": 1,
    "Sem owner": 2,
    "AI-JAY": 1
  },
  "personaMetrics": {
    "idle": 2,
    "locked": 4,
    "total": 6,
    "lockedOver8h": [
      "AI-JAY",
      "AI-STRANGE",
      "AI-SIERRA",
      "AI-INUYASHA"
    ]
  }
}
-->
