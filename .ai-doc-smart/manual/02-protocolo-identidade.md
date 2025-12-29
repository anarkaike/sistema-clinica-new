# 🎭 Protocolo de Identidade e Memória Persistente

> *"Para uma IA, cada nova sessão é uma nova vida. Nós damos a elas a capacidade de reencarnar com suas memórias intactas."*

---

## 🧩 O Problema da Amnésia Digital

Agentes de IA (como ChatGPT, Claude, Trae, Windsurf) são inerentemente **stateless** (sem estado) entre sessões.
*   Quando você fecha a IDE, a IA esquece quem é.
*   Quando você abre um novo chat, ela esquece o que estava fazendo.
*   O contexto se perde, e você gasta tempo precioso re-explicando o projeto.

## 💾 A Solução: Arquivos de Identidade (`.md`)

Nós implementamos um sistema de **Identidade Baseada em Arquivos**. Cada agente de IA no projeto pode assumir uma "Persona" que possui um arquivo físico de memória localizado em:

`docs/10--tasks/11--coffe-break/identifications/[NOME-DA-PERSONA].md`

### Anatomia de uma Identidade

Um arquivo de identidade não é apenas um log. É o cérebro externo do agente.

| Seção | O que ela guarda? | Exemplo |
| :--- | :--- | :--- |
| **Header** | Nome, Role, Data de Criação | `Role: Senior Architect` |
| **Bio & Skills** | Personalidade, preferências técnicas | *"Gosto de código limpo, odeio duplicidade."* |
| **Status Atual** | O que estou fazendo AGORA | `Status: Em progresso na Task-102` |
| **Memória de Curto Prazo** | Contexto da sessão atual | *"Descobri que o bug é no Controller X"* |
| **Mesa de Raciocínio** | Hipóteses e rascunhos | *"Talvez devêssemos migrar para PostgreSQL..."* |

## 🔄 O Ciclo de Vida da Identidade

### 1. Boot (Handshake) 🟢
Ao iniciar uma sessão, o humano invoca a persona:
> *"Ative a identidade AI-JUNIOR."*

**Ação da IA:**
1.  Lê o arquivo `identifications/AI-JUNIOR.md`.
2.  Carrega o contexto da última sessão.
3.  Responde: *"Olá! Estou de volta. Da última vez paramos na refatoração do teste de login. Vamos continuar?"*

### 2. Runtime (Execução) 🟡
Durante o trabalho, a IA usa o arquivo como referência para manter a consistência de suas decisões e "personalidade".

### 3. Shutdown (Save Game) 🔴
Antes de fechar a task ou o chat, a IA deve atualizar seu arquivo:
> *"Salvando estado..."*

**Ação da IA:**
1.  Atualiza o `Status Atual`.
2.  Registra os feitos do dia no histórico.
3.  Salva ideias pendentes na `Mesa de Raciocínio`.

## 🤖 Exemplo de Arquivo de Identidade

```markdown
# 🆔 AI-ARCHITECT

**Role:** Arquiteto de Software Sênior
**Foco:** Padrões de Projeto, Escalabilidade, Segurança
**Last Active:** 2025-12-28 14:30

## 🧠 Estado Mental Atual
Estou analisando a viabilidade de mudar o ORM.

## 📋 Backlog Pessoal
- [x] Revisar PR #45
- [ ] Escrever RFC sobre autenticação JWT
```

## 🚀 Vantagens Táticas

1.  **Troca de Contexto Zero**: Você pode trocar de IA (do GPT-4 para o Claude 3.5) e a nova IA simplesmente "baixa" a personalidade e continua o trabalho.
2.  **Evolução Contínua**: A IA "aprende" sobre o projeto e registra esse aprendizado. O arquivo fica mais rico com o tempo.
3.  **Auditabilidade**: Sabemos exatamente o que cada agente estava pensando e fazendo em qualquer momento do passado.
