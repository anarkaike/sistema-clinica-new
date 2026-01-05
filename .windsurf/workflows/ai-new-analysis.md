---
description: 🔎 Protocolo: Nova Análise
---
# Execute Protocol: ai-new-analysis

1. // turbo **Reservar persona desta janela**  
   Execute `npm run ai:assign -- --window <WINDOW_ID>` antes de iniciar a análise.  
   - Se houver prompt de retomada (“Deseja continuar com ...?”), pergunte ao usuário e respeite a resposta.  
   - Use `npm run ai:release -- --window <WINDOW_ID>` se precisar liberar e reatribuir.
2. Read the protocol file: `.ai-doc/ai-modules/___analysis/tools/tool--analysis-create.md` com a persona confirmada.
3. Execute the steps exactly as described in that file, registrando no output final qual persona/window_id conduziu a análise.
