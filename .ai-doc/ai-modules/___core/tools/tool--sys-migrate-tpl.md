---
type: action
---

# 🏷️ Action: Migrar Tipos de Template
> **ID**: `tool--sys-migrate-tpl.md`
> **Contexto**: Padronização de Metadados.
> **Tipo**: `ACTION` (Sistema)

---

## 🎯 Objetivo
Adicionar ou atualizar o campo `type: ...` no frontmatter dos arquivos Markdown, baseando-se no diretório onde estão localizados (ex: arquivos em `.ai-doc/data/tasks` recebem `type: task-feature`).

## 🤖 Instruções de Execução

### 1. 🔍 Quando usar?
*   Ao integrar arquivos legados que não possuem o metadado `type`.
*   Para garantir que o Linter consiga validar os arquivos corretamente (já que o Linter usa o `type` para escolher as regras).

### 2. ⚙️ Executar Script
Execute o script:

```bash
node .ai-doc/kernel/scripts/migrations/migrate-template-type.js
```

---

## 🔗 Referências
*   [Script de Migração](../../kernel/scripts/migrations/migrate-template-type.js)

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

