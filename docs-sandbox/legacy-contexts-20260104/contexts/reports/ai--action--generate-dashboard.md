# 📊 PROTOCOLO: GERAÇÃO DE DASHBOARD DE MÉTRICAS

**ID:** `GERAR-DASHBOARD`
**Gatilho:** Usuário pede "métricas", "status do projeto", "velocidade", "burn-down" ou "dashboard".

## 🎯 OBJETIVO
Executar a análise estatística de todas as tasks do projeto e compilar um relatório visual com gráficos.

## 👣 PASSO A PASSO

1.  **Anunciar Início**
    *   Informe: *"Iniciando compilação de métricas e geração de gráficos..."*

2.  **Executar Script**
    ```bash
    npm run ai:dashboard
    ```
    - Roda `node .ai-doc/kernel/scripts/reports/generate-dashboard.js`.
    - Fonte oficial: `.ai-doc/data/reports/dashboard-report.md`
    - Espelho público automático: `docs/99--metrics/dashboard.md`

3.  **Validar Resultado**
    * Conferir alertas, resumo executivo, gráfico Mermaid e lista de tasks recentes.

4.  **Apresentar Resumo**
    *   Resuma os pontos principais encontrados (Total de Tasks, Velocity atual, Gargalos).
    *   Forneça o link para o dashboard completo.

## 🧪 CRITÉRIOS DE SUCESSO
*   Script roda sem erros.
*   Arquivo `docs/99--metrics/dashboard.md` é atualizado.
*   Usuário recebe insights acionáveis (ex: "Estamos acumulando muito backlog").
