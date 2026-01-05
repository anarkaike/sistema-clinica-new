---
type: action
---

# 🔄 Action: Atualizar Regras da IDE
> **ID**: `tool--sys-update-rules.md`
> **Contexto**: Sincronização de regras do AI-Smart-Doc com o contexto da IDE (Cursor, Windsurf, Trae).
> **Tipo**: `ACTION` (Sistema)

---

## 🎯 Objetivo
Garantir que o Agente de IA tenha acesso às regras mais recentes, templates e contexto do projeto, injetando instruções diretamente nos arquivos de configuração da IDE (ex: `.cursorrules`, `.windsurfrules`).

---

## 🤖 Instruções de Execução

### 1. 🔍 Verificar Ambiente
Identifique qual IDE está sendo utilizada ou se todas devem ser atualizadas.

### 2. ⚙️ Executar Script de Atualização
Execute o script mestre de atualização de regras:

```bash
node .ai-doc/kernel/scripts/system/update-ai-rules.js
```

> **Nota**: Este script lê o arquivo `ai-instructions.md` (o prompt mestre) e o injeta nos arquivos de configuração definidos em `config.json`.

### 3. ✅ Validação
Verifique se os arquivos de regras foram atualizados com sucesso (verifique o timestamp ou logs de saída).

### 4. 🔄 Recarregar Contexto (Opcional)
Se possível, solicite ao usuário para reiniciar a janela ou recarregar o contexto da IA para garantir que as novas regras sejam carregadas.

---

## 🔗 Referências
*   [Script de Atualização](../../kernel/scripts/system/update-ai-rules.js)
*   [Prompt Mestre](../../ai-instructions.md)

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

