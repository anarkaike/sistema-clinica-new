---
type: action
---

# 🚨 PROTOCOLO: LINTER DE DOCUMENTAÇÃO

**ID:** `LINT-DOCS`
**Gatilho:** Usuário pede "verificar docs", "validar padrões", "lint" ou "qualidade da documentação".

## 🎯 OBJETIVO
Auditar a base de documentação (`.md`) procurando por violações de padrão (falta de status, contexto, etc).

## PASSO A PASSO

1.  **Anunciar Auditoria**
    *   Informe: *"Iniciando auditoria de qualidade da documentação..."*

2.  **Executar Script**
    *   Rode o comando: `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`

3.  **Ler Relatório**
    *   Leia o arquivo gerado: `.ai-doc/data/reports/lint-report.md`

4.  **Reportar Resultados**
    *   Liste os erros críticos encontrados.
    *   Se houver muitos erros, sugira um plano de correção (ex: "Posso corrigir os 5 arquivos mais críticos agora?").
    *   Forneça o link para o relatório completo.

## CRITÉRIOS DE SUCESSO
*   Todas as violações são detectadas.
*   Relatório é gerado em `.ai-doc/data/reports/lint-report.md`.
*   IA propõe proativamente correções para os erros encontrados.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

