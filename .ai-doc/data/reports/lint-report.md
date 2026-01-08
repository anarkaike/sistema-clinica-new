# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-08 01:29:52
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
| **22** | **4** | **6** | **2** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 18
    "Com Violações" : 4
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>AI-INUYASHA--TASK-20260108--corrigir-paths-kernel.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-INUYASHA--TASK-20260108--corrigir-paths-kernel.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-JAY--TASK-20260107--mercadopago-integration.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-JAY--TASK-20260107--mercadopago-integration.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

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



---

## 🔍 Informações Técnicas

<details>
<summary>Clique para ver logs brutos</summary>

```json
{
  "summary": {
    "errorCount": 6,
    "warningCount": 2
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-INUYASHA--TASK-20260108--corrigir-paths-kernel.md",
      "filename": "AI-INUYASHA--TASK-20260108--corrigir-paths-kernel.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-JAY--TASK-20260107--mercadopago-integration.md",
      "filename": "AI-JAY--TASK-20260107--mercadopago-integration.md",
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
    }
  ]
}
```

</details>

---
*Este relatório foi gerado para auxiliar na tomada de decisão. Verifique os dados antes de agir.*
