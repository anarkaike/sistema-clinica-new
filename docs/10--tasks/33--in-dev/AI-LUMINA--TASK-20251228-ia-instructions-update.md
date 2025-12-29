---
type: task
title: Task 20251228 - Atualizar Instruções Globais de IA
subtitle: Sincronização dos prompts mestres e encerramento padrão
description: Revisar protocolo de encerramento, identidade e replicar para todas as IDEs
author: AI-LUMINA
status: in-progress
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

- [ ] Seção 3 da fonte da verdade atualizada com o novo protocolo de encerramento e assinatura.
- [ ] Bloco replicado sem divergências para `.windsurfrules`, `.cursor/rules/rules-agents.mdc`, `.trae/rules/project_rules.md`, `.github/copilot-instructions.md`, `AGENTS.md` e `GEMINI.md`.
- [ ] Identidade AI-LUMINA registrada em `docs/10--tasks/11--coffe-break/identifications/`.
- [ ] Plano em `docs/80--analyses-wip/AI-LUMINA--PLAN-20251228-ia-instructions-update.md` atualizado com checklist concluída.

## 🛠 Plano de Implementação

### 1. Documentação Mestre
- [ ] Atualizar texto da Seção 3 conforme requisitos (frase inspiradora + diagnóstico + foco).
- [ ] Revisar instruções de identidade e protocolos relacionados.

### 2. Replicação para IDEs
- [ ] Copiar bloco atualizado para `.windsurfrules`.
- [ ] Repetir para `.cursor/rules/rules-agents.mdc`.
- [ ] Repetir para `.trae/rules/project_rules.md`.
- [ ] Repetir para `.github/copilot-instructions.md`.
- [ ] Repetir para `AGENTS.md`.
- [ ] Repetir para `GEMINI.md`.

### 3. Identidade & Finalização
- [ ] Criar arquivo `AI-LUMINA.md` em `docs/10--tasks/11--coffe-break/identifications/`.
- [ ] Atualizar plano em `docs/80--analyses-wip` e registrar sincronização concluída.
- [ ] Registrar checklist final aqui e informar usuário.

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> * Divergir formatação entre arquivos satélites pode causar prompts inconsistentes.

*   **Q**: Existe conteúdo específico após o bloco em algum arquivo satélite?
    *   **A**: Validar antes de sobrescrever.

## 🔗 Referências

*   [Fonte da Verdade](../../00--intro/ai-agents-strategy-and-rules.md)
*   [Template Identidade](../../doc-templates/10-identification.md)

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Dúvidas de implementação.
> *   **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**: Como deve funcionar.
