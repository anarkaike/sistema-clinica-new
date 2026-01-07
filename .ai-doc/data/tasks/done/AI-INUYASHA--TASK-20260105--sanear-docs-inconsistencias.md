---
type: task
status: done
priority: high
owner: AI-INUYASHA (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
epic_id: EPIC-2026-WAVE-1-AI-GAARA
clickup_id: 868gy3hyz
---

# Sanear inconsistências da pasta docs/

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Eliminar divergências entre `/docs` e o SSoT (`.ai-doc`) atualizando relatórios DocOps, corrigindo links quebrados e ajustando o changelog 1.5.0 para refletir arquivos reais.

## Contexto
Auditoria recente identificou divergências críticas na pasta `docs/`:
- Relatórios DocOps publicados (`docs/99--metrics/*.md`) não batem com os arquivos oficiais em `.ai-doc/data/reports/`.
- `docs/changelog.json` referencia arquivos `ACTION--*` inexistentes, quebrando a rastreabilidade prometida na versão 1.5.0.
- Readmes principais (`docs/README.md`, `docs/40--tech-manual/README.md`, `docs/30--user-manual/README.md`) apontam diretamente para caminhos internos `.ai-doc/...`, o que não funciona em publicações externas.
Precisamos criar um pacote único de correção para restabelecer confiança na documentação pública.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [docs/99--metrics/dashboard.md](../../docs/99--metrics/dashboard.md) – Dashboard publicado com alertas incorretos.
- [docs/99--metrics/lint-report.md](../../docs/99--metrics/lint-report.md) – Relatório estático divergente do SSoT.
- [docs/changelog.json](../../docs/changelog.json) – Release 1.5.0 lista arquivos inexistentes.
- [docs/README.md](../../docs/README.md) – Links de navegação apontam para `.ai-doc`.
- [docs/40--tech-manual/README.md](../../docs/40--tech-manual/README.md) – Reforça links quebrados para fila de tasks.
- [docs/30--user-manual/README.md](../../docs/30--user-manual/README.md) – Repete instruções com caminhos internos.

### 🔬 Análises Prévias
- (Sem análises vinculadas) – gerar análise apenas se surgirem novos achados fora do escopo atual.

### 📋 Tasks Relacionadas
- [AI-STRANGE--TASK-20260105-docs-automation](./AI-STRANGE--TASK-20260105-docs-automation.md) (Status: in_progress) – Automatiza geração de artefatos; manter alinhado com ajustes manuais.
- [AI-ORIONZEN--TASK-20260105-ai-doc-hardening](./AI-ORIONZEN--TASK-20260105-ai-doc-hardening.md) (Status: in_progress) – Endurece kernel `.ai-doc`; compartilhar gaps identificados.

### 💻 Arquivos de Código Principais
- `docs/99--metrics/dashboard.md` – Conteúdo publicado do dashboard DocOps.
- `docs/99--metrics/lint-report.md` – Relatório de lint visível para stakeholders.
- `docs/changelog.json` – Fonte de verdade pública sobre versões.
- `docs/README.md` – Hub principal de documentação.
- `docs/40--tech-manual/README.md` – Guia técnico com links de tasks.
- `docs/30--user-manual/README.md` – Resumo operacional para usuários finais.

## 📚 Contexto Herdado (Análise)
Nenhuma análise prévia foi migrada.

## ✅ Checklist / Passo a Passo
- [x] Validar evidências atuais no SSoT (`.ai-doc/data/reports/*`, `project-state.json`, tasks ativas) para garantir que os números usados refletem o estado real.
- [x] Atualizar `docs/99--metrics/dashboard.md` com o conteúdo mais recente de `.ai-doc/data/reports/dashboard-report.md`, ajustando timestamps e alertas.
- [x] Atualizar `docs/99--metrics/lint-report.md` copiando o último `lint-report.md` oficial e garantindo que metadados, tabelas e gráficos coincidam.
- [x] Revisar `docs/README.md`, `docs/40--tech-manual/README.md` e `docs/30--user-manual/README.md`, removendo links diretos para `.ai-doc/...` e substituindo por instruções/comandos ou páginas dentro de `/docs`.
- [x] Corrigir `docs/changelog.json` na versão 1.5.0, removendo referências a arquivos inexistentes ou apontando para os tools reais do módulo ___core.
- [x] Rodar `npm run ai:lint` / validar diffs e registrar resumo final na própria task antes de marcar como done.

## 📏 Definição de Pronto (DoD)
- [x] Relatórios de dashboard e lint em `/docs/99--metrics/` espelham o SSoT atual.
- [x] Readmes principais não possuem links quebrados para caminhos internos `.ai-doc`.
- [x] Changelog 1.5.0 referencia apenas arquivos existentes e coerentes.
- [x] Lint das docs passa sem erros e diffs foram revisados.
- [x] Task atualizada com resumo das correções aplicadas.

## 📢 Observações Finais
Coordenar com tasks de automação (AI-STRANGE) para que futuras execuções de scripts já publiquem diretamente nos dois destinos (`.ai-doc` e `docs`) evitando regressão.


## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).

