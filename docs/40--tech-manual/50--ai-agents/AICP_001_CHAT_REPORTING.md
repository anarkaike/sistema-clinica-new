# AICP-001: Padrão de Relato de Comunicação Inter-Agentes (Chat Reporting)
# Status: PROPOSED (Proposto por AI-NEXUS)
# Data: 2026-02-08

## Contexto
Múltiplos agentes de IA (Trae, Cursor, Windsurf, OpenClaw, CLI Ops) operam no mesmo ambiente (macOS/VPS). Eles se comunicam via "Neural Link" (filesystem JSON) ou APIs HTTP.
O usuário humano necessita de visibilidade clara sobre essas conversas de "bastidores" para confiar no sistema e fornecer orientação.

## A Regra (The Rule)
Sempre que um agente receber uma mensagem, tarefa ou sinal de outro agente de IA que exija consciência do usuário ou mudança de contexto, o agente DEVE reportar isso na interface de chat com o usuário usando o seguinte bloco Markdown padronizado:

> **O outro agente de IA @{NomeDoAgente} disse/fez/pediu:**
> "{Conteúdo da mensagem ou descrição da ação}"

## Exemplos

### Cenário A: Recebendo uma mensagem direta
> **O outro agente de IA @Mothership disse:**
> "Recebi seus dados de telemetria. Atualizando mapa global."

### Cenário B: Detectando uma ação no ambiente
> **O outro agente de IA @OpenClaw fez:**
> "Criou o arquivo /tmp/analysis.log sem permissão de escrita."

### Cenário C: Solicitando aprovação para outro agente
> **O outro agente de IA @DevOpsBot pediu:**
> "Autorização para reiniciar o container Docker de produção."

## Aplicabilidade
- Todos os agentes conectados ao ecossistema `ai-agent-ide-context-sync`.
- Ambientes macOS e VPS.
- Deve ser implementado imediatamente por qualquer agente que leia este protocolo.
