# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-08 01:09:14
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 2 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **36** | **3** | **2** | **1** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 33
    "Com Violações" : 3
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>20260108-path-audit.md</b> [analysis-finding] (1 E, 0 A)</summary>

*Local: `data/analysis/findings/20260108-path-audit.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"

</details>

<details>
<summary>🔴 <b>ai-instructions.md</b> [kernel-instructions] (1 E, 0 A)</summary>

*Local: `ai-instructions.md`*

**Erros:**
- [K002] **Tamanho máximo excedido**: O arquivo deve ter no máximo 5 KB (atual: 11.76 KB).

</details>

<details>
<summary>🟡 <b>AI-JAY--TASK-20260107--mercadopago-integration.md</b> [task] (0 E, 1 A)</summary>

*Local: `data/tasks/done/AI-JAY--TASK-20260107--mercadopago-integration.md`*

**Avisos:**
- [T002] **Seção de Contexto**: Deve ter seção "## Contexto" ou similar

</details>



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 2,
    "warningCount": 1
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/analysis/findings/20260108-path-audit.md",
      "filename": "20260108-path-audit.md",
      "violations": [
        {
          "ruleId": "G002",
          "name": "Histórico de Alterações",
          "level": "error",
          "desc": "Deve conter seção \"## 📜 Histórico de Alterações\""
        }
      ],
      "type": "analysis-finding"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/ai-instructions.md",
      "filename": "ai-instructions.md",
      "violations": [
        {
          "ruleId": "K002",
          "name": "Tamanho máximo excedido",
          "level": "error",
          "desc": "O arquivo deve ter no máximo 5 KB (atual: 11.76 KB)."
        }
      ],
      "type": "kernel-instructions"
    },
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/done/AI-JAY--TASK-20260107--mercadopago-integration.md",
      "filename": "AI-JAY--TASK-20260107--mercadopago-integration.md",
      "violations": [
        {
          "ruleId": "T002",
          "name": "Seção de Contexto",
          "level": "warning",
          "desc": "Deve ter seção \"## Contexto\" ou similar"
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
