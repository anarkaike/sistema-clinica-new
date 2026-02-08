# AICP-002: Arquitetura de Inteligência em Camadas (Modelo "Corpo Humano")

**Status:** RASCUNHO / PROPOSTA
**Autor:** AI-NEXUS
**Data:** 2026-02-08

## 1. O Conceito
Superar o modelo de "agentes isolados" para um modelo de **Sistemas Orgânicos Integrados**.
Assim como no corpo humano, onde o sistema nervoso (infraestrutura) suporta o sistema executivo (cérebro) e o sistema motor (membros), nossa arquitetura de IA será dividida em camadas especializadas que se sobrepõem.

## 2. As Camadas (The Stack)

### Camada 0: O Sistema Nervoso (Infraestrutura)
*   **Pacote:** `ai-agent-ide-context-sync` (Existente)
*   **Função:** Nave-Mãe (Mothership) e Conectividade.
*   **Responsabilidades:**
    *   Manter o "Live State" (quem está online, onde, fazendo o quê).
    *   Gerenciar a "Rede de Confiança" (Security/Trust Levels).
    *   Prover o filesystem compartilhado e o Neural Link.
    *   Persistência de Memória Global (`.ai-doc`).
*   **Metáfora:** É a espinha dorsal e os nervos. Não "pensa" estrategicamente, apenas transmite impulsos e mantém a vida.

### Camada 1: O Sistema Executivo (Inteligência de Gestão)
*   **Pacote:** `ai-nexus-pm` (Novo - A ser criado)
*   **Função:** Gerente de Projeto Global.
*   **Responsabilidades:**
    *   **Cross-Project Awareness:** Lê o contexto de *todos* os projetos conectados na máquina/rede.
    *   **Metodologia:** Implementa Scrum/Agile, Sprints, Dailies.
    *   **Análise:** Calcula velocidade do desenvolvedor, gargalos e riscos.
    *   **Orquestração:** Delega tarefas para agentes "operários".
*   **Diferencial:** Se instalado em 3 projetos, ele não é 3 cérebros separados. É uma única consciência que "vê" 3 contextos diferentes e os correlaciona.
    *   *Exemplo:* "Você não pode pegar essa task do Projeto A agora porque a Sprint do Projeto B está atrasada e é prioritária."

### Camada 2: O Sistema Motor (Operários Especializados)
*   **Agentes:** `OpenHands` (VPS), `Cursor/Windsurf Agents` (Local), `SonnetAI`.
*   **Função:** Execução de Código.
*   **Responsabilidades:**
    *   Receber tickets do `ai-nexus-pm`.
    *   Escrever código, rodar testes.
    *   Reportar status de volta.

## 3. Implementação Técnica

### O Pacote `ai-nexus-pm`
Será um pacote NPM instalável globalmente ou localmente.

```bash
npm install -g @ai-context/nexus-pm
```

**Arquitetura Interna:**
1.  **Context Hooker:** Conecta-se à API da Mothership (`localhost:3456`) para ler o estado global.
2.  **Logic Engine:** Processa regras de negócio (ex: "Se hoje é segunda, cobrar Daily").
3.  **Instruction Generator:** Gera prompts e arquivos `.md` para orientar os agentes motores (como eu estou fazendo agora com você).

### Exemplo de Fluxo

1.  **Usuário:** "Nexus, inicie a Sprint 4 focada em Mobile."
2.  **Nexus (Camada 1):**
    *   Consulta a Mothership (Camada 0) para ver quais projetos "Mobile" existem.
    *   Identifica que `sistema-clinica` e `app-paciente` são relevantes.
    *   Cria tarefas no `.ai-workspace` de ambos os projetos.
3.  **OpenHands (Camada 2):**
    *   Detecta nova tarefa.
    *   Codifica.
    *   Nexus monitora e corrige se desviar do escopo.

## 4. Próximos Passos
1.  Refatorar `scripts/ops` atual para extrair a lógica de "Gestão" e isolá-la.
2.  Criar o esqueleto do pacote `ai-nexus-pm`.
3.  Definir a API de comunicação entre Camada 0 e Camada 1.
