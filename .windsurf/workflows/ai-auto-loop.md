---
description: Workflow para execução prolongada do agente IA
---

# 🌀 Workflow: Auto-Loop

> **ID**: `AUTO-LOOP`  
> **Módulo**: `___core`  
> **Tipo**: `workflow`

## Objetivo
Orquestrar execuções prolongadas do agente IA conforme definido no protocolo de auto-loop.

## Passos

1. Ler o arquivo de protocolo: `.ai-doc/ai-modules/___core/tools/tool--sys-auto-loop.md`
2. Validar parâmetros de entrada:
   - `scope` (obrigatório): contexto da execução (timer ou until-task)
   - `source` (opcional): origem do comando (padrão: cli)
3. Executar o protocolo de auto-loop:
   - Inicializar estado no `auto-mode.json`
   - Executar o loop principal conforme escopo
   - Finalizar e limpar estado ao completar
4. Registrar execução no changelog automático

## Exemplos de Uso

```bash
# Executar por 30 minutos
npm run ai:auto -- --scope "timer 30m"

# Executar até completar a task AI-123
npm run ai:auto -- --scope "until-task AI-123"
```

## Notas
- Requer Node.js 18+
- Depende do arquivo de estado `auto-mode.json`
- Integra com o módulo de respostas para mostrar status
