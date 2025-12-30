---
description: 🌅 Ritual para novos chats sem contexto local
---
# Execute Protocol: ai-greeting-no-context

1. // turbo Execute `npm run ai:list-ids` na raiz do projeto para gerar o painel **🌅 Conselho de Personas**.
2. Copie **integramente** o painel impresso no terminal para a resposta inicial (sem resumos, sem prompts extras).
3. Pergunte explicitamente: "Qual identidade deseja usar?" (o usuário pode responder com número, nome ou codinome).
4. Assim que o usuário escolher, pergunte: "Seu nome?" e aguarde a resposta (ex.: Junio).
5. Abra o arquivo correspondente em `.ai-doc/ids/`, atualize `author`, `updated` e o bloco **Task Atual** com o novo contexto.
6. Só então prossiga com planos/tasks conforme o protocolo padrão (`ai:new-task`, `ai:new-analysis`, etc.).
