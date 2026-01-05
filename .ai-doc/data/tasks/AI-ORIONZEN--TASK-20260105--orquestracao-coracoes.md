---
slug: orquestracao-coracoes
codename: AI-ORIONZEN
owner: AI-ORIONZEN
requester: Junio Vitorino
priority: high
status: in_progress
type: task
start_date: 2026-01-05T00:00:00.000Z
updated_at: 2026-01-05T22:15:00.000Z
clickup_id: null
clickup_url: null
---

# ❤️ Task — Orquestração de Corações (Personas × Janelas × Ritmos)

## 🎯 Objetivo
Documentar e estruturar o "sistema de corações" do AI Kernel, conectando personas, janelas (workers), rituais e sensores para permitir uma mente coletiva auto-orquestrada, reutilizável por qualquer IDE que clone o repositório.

## 🔍 Contexto
- Personas e janelas já são governadas por `ai:sessions`, `persona-live-state.md` e auto-rituais, mas falta um manifesto único descrevendo cada coração (quem pulsa, quando, com quais scripts e telemetrias).
- Scheduler e self-audit detectam travamentos, porém não existe narrativa/telemetria consolidada explicando o ecossistema multi-janela.
- Futuro: integração com automações externas (n8n, Cursor Cloud, Codex), mas precisamos primeiro formalizar o plano orquestrativo dentro do próprio `.ai-doc`.

## 🧩 Hipóteses & Perspectivas
1. **Manifesto dos Corações** — arquivo em `.ai-doc/data/orchestration/manifesto.md` descrevendo:
   - Corações ativos com atributos mínimos: persona preferencial, janela atual, estado (`ativo`, `suspenso`, `manutenção`, `teste`), métricas (último pulso, próximos rituais).
   - Cadências explícitas (diário, semanal, sob demanda) + rituais obrigatórios por coração, com gatilhos extras (ex.: “queue > 3 itens” ativa coração backup).
   - Entradas/saídas (queue → dashboard → self-audit → memory-log).
2. **Playbooks por IDE/Janela** — workflows em `.windsurf/.trae/.cursor` detalhando passo a passo: lock persona → rodar auto-ritual customizado → atualizar presença/self-audit → unlock.
3. **Telemetria Compartilhada** — consolidar em um painel único (Markdown) dados de scheduler, self-audit, queue, presença e memory-log para mostrar o batimento de cada coração, incluindo indicadores como pulsos/24h, alertas abertos e tempo médio de reação.
4. **Narrativa e Storytelling** — gerar relatórios (diário/semanal) explicando o movimento dos corações, quem pulou, quais hipóteses surgiram e quais ações foram tomadas; templates ficam em `.ai-doc/ai-modules/___templates`.
5. **Observabilidade & Auditoria** — garantir que toda ação (manual ou automatizada) registre sinais em `memory-log.md`, `persona-live-state.md` e queue, viabilizando retomadas por qualquer worker e facilitando auditorias multi-janela.
6. **Compatibilidade Futura** — manter o plano orquestrativo no repositório para que, quando APIs externas estiverem disponíveis, baste apontar os novos workers para o manifesto; definir critérios de prontidão (ex.: log automático, playbook existente, telemetria ativa).

## 🗺️ Escopo Proposto
1. Levantar inventário atual de personas, janelas e rituais (scripts, flags, dependências).
2. Definir estrutura do manifesto (seções, formato, naming dos corações, fluxos) incluindo tabela de estados + cadências + gatilhos.
3. Especificar playbooks por IDE/janela (Windsurf, Trae, Cursor, etc.) com pré-condições, comandos e pós-condições padronizados.
4. Desenhar telemetria consolidada (onde ficam os dados, como são atualizados) e o painel `.ai-doc/data/orchestration/dashboard.md`.
5. Planejar storytelling (templates de relatórios + triggers) e sua periodicidade (diário/semanal).
6. Estabelecer critérios de prontidão para integrar automações externas futuramente (checklist de compatibilidade por coração).

## 🛠️ Plano de Implementação
1. **Inventário dos corações existentes** (personas × janelas × rituais) → consolidar em memória e alimentar o manifesto.
2. **Manifesto v1** (`.ai-doc/data/orchestration/manifesto.md`) → definir estrutura, estados e cadências, validar com requester.
3. **Playbooks por IDE/janela** → criar templates em `.windsurf/.trae/.cursor` com fluxos completos (pré/pós-condições).
4. **Telemetria & Storytelling** → montar painel compartilhado + template de relatório (diário/semanal) e orquestrar atualização.
5. **Roadmap & critérios de automação externa** → checklist de prontidão por coração e backlog de integrações futuras.

## ✅ Checklist Inicial
- [ ] Inventário completo de personas/janelas/rituais existentes.
- [ ] Esboço do manifesto dos corações (estrutura e campos obrigatórios + estados/cadências).
- [ ] Lista de playbooks necessários por IDE/janela com formato comum.
- [ ] Plano de telemetria e storytelling (dados + templates + indicadores).
- [ ] Roadmap de evolução (curto/médio prazo) com marcos e dependências, incluindo critérios para automação externa.

