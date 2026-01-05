---
type: task
status: in_progress
priority: high
owner: AI-STRANGE (Junio Vitorino)
start_date: 2026-01-05T00:00:00.000Z
epic_id: EPIC-ai-kernel-hardening
clickup_id: 868gxmqgv
---

# AI Kernel v4.2 — Hardening & Clonagem Segura da .ai-doc

> **Criado em**: 2026-01-05 | **Solicitante**: Junio Vitorino  
> **Resumo**: Elevar a maturidade operacional da `.ai-doc` para que o kernel possa ser clonado (“mudinha”) para outros projetos sem herdar dívidas estruturais ou dados residuais, garantindo consistência de paths, scripts, módulos e workflows antes de qualquer replicação.

## Contexto
A estrutura atual do `.ai-doc` cresceu organicamente e ainda contém caminhos divergentes (`.ai-doc/changelog/` vs `.ai-doc/data/changelog/`, `.ai-doc/templates/` vs `___templates/assets`, etc.). Ao executar workflows ou rodar scripts de lint, encontramos referências quebradas que atrapalham o onboard de novas IAs. Precisamos consolidar a arquitetura do AI-Doc (documentos, templates, paths e instruções) para minimizar divergências e preparar o ambiente para autoevolução.

## 🎯 Objetivo
Normalizar a estrutura do AI-Doc garantindo que:
- todos os módulos/instruções apontem para paths reais (`.ai-doc/data/...`);
- templates e actions tenham localização única e documentada; e
- scripts/workflows consigam rodar sem ajustes manuais pós-clone.

## 🛠 Plano de Implementação
1. **Auditoria completa** – cruzar `system-config`, Path Audit e instruções para mapear todos os caminhos divergentes.
2. **Correção na fonte** – atualizar módulos, templates e scripts (boot/build) para usar apenas o novo SSoT (`.ai-doc/data/...` e `___templates/assets`).
3. **Sanitização e reset** – documentar/automatizar o processo de limpeza (`tasks`, `analysis`, `live-state`, `reports`) antes de clonar.
4. **Validação & propagação** – rodar boot/build/health, revisar diffs das IDEs e publicar o “Mudinha Guide”.

## 🗺️ Mapa de Contexto do Projeto

### 📚 Documentação Relacionada
- [.ai-doc/ai-package.json](/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/ai-package.json) – Lista módulos ativos que precisam ser auditados.  
- [.ai-doc/ai-modules/___identity/instruction.md](/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/ai-modules/___identity/instruction.md) – Mostra o fluxo atual de personas e evidencia paths discrepantes.  
- [.ai-doc/ai-modules/___tasks/instruction.md](/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/ai-modules/___tasks/instruction.md) – Define SSoT de tasks e formato de protocolos.  
- [.ai-doc/kernel/scripts/docs/scan-health.js](/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/kernel/scripts/docs/scan-health.js) – Script que já tenta detectar links legados e precisa ser alinhado após a limpeza.

### 🔬 Análises Prévias
- [20260105 Path Audit](/Users/junio/Documents/PROJETOS/sistema-clinica/sistema-clinica-new/.ai-doc/data/reports/findings/20260105-path-audit.md) – Auditoria listando 13 referências legadas; servirá como checklist base para correção.

### 📋 Tasks Relacionadas
- *(n/a — primeira investida formal para hardening completo da docbase)*.

### 💻 Arquivos de Código Principais
- `.ai-doc/kernel/boot.cjs` – Responsável por carregar módulos; precisa refletir versão correta e validar paths.  
- `.ai-doc/kernel/scripts/system/*.js` – Scripts de assign/list/validate identities e atualizações automáticas.  
- `.windsurf/workflows/*.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md` – Derivações que dependem de rebuild após correção das fontes.  
- `.ai-doc/data/**` – Estrutura de dados que deve ser saneada e preparada para “reset seguro”.

## 📚 Contexto Herdado (Análise)
*(Nenhuma análise prévia além da Path Audit citada; manter vazio até migrar conteúdo adicional.)*

## ✅ Checklist / Passo a Passo
- [ ] **Mapeamento SSoT atualizado**
  - [ ] Consolidar arquivo `system-config.json` (ou equivalente) com paths oficiais para `tasks`, `analysis`, `changelog`, `reports`, `templates`, `identity`.
  - [ ] Garantir que todos os módulos em `.ai-doc/ai-modules/**` referenciem apenas os paths consolidados.
