# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-05 02:43:14
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 14 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **16** | **7** | **14** | **7** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 9
    "Com Violações" : 7
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105--autonomia-operacional.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105--autonomia-operacional.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105--contexto-cognitivo.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105--contexto-cognitivo.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105--qualidade-proativa.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105--qualidade-proativa.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105-autonomia-operacional.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105-autonomia-operacional.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105-diagnosticos-proativos.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105-diagnosticos-proativos.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-ORIONZEN--TASK-20260105-integracao-mcp-clickup.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-ORIONZEN--TASK-20260105-integracao-mcp-clickup.md`*

**Erros:**
- [G002] **Histórico de Alterações**: Deve conter seção "## 📜 Histórico de Alterações"
- [T003] **Objetivo Definido**: Deve ter seção de Objetivo/Goal/Descrição

**Avisos:**
- [T004] **Plano de Implementação**: Deve ter seção de Plano/Plan/Implementação

</details>

<details>
<summary>🔴 <b>AI-STRANGE--TASK-20260105--ai-doc-hardening.md</b> [task] (2 E, 1 A)</summary>

*Local: `data/tasks/AI-STRANGE--TASK-20260105--ai-doc-hardening.md`*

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
    "errorCount": 14,
    "warningCount": 7
  },
  "topViolations": [
    {
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--autonomia-operacional.md",
      "filename": "AI-ORIONZEN--TASK-20260105--autonomia-operacional.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--contexto-cognitivo.md",
      "filename": "AI-ORIONZEN--TASK-20260105--contexto-cognitivo.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105--qualidade-proativa.md",
      "filename": "AI-ORIONZEN--TASK-20260105--qualidade-proativa.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105-autonomia-operacional.md",
      "filename": "AI-ORIONZEN--TASK-20260105-autonomia-operacional.md",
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
      "filePath": "/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/tasks/AI-ORIONZEN--TASK-20260105-diagnosticos-proativos.md",
      "filename": "AI-ORIONZEN--TASK-20260105-diagnosticos-proativos.md",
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
