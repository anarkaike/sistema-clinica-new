# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2025-12-30 06:54:27
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 6 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **716** | **5** | **6** | **1** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 711
    "Com Violações" : 5
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>ACTION--QA--health-check.md</b> [action] (2 E, 0 A)</summary>

*Local: `actions/ACTION--QA--health-check.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>ACTION--SYSTEM--self-check.md</b> [action] (2 E, 0 A)</summary>

*Local: `actions/ACTION--SYSTEM--self-check.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md</b> [task-feature] (1 E, 0 A)</summary>

*Local: `tasks/33--in-dev/AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")

</details>

<details>
<summary>🔴 <b>AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md</b> [analysis-plan] (1 E, 0 A)</summary>

*Local: `analysis/AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🟡 <b>AI-NARUTO--PLAN-20251229-timestamps-utc-03.md</b> [analysis-rfc] (0 E, 1 A)</summary>

*Local: `analysis/AI-NARUTO--PLAN-20251229-timestamps-utc-03.md`*

**Avisos:**
- [A003] **Conclusão**: Deve conter conclusões ou recomendações

</details>



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 6,
    "warningCount": 1
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/actions/ACTION--QA--health-check.md",
      "filename": "ACTION--QA--health-check.md",
      "violations": [
        {
          "ruleId": "G001",
          "name": "Definição de Template",
          "level": "error",
          "desc": "O arquivo deve definir o tipo de template usado (metadata \"type\" ou \"template\")"
        },
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        }
      ],
      "type": "action"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/actions/ACTION--SYSTEM--self-check.md",
      "filename": "ACTION--SYSTEM--self-check.md",
      "violations": [
        {
          "ruleId": "G001",
          "name": "Definição de Template",
          "level": "error",
          "desc": "O arquivo deve definir o tipo de template usado (metadata \"type\" ou \"template\")"
        },
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        }
      ],
      "type": "action"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/tasks/33--in-dev/AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md",
      "filename": "AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md",
      "violations": [
        {
          "ruleId": "G001",
          "name": "Definição de Template",
          "level": "error",
          "desc": "O arquivo deve definir o tipo de template usado (metadata \"type\" ou \"template\")"
        }
      ],
      "type": "task-feature"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/analysis/AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md",
      "filename": "AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        }
      ],
      "type": "analysis-plan"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/analysis/AI-NARUTO--PLAN-20251229-timestamps-utc-03.md",
      "filename": "AI-NARUTO--PLAN-20251229-timestamps-utc-03.md",
      "violations": [
        {
          "ruleId": "A003",
          "name": "Conclusão",
          "level": "warning",
          "desc": "Deve conter conclusões ou recomendações"
        }
      ],
      "type": "analysis-rfc"
    }
  ]
}
```

</details>

---
*Este relatório foi gerado para auxiliar na tomada de decisão. Verifique os dados antes de agir.*