- [ ] **Correção de instruções e scripts núcleo**
  - [ ] Revisar cada `instruction.md` listado em `ai-package.json` e substituir caminhos legados (`docs/10--tasks/...`, `.ai-doc/changelog/`, etc.) por `.ai-doc/data/...`.
  - [ ] Atualizar scripts em `.ai-doc/kernel/scripts/system/` e `.ai-doc/kernel/scripts/docs/` para ler paths da configuração única (sem duplicidade de strings).
  - [ ] Rodar `node .ai-doc/kernel/boot.cjs` após ajustes para verificar logs e alinhar versionamento (reportar mismatch entre 4.0/4.1/4.2).
- [ ] **Propagation pass (regras e IDEs)**
  - [ ] Rebuild geral `node .ai-doc/kernel/build.cjs` para sincronizar `.cursorrules`, `.windsurfrules`, `.trae/rules/*.md`, `.github/copilot-instructions.md`, `.cursor/rules/*.md`, etc.
  - [ ] Validar que workflows em `.windsurf/workflows/*.md` apontam somente para paths existentes.
- [ ] **Sanitização de dados para clonagem**
  - [ ] Inventariar todo conteúdo em `.ai-doc/data/*` e catalogar o que precisa ser preservado (templates, guias, referências) vs. o que deve ser limpo (tasks concluídas, analysis específicas, presence, live-state, reports históricos).
  - [ ] Especificar script ou procedimento “reset” para: limpar `tasks/`, `analysis/`, `live-state/`, `reports/findings/`, mantendo apenas estruturas vazias e arquivos `.gitkeep` quando necessário.
  - [ ] Documentar checklists para “pré-clone” (o que apagar) e “pós-clone” (o que regenerar, ex.: `npm run ai:list-ids`, `npm run ai:assign`).
- [ ] **Validações automatizadas**
  - [ ] Ajustar `scan-health.js` para apontar para o novo mapa de paths e ampliar regra de links quebrados (considerar ACTION inexistentes).
  - [ ] Rodar `npm run ai:health` + `node .ai-doc/kernel/scripts/system/validate-identities.js` e anexar logs na próxima entrada de autoevolução (`.ai-doc/data/reports/self-evolution/...`).
  - [ ] Garantir que `lint-docs.js` escreva no SSoT correto (`.ai-doc/data/reports/lint-report.md`) e que instruções mencionem o mesmo arquivo.
- [ ] **Checklist específico Path Audit 20260105**
  - [ ] Atualizar os 13 arquivos apontados (changelog instruction, identity README, autoevo reports, scripts list/validate/update, workflows, regras IDE, GEMINI, etc.).
  - [ ] Registrar conclusão da auditoria em um novo log (ex.: `20260105-path-audit.md` ➜ “resolved”) indicando commits e scripts rodados.
- [ ] **Manual de clonagem (“mudinha guide”)**
  - [ ] Criar doc em `docs/40--tech-manual/` ou `.ai-doc/ai-modules/___core/tools/` descrevendo passo a passo para replicar `.ai-doc`.
  - [ ] Incluir seções: pré-requisitos, comando para sanitizar dados, scripts obrigatórios pós-clone, validações mínimas e como replantar identidades.

## 📏 Definição de Pronto (DoD)
- [ ] Todas as referências na docbase apontando para paths inexistentes foram substituídas e validadas via `npm run ai:health`.  
- [ ] `system-config` (ou equivalente) exporta paths oficiais consumidos por scripts e instruções (sem duplicidade de strings).  
- [ ] Build do kernel (regras/IDE) executado sem erros e diff revisado.  
- [ ] Procedimento documentado para limpar `.ai-doc/data/**` e clonar a docbase sem dados residuais.  
- [ ] Logs das validações incluídos em relatório de autoevolução, citando esta task.  
- [ ] Path Audit 20260105 marcado como concluído (comentário ou nova entrada de findings).  
- [ ] Novo “Mudinha Guide” publicado e referenciado no módulo ___core/___changelog/___tasks conforme aplicável.

## 📢 Observações Finais
- **Prioridade**: Alta. Sem este hardening, qualquer clonagem propagará dívidas estruturais e exigirá retrabalho em todos os projetos derivados.  
- **Agentes IA**: Executar passos em ordem, registrando logs nas seções apropriadas (reports/self-evolution). Sempre preferir ajustes na “fonte” (módulos/scripts) antes de rebuild de regras para evitar reescrever arquivos derivados manualmente.  
- **Risco**: Não rodar scripts (`boot.cjs`, `build.cjs`, `ai:health`) após mudanças pode manter caches obsoletos — incluir esses comandos no checklist final antes de marcar a task como concluída.

## 📜 Histórico de Alterações
| Data | Responsável | Descrição |
| --- | --- | --- |
| 2026-01-05 | AI-STRANGE | Task criada com contexto e checklist completo. |
| 2026-01-05 | AI-STRANGE | Health check (`npm run ai:health`) executado e validações ajustadas. |
