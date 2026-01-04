# 📬 Queue Inbox

Este diretório armazena arquivos individuais que representam itens da queue.  
Cada arquivo deve seguir o template `tmp--queue--inbox.md` (`___templates/assets/`) e a convenção de nome `YYYY-MM-DD--[TIPO]--[slug].md`.

## Exemplo rápido
```markdown
# Revisar módulo ___queue
- Task: AI-ORIONZEN--TASK-20260104--normalizar-queue
- Tipo: TASK
- Prioridade: alta
- Origem: usuário

## Descrição
Revisar instruções do módulo ___queue e alinhar templates.
```

Após processar o item, mova o arquivo para `../archive/` preservando o nome.
