# 🔨 Protocolo: Trabalhar na Task

> **ID**: `TRABALHAR-TASK`
> **Objetivo**: Executar passos de uma task existente (coding, testing, docs).
> **Contexto**: O usuário diz "Vamos trabalhar na task X" ou "Continue a task do Sasuke".

---

## 🤖 Instruções para o Agente de IA

### 1. 🔍 Seleção da Task

1. Liste as tasks ativas diretamente em `.ai-doc/data/tasks/` (ignorar `README.md`).
2. Mostre o `title`, `status` e `owner` (frontmatter) para o usuário escolher rapidamente.

### 2. 📥 Contextualização

1.  Leia o arquivo da task selecionada.
2.  Identifique o **próximo item não marcado** no checklist ("Passo a Passo").
3.  **IMPORTANTE**: Se você não for a IA "Dona" da task (campo `owner`), pergunte se deve "Incorporar" a IA dona primeiro ou se vai assumir como co-piloto.

### 3. 🛠️ Execução (Loop de Trabalho)

1.  **Planeje**: Diga o que vai fazer com base no item do checklist.
2.  **Execute**: Edite código, rode comandos, crie arquivos.
3.  **Verifique**: Rode testes ou validações.
4. **Atualize**: Marque o item como concluído `[x]` e atualize o frontmatter `status` se necessário.
5. **Registre**: Adicione nota de progresso em um bloco `## Diário de Bordo` ou `## Passo a Passo` (indicar data/hora).

### 4. 🔄 Continuidade

1. Pergunte: *"Item concluído. Deseja que eu avance para o próximo passo ou prefira encerrar por aqui?"*
2. Se for trocar de agente, registre no arquivo e (opcional) poste no Coffee Break citando o handover.
