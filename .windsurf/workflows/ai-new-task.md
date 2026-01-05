---
description: 📝 Protocolo: Criar Nova Task
---
# Execute Protocol: ai-new-task

1. // turbo **Garanta a reserva da persona desta janela**  
   Execute `npm run ai:assign -- --window <WINDOW_ID>` antes de qualquer entrevista.  
   - Se o script indicar retomada (“Deseja continuar com ...?”), faça a pergunta explícita ao usuário e aja conforme a resposta.  
   - Se precisar liberar manualmente, use `npm run ai:release -- --window <WINDOW_ID>` e repita o assign.
2. Leia `.ai-doc/ai-modules/___tasks/instruction.md` (protocolo NOVA-TASK) já com a persona confirmada.
3. Siga o checklist descrito ali: entrevista, mapeamento de contexto, criação do arquivo em `.ai-doc/data/tasks/`.
4. Registre o caminho final da task e o `window_id`/persona associados na resposta ao usuário.
