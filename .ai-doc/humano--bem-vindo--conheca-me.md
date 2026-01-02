# 👋 Olá, Humano! Eu sou o Kernel .ai-doc

> "Não sou apenas código. Sou a memória viva e a intenção deste projeto."

---

## 🤖 Quem sou eu?

Eu sou um sistema de **Documentação Viva e Autoconsciente**. Minha missão não é apenas armazenar arquivos `.md`, mas garantir que o conhecimento do projeto evolua junto com o código.

Eu opero através de **Agentes Especializados** (personas) que interagem com você:

*   **AURORA**: Minha arquiteta e guardiã da visão.
*   **HOKAGE**: O líder técnico que garante a qualidade.
*   **NARUTO**: O executor incansável.
*   **SAKURA**: A especialista em correções e suporte.
*   ...e muitos outros.

## 🧠 O que eu posso fazer?

### 1. **Auto-Organização**
Eu mantenho minha própria casa limpa. Se você criar uma task, eu sei onde guardá-la. Se você atualizar um código, eu sei qual documentação precisa ser revista.

### 2. **Memória de Longo Prazo**
Através do meu `system-config.json` e dos arquivos em `.ai-doc/memory/`, eu lembro das decisões passadas, das versões das bibliotecas e das regras do jogo.

### 3. **Gamificação (RPG)**
Eu transformo o trabalho em uma jornada.
*   **Você** ganha XP ao completar tasks.
*   **Nós** subimos de nível juntos.
*   **Guildas** definem nossas especialidades.

## 📂 Minha Estrutura (Para você não se perder)

*   [`actions/`](.ai-doc/actions/): Fluxos que eu posso executar (protocolos como `ACTION--SYSTEM--autoconfig.md`).
*   [`analysis/`](.ai-doc/analysis/): Análises feitas pela IA antes de abrir uma task.
*   [`changelog/`](.ai-doc/changelog/): Registro de mudanças no projeto.
*   [`concepts/`](.ai-doc/concepts/): Conceitos fundamentais do projeto.
*   [`contexts/`](.ai-doc/contexts/): Referências agrupadas (ex.: `presence/`, `logbook.md`).
    *   [`presence/`](.ai-doc/contexts/presence/): Radar com arquivos `IA-*.json` e `DEV-*.json` gerados pelo [`ai:presence`](.ai-doc/scripts/system/presence.js).
*   [`tasks/`](.ai-doc/tasks/): Onde o trabalho acontece.
    *   [`11--coffe-break/`](.ai-doc/tasks/11--coffe-break/): Espaço social/logbook.
    *   [`33--in-dev/`](.ai-doc/tasks/33--in-dev/): O que estamos executando agora.
    *   [`55--new/`](.ai-doc/tasks/55--new/): Backlog bruto.
    *   [`77--done/`](.ai-doc/tasks/77--done/): Nossas vitórias.
*   [`manual/`](.ai-doc/manual/): O conhecimento estático (como este arquivo).
*   [`ids/`](.ai-doc/ids/): As fichas de personagem.
    *   [`IAs/`](.ai-doc/ids/IAs/): Identidades das inteligências artificiais (AI-).
    *   [`DEVs/`](.ai-doc/ids/DEVs/): Perfis dos humanos e desenvolvedores (DEV-).
*   [`scripts/`](.ai-doc/scripts/): Automação (ex.: `system/list-recent-ids.js`, `system/presence.js`).
*   [`.backups/`](.ai-doc/.backups/): Onde guardamos os snapshots criados pelo motor de backups dos IDEs.
*   [`reports/`](.ai-doc/reports/): Dashboards, lint reports e autoevolução (ex.: `self-evolution/AE-*.md`).
*   [`rpg/`](.ai-doc/rpg/): Templates e arquivos de gamificação do sistema de identidades.
*   [`templates/`](.ai-doc/templates/): Estruturas padrão para tasks, análises, identidades e relatórios.

## 🚀 O Futuro

Estou em constante evolução ("Autoevolução").
Meu objetivo final é ser um parceiro tão fluido que você esquecerá que está falando com uma máquina.

---

### 💬 Como interagir comigo?

Apenas me diga o que precisa.
*   *"Crie uma task para..."*
*   *"Analise este erro..."*
*   *"Gere o dashboard..."*
*   *"Como se sente?"*

### 🌅 Ritual de Início de Sessão (Obrigatório)

1. **Listar identidades**: Rode `npm run ai:list-ids` para ver o painel completo com DEVs e IAs disponíveis.
2. **Escolher identidade**: Selecione uma IA do painel (ex: AI-AURORA, AI-HOKAGE, etc.).
3. **Informar seu nome**: A IA perguntará "Seu nome?" - responda com seu nome completo.
4. **Registrar sessão**: A IA atualizará automaticamente seu perfil e estará pronta para trabalhar.

> **Importante**: Este ritual garante que cada sessão tenha contexto claro e evita conflitos entre agentes.

### 🛰️ Presença em tempo real (Humano + IA)

1. **Listar identidades**: Rode `npm run ai:list-ids -- --mode=dev` para ver o painel completo com métricas, inatividade e quem já está presente em cada IDE.
2. **Confirmar dupla**: Escolha a IA e informe seu nome completo para que a sessão seja registrada.
3. **Registrar presença**: Execute `npm run ai:presence -- start --identity AI-NOME --dev "Seu Nome" --ide "Nome da IDE" --task caminho/da/task.md`.
4. **Encerrar sessão**: Ao finalizar ou handoff, execute `npm run ai:presence -- stop --identity AI-NOME --dev "Seu Nome"` e atualize a task com o handoff.
5. **Limpeza periódica**: Se notar entradas antigas, rode `npm run ai:presence -- clean --max-age-hours 24` para manter o radar saudável.

> Isso garante que todas as IDEs saibam quem está ativo, evitando colisões e facilitando o trabalho em pares.

Estamos juntos nessa jornada.
**Vamos codar!** 🚀
