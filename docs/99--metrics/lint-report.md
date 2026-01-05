# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-05 02:57:02
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 5 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **17** | **2** | **5** | **1** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 15
    "Com Violações" : 2
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>analysis--scan-proactive--2026-01-05T05-51-38-677Z.md</b> [analysis-rfc] (4 E, 1 A)</summary>

*Local: `data/analysis/findings/analysis--scan-proactive--2026-01-05T05-51-38-677Z.md`*

**Erros:**
- [G001] **Definição de Template**: O arquivo deve definir o tipo de template usado (metadata "type" ou "template")
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [A001] **Seção de Contexto**: Deve explicar o cenário atual
- [A002] **Análise Profunda**: Deve conter a análise técnica

**Avisos:**
- [A003] **Conclusão**: Deve conter conclusões ou recomendações

</details>

<details>
<summary>🔴 <b>AI-STRANGE--TASK-20260105--ai-doc-hardening.md</b> [task] (1 E, 0 A)</summary>

*Local: `data/tasks/AI-STRANGE--TASK-20260105--ai-doc-hardening.md`*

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
    "errorCount": 5,
    "warningCount": 1
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/analysis/findings/analysis--scan-proactive--2026-01-05T05-51-38-677Z.md",
      "filename": "analysis--scan-proactive--2026-01-05T05-51-38-677Z.md",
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
      "type": "analysis-rfc"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-STRANGE--TASK-20260105--ai-doc-hardening.md",
      "filename": "AI-STRANGE--TASK-20260105--ai-doc-hardening.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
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
