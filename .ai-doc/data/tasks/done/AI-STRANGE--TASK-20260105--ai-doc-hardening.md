---
type: task
status: done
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

- [x] **Validações automatizadas**
  - [x] Ajustar `scan-health.js` para apontar para o novo mapa de paths e ampliar regra de links quebrados (considerar ACTION inexistentes).
  - [x] Rodar `npm run ai:health` + `node .ai-doc/kernel/scripts/system/validate-identities.js` e anexar logs na próxima entrada de autoevolução (`.ai-doc/data/reports/self-evolution/...`).
  - [x] Garantir que `lint-docs.js` escreva no SSoT correto (`.ai-doc/data/reports/lint-report.md`) e que instruções mencionem o mesmo arquivo.
- [x] **Mapeamento SSoT atualizado**
  - [x] Consolidar arquivo `system-config.json` com paths oficiais para `tasks`, `analysis`, `changelog`, `reports`, `templates`, `identity`.
  - [x] Garantir que todos os módulos em `.ai-doc/ai-modules/**` referenciem apenas os paths consolidados.
- [x] **Correção de instruções e scripts núcleo**
  - [x] Revisar cada `instruction.md` listado em `ai-package.json` e substituir caminhos legados por `.ai-doc/data/...`.
  - [x] Atualizar scripts em `.ai-doc/kernel/scripts/system/` e `.ai-doc/kernel/scripts/docs/` para ler paths da configuração única.
  - [x] Rodar `node .ai-doc/kernel/boot.cjs` após ajustes para verificar logs e alinhar versionamento.
- [x] **Propagation pass (regras e IDEs)**
  - [x] Rebuild geral `node .ai-doc/kernel/build.cjs` para sincronizar `.cursorrules`, `.windsurfrules`, `.trae/rules/*.md`, `.github/copilot-instructions.md`, `.cursor/rules/*.md`, etc.
  - [x] Validar que workflows em `.windsurf/workflows/*.md` apontam somente para paths existentes.
- [x] **Sanitização de dados para clonagem**
  - [x] Inventariar conteúdo em `.ai-doc/data/*`, mantendo apenas templates/guia e limpando tasks/analysis/live-state/reports históricos.
  - [x] Especificar checklist “pré-clone”/“pós-clone” (registrado no Mudinha Guide).
- [x] **Manual de clonagem (“mudinha guide”)**
  - [x] Criar doc em `.ai-doc/ai-modules/___core/tools/tool--mudinha-guide.md` descrevendo passo a passo para replicar `.ai-doc`.
  - [x] Incluir seções: pré-requisitos, comando para sanitizar dados, scripts obrigatórios pós-clone, validações mínimas e como replantar identidades.

- [x] Todas as referências na docbase apontando para paths inexistentes foram substituídas e validadas via `npm run ai:health`.  
- [x] `system-config` (ou equivalente) exporta paths oficiais consumidos por scripts e instruções (sem duplicidade de strings).  
- [x] Build do kernel (regras/IDE) executado sem erros e diff revisado.  
- [x] Procedimento documentado para limpar `.ai-doc/data/**` e clonar a docbase sem dados residuais.  
- [x] Logs das validações incluídos em relatório de autoevolução, citando esta task.  
- [x] Path Audit 20260105 marcado como concluído (comentário ou nova entrada de findings).  
- [x] Novo “Mudinha Guide” publicado e referenciado no módulo ___core/___changelog/___tasks conforme aplicável.

## 📢 Observações Finais
- **Prioridade**: Alta. Sem este hardening, qualquer clonagem propagará dívidas estruturais e exigirá retrabalho em todos os projetos derivados.  
- **Agentes IA**: Executar passos em ordem, registrando logs nas seções apropriadas (reports/self-evolution). Sempre preferir ajustes na “fonte” (módulos/scripts) antes de rebuild de regras para evitar reescrever arquivos derivados manualmente.  
- **Risco**: Não rodar scripts (`boot.cjs`, `build.cjs`, `ai:health`) após mudanças pode manter caches obsoletos — incluir esses comandos no checklist final antes de marcar a task como concluída.

## 📜 Histórico de Alterações
| Data | Responsável | Descrição |
| --- | --- | --- |
| 2026-01-05 | AI-STRANGE | Task criada com contexto e checklist completo. |
| 2026-01-05 | AI-STRANGE | Health check (`npm run ai:health`) executado e validações ajustadas. |
