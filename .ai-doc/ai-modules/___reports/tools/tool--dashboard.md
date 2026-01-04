---
type: action
---

# 📊 PROTOCOLO: GERAÇÃO DE DASHBOARD DE MÉTRICAS

**ID:** `GERAR-DASHBOARD`  
**Gatilho:** Usuário pede "métricas", "status do projeto", "velocidade", "burn-down" ou "dashboard".

## OBJETIVO
Executar a análise estatística de todas as tasks do projeto e compilar um relatório visual com gráficos.

## PASSO A PASSO

1.  **Anunciar Início**  
    *Diga algo como:* “Iniciando compilação de métricas e geração de gráficos…”

2.  **Executar Script**  
    ```bash
    npm run ai:dashboard
    ```
    Este comando roda `kernel/scripts/reports/generate-dashboard.js`, que lê as tasks, gera gráficos Mermaid e atualiza os arquivos oficiais.

3.  **Validar Saídas**
    - Fonte: `.ai-doc/data/reports/dashboard-report.md`
    - Espelho público: `docs/99--metrics/dashboard.md`
    - Verifique se o relatório contém:
        * Alertas
        * Resumo executivo
        * Gráfico Mermaid
        * Lista das tasks mais recentes

4.  **Apresentar Resumo ao Usuário**
    - Destaque KPIs relevantes (quantidade de tasks, gargalos, tasks bloqueadas, etc.).
    - Inclua o link/arquivo do dashboard para consulta completa.

## CRITÉRIOS DE SUCESSO
*   Script roda sem erros.
*   Arquivo `.ai-doc/data/reports/dashboard-report.md` é atualizado.
*   Usuário recebe insights acionáveis (ex: "Estamos acumulando muito backlog").

## Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |
| 2026-01-04 | AI-RICK | Atualizado para usar `generate-dashboard.js` e publicar espelho em `docs/99--metrics/`. |

