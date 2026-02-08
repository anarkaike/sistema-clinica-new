# Arquitetura de Agentes e Contexto (Context Sync)

Este documento descreve a integração do projeto com o ecossistema **Context Sync**, que atua como a espinha dorsal de memória e contexto para os Agentes de IA (Trae, Cursor, OpenClaw, etc.).

## 🌍 O "Mothership": `ai-agent-ide-context-sync`

O pacote `ai-agent-ide-context-sync` é a autoridade central de contexto.

-   **Instalação**: Presente na raiz de **100% dos projetos** e na **raiz do usuário** do Sistema Operacional.
-   **Fonte (macOS)**: `/Users/junio/Documents/PROJETOS/ai-agent-ide-context-sync`
-   **Função**: Orquestrar a memória de curto prazo (workspace) e longo prazo (user).

### 2. Topologia "Rede de Confiança" (Trust Network)
Diferente do modelo tradicional onde o localhost é o centro, adotamos uma **Arquitetura Distribuída Baseada em Confiança**, onde a **VPS (via Tailscale)** atua como a Nave-Mãe (Mothership) de alta disponibilidade.

#### Componentes:
1.  **Nave-Mãe (VPS):**
    *   **Status:** Always Online (100% Uptime).
    *   **Função:** Central de Comando, Banco de Dados de Contexto Global, Orquestrador de Agentes.
    *   **Endereço:** IP Tailscale (Rede Mesh Privada).
2.  **Agentes Satélites (MacOS/Local):**
    *   **Status:** Intermitente (depende do horário de trabalho).
    *   **Função:** Execução de tarefas, interface com usuário, desenvolvimento.
    *   **Conexão:** Reportam-se à VPS via HTTP/Tailscale.
3.  **Níveis de Confiança (Trust Levels):**
    *   Cada agente possui um `security_level` (0-10) que define o que ele pode fazer na rede.
    *   **Nível 10 (Root/Admin):** Pode reconfigurar a rede e alterar regras globais.
    *   **Nível 5 (Trusted Dev):** Pode criar/editar projetos e atualizar documentação.
    *   **Nível 1 (Guest/Audit):** Apenas leitura.

### 3. Mapa Existencial
O "Mapa Existencial" é a representação visual e lógica de todos os agentes ativos no sistema.
- **Local:** Gerado via `npm run ops -- registry html` (foca na máquina atual).
- **Global:** Gerenciado pela VPS Mothership (agrega todos os satélites).

### 4. Protocolo de Comunicação (Neural Link)
Para permitir a troca de mensagens entre agentes de diferentes projetos sem intervenção manual do usuário, estabeleceu-se um protocolo baseado em arquivo compartilhado.

- **Canal:** `~/.ai-doc/swarm/neural_link.json`
- **Estrutura de Dados:**
  ```json
  [
    {
      "id": "uuid",
      "timestamp": "ISO8601",
      "from": "agent-id",
      "to": "broadcast|target-id",
      "content": "mensagem em texto",
      "type": "text|command|status"
    }
  ]
  ```
- **Comportamento:** Agentes leem o arquivo periodicamente e adicionam novas mensagens ao final do array (mantendo um buffer rotativo das últimas 100 mensagens).

## Integração OPS CLI
A CLI do projeto (`npm run ops`) foi atualizada para suportar este ecossistema:
- `ops registry scan`: Detecta agentes locais.
- `ops registry html`: Gera o mapa visual.
- `ops communication say`: Envia mensagens para o Neural Link.
- `ops communication mural`: Visualiza o histórico de conversas.

## 🔄 Fluxo de Trabalho

1.  **Inicialização**: Ao abrir o projeto, o agente deve ler `.ai-workspace/` para se situar.
2.  **Consulta Global**: Se faltar contexto local, o agente consulta `~/.ai-doc/`.
3.  **Registro**: O agente deve registrar suas atividades (Tasks) no `.ai-workspace` para que outros agentes (e o Mapa Existencial) possam "vê-lo".
