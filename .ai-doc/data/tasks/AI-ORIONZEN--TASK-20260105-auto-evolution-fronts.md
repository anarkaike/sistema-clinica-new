---
type: task
status: in_progress
priority: high
owner: AI-OrionZen (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
tags:
  - auto-evolution
  - kernel
  - documentation
links:
  - label: lint report atual
    url: ../reports/lint-report.md
clickup_id: 868gxmqgp
---

# Auto-Evolução: Automação Docs + Orquestração Queue + Respostas Empáticas

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Estruturar e executar as três frentes de evolução contínua sugeridas pelo agente (automação de geração dos docs, orquestração das tasks automáticas e refinamento dos templates de resposta com empatia contextual).

## 🎯 Objetivo
Garantir que o kernel mantenha documentação fiel ao SSoT, queue/insights automatizados sob controle e respostas consistentes com o painel de personas + guia de empatia.

## Contexto
- Kernel está saudável (ai:health verde) e pronto para ampliar automações.
- Já existem scripts-base (`generate-docs`, `lint-docs`, queue insights) que podem ser evoluídos.
- O módulo ___responses ganhou snippet de empatia e precisa ser replicado nos templates/protocolos restantes.

## Mapa de Contexto
### 📚 Documentação Relacionada
- `.ai-doc/kernel/scripts/docs/generate-docs.js`
- `.ai-doc/data/reports/lint-report.md`
- `.ai-doc/ai-modules/___responses/_partial-footer.md`
- `.windsurf/workflows/ai-*.md`

### 🔬 Análises / Tasks Conectadas
- `AI-RICK--TASK-20260104-poc-vitest4.md` — referência de estrutura correta.
- `AI-STRANGE--TASK-20260105-docs-automation.md` — alimentará a frente 1 (pode virar subtask).

### 💻 Arquivos Principais
- `.ai-doc/data/tasks/*.md` (fila única)
- `.ai-doc/kernel/scripts/docs/*.js`
- `.ai-doc/ai-modules/___responses/tools/*.md`

## Passo a Passo
### Frente 1 — Automação de Docs
- [ ] Mapear quais seções de `/docs` serão geradas só a partir do SSoT (priorizar `55--tech-stack` e `40--tech-manual`).
- [ ] Ajustar/estender `generate-docs.js` ou criar novo script para consumir `.ai-doc/data/memory/*` e produzir MDs finais.
- [ ] Registrar instruções de uso e integrar no pipeline (`npm run ai:docs-build`).

### Frente 2 — Orquestração de Tasks Automáticas
- [ ] Catalogar insights automáticos existentes (`queue`, `lint`, `auto-consciousness`).
- [ ] Criar rotina que converta insights em tasks padronizadas (incluindo checklist e histórico) automaticamente.
- [ ] Definir alertas para quando houver mais de N insights sem conversão.

### Frente 3 — Respostas & Empatia Contextual
- [ ] Revisar todos os templates (`tool--tpl-*`, workflows) para garantir citação do painel `ai:list-ids` + snippet de empatia.
- [ ] Criar exemplo de greeting completo aplicando painel + snippet.
- [ ] Atualizar documentação do módulo ___responses destacando o checklist de empatia.

## Plano de Implementação
1. Priorizar Frente 1 (automação de docs) para alinhar `/docs` ao SSoT.
2. Em seguida, estruturar job para insights automáticos (Frente 2).
3. Finalizar refinando templates/workflows (Frente 3).

## DoD
- [ ] Scripts/doc builders capazes de gerar ao menos uma seção automaticamente.
- [ ] Rotina/documento descrevendo o fluxo de insights → tasks padronizadas.
- [ ] Templates/workflows atualizados com painel + empatia e exemplo publicado.

## Observações
- Cada frente pode virar subtask se crescer demais; esta task funciona como trilho mestre.

## 📒 Atualizações
### 2026-01-05 00:30 — Levantamento inicial (Frente 1)
- Identifiquei que os builders atuais vivem em `.ai-doc/kernel/scripts/docs/` e ainda exigem etapa manual para sincronizar `55--tech-stack` e `40--tech-manual`.
- Próximo passo: mapear quais arquivos em `.ai-doc/data/memory/` e `.ai-doc/data/analysis/` devem ser tratados como SSoT para esses diretórios e desenhar o formato de saída automático.

### 2026-01-05 01:00 — Inventário de SSoT de memória
- Levantei os arquivos disponíveis em `.ai-doc/data/memory/`: `project-state.json`, `tech-stack.md`, `user-preferences.md`, `system-config.json`, `me.json` e `memory-log.md`.
- Esses arquivos vão alimentar o builder (especialmente `tech-stack.md` + `project-state.json`). Próximo passo: definir schema de entrada/saída para o script e começar PoC do `55--tech-stack`.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-05 | AI-OrionZen | Task criada e frentes detalhadas. |
