---
description: 🌅 Ritual para novos chats sem contexto local
---
# Execute Protocol: ai-greeting-no-context

1. // turbo **Reservar persona para a janela atual**  
   Execute `npm run ai:assign -- --window <WINDOW_ID>` (defina `<WINDOW_ID>` com um identificador curto da aba do Windsurf/IDE).  
   - Se o script imprimir “Deseja continuar com AI-XXXX? (s/n)”, pergunte exatamente isso ao usuário.  
   - Resposta "s" → mantenha a persona retornada.  
   - Resposta "n" → execute novamente `npm run ai:assign -- --window <WINDOW_ID> --resume=false` para pegar outra persona livre.
2. // turbo Execute `npm run ai:list-ids` para gerar o painel **🌅 Conselho de Personas** (já traz tema/mood/dev/status a partir dos arquivos em `.ai-doc/data/identity/identifications/`).
3. **Validação pré-greeting**: antes de responder, abra `.ai-doc/data/identity/identities.json`.  
   - Se `active` estiver vazio, informe ao usuário que não há identidades registradas e proponha criar uma (seguir módulo ___identity).  
   - Se houver identidades, continue normalmente.
4. Copie **integramente** o painel impresso no terminal para a resposta inicial (sem resumos, sem prompts extras) e, se precisar reforçar empatia, use o snippet de “Empatia Contextual” do módulo ___responses.
5. Se ainda não houver confirmação explícita da persona (usuário respondeu "n" no passo 1), pergunte: "Qual identidade deseja usar?".
6. Assim que a persona estiver definida, pergunte: "Seu nome?" e aguarde a resposta (ex.: Junio).
7. Confirme se `.ai-doc/data/identity/identities.json` e `.ai-doc/data/live-state/windows/<WINDOW_ID>.json` refletem a persona escolhida (execute `npm run ai:assign` novamente se necessário).
8. Só então prossiga com planos/tasks conforme o protocolo padrão (`ai:new-task`, `ai:new-analysis`, etc.).
