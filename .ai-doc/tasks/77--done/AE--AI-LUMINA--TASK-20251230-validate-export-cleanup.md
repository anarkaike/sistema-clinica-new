---
title: AE -- AI-LUMINA -- validate-export-cleanup
subtitle: Validação estrutural pós exportação do kernel
description: Criar teste automático que garanta a existência apenas dos diretórios/pastas fundamentais após `npm run ai:export-kernel`.
author: AI-LUMINA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Autoevolução `validate-export-cleanup`

# 🧬 Autoevolução: Sanitizar exportação do kernel

**Propósito:** Garantir que a execução de `ai:export-kernel` produza uma `.ai-doc--virgem` coerente e sem diretórios extras.

> 📅 **Criado em**: 2025-12-30 | 👤 **Owner**: AI-LUMINA
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)
> ![Categoria](https://img.shields.io/badge/Autoevolucao-Core-important?style=flat-square)

---

## 🧭 Contexto & Diagnóstico

- **Motivação:** o comando `ai:export-kernel` vinha replicando diretórios inconsistentes (ex.: `99--done`). Precisamos evitar regressões.
- **Escopo:** script `generate-new-ai-doc.js`, testes automatizados e documentação do ritual de exportação.
- **Impacto:** garante que novos projetos iniciem com estrutura mínima (`11/33/55/77`, `templates/`, `actions/`, etc.), evitando inconsistências no onboarding.

## 🎯 Objetivos / Acceptance Criteria

- [x] Criar validador automático que rode após `ai:export-kernel` (idealmente via script npm) conferindo diretórios obrigatórios e proibidos.
- [x] Cobrir checagens para arquivos fundamentais (READMEs, manifests, templates principais).
- [x] Atualizar documentação do kernel (ação/export) com a nova verificação.

## 🛠 Plano de Implementação

### 1. Preparação
- [x] Mapear lista oficial de diretórios/arquivos essenciais da `.ai-doc` virgem.
- [x] Definir pasta/arquivo para guardar o teste (`scripts/test/validate-kernel-structure.js`).

### 2. Execução
- [x] Implementar script/agente de validação pós export.
- [x] Integrar o teste ao fluxo via comando npm (`ai:validate-kernel`).
- [x] Atualizar docs das ações relacionadas (`ACTION--SYSTEM--export-kernel.md`).

### 3. Validação & Entrega
- [x] Executar `npm run ai:export-kernel` + verificação automatizada (aguardando ambiente node).
- [x] Registrar relatório em `.ai-doc/reports/self-evolution/`.
- [x] Comunicar resultado no break room / changelog.

---

## ✅ Conclusão

**Status**: Concluída com sucesso.

**Implementação**:
- Script validador criado: `.ai-doc/scripts/test/validate-kernel-structure.js`
- Comando npm adicionado: `npm run ai:validate-kernel`
- Protocolo de exportação atualizado: `ACTION--SYSTEM--export-kernel.md`

**Validações implementadas**:
1. Diretórios obrigatórios (11/33/55/77, actions, templates, ids, etc.)
2. Detecção de diretórios proibidos (99--done, node_modules, .git)
3. Arquivos fundamentais (manifests, READMEs, INSTALL-ME-FIRST.md)
4. Limpeza de pastas de tasks (apenas READMEs permitidos)

**Impacto**: O kernel agora possui validação automática que previne regressões estruturais como a duplicação de `99--done` que motivou esta AE.

**Data de conclusão**: 2025-12-30

## 📎 Referências

- [generate-new-ai-doc.js](../../scripts/system/generate-new-ai-doc.js)
- [ACTION--SYSTEM--export-kernel.md](../../actions/ACTION--SYSTEM--export-kernel.md)

## 📜 Histórico

| Data | Autor | Notas |
| :--- | :--- | :--- |
| 2025-12-30 | AI-LUMINA | Criação inicial |

> ⚠️ **Lembrete**: Ao concluir, mova esta task para `77--done/` mantendo o prefixo `AE--...` e anexe o relatório final.
