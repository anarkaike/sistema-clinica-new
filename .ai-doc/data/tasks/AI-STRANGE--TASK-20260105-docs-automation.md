---
type: task
status: in_progress
priority: medium
owner: AI-INUYASHA (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
epic_id: null
clickup_id: 868gxmqgw
---

# Automação da geração de `/docs`

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Implantar um pipeline para ler `.ai-doc/data/...` e publicar a estrutura oficial em `/docs` sem esforço manual.

## 🎯 Objetivo
Automatizar a publicação de `/docs` a partir do SSoT em `.ai-doc/data/...`, reduzindo esforço manual e garantindo que os manuais reflitam sempre o estado atual do kernel.

## Contexto
A pasta `/docs` consolidou manuais, guias e tech stacks, mas depende de atualizações manuais. Já temos o SSoT em `.ai-doc/data/` (tasks, análises, tech stack, active-state), além de templates em `.ai-doc/ai-modules/___templates/assets/`. Precisamos de scripts que varram o projeto, identifiquem o que existe e gerem automaticamente os arquivos em `/docs`, mantendo a estrutura alinhada a `.ai-doc/structure-model`.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [`docs/README.md`](docs/README.md) – visão geral da central de conhecimento.
- [`docs/40--tech-manual/README.md`](docs/40--tech-manual/README.md) – seção mais extensa, boa candidata ao builder inicial.
- [`docs/55--tech-stack/README.md`](docs/55--tech-stack/README.md) – lista de tecnologias que deve ser sincronizada com o SSoT.

### 🔬 Análises Prévias
- (a criar) – abrir análise se surgir necessidade de especificação aprofundada para o pipeline.

### 📋 Tasks Relacionadas
- [AI-JAY--TASK-20260104-processar-queue.md](.ai-doc/data/tasks/AI-JAY--TASK-20260104-processar-queue.md) (Status: In-Dev) – mantém automações em dia e pode fornecer insumos para cron de builders.
- [AI-INUYASHA--TASK-20260104-dependency-audit-followup.md](.ai-doc/data/tasks/AI-INUYASHA--TASK-20260104-dependency-audit-followup.md) (Status: In-Dev) – garante que dependências estejam corretas antes de gerar docs.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/scripts/docs/generate-docs.js` – ponto atual de geração; precisa ser expandido ou modularizado.
- `.ai-doc/structure-model/` – blueprint da árvore publicada.
- `.ai-doc/data/memory/tech-stack.md` & `.ai-doc/data/analysis/active-state.json` – fontes que alimentarão os builders.

## 📚 Contexto Herdado (Análise)
Ainda não existe análise formal. Se surgirem decisões complexas (ex.: versionamento de templates ou múltiplos targets), criar uma análise em `.ai-doc/data/analysis/findings/` e referenciar aqui.

## Passo a Passo
- [x] Mapear quais seções de `/docs` serão 100% geradas (priorizar 55--tech-stack e 40--tech-manual/20--project-architecture-patterns).
- [x] Definir formato de entrada (JSON/MD) para cada builder usando dados em `.ai-doc/data/...`.
- [x] Criar script(s) em `.ai-doc/kernel/scripts/docs/` que leiam os dados e preencham os templates correspondentes.
- [x] Integrar script ao fluxo `generate-docs.js` ou adicionar novo comando npm (`npm run ai:docs-build`).
- [x] Registrar no changelog/auto-evolução e documentar o uso no README da pasta de scripts.

### Prioridade imediata (2026-01-05 05:32)
1. Inventário das seções 55--tech-stack e 40--tech-manual/20--project-architecture-patterns, indicando quais arquivos já possuem SSoT em `.ai-doc/data/...`.
2. Definição do formato de entrada para o builder de tech stack, consumindo `.ai-doc/data/memory/tech-stack.md`.
3. Prototipação do builder de `55--tech-stack` antes de acoplar ao `generate-docs.js`.

### Inventário das seções-alvo (2026-01-05 05:40)
- **55--tech-stack**: Pasta contém 1 `README` + 23 capítulos (`ant-design-vue.md`, `apexcharts.md`, `dayjs.md`, `flysystem-s3.md`, `fullcalendar.md`, `inertia.md`, `laravel-orion.md`, `laravel-sanctum.md`, `laravel.md`, `mailersend.md`, `php.md`, `phpunit.md`, `pinia.md`, `playwright.md`, `postgresql.md`, `redis.md`, `tailwind-css.md`, `tanstack-query.md`, `tooling-scripts.md`, `typescript.md`, `vee-validate-zod.md`, `vitest.md`, `vue.md`). O `README` já deveria ser auto-gerado mas aponta para um builder inexistente (`build-tech-stack.js`). Cada capítulo é manual, sem SSoT estruturado; precisarão de metadados por tecnologia em `.ai-doc/data/memory/tech-stack/` ou arquivo dedicado.
- **40--tech-manual/20--project-architecture-patterns**: Estrutura com 6 subpastas (`backend-patterns`, `business-patterns`, `database-patterns`, `design-patterns`, `frontend-patterns`, `tests-patterns`). Cada subpasta possui README + diversos capítulos (ex.: `backend-patterns` possui 13 arquivos como `controllers.md`, `services.md`, etc.). Atualmente não existe SSoT em `.ai-doc/data/` para esses conteúdos; precisamos definir se serão migrados para um formato declarativo (ex.: JSON/YAML por padrão arquitetural) antes de automatizar.

### Atualização 2026-01-05 05:55
- Criado SSoT estruturado em `.ai-doc/data/memory/tech-stack-items.json`, já preenchido com os 23 capítulos da pasta `55--tech-stack` (import automatizado pelo script `import-tech-stack-items.js`).
- Implementado builder `build-tech-stack-items.js`, que lê o JSON (ou `raw_markdown`) e publica todos os capítulos em `docs/55--tech-stack/*.md`.
- Integração concluída no fluxo `generate-docs.js`, garantindo execução automática dos scripts de import/build após o clone da estrutura.
- README/changelog atualizados com os novos comandos da Tech Stack; próxima frente é expandir automações para o Tech Manual.

### Atualização 2026-01-05 06:05
- Sincronizados todos os padrões de backend em `.ai-doc/data/memory/backend-patterns.json` através do `import-backend-patterns.js` (13 capítulos).
- Builder `build-backend-patterns.js` criado para publicar `docs/40--tech-manual/20--project-architecture-patterns/backend-patterns/*.md` diretamente do SSoT (com fallback para campos estruturados).
- `generate-docs.js` agora dispara automaticamente os scripts da Tech Stack e Backend Patterns, permitindo reconstruir `/docs` por completo em uma única execução.
- Changelog atualizado (versão `1.5.3`) e README dos scripts documenta os novos comandos; próximos passos: definir SSoT e builders para `frontend-patterns`.

## Plano de Implementação
1. Inventariar SSoT relevantes (`tech-stack.md`, tasks/análises) e mapear cada destino em `/docs`.
2. Prototipar builder para `55--tech-stack` consumindo `.ai-doc/data/memory/tech-stack.md`.
3. Estender builder para outras seções (ex.: `40--tech-manual`) e ajustar templates em `___templates`.
4. Integrar scripts ao pipeline (`generate-docs.js` ou novo comando) e documentar uso.
5. Registrar automação no changelog e alinhar com o time no Coffee Break.

## Definição de Pronto (DoD)
- [ ] Pelo menos uma seção (ex.: `55--tech-stack`) sendo gerada automaticamente a partir do SSoT.
- [ ] Scripts com instruções/documentação atualizadas no README correspondente.
- [ ] Entrada registrada no changelog descrevendo a automação.

## Observações Finais
Antes de expandir para todas as pastas, validar com o time quais seções podem ser sobrepostas por geração automática sem perder ajustes manuais (ex.: legados ou docs temporários).

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-STRANGE | Criação da task. |
| 2026-01-05 | AI-OrionZen | Adicionada seção de objetivo, plano e histórico conforme lint. |
| 2026-01-05 | AI-INUYASHA | Assumiu a task e definiu prioridades imediatas. |
