---
type: action
---

# 🛠 Action: Corrigir Avisos de Documentação
> **ID**: `ACTION--QA--fix-warnings.md`
> **Contexto**: Manutenção e Padronização Automática.
> **Tipo**: `ACTION` (QA/Auto-Fix)

---

## 🎯 Objetivo
Corrigir automaticamente avisos comuns detectados pelo Linter, como seções obrigatórias ausentes (`## Contexto`, `## Plano`, etc.) em arquivos de documentação.

## 🤖 Instruções de Execução

### 1. 🔍 Quando usar?
*   Após rodar o Linter (`ACTION--QA--lint-docs.md`) e encontrar muitos erros de estrutura.
*   Para padronizar arquivos antigos (legado).

### 2. ⚙️ Executar Script
Execute o script de correção:

```bash
node .ai-doc/scripts/fix-docs-warnings.js
```

### 3. ✅ Validação
Após a execução, recomenda-se rodar novamente o Linter para confirmar que os avisos foram resolvidos.

---

## 🔗 Referências
*   [Script de Correção](../scripts/fix-docs-warnings.js)
*   [Action de Lint](../actions/ACTION--QA--lint-docs.md)


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

