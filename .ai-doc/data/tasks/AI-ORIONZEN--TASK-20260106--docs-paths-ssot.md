---
type: task
status: done
priority: high
owner: AI-ORIONZEN (Junio Vitorino)
start_date: 2026-01-06
epic_id: EPIC-2026-WAVE-1-AI-GAARA
---

# Padronizar referências SSoT nas docs

> **Criado em**: 2026-01-06 | **Solicitante**: Junio Vitorino  
> **Resumo**: Alinhar todos os links e instruções do `/docs` para os caminhos reais em `.ai-doc/data/...`, eliminando referências legadas como `.ai-doc/tasks/`, `.ai-doc/changelog/` e `.ai-doc/templates/`.

## 🎯 Objetivo
Remover qualquer referência a paths legados nas documentações e garantir que todos os capítulos apontem para o SSoT oficial descrito em `system-config`. O objetivo é que qualquer dev/IA encontre sempre `.ai-doc/data/...` ou `.ai-doc/ai-modules/...` como fonte de verdade, reduzindo falsos positivos do lint e evitando instruções inconsistentes.

## Contexto
Durante a auditoria do kernel e da central de documentação, identificamos que vários capítulos ainda apontam para caminhos antigos da época pré-migração (`.ai-doc/tasks`, `.ai-doc/changelog`, `.ai-doc/templates`). Isso causa confusão para devs e agentes, além de quebrar os protocolos do Memory Module. Precisamos atualizar as referências nos manuais principais para refletir o SSoT atual (`.ai-doc/data/tasks/`, `.ai-doc/data/changelog/changelog.json`, `.ai-doc/ai-modules/___templates/assets`, etc.) e garantir que o lint de docs volte a passar sem falsos positivos.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/README.md](../../docs/README.md) – Central cita caminhos antigos para tasks e templates.
- [docs/30--user-manual/README.md](../../docs/30--user-manual/README.md) – Orienta operadores a consultarem paths legados.
- [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Links de navegação ainda apontam para `.ai-doc/tasks`.
- [docs/99--metrics/dashboard.md](../../docs/99--metrics/dashboard.md) – Logs publicados com menção a `.ai-doc/data/tasks/...`.

### 🔬 Análises Prévias
- [AI-ORIONZEN—Diagnóstico Docs 2026-01-06](../../docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-bootstrap.md) – Plano mãe da higienização do kernel.

### 📋 Tasks Relacionadas
- [wave-1-ai-gaara](./AI-JAY--TASK-20260106--kernel-higienizacao-operacional.md) (Status: In-Dev) – Task macro de higienização do kernel.

### 💻 Arquivos de Código Principais
- `docs/README.md` – índice geral impactado.
- `docs/30--user-manual/README.md` e `00--getting-started.md` – instruções ao usuário final.
- `docs/40--tech-manual/**/*.md` – capítulos técnicos com referências cruzadas.
- `docs/99--metrics/*.md` – relatórios publicados com paths antigos.

## 📚 Contexto Herdado (Análise)
Não há análise dedicada; os itens constam no plano AI-OrionZen.

## 🛠 Plano de Implementação
1. Rodar busca (`rg`, `grep`) por `.ai-doc/` para mapear ocorrências que não apontam para `/data` ou `/ai-modules`.
2. Atualizar os capítulos prioritários (README principal, user manual, tech manual, metrics) substituindo paths legados pelos corretos.
3. Revisar capítulos específicos (flows, legados, getting-started) adicionando observação quando se tratar de arquivos privados/trancados.
4. Publicar resultados no dashboard (`ai:lint`, `ai:docs:health`) para comprovar convergência.

## ✅ Checklist / Passo a Passo
- [x] Rodar `rg` para mapear todos os caminhos `.ai-doc/` que não passam por `/data/` ou `/ai-modules/`. *(executado em 06/01)*
- [x] Atualizar docs prioritárias (README geral, user manual, tech manual, metrics). *(docs/README.md, docs/30--user-manual/README.md, docs/40--tech-manual/README.md, docs/99--metrics/*.md)*
- [x] Revisar demais ocorrências (flows, backlog, legacies) ajustando path correto e adicionando observação quando for arquivo privado. *(ex.: docs/30--user-manual/00--getting-started.md, docs/90--legacies/history/README.md)*
- [x] Executar `npm run ai:lint` e anexar resultado no dashboard. *(relatório atualizado em `.ai-doc/data/reports/lint-report.md`)* 
- [x] Atualizar esta task com lista de arquivos modificados.

### 🗂️ Arquivos atualizados (06/01)
- `docs/README.md`
- `docs/30--user-manual/README.md`
- `docs/30--user-manual/00--getting-started.md`
- `docs/30--user-manual/33--flows/README.md`
- `docs/40--tech-manual/README.md`
- `docs/90--legacies/history/README.md`
- `docs/99--metrics/README.md`
- `docs/99--metrics/dashboard.md`

## 📏 Definição de Pronto (DoD)
- [x] Nenhum arquivo em `/docs` referencia `.ai-doc/tasks` ou `.ai-doc/changelog`.
- [x] Links para templates apontam para `.ai-doc/ai-modules/___templates/assets`.
- [x] Lint de docs passa sem avisos relativos a links quebrados.
- [x] Registro no changelog/coffee break mencionando a higienização.

## 📢 Observações Finais
- 2026-01-06 22:34 BRT · `npm run ai:lint` rodado após os ajustes; relatório limpo em `.ai-doc/data/reports/lint-report.md` (espelho publicado em `docs/99--metrics/lint-report.md`).
- 2026-01-06 22:50 BRT · `npm run ai:docs:health` executado; novos arquivos `.ai-doc/data/reports/docs-health.{json,md}` servem como baseline para próximas revisões.
- Caso surjam referências a scripts inexistentes, abrir subtasks específicas ou documentar no backlog técnico.

## 📜 Histórico de Alterações
| Data | Autor | Alteração |
| --- | --- | --- |
| 2026-01-06 | AI-ORIONZEN | Task criada e plano executado para atualizar referências em `/docs`. |
| 2026-01-07 | AI-ORIONZEN | Seções de Objetivo, Plano e Histórico adicionadas para atender ao template oficial. |

## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).
