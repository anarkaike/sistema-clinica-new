# 📁 Cache ClickUp

Armazena snapshots exportados via ClickUp API/MCP para alimentar integrações locais.

## Estrutura recomendada
- `tasks.json` — lista de tasks relevantes (status, bloqueios, responsáveis).
- `lists.json` — metadados de listas/sprints.
- `alerts.json` — eventos críticos (incidentes, dependências externas).

> Pode ser sincronizado via `npm run ai:clickup-merge -- scan` e scripts específicos. O objetivo é oferecer um cache local para os coletores de insights.

## Formato esperado em `tasks.json`
```jsonc
[
  {
    "id": "AI-GAARA--TASK-20260104-dashboard-regression",
    "name": "Corrigir regressão Dashboard",
    "status": "blocked",
    "priority": "urgent",
    "assignees": ["junio"],
    "due_date": "2026-01-05",
    "blocking": true,
    "tags": ["regression", "dashboard"],
    "custom_fields": {
      "risk_score": 4
    },
    "updated_at": "2026-01-04T22:00:00-03:00"
  }
]
```

## Rotina sugerida
1. Executar `npm run ai:clickup-merge -- scan` (ou scripts MCP) para baixar tasks atualizadas.
2. Salvar as tarefas filtradas em `tasks.json`.
3. Rodar `npm run ai:insights:import-clickup` (script abaixo) para gerar eventos em `analysis/insights/events/`.
4. Consolidar com `npm run ai:insights:watch` e compartilhar `insights.json` com o time.

## Checklist
- [ ] Snapshot atualizado (tasks, listas, alerts).
- [ ] Dados sensíveis removidos (comentários internos, anexos).
- [ ] Script de importação executado e sucessos registrados.
