# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-04 23:22:46
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `feature/poc-vitest4` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 4 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **6** | **2** | **4** | **2** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 4
    "Com Violações" : 2
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>AI-RICK--TASK-20260104-poc-vitest4.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-RICK--TASK-20260104-poc-vitest4.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-STRANGE--TASK-20260105-docs-automation.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-STRANGE--TASK-20260105-docs-automation.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 4,
    "warningCount": 2
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-RICK--TASK-20260104-poc-vitest4.md",
      "filename": "AI-RICK--TASK-20260104-poc-vitest4.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        },
        {
          "ruleId": "T003",
          "name": "Objetivo Definido",
          "level": "error",
          "desc": "Deve ter seção de Objetivo/Goal/Descrição"
        },
        {
          "ruleId": "T004",
          "name": "Plano de Implementação",
          "level": "warning",
          "desc": "Deve ter seção de Plano/Plan/Implementação"
        }
      ],
      "type": "task"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-STRANGE--TASK-20260105-docs-automation.md",
      "filename": "AI-STRANGE--TASK-20260105-docs-automation.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        },
        {
          "ruleId": "T003",
          "name": "Objetivo Definido",
          "level": "error",
          "desc": "Deve ter seção de Objetivo/Goal/Descrição"
        },
        {
          "ruleId": "T004",
          "name": "Plano de Implementação",
          "level": "warning",
          "desc": "Deve ter seção de Plano/Plan/Implementação"
        }
      ],
      "type": "task"
    }
  ]
}
```

</details>

---
*Este relatório foi gerado para auxiliar na tomada de decisão. Verifique os dados antes de agir.*
