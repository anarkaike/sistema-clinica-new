# 📊 Relatório de Qualidade da Documentação

> **Gerado Automaticamente por:** `scripts/lint-docs.js`
> **Data:** 2026-01-07 22:17:07
> **Executor:** junio

---

## 📋 Contexto de Execução

| Metadado | Valor |
| :--- | :--- |
| **Branch Atual** | `master` |
| **Tasks Ativas** | N/A |
| **Ambiente** | darwin |

> 🔴 **AÇÃO NECESSÁRIA**: Foram encontrados 1 erros críticos. Verifique se os arquivos possuem o metadado `type` definido.



---

## 📈 Resumo Executivo

| Arquivos Analisados | Com Problemas | 🔴 Erros | 🟡 Avisos |
| :---: | :---: | :---: | :---: |
| **34** | **1** | **1** | **0** |


---

## 📊 Visualização de Dados

### 🎯 Taxa de Conformidade

```mermaid
pie title Qualidade dos Docs
    "Conforme" : 33
    "Com Violações" : 1
```



---

## 📝 Detalhamento

### 🚨 Top 20 Arquivos Críticos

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
    "errorCount": 1,
    "warningCount": 0
  },
  "topViolations": [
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
