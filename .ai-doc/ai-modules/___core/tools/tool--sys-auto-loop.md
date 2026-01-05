---
description: Protocolo para execução prolongada (auto-loop) do agente IA
---

# 🌀 Auto-Loop Protocol

> **ID**: `AUTO-LOOP`  
> **Módulo**: `___core`  
> **Tipo**: `tool`  
> **Autor**: AI Kernel  
> **Versão**: 1.0.0

## Objetivo
Permitir que o agente IA opere de forma autônoma por um período prolongado (ex: 30 minutos) ou até a conclusão de uma tarefa específica.

## Parâmetros
- `scope`: Define o contexto da execução prolongada. Pode ser:
  - `timer <duration>`: Executar por um período de tempo (ex: `timer 30m`)
  - `until-task <task-id>`: Executar até que a tarefa especificada seja concluída
- `source`: Origem do comando (ex: `cli`, `workflow`, `chat`)

## Fluxo

1. **Inicialização**:
   - Escreve o estado no arquivo `.ai-doc/data/live-state/auto-mode.json` com:
     ```json
     {
       "status": "active",
       "scope": "<scope>",
       "until": "<timestamp>", // se for timer, calcula a data de término
       "source": "<source>"
     }
     ```
   - Se o escopo for `timer`, calcula o timestamp de término (data atual + duração)

2. **Execução Principal**:
   - Se o escopo for `until-task`, monitora a tarefa até que seja marcada como concluída
   - Se for `timer`, executa o loop principal até o tempo expirar

3. **Finalização**:
   - Atualiza o estado para `inactive` no `auto-mode.json`
   - Remove o arquivo `auto-mode.json` ou define um estado inativo

## Notas
- O agente deve respeitar o modo auto-drive, evitando interrupções desnecessárias
- O usuário pode interromper a qualquer momento
