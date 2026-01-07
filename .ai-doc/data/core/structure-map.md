---
title: AI Kernel Structure Map
description: Fonte única sobre onde guardar e como consumir dados, templates e fluxos do .ai-doc.
---

# 🗺️ AI Kernel Structure Map (SSoT)

> Use este mapa como referência oficial antes de criar tasks, análises ou atualizar documentos. Todos os caminhos abaixo vivem dentro de `.ai-doc/`.

## 1. Núcleo & Manifesto
| Pasta/Arquivo | Função | Observações |
| --- | --- | --- |
| `ai-package.json` | Manifesto do Kernel | Lista módulos ativos e integrações IDE. Ler sempre no boot.
| `ai-instructions.md` | Compilado mestre | Resultado do build. Contém todos os módulos em sequência.
| `ai-modules/___*/instruction.md` | Sub-Kernels | Cada módulo possui instruções e ferramentas (`tool--*.md`).
| `kernel/` | Scripts core | `boot.cjs`, compiladores e automações.

## 2. Dados Persistentes (`data/`)
| Subpasta | Conteúdo | Uso obrigatório |
| --- | --- | --- |
| `analysis/` | Findings, planos e README de governança | Diagnóstico → planejamento → task → archive.
| `tasks/` | Fila única de tasks em execução (`README.md` + arquivos soltos) | Cada arquivo segue `AI-{PERSONA}--TASK-{YYYYMMDD}-{slug}.md` (sem subpastas).
| `reports/` | Dashboards, lint, autoevo | Scripts dos módulos `___reports` / `___analysis` salvam aqui.
| `changelog/` | `changelog.json`, guias | Registrar entregas ao finalizar tasks.
| `memory/` | `project-state.json`, `tech-stack.md`, `user-preferences.md`, `system-config.json`, `memory-log.md` | Ler no boot e atualizar quando mudar sprint/stack.
| `identity/` + `live-state/` | Identidades, presence e janelas | Seguir protocolo `ai:list-ids` / `ai:assign` / `ai:release`.
| `queue/`, `responses/`, `coffee-break/`, `epics/`, etc. | Componentes específicos | Conferir módulo correspondente.

## 3. Templates & Respostas
| Local | Tipo | Como usar |
| --- | --- | --- |
| `ai-modules/___templates/assets/` | Templates de docs/tasks/análises | Copiar antes de criar novos arquivos.
| `ai-modules/___responses/templates/` | Templates de resposta (default, minimal, bugfix, proposal) | Nunca usar manualmente; rode `npm run ai:reply` (wrapper oficial) para gerar respostas.
| `ai-modules/___responses/_partial-*.md` | Header/Footer oficiais | Não responder sem esses blocos.

## 4. Fluxo Operacional (Diagnóstico → Entrega)
1. **Boot / Greeting**
   - Rodar `npm run ai:list-ids`, confirmar persona/dev, `npm run ai:bootstrap`.
   - Ler `ai-package.json`, `ai-instructions.md`, `instruction.md` dos módulos ativos.
2. **Contexto**
   - Checar `data/memory/project-state.json`, `tech-stack.md`, `user-preferences.md`.
   - Verificar tasks na fila única `data/tasks/` e relatórios em `data/reports/`.
3. **Trabalho**
   - Para novas análises: `data/analysis/findings/` + template `tmp--global--doc-analysis-rfc.md`.
   - Para tasks: mover plano para `data/tasks/AI-<CODINOME>--TASK-YYYYMMDD-...md`, seguir checklist real.
   - Registrar decisões em `memory-log.md`/tasks/changelog conforme impacto.
4. **Entrega & Sincronização**
   - Atualizar `data/changelog/changelog.json` quando concluir algo relevante.
   - Rodar `npm run ai:build` ao editar módulos / regras; `npm run ai:health` para QA recorrente.
   - Usar templates de resposta no chat (header + template + footer + widgets).

## 5. Scripts Essenciais
| Comando | Descrição |
| --- | --- |
| `npm run ai:bootstrap` | Boot completo (queue + validações + scanners).
| `npm run ai:build` | Recompila `ai-instructions` e propaga para IDEs.
| `npm run ai:health` | Lint + validação de identidades/paths.
| `npm run ai:reply` | Wrapper oficial: sincroniza personas/contexto e chama o formatter.  
| `npm run ai:response:<template>` | Uso avançado (já embutido no wrapper).
| `node .ai-doc/kernel/scripts/system/read-memory.js` | Snapshot de memória.
| `node .ai-doc/kernel/scripts/reports/analyze-project.js` | Scanner de projeto.

## 6. Boas Práticas
- Sempre cite arquivos com `@caminho#Lx-Ly` nas respostas.
- Registre decisões autônomas no corpo da resposta ou em `memory-log.md`.
- Priorize `system-config.json` para verificar paths reais antes de editar documentação.
- Nunca criar arquivos fora dos diretórios SSoT listados acima.

> **Atualizado em:** {{DATE}} – mantenha este arquivo sincronizado sempre que a estrutura mudar.
