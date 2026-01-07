---
type: action
---

# 🚨 PROTOCOLO: LINTER DE DOCUMENTAÇÃO

**ID:** `LINT-DOCS`
**Gatilho:** Usuário pede "verificar docs", "validar padrões", "lint" ou "qualidade da documentação".

## 🎯 OBJETIVO
Auditar a base de documentação (`.md`) procurando por violações de padrão (falta de status, contexto, etc).

---

## 📊 Matriz de Sensores (Recorte de Lint)

| Tipo de Entrega | Sensores Obrigatórios | Sensores Recomendados | Observações |
| --- | --- | --- | --- |
| Docs/Task Update | `ai:lint`, `ai:dashboard` (handover) | `ai:coffee-post` | Lint precisa rodar antes de publicar qualquer resposta/task. |
| Feature Frontend | `ai:lint` + testes FE | `ai:dashboard` | Garante que checklists/frontmatters acompanham mudanças de código. |
| Feature Backend | `ai:lint` + testes PHP | `ai:dashboard` | Atualize docs/planos antes de rodar suites.` |
| Bugfix/Hotfix | `ai:lint`, `ai:health` | `ai:coffee-post` | Lint detecta divergências no DoD antes do deploy. |
| Release / Handoff | `ai:lint`, `ai:dashboard` | `ai:insights:sync-clickup` | Necessário para snapshot executivo. |
| Integração externa | `ai:lint`, `ai:insights:sync-clickup` | `ai:dashboard` | Documentar protocolos enquanto integrações são ajustadas. |

> 📚 Fonte única da matriz: `@.ai-doc/data/quality/sensors-matrix.json`. Consulte-a sempre que atualizar este playbook para manter coerência com o restante do kernel.

> Sempre registrar o horário e o link do relatório `.ai-doc/data/reports/lint-report.md` na task ativa.

---

## PASSO A PASSO

1.  **Anunciar Auditoria**
    *   Informe: *"Iniciando auditoria de qualidade da documentação..."*

2.  **Executar Script**
    *   Rode o comando: `node .ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js`

3.  **Ler Relatório**
    *   Leia o arquivo gerado: `.ai-doc/data/reports/lint-report.md`

4.  **Registrar na Task Ativa**
    *   Abra o painel SSoT com `npm run ai:tasks:view -- --status in-dev` (ou `/go-task`) para copiar o link da task em execução.
    *   Atualize a task citando o horário do lint, link público (`docs/99--metrics/lint-report.md`) e anexe o arquivo local se necessário (`ai:tasks:checklist` ou workflow).

5.  **Reportar Resultados**
    *   Liste os erros críticos encontrados.
    *   Se houver muitos erros, sugira um plano de correção (ex: "Posso corrigir os 5 arquivos mais críticos agora?").
    *   Forneça o link para o relatório completo ou anexo enviado no passo anterior.

## CRITÉRIOS DE SUCESSO
*   Todas as violações são detectadas.
*   Relatório é gerado em `.ai-doc/data/reports/lint-report.md`.
*   IA propõe proativamente correções para os erros encontrados.

## Histórico de Alterações

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

