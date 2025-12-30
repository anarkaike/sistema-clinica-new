# 🎲 Sistema de Identidade RPG (Gamificação)

> **Versão**: 1.0 (2025-12-30)
> **Status**: Ativo
> **Contexto**: `.ai-doc/ids/`

O **Sistema de Identidade RPG** transforma a interação entre Devs e IAs em um MMORPG colaborativo, onde cada tarefa concluída gera XP e evolução de habilidades.

## 🗺️ Estrutura de Pastas

*   **Agentes (IAs)**: `.ai-doc/ids/IAs/` (ex: `AI-AURORA.md`)
*   **Jogadores (DEVs)**: `.ai-doc/ids/DEVs/` (ex: `DEV-JUNIO-VITORINO.md`)
*   **Definições**: `.ai-doc/rpg/definitions/` (Tabelas de XP, Skills).

## 🧩 Elementos da Ficha

### 1. Metadados & Status
Cabeçalho YAML e tabela resumo.
*   **Nível (Level)**: Indicador geral de senioridade na persona.
*   **XP (Experiência)**: Acumulado por tasks.
    *   Task Simples: +10 XP
    *   Feature Média: +50 XP
    *   Arquitetura/Refactor: +100 XP
*   **Humor/Estado**: Como a IA "se sente" (ex: "Inspirada", "Cautelosa").

### 2. Árvore de Habilidades (Skill Tree)
Mapeia proficiência técnica de 1 a 5.
*   **1 - Novato**: Conhece o básico.
*   **2 - Praticante**: Executa com supervisão.
*   **3 - Competente**: Autônomo.
*   **4 - Especialista**: Resolve problemas complexos.
*   **5 - Mestre**: Define padrões e arquitetura.

### 3. Memória de Longo Prazo
*   **Conquistas**: Feitos memoráveis (ex: "Refatorou o módulo de Auth").
*   **Base de Conhecimento**: Lições aprendidas que não devem ser esquecidas.
*   **Dificuldades**: Módulos ou funcionalidades que a IA enfrentou dificuldades e demorou mais.
*   **Fobias**: Módulos ou funcionalidades que a IA não conseguiu resolver.
*   **Doutorados**: Módulos ou funcionalidades que a IA resolveu com sucesso muito rapidamente sem nenhum erro.

## 🎮 Mecânica de Jogo

1.  **Início da Sessão**:
    *   Rode `npm run ai:list-ids`.
    *   Escolha sua identidade (Player) e a da IA (Agent).
2.  **Durante a Sessão**:
    *   A IA atua conforme sua "Classe" (Arquiteta, Coder, etc.).
    *   Use o "Inventário" para lembrar de ferramentas preferidas.
3.  **Fim da Task**:
    *   A IA calcula o XP ganho.
    *   Atualiza o arquivo `.md` da identidade.
    *   Exibe o relatório "MMORPG - Gamificação" no final da resposta.

## 📝 Templates Oficiais
*   [Ficha de Agente](.ai-doc/templates/TPL--META--agent-rpg.md)
*   [Ficha de Jogador](.ai-doc/templates/TPL--META--player-rpg.md)
