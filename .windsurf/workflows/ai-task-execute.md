---
description: 🔨 Protocolo: Trabalhar na Task
---
# Execute Protocol: ai-task-execute

1. Identifique o tipo de entrega ativo (docs, frontend, backend, bugfix, release, integração, observabilidade).
2. Rode `npm run ai:sensors -- <slug>` **ou** use os modos automáticos:
   - `npm run ai:sensors --from-git` para detectar tipos via diff.
   - `npm run ai:sensors --bundle=<bundle> --run` para executar pacotes completos.
   - Todos os dados vêm de `@.ai-doc/data/quality/sensors-matrix.json`.
3. Registre o plano retornado na task/ClickUp (copie o trecho de saída e marque `required`/`recommended`).
4. Se usar `--run`, capture os logs dos comandos (lint/tests/dashboard/etc.) e anexe os arquivos gerados no SSoT.
5. Se optar por execução manual, rode cada sensor obrigatório e justifique os recomendados não executados.
6. Atualize a task e o cartão ClickUp com timestamps/resultados (checklist automático em andamento via MCP).
7. Atualize o template de resposta com o status dos sensores e próximos passos.
