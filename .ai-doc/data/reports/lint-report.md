# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-05 05:40:20
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `feature/poc-vitest4` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 1 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **9** | **1** | **1** | **0** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 8
    "Com Violações" : 1
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105-ai-doc-hardening.md</b> [docops] (1 E, 0 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105-ai-doc-hardening.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 1,
    "warningCount": 0
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105-ai-doc-hardening.md",
      "filename": "AI-ORIONZEN--TASK-20260105-ai-doc-hardening.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        }
      ],
      "type": "docops"
    }
  ]
}
```

</details>

---
*Este relatório foi gerado para auxiliar na tomada de decisão. Verifique os dados antes de agir.*
