---
description: 🔨 Protocolo: Trabalhar na Task
---
# Execute Protocol: ai-task-execute

1. Identifique o tipo de entrega ativo (docs, frontend feature, backend feature, bugfix, release, integração etc.) na task.
2. Abra `@.ai-doc/data/quality/sensors-matrix.json` e confirme os sensores obrigatórios e recomendados para o tipo selecionado.
3. Registre na task o plano de sensores (quais comandos serão executados e quando).
4. Rode cada sensor obrigatório (ex.: `npm run ai:lint`, `npm run test`, `npm run test:e2e`, `ai:dashboard`, `ai:health`, `ai:insights:sync-clickup`).
5. Considere sensores recomendados relevantes e registre o motivo se optar por não executá-los.
6. Salve evidências nos caminhos SSoT (ex.: `.ai-doc/data/reports/lint-report.md`, `.ai-doc/data/reports/dashboard-report.md`) e linke na task.
7. Atualize a resposta/template ativo com os sensores executados e recomendações pendentes.
