# 🚦 Queue: Task Execution System
> **Tipo:** Automação em Lote (Batch Processing)
> **Uso:** Quando o usuário diz "Processe a fila" ou "Veja o que tem na fila".

## 📂 Inbox (`.ai-doc/queue/`)
A pasta `.ai-doc/queue/` é a sua caixa de entrada de trabalho. Ela suporta dois modos:

### 1. Modo Arquivo Único (`.md`)
Um arquivo Markdown contendo uma lista de tarefas.
**Exemplo:** `refactor.md`
```markdown
- [ ] Criar Controller
- [ ] Criar Rota
```

### 2. Modo Sequencial (`01-*.md`, `02-*.md`)
Vários arquivos numerados que devem ser processados em ordem.

## 🤖 Protocolo de Execução (O "Worker Loop")
Ao receber o comando "Processe a fila", siga este loop **rigorosamente**:

1.  **Scan:** Liste os arquivos em `.ai-doc/queue/`.
2.  **Pick:** Escolha o arquivo de maior prioridade (Numérico `01` > `02` ou o arquivo `.md` mais recente).
3.  **Read:** Abra o arquivo e encontre o **primeiro** checkbox não marcado (`- [ ]`).
4.  **Execute:**
    *   Leia a instrução do item.
    *   Execute a ação necessária (criar código, rodar comando, etc).
    *   **CRÍTICO:** Se for uma ação complexa, faça APENAS UMA por vez.
5.  **Update:** Edite o arquivo da fila:
    *   Troque `- [ ]` por `- [x]`.
    *   Adicione um breve resumo: `- [x] Tarefa (✅ Feito: criei o arquivo X)`.
6.  **Loop ou Stop:**
    *   Se houver mais itens, pergunte: "Devo continuar para o próximo item?" (Ou continue se o usuário autorizou "Auto-Mode").
    *   Se o arquivo acabou, delete-o (ou mova para `queue/archive` se solicitado) e avise "Fila concluída".

## ⚡ Comandos Rápidos
*   `queue:list` -> Liste o que está pendente.
*   `queue:run` -> Pegue o próximo item e execute.
*   `queue:clear` -> Limpe a fila (com confirmação).
