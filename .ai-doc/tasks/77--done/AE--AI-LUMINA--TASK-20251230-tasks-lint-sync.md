---
title: AE -- AI-LUMINA -- tasks-lint-sync
subtitle: Linter de tasks alinhado com a estrutura oficial
description: Evoluir o linter de tasks para validar diretórios e arquivos obrigatórios, acusando usos fora do padrão.
author: AI-LUMINA
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Autoevolução `tasks-lint-sync`

# 🧬 Autoevolução: Linter estrutural de tasks

**Propósito:** Expandir o lint para identificar diretórios inesperados (ex.: `99--done`) e ausência de pastas fundamentais.

> 📅 **Criado em**: 2025-12-30 | 👤 **Owner**: AI-LUMINA
>
> ![Status](https://img.shields.io/badge/Status-Backlog-gray?style=flat-square)
> ![Categoria](https://img.shields.io/badge/Autoevolucao-Core-important?style=flat-square)

---

## 🧭 Contexto & Diagnóstico

- **Motivação:** diretórios ilegítimos (como `99--done`) passaram despercebidos até impactar o painel.
- **Escopo:** linter de tasks (`.ai-doc/scripts/docs/lint-docs.js` + regras relacionadas) e instruções em `tasks/README.md`.
- **Impacto:** previne divergências estruturais e facilita auditorias automáticas.

## 🎯 Objetivos / Acceptance Criteria

- [x] Detectar e reportar diretórios inesperados ou ausentes dentro de `.ai-doc/tasks/`.
- [x] Permitir configuração simples (lista branca de pastas permitidas).
- [x] Atualizar documentação com o novo comportamento do lint.

## 🛠 Plano de Implementação

### 1. Preparação
- [x] Listar diretórios obrigatórios (`11/33/55/77`, templates, README etc.).
- [x] Definir regra de lint (mensagens, severidade).

### 2. Execução
- [x] Implementar validação no linter (`validate-tasks-structure.js`).
- [x] Integrar ao fluxo principal do lint-docs.js.
- [x] Adicionar comando npm (`ai:validate-tasks`).

### 3. Validação & Entrega
- [x] Rodar lint em repositório atual e registrar resultado.
- [x] Atualizar changelog/break room.

---

## ✅ Conclusão

**Status**: Concluída com sucesso.

**Implementação**:
- Script validador criado: `.ai-doc/scripts/docs/validate-tasks-structure.js`
- Comando npm adicionado: `npm run ai:validate-tasks`
- Integrado ao linter principal: `lint-docs.js` executa validação estrutural antes do lint de conteúdo
- Documentação atualizada: `tasks/README.md` referencia o novo validador

**Validações implementadas**:
1. Detecção de diretórios obrigatórios (11/33/55/77)
2. Detecção de diretórios inesperados (ex.: 99--done, 88--archived)
3. Validação de nomenclatura de arquivos .md (padrões AI-NOME-TASK-*, AE--*, etc.)
4. Estatísticas por estágio (coffee-break, in-dev, new, done)
5. Verificação de READMEs em cada pasta

**Resultado do teste**: Validador executado com sucesso, detectou 475 tasks no sistema com avisos de nomenclatura não-padrão em arquivos legados.

**Impacto**: O sistema agora detecta automaticamente inconsistências estruturais em `tasks/`, prevenindo problemas como diretórios duplicados ou fora do padrão.

**Data de conclusão**: 2025-12-30

## 📎 Referências

- [lint-docs.js](../../scripts/docs/lint-docs.js)
- [tasks/README.md](../README.md)

## 📜 Histórico

| Data | Autor | Notas |
| :--- | :--- | :--- |
| 2025-12-30 | AI-LUMINA | Criação inicial |

> ⚠️ **Lembrete**: Ao concluir, mova esta task para `77--done/` mantendo o prefixo `AE--...` e anexe o relatório final.
