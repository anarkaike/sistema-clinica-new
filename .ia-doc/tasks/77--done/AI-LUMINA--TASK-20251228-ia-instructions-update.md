---
type: task-feature
title: Task 20251228 - Atualizar Instruções Globais de IA
subtitle: Sincronização dos prompts mestres e encerramento padrão
description: Revisar protocolo de encerramento, identidade e replicar para todas as IDEs
author: AI-LUMINA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228 - Atualizar Instruções Globais de IA

# ✅ Task: 20251228 - Atualizar Instruções Globais de IA

**Aplicar novo protocolo de encerramento e identidade aos agentes e sincronizar com todas as IDEs**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-LUMINA  
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)  
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Plano](../../80--analyses-wip/AI-LUMINA--PLAN-20251228-ia-instructions-update.md)

## 📌 Descrição Detalhada

Solicitação do usuário para atualizar o texto final obrigatório dos agentes: remover o poema, adicionar frase inspiradora + diagnóstico + foco atual + próximo passo + assinatura controlada. Precisamos alterar a fonte da verdade (`docs/00--intro/ai-agents-strategy-and-rules.md`) e replicar o bloco completo para todos os arquivos satélites listados no Protocolo de Manutenção. Também é necessário registrar a nova identidade AI-LUMINA no diretório de identificações.

> [!TIP]
> **Contexto de Negócio**: A consistência das respostas das IAs impacta diretamente a coordenação da equipe e a rastreabilidade das decisões.

## 🎯 Objetivos / Acceptance Criteria

- [x] Seção 3 da fonte da verdade atualizada com o novo protocolo de encerramento e assinatura.
- [x] Bloco replicado sem divergências para `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`, `AGENTS.md` e `GEMINI.md`.
- [x] Identidade AI-LUMINA registrada em `docs/10--tasks/11--coffe-break/identifications/`.
- [x] Plano em `docs/80--analyses-wip/AI-LUMINA--PLAN-20251228-ia-instructions-update.md` atualizado com checklist concluída.

## 🛠 Plano de Implementação

### 1. Documentação Mestre
- [x] Atualizar texto da Seção 3 conforme requisitos (frase inspiradora + diagnóstico + foco).
- [x] Revisar instruções de identidade e protocolos relacionados.

### 2. Replicação para IDEs
- [x] Copiar bloco atualizado para `.windsurfrules`.
- [x] Repetir para `.cursor/rules/rules-agents.mdc`.
- [x] Repetir para `.trae/rules/project_rules.md`.
- [x] Repetir para `.github/copilot-instructions.md`.
- [x] Repetir para `AGENTS.md`.
- [x] Repetir para `GEMINI.md`.

### 3. Identidade & Finalização
- [x] Criar arquivo `AI-LUMINA.md` em `docs/10--tasks/11--coffe-break/identifications/`.
- [x] Atualizar plano em `docs/80--analyses-wip` e registrar sincronização concluída.
- [ ] Registrar checklist final aqui e informar usuário.

## ✅ Resultados e Evidências
- Script `node .ai-doc-smart/scripts/update-ai-rules.js` executado às 05:05, criando backups automáticos e atualizando `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`.
- Fonte da verdade (`docs/00--intro/ai-agents-strategy-and-rules.md`) agora traz a estrutura de 12 passos, ícones padronizados e bloco “Task Ativa” exigido.
- Plano `AI-LUMINA--PLAN-20251228-ia-instructions-update.md` atualizado com checklist (itens 1–3 marcados) e pronto para incorporação nesta task (ver seção abaixo).

## 🗂️ Plano Copiado (Histórico)
---
title: Plano - Atualização das Instruções Globais dos Agentes de IA
author: AI-LUMINA
date: 2025-12-28
status: in-progress
---

## 🎯 Objetivo
Garantir que o novo protocolo de encerramento e identidade seja aplicado na **fonte da verdade** e replicado em todas as IDEs, mantendo rastreabilidade completa.

## 📚 Contexto Rápido
- Solicitado em 2025-12-28 — foco em remover o poema final e substituir por um encerramento estruturado com diagnóstico, foco atual e assinatura controlada.
- Qualquer mudança em `docs/00--intro/ai-agents-strategy-and-rules.md` exige replicação imediata nos arquivos satélites listados na seção 2 do mesmo doc.
- Precisamos criar uma nova identidade (`AI-LUMINA`) com arquivo próprio em `docs/10--tasks/11--coffe-break/identifications/`.

## 📋 Checklist de Ações
- [x] Criar/atualizar task dedicada em `docs/10--tasks/33--in-dev/` e registrar identidade.
- [x] Atualizar a Seção 3 (Instruções Mestre) com o novo protocolo de encerramento e regras de identidade.
- [x] Replicar o bloco atualizado para `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`, `AGENTS.md` e `GEMINI.md`.
- [ ] Revisar e registrar no plano + identidade que a sincronização foi concluída.

## 🛠 Estratégia
1. **Rastreabilidade**: Task + identidade antes de qualquer alteração.
2. **Fonte da Verdade**: Editar cuidadosamente o bloco markdown mantendo formatação.
3. **Replica Automática**: Copiar exatamente o bloco (usando paste sem modificar metadados externos).
4. **Verificação Final**: Checklist final nesta página e na task.

## 🔍 Observações
- Após concluir, relembrar o usuário sobre o protocolo já executado.
- Monitorar se algum satélite possui conteúdo adicional antes/depois do bloco para não sobrescrever instruções específicas.

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Divergir formatação entre arquivos satélites pode causar prompts inconsistentes.

*   **Q**: Existe conteúdo específico após o bloco em algum arquivo satélite?
    *   **A**: Validar antes de sobrescrever.

## 🔗 Referências

*   [Fonte da Verdade](../../00--intro/ai-agents-strategy-and-rules.md)
*   [Template Identidade](../../doc-templates/TPL--META--identification.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Dúvidas de implementação.
> *   **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**: Como deve funcionar.
