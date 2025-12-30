---
type: task-feature
title: Task AI-OrionZen--20251229 - Sincronizar instruções de IA com referência à task ativa
subtitle: Incluir o arquivo da task ativa no encerramento das respostas e replicar regras
description: Ajustar a estratégia principal e propagar para todos os arquivos satélites de instruções.
author: AI-OrionZen
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task AI-OrionZen--20251229 - Sincronizar instruções de IA com referência à task ativa

# ✅ Task: AI-OrionZen--20251229 - Sincronizar instruções de IA com referência à task ativa

**Adicionar regra para citar a task ativa nas respostas e sincronizar todos os arquivos de instruções.**

> 📅 **Criado em**: 2025-12-29 | 👤 **Assigned**: AI-OrionZen
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Plano em andamento](../../80--analyses-wip/AI-OrionZen--PLAN-20251229-ai-instructions-task-file.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Precisamos reforçar rastreabilidade das entregas exigindo que cada agente informe explicitamente o arquivo da task ativa logo após a assinatura. A mudança deve nascer na **fonte da verdade** (`.ai-doc/manual/10--agents/strategy-and-rules.md`) e ser replicada em todos os arquivos satélites listados no protocolo (Windsurf, Cursor, Trae, Copilot, AGENTS.md e GEMINI.md). Também devemos atualizar identidade, plano e Break Room para registrar o andamento.

> [!TIP]
> **Contexto de Negócio**: Facilita auditoria de respostas e cruzamento com tasks ativas, garantindo conformidade com o fluxo docs → task → plano → execução.

## 🎯 Objetivos / Acceptance Criteria

- [x] Fonte da verdade descreve claramente que a linha com o arquivo da task ativa deve ficar imediatamente abaixo da assinatura.
- [x] Todos os arquivos satélites listados no protocolo contêm o mesmo bloco atualizado (`.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`, `AGENTS.md`, `GEMINI.md`).
- [x] Identidade + plano + Break Room registram a execução da tarefa.
- [x] Checklist obrigatório citado nas respostas confirma adoção da nova etapa.

## 🛠 Plano de Implementação

### 1. Documentação Principal
- [x] Registrar task ativa neste arquivo e atualizar identidade AI-OrionZen.
- [x] Atualizar `.ai-doc/manual/10--agents/strategy-and-rules.md` (Seção 3) com a nova instrução. *(Já presente e validada em 2025-12-30.)*

### 2. Sincronização
- [x] Copiar o bloco atualizado para `.windsurfrules` e `.cursor/rules/rules-agents.mdc`.
- [x] Copiar o bloco atualizado para `.trae/rules/project_rules.md` e `.github/copilot-instructions.md`.
- [x] Copiar o bloco atualizado para `AGENTS.md` e `GEMINI.md`.

### 3. Encerramento
- [x] Revisar diffs, marcar itens do checklist e registrar nota no Break Room.
- [x] Atualizar plano e identidade com o status final.

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> *   O bloco nos arquivos satélites pode conter metadados adicionais; precisamos preservar o restante do conteúdo sem alterações indevidas.

*   **Q**: Existe algum outro arquivo derivado além dos satélites?  
    *   **A**: Até segunda ordem, não. Confirmar com o usuário caso surja novo alvo.

## 🔗 Referências

*   [Estratégia e Regras dos Agentes](../../00--intro/ai-agents-strategy-and-rules.md)
*   [Checklist Completo](../../00--intro/ai-agents-full-execution-checklist.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Dúvidas de implementação.
> *   **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**: Como deve funcionar.
