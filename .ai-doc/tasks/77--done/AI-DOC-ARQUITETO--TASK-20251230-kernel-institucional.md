---
title: Task AI-DOC-ARQUITETO - Kernel Institucional (.ai-doc)
subtitle: Estruturar manifesto humano e infraestrutura de backups autoconsciente
description: Criar o arquivo humano--bem-vindo--conheca-me.md e modernizar o subsistema de backups do kernel .ai-doc.
author: AI-DOC-ARQUITETO
status: in_progress
priority: high
owner: AI-DOC-ARQUITETO (Junio)
start_date: 2025-12-30
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task AI-DOC-ARQUITETO - Kernel Institucional

# 🚀 Task: Manifesto Humano + Backups Inteligentes

**Entregar um arquivo institucional para humanos entenderem o kernel .ai-doc e evoluir o subsistema de backups (isolamento, retenção, limpeza e autoconfig).**

> 📅 **Criado em**: 2025-12-30 | 👤 **Assigned**: AI-DOC-ARQUITETO
>
> ![Status](https://img.shields.io/badge/Status-In%20Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

## 📌 Contexto Rápido
- Necessidade de um manifesto institucional para onboarding humano.
- Sistema atual de backups gera `.bak` na raiz, poluindo git e podendo ser reprocessado pela IA.
- Requisito do usuário: mover tudo para `.ai-doc/.backups`, inserir metadados de retenção em memory e rodar autoconfig ao final.

## 🎯 Objetivos / Acceptance Criteria
- [ ] Manifesto `humano--bem-vindo--conheca-me.md` criado e referenciado.
- [ ] Subsystem de backups salvando em `.ai-doc/.backups/*` sem `.bak`.
- [ ] `.gitignore` atualizado + documentação explicando a nova política.
- [ ] Retenção configurável em `.ai-doc/memory/system-config.json` e rotina de limpeza disponível.
- [ ] Protocolo `ACTION--SYSTEM--autoconfig` executado sem erros.

## 🛠 Plano de Implementação
1. **Manifesto Humano**
   - Estrutura: visão institucional, capacidades, deep dive técnico, futuro.
2. **Backups Inteligentes**
   - Atualizar utilitários (file-manager + integrações) para salvar no novo path.
   - Inserir marca d'água "conteúdo inválido para autoinstrução" nos arquivos clonados.
   - Adicionar comando de limpeza (`npm run ai:clean-backups`).
   - Registrar retenção nas memórias e criar documentação.
3. **Protocolos & Sincronização**
   - Atualizar actions/workflows, `.gitignore` e READMEs.
   - Rodar `npm run ai:health` e registrar resultado.

## 🔗 Referências
- [.ai-doc/actions/ACTION--SYSTEM--autoconfig.md](../../actions/ACTION--SYSTEM--autoconfig.md)
- [.ai-doc/scripts/_core/utils/file-manager.js](../../scripts/_core/utils/file-manager.js)
- [.ai-doc/memory/system-config.json](../../memory/system-config.json)

## 🧭 Riscos & Mitigações
- **Git poluído** → garantir `.ai-doc/.backups/` no `.gitignore`.
- **IA lendo backups** → preencher arquivos com cabeçalho "Backup - Não usar".
- **Retenção incorreta** → parametrizar via memory + script de limpeza.

## 📜 Histórico
| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-30 | 1.0.0 | AI-DOC-ARQUITETO | Task criada |
