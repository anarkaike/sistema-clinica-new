---
type: action
---

# 🔨 Protocolo: Trabalhar na Task

> **ID**: `TRABALHAR-TASK`
> **Objetivo**: Executar passos de uma task existente (coding, testing, docs).
> **Contexto**: O usuário diz "Vamos trabalhar na task X" ou "Continue a task do Sasuke".

---

## 🤖 Instruções para o Agente de IA

### 1. 🔍 Seleção da Task

1.  Liste as tasks em andamento na pasta `.ai-doc/data/tasks/33--in-dev/`.
2.  Peça para o usuário selecionar qual task será trabalhada.

### 2. 📥 Contextualização

1.  Leia o arquivo da task selecionada.
2.  Identifique o **próximo item não marcado** no checklist ("Passo a Passo").
3.  **IMPORTANTE**: Se você não for a IA "Dona" da task (campo `owner`), pergunte se deve "Incorporar" a IA dona primeiro ou se vai assumir como co-piloto.

### 3. 🛠️ Execução (Loop de Trabalho)

1.  **Planeje**: Diga o que vai fazer com base no item do checklist.
2.  **Execute**: Edite código, rode comandos, crie arquivos.
3.  **Verifique**: Rode testes ou validações.
4.  **Atualize**: Marque o item como concluído `[x]` no arquivo da task `.md`.
5.  **Registre**: Adicione uma nota de progresso na seção "Diário de Bordo" (se existir) ou no final do arquivo da task.

### 4. 🔄 Continuidade

Pergunte: *"Item concluído. Deseja ir para o próximo passo?"*


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

