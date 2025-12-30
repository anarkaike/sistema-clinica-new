---
title: Task AI-AURORA - Migração Completa para .ai-doc/tasks
subtitle: Atualizar instruções, scripts e docs para o novo diretório de tasks
description: Corrigir todas as referências antigas a .ai-doc/tasks para o caminho oficial .ai-doc/tasks.
author: AI-AURORA
status: in_progress
priority: high
owner: AI-AURORA (Junio)
start_date: 2025-12-30
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task AI-AURORA - Migração Completa para .ai-doc/tasks

# ✅ Task: AI-AURORA - Migração Completa para .ai-doc/tasks

**Garantir que todo o repositório utilize apenas o caminho `.ai-doc/tasks` para gestão de tarefas, eliminando referências obsoletas a `.ai-doc/tasks`.**

> 📅 **Criado em**: 2025-12-30 | 👤 **Assigned**: AI-AURORA
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Plano Autoevolução](../../analysis/AI-AURORA--PLAN-20251230-implementacao-sistema-autoevolucao-agentes.md)
> 📑 **Índice**: [Descrição](#-descrição-detalhada) • [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Precisamos alinhar todas as instruções, protocolos, scripts e READMEs com a nova estrutura oficial em `.ai-doc/tasks/`. Vários arquivos ainda apontam para `.ai-doc/tasks`, o que causa inconsistências operacionais (ex.: agentes buscando pastas inexistentes). Esta task cobre a busca completa, substituição cuidadosa e validação final com os scripts de sincronização (`ai:health`).

> [!TIP]
> **Contexto de Negócio**: Sem caminhos consistentes, os agentes se perdem ao registrar tasks, comprometendo rastreabilidade e automações.

## 🎯 Objetivos / Acceptance Criteria

- [x] Todas as referências a `.ai-doc/tasks` substituídas por `.ai-doc/tasks` (ou caminhos relativos equivalentes).
- [x] Scripts e templates apontando para o novo diretório, incluindo `npm run ai:health` e geradores de tasks.
- [x] Documentos replicados (Windsurf, Cursor, Trae, Copilot, GEMINI, AGENTS) sincronizados com as novas instruções.
- [x] Execução de `npm run ai:health` finalizando sem erros e confirmando replicação.

## 🛠 Plano de Implementação

### 1. Inventário e Ajuste de Instruções
- [x] Atualizar `.ai-doc/ai-instructions.md`, `GEMINI.md`, `AGENTS.md`, `.ai-doc/tasks/README.md` e workflows `.windsurf/`.
- [x] Revisar arquivos em `.ai-doc/actions/` e `.ai-doc/analysis/` que referenciam o caminho antigo.

### 2. Scripts e Ferramentas
- [x] Ajustar scripts (ex.: `scripts/generate-phpunit-failure-tasks.php`, automações em `.ai-doc/scripts/`).
- [x] Validar templates (`.ai-doc/templates/*`) e contextos temporários (`docs/99--tmps/contexts/...`).

### 3. Configurações Replicadas
- [x] Executar protocolo `ACTION--SYSTEM--autoconfig` (corrigindo o script para `.cjs` se necessário).
- [x] Verificar `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`.

### 4. Validação Final
- [x] Rodar `npm run ai:health` e verificar logs.
- [x] Registrar resultado nesta task e na identidade AI-AURORA.

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> *   Substituir caminhos em arquivos históricos/backups e gerar divergências indesejadas.
> *   Esquecer scripts ou actions que são executados automaticamente (quebras em CI/local).

*   **Q**: Devemos atualizar backups antigos?  
    *   **A**: Apenas se ainda forem usados por automações. Caso contrário, documentar exceções.

## 🔗 Referências

*   [.ai-doc/tasks/README.md](../README.md)
*   [.ai-doc/ai-instructions.md](../../ai-instructions.md)
*   [ACTION--SYSTEM--autoconfig](../../actions/ACTION--SYSTEM--autoconfig.md)

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-30 | 1.0.0 | AI-AURORA | Criação da task.

## ✅ Conclusão

Migração realizada com sucesso. Todas as referências a `docs/10--tasks` e `docs/80--analyses-wip` foram substituídas por `.ai-doc/tasks` e `.ai-doc/analysis` respectivamente. Os manuais foram atualizados para refletir a nova estrutura em `.ai-doc/manual/`. A integridade do sistema foi validada com `npm run ai:health`.

**Arquivos Impactados**:
- Instruções Mestras (`ai-instructions.md`, `GEMINI.md`, `AGENTS.md`)
- Protocolos de Ação (`.ai-doc/actions/*.md`)
- Manuais e Identidades (`.ai-doc/manual/`, `.ai-doc/ids/`)
- Scripts de Automação e Dashboard
- README da Raiz e Contextos Temporários

---
*Finalizado por AI-AURORA em 2025-12-30*
