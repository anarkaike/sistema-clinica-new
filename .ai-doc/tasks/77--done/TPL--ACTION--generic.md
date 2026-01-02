---
title: Context Action Template
description: Modelo para arquivos *.action.md que disparam contextos
updated: 2026-01-02
status: done
---

# {{ title }} (Action)

> **Local padrão:** mesma pasta do contexto que inicia o fluxo  
> **Objetivo:** explicar como iniciar o contexto e em qual ordem navegar pelos subcontextos.

## 1. 🧭 Situação
- **Quando usar:** {{ descreva o gatilho }}
- **Pré-condições:** tasks, docs ou dados necessários.

## 2. 🚦 Passo a Passo (Função)
1. `[Contexto A](./README.md)` – motivo.
2. `[Subcontexto B](./sub-b/README.md)` – motivo.
3. ...

## 3. 🔀 Roteiros Alternativos
- Fluxo reduzido, caminho B, rollback etc.

## 4. 🔗 Referências Úteis
- Documentos adicionais, checklists, formulários.

## 5. 📝 Observações
Notas rápidas, TODOs, dúvidas.

- TODO: Adicionar exemplos de actions reais
- TODO: Documentar melhores práticas

> **Dicas**:
> - Actions devem ser simples e imperativas.
> - Sempre linke contextos com caminho relativo.
> - Atualize `updated` a cada modificação.