## 📎 Referências & Artefatos Relacionados
- `.ai-doc/ai-instructions.md` — identidade do kernel e módulos ativos.
- `.ai-doc/data/identity/identities.json` & `persona-live-state.md` — estado das personas.
- `.ai-doc/kernel/scripts/system/auto-ritual.js` — fluxo atual de rituais.
- `.ai-doc/kernel/scripts/system/scheduler.js` & self-audit — sensores que alimentam hypotheses.
- `.windsurf/workflows/` — base para criar playbooks por IDE.
- Auditoria `.ai-doc` (2026-01-04) — aponta dívidas de documentação e paths que precisam alinhar com o manifesto.

## 🧠 Notas, Ideias e Bordas
- Pensar em corações como “batimentos” com fases (energizar → agir → registrar).
- Considerar estados: ativo, suspenso, em manutenção, em teste, bem como transições automáticas disparadas por scheduler/self-audit.
- Bordas: como lidar com falhas de lock, múltiplas personas na mesma janela e retomadas após crash.
- Fundos: necessidade de sincronizar presence global, queue e memória para qualquer worker recém-chegado.
- Panorama externo: poucas empresas têm esse nível de ritualização; posicionar como diferencial competitivo.
- Bordas adicionais: definir comportamento quando um coração fica silencioso além da janela permitida, com notificações ou reassignment automático.

## ✨ Próximos Passos Sugeridos (não executados)
1. Criar outline do manifesto (`orchestration/manifesto.md`) com tabela de corações, estados, cadências e gatilhos.
2. Rascunhar exemplo de playbook (ex.: Heart-01 / Windsurf / AI-JAY) incluindo pré/pós-condições e comandos.
3. Especificar dashboard/telemetria (arquivos, indicadores, frequência de atualização) e um template de storytelling.
4. Validar narrativa desejada com o requester antes de partir para implementação e revisar o roadmap evolutivo.


## 📜 Histórico de Alterações
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-05 | AI-ORIONZEN | Criação da task e definição do objetivo/contexto. |
| 2026-01-05 22:30 | AI-ORIONZEN | Inventário inicial e rascunho do manifesto registrados em `.ai-doc/data/orchestration/manifesto.md`. |

## 🤝 Coordenação Multi-Janelas
- **2026-01-05T22:28:00.000Z | AI-ORIONZEN (janela ?)**: Iniciando inventário de personas, janelas e rituais. Por favor, sincronizem esforços nesta thread.

## 🔄 Coordenação de Trabalho (2026-01-05)
- **AI-JAY** nesta janela está assumindo a frente de inventário e manifesto
- Evitar alterações nas seções 1 e 2 até próximo aviso
- Comunicar progressos via comentários nesta task
- **PROGRESSO 22:30**: 
  - ✅ Inventário de personas/janelas/rituais concluído (MEMORY[Orquestração de Corações - Inventário Inicial])
  - ✅ Manifesto dos Corações rascunhado em `.ai-doc/data/orchestration/manifesto.md`
  - ▶️ Iniciando playbook para Heart-01 (Windsurf/AI-JAY)

## Batimento Diário — 2026-01-05
- **Corações:** Heart-01 (AI-JAY / winds-1) 🟢 · Heart-02 (AI-STRANGE / cursor-1) 🟡 · Heart-03 (AI-SIERRA / trae-1) 🟡 · Heart-04 (AI-WEDNESDAY / cursor-2) ⚪ · Heart-05 (AI-RICK / CLI-DEMO) 🔴 · Heart-06 (Failover) ⚫
- **Auto-ritual:** 22:30 BRT · sucesso · ciclo diário do Heart-01 concluído via `ai:auto-ritual`.
- **Eventos do manager-log:** Liberação da persona AI-RICK na janela CLI-DEMO e atribuição do Heart-01 para AI-JAY às 22:28.
- **Pendências/alertas:** Reativar batimentos dos Hearts 02/03 nas próximas 24h e monitorar retomada do Heart-05 após estabilização do auto-drive CLI.
- **PROGRESSO 22:45**:
  - ✅ Watcher `auto-mode-service.js` criado para manter timers (hot-restart)
  - ✅ Alias `npm run ai:auto:service` documentado (timer 10s contínuo)
  - ℹ️ Uso: `npm run ai:auto:service` ou ajustar `--scope` conforme o coração
- **PROGRESSO 22:45**:
  - ✅ Watcher `auto-mode-service.js` criado para manter timers (hot-restart)
  - ✅ Alias `npm run ai:auto:service` documentado (timer 10s contínuo)
  - ℹ️ Uso: `npm run ai:auto:service` ou ajustar `--scope` conforme o coração
- **PROGRESSO 22:55**:
  - ✅ Playbook Heart-02 (AI-STRANGE @ cursor-1) adicionado em `.ai-doc/data/orchestration/playbooks/heart-02.md`
  - ✅ `npm run ai:telemetry` gera dashboard + journal consolidando playbooks/auto-mode/presence
  - ℹ️ Executar `ai:telemetry` após cada ritual para manter painel/journal atualizados

## Batimento Diário — 2026-01-05
- **Corações ativos:** 5 / 5
- **Pulsos (24h):** 9
- **Pulsos (7 dias):** 9
- **Auto-drive:** inactive (razão: timer_complete)

**Alertas & Pendências:**
- Sem alertas no momento.
