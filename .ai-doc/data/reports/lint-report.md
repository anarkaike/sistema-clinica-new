# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-05 16:02:28
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 7 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **12** | **3** | **7** | **2** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 9
    "Com Violações" : 3
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>analysis--automation-insights-20260105.md</b> [analysis] (3 E, 1 A)</summary>

*Local: `data/analysis/findings/analysis--automation-insights-20260105.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [A001] **Seção de Contexto**: Deve explicar o cenário atual
- [A002] **Análise Profunda**: Deve conter a análise técnica

**Avisos:**
- [A003] **Conclusão**: Deve conter conclusões ou recomendações

</details>

<details>
<summary>🔴 <b>AI-INUYASHA--TASK-20260105--sanear-docs-inconsistencias.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-INUYASHA--TASK-20260105--sanear-docs-inconsistencias.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-JAY--TASK-20260105--ai-doc-hardening-remediation.md</b> [task] (2 E, 0 A)</summary>

*Local: `data/tasks/AI-JAY--TASK-20260105--ai-doc-hardening-remediation.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

</details>



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 7,
    "warningCount": 2
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/analysis/findings/analysis--automation-insights-20260105.md",
      "filename": "analysis--automation-insights-20260105.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        },
        {
          "ruleId": "A001",
          "name": "Seção de Contexto",
          "level": "error",
          "desc": "Deve explicar o cenário atual"
        },
        {
          "ruleId": "A002",
          "name": "Análise Profunda",
          "level": "error",
          "desc": "Deve conter a análise técnica"
        },
        {
          "ruleId": "A003",
          "name": "Conclusão",
          "level": "warning",
          "desc": "Deve conter conclusões ou recomendações"
        }
      ],
      "type": "analysis"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-INUYASHA--TASK-20260105--sanear-docs-inconsistencias.md",
      "filename": "AI-INUYASHA--TASK-20260105--sanear-docs-inconsistencias.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-JAY--TASK-20260105--ai-doc-hardening-remediation.md",
      "filename": "AI-JAY--TASK-20260105--ai-doc-hardening-remediation.md",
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
