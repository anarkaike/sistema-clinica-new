# 🤝 Guia de Workflow Híbrido (Humano + IA)

> *"Não delegue o pensamento. Delegue a execução. Você é o piloto, a IA é o motor de dobra."*

---

## 🚦 O Ciclo de Trabalho Diário

Para maximizar a produtividade e manter a sanidade do código, seguimos um ciclo rígido porém fluido.

### Passo 1: O Café da Manhã (Contextualização) ☕
Antes de pedir código, garanta que a IA sabe onde está.

1.  **Abra o Chat da IDE.**
2.  **Invoque a Persona** (Opcional, mas recomendado):
    *   `"Assuma a identidade AI-FRONTEND. Leia seu arquivo de memória."`
3.  **Verifique o Status:**
    *   `"Qual é o status da task atual? O que falta fazer?"`

### Passo 2: A Definição (Docs First) 📝
Nunca comece codando.

1.  **Crie a Task:**
    *   Comando: `"/doc-a nova task"` (se configurado) ou `"Execute a action de Nova Task"`.
2.  **Refine a Especificação:**
    *   A IA vai criar um arquivo em `docs/10--tasks/33--in-dev/`.
    *   Leia o arquivo. Edite se necessário. Garanta que as regras de negócio estão claras.
3.  **Aprove o Plano:**
    *   Só autorize o código quando a Task estiver perfeita.

### Passo 3: A Execução (Coding) 🔨
Agora a IA trabalha.

1.  **Iteração Curta:**
    *   Peça pequenas partes. *"Implemente apenas a Interface primeiro"*.
    *   *"Agora implemente o Teste"*.
    *   *"Agora implemente a Lógica"*.
2.  **Review Contínuo:**
    *   A cada arquivo gerado, olhe. Se estiver ruim, **Rejeite**.
    *   Use a Regra de Ouro: Se o código contradiz a doc, pare e corrija.

### Passo 4: O Encerramento (Commit & Save) 🏁

1.  **Atualize a Task:**
    *   Marque os checkboxes no arquivo da task como `[x]`.
2.  **Atualize a Memória:**
    *   `"Atualize seu arquivo de identidade com o progresso de hoje."`
3.  **Commit:**
    *   O commit deve referenciar a task. `feat: implement login (ref #TASK-01)`.

---

## 🚨 Protocolos de Emergência

### O que fazer quando a IA "Trava" ou "Alucina"?

1.  **Use o Reset de Contexto:**
    *   Muitas vezes a janela de contexto da IA está "suja". Abra um novo chat.
2.  **Re-leia a Doc:**
    *   Peça para a IA ler explicitamente o arquivo de regra relevante.
    *   `"Leia @ai-instructions.md novamente e corrija sua postura."`
3.  **Simplifique:**
    *   Se ela não consegue fazer a função inteira, peça apenas o esqueleto.

### O que fazer quando você (Humano) está perdido?

1.  **Peça um Resumo:**
    *   `"Execute a action Entender Projeto e me dê um resumo do status atual."`
2.  **Consulte o Mapa:**
    *   Vá para `docs/00--intro/` e leia a arquitetura.

---

## 🌟 Dicas de Ouro

*   **Seja Verboso na Doc, Conciso no Chat:** Deixe os detalhes chatos na documentação. No chat, use referências: *"Implemente conforme a seção 3.1 da Task X"*.
*   **Elogie e Corrija:** A IA responde ao reforço. *"Isso ficou ótimo, mas você esqueceu o tratamento de erro. Arrume."*
*   **Nunca confie cegamente:** Execute os testes. Sempre.
