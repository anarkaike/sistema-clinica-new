---
description: 🔨 Protocolo: Trabalhar na Task
---
# Execute Protocol: ai-task-execute

1. **Mapeie o tipo/bundle**: consulte `@.ai-doc/data/quality/sensors-matrix.json` (schema 2.0) e escolha o `slug` (docs_task, frontend_feature, backend_feature, bugfix_hotfix, release_handoff, integration_external ou observability_snapshot) ou bundle (`docs_bundle`, `release_bundle`, `observability_bundle`, `critical_bundle`).\
   - Opcional: use `git diff` para saber quais áreas foram alteradas antes de escolher.
2. **Execute o motor**: `npm run ai:sensors -- <slug>` ou use os modos automáticos:
   - `npm run ai:sensors --from-git` detecta tipos via diff.
   - `npm run ai:sensors --bundle=<bundle> --run` executa os sensores obrigatórios + extras do bundle.
   - A saída mostra escopos, módulos, pipelines de CI e relatórios esperados para cada tipo.
3. **Registrar plano**:
   - Copie o trecho “Obrigatórios / Recomendados” retornado pelo script.
   - Cole na task `.ai-doc/data/tasks/AI-...` e no ClickUp correspondente.
   - Marque `✅` para sensores executados e registre justificativa para os recomendados não rodados.
4. **Execução automática (`--run`)**:
   - Capturar logs dos comandos (lint/tests/dashboard/health/etc.).
   - Anexar relatórios gerados (ex.: `.ai-doc/data/reports/*`) à task e ao ClickUp.
5. **Execução manual**:
   - Rodar todos os sensores obrigatórios individualmente.
   - Para cada sensor recomendado não executado, documentar o motivo na task e na resposta.
6. **Checklists & respostas**:
   - Atualize o template de resposta com o checklist real (use a seção “🟢 Checklist de Progresso”).
   - Quando disponível, rode o script MCP (`publish-clickup-checklist`) para marcar o checklist na task ClickUp.
7. **Handover final**:
   - Comentar na task/ClickUp com timestamps, saída do `ai:sensors` e links dos relatórios.
   - Registrar coffee-post/handoff se o bundle exigir (`release_bundle` / `critical_bundle`).
