# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2025-12-30 06:36:19
> **Executor:** AI Agent

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | win32 |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 8 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **716** | **6** | **8** | **1** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 710
    "Com Violações" : 6
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md</b> [unknown] (2 E, 0 A)</summary>

*Local: `analysis\AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>ACTION--QA--health-check.md</b> [unknown] (2 E, 0 A)</summary>

*Local: `actions\ACTION--QA--health-check.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>ACTION--SYSTEM--self-check.md</b> [unknown] (2 E, 0 A)</summary>

*Local: `actions\ACTION--SYSTEM--self-check.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md</b> [unknown] (1 E, 0 A)</summary>

*Local: `tasks\33--in-dev\AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")

</details>

<details>
<summary>🔴 <b>AI-NARUTO--TASK-20251228-users-e2e-tests.md</b> [unknown] (1 E, 0 A)</summary>

*Local: `tasks\33--in-dev\AI-NARUTO--TASK-20251228-users-e2e-tests.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")

</details>

<details>
<summary>🟡 <b>AI-NARUTO--PLAN-20251229-timestamps-utc-03.md</b> [analysis-rfc] (0 E, 1 A)</summary>

*Local: `analysis\AI-NARUTO--PLAN-20251229-timestamps-utc-03.md`*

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
    "errorCount": 8,
    "warningCount": 1
  },
  "topViolations": [
    {
      "filePath": "c:\\Users\\Junio\\Documents\\sistema-clinica-new\\.ai-doc\\analysis\\AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md",
      "filename": "AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md",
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
      "type": "unknown"
    },
    {
      "filePath": "c:\\Users\\Junio\\Documents\\sistema-clinica-new\\.ai-doc\\actions\\ACTION--QA--health-check.md",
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
      "type": "unknown"
    },
    {
      "filePath": "c:\\Users\\Junio\\Documents\\sistema-clinica-new\\.ai-doc\\actions\\ACTION--SYSTEM--self-check.md",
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
      "type": "unknown"
    },
    {
      "filePath": "c:\\Users\\Junio\\Documents\\sistema-clinica-new\\.ai-doc\\tasks\\33--in-dev\\AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md",
      "filename": "AI-AURORA--TASK-20251230-migracao-referencias-ai-doc-tasks.md",
      "violations": [
        {
          "ruleId": "G001",
          "name": "Definição de Template",
          "level": "error",
          "desc": "O arquivo deve definir o tipo de template usado (metadata \"type\" ou \"template\")"
        }
      ],
      "type": "unknown"
    },
    {
      "filePath": "c:\\Users\\Junio\\Documents\\sistema-clinica-new\\.ai-doc\\tasks\\33--in-dev\\AI-NARUTO--TASK-20251228-users-e2e-tests.md",
      "filename": "AI-NARUTO--TASK-20251228-users-e2e-tests.md",
      "violations": [
        {
          "ruleId": "G001",
          "name": "Definição de Template",
          "level": "error",
          "desc": "O arquivo deve definir o tipo de template usado (metadata \"type\" ou \"template\")"
        }
      ],
      "type": "unknown"
    }
  ]
}
```

</details>

---
*Este relatório foi gerado para auxiliar na tomada de decisão. Verifique os dados antes de agir.*
