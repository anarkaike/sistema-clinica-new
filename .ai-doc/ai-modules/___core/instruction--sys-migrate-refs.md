---
type: action
---

# 📦 Action: Migrar Referências (Rename)
> **ID**: `ACTION--SYSTEM--migrate-references.md`
> **Contexto**: Evolução do Sistema (System Upgrade).
> **Tipo**: `ACTION` (Sistema)

---

## 🎯 Objetivo
Atualizar links e referências em toda a documentação para refletir o novo padrão de nomenclatura semântica (`TYPE--CONTEXT--NAME`).

## 🤖 Instruções de Execução

### 1. 🔍 Quando usar?
*   Imediatamente após renomear arquivos de templates ou actions.
*   Se encontrar links quebrados apontando para nomes antigos (ex: `03-task-feature.md`).

### 2. ⚙️ Executar Script
Execute o script de migração:

```bash
node .ai-doc/scripts/migrate-references.js
```

### 3. ⚠️ Nota Importante
Este script varre `docs/`, `actions/` e `templates/`. Ele tenta substituir strings conhecidas (mapeadas no script) pelos novos nomes.

---

## 🔗 Referências
*   [Script de Migração](../scripts/migrate-references.js)


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

