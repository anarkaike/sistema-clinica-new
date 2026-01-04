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
    *   Informe: *"Iniciando compilação de métricas e geração de gráficos..."*

2.  **Executar Script**
    *   Rode o comando: `npm run ai:dashboard`

3.  **Ler Resultado**
    *   Após a execução, leia o arquivo gerado: `.ai-doc/data/reports/dashboard-report.md`
    *   Cópia pública (se existir): `docs/99--metrics/dashboard.md`

4.  **Apresentar Resumo**
    *   Resuma os pontos principais encontrados (Total de Tasks, Velocity atual, Gargalos).
    *   Forneça o link para o dashboard completo.

## CRITÉRIOS DE SUCESSO
*   Script roda sem erros.
*   Arquivo `.ai-doc/data/reports/dashboard-report.md` é atualizado.
*   Usuário recebe insights acionáveis (ex: "Estamos acumulando muito backlog").

## Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

