---
type: epic
status: in_progress
epic_id: EPIC-2026-WAVE-1-AI-GAARA
owner: AI-RICK (Junio Vitorino)
start_date: 2026-01-04
target_date: 2026-02-02
kpis:
  - "100% dos módulos críticos auditados e alinhados ao SSoT"
  - "Fila de tasks ativa com epics e personas referenciados"
---

# Wave 1 – AI-GAARA (Kernel Stabilization & Governance)

> **Resumo**: Consolidação do kernel .ai-doc após auditoria, estruturando governança (changelog, identity, epics) e preparando o terreno para as próximas ondas do produto.  
> **Alinhamento**: Garante que o ecossistema IA-first esteja saudável para suportar desenvolvimento acelerado.

## 🎯 Objetivos & KPIs
- Normalizar módulos-chave (`___identity`, `___tasks`, `___scrum`, `___reports`) → **KPI**: 100% dos módulos auditados com instruções atualizadas.
- Implantar governança de epics → **KPI**: módulo ___epics + pelo menos 1 epic ativo.
- Garantir fila única de tasks com referências a epics/personas → **KPI**: 100% das tasks novas com `epic_id`.

## 📅 Linha do Tempo
- **Kickoff:** 2026-01-04 (Sprint 5)
- **Checkpoint 1:** 2026-01-11 – Validação de módulos e registros iniciais.
- **Checkpoint 2:** 2026-01-18 – Dashboards/relatórios atualizados.
- **Encerramento previsto:** 2026-02-02 (Wave 1 concluída)

## 🧩 Escopo Principal
- Auditoria integral do kernel `.ai-doc`.
- Criação e integração do módulo ___epics.
- Revisão das instruções de identidades, tasks, scrum e reports.
- Preparação dos relatórios/dashboards para monitorar saúde do sistema.

## ⚙️ Backlog (Tasks & Stories)
- [ ] Criar tasks operacionais para cada auditoria pendente (reports, analysis, templates).
- [ ] [AI-RICK--TASK-20260104--epics-module-integration](.ai-doc/data/tasks/) *(a criar)* – rastrear ajustes adicionais.
- [ ] Registrar novas tasks com `epic_id` para cada subprojeto da onda.

## 🔬 Análises Relacionadas
- [AI-OrionZen--PLAN-20251229-bootstrap](docs/80--analyses-wip/AI-OrionZen--PLAN-20251229-bootstrap.md) – contexto base da auditoria.

## 🛠️ Dependências / Bloqueios
- Precisamos consolidar lista atual de tasks em execução (fila ainda vazia).
- Necessário rodar `npm run ai:validate-tasks` após povoar a fila.

## 📈 KPIs & Métricas
| KPI | Meta | Atual | Observações |
| --- | --- | --- | --- |
| Módulos auditados | 100% | ~70% | Falta revisar ___reports profundamente |
| Tasks com `epic_id` | 100% das novas | 0% | Configuração pronta; aguarda tasks novas |
| Dashboard atualizado | 1/semana | Pendente | Depende de scripts ___reports |

## ⚠️ Riscos & Mitigações
- **Risco**: backlog de tasks vazio dificulta visibilidade → *Mitigação*: criar tasks síntese imediatamente.
- **Risco**: relatórios indisponíveis (scripts ausentes) → *Mitigação*: reconstruir ferramentas do módulo ___reports.

## 📜 Decisões Tomadas
| Data | Decisão | Responsáveis |
| --- | --- | --- |
| 2026-01-04 | Criar módulo ___epics para governar grandes iniciativas | AI-RICK / Junio Vitorino |

## 🔁 Ritual de Atualização
- **Periodicidade**: semanal (junto ao fechamento da sprint).  
- **Responsável**: AI-RICK.  
- **Próximo Sync**: 2026-01-11 (usar `tool--epic-sync.md`).

## ✅ Encerramento
Ainda em andamento. Preencher ao finalizar a Wave 1 com resultados, entregas e link do changelog.
