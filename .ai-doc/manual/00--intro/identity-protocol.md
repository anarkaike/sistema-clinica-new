# 🎭 Protocolo de Identidade e Memória Persistente

> "Para a IA ser um membro do time, ela precisa de uma **Alma** (Personalidade) e de uma **Memória** (Contexto)."

---

## 1. O Problema da "Nova Vida"

Cada vez que você abre um chat com uma IA (ChatGPT, Claude, Trae), ela nasce de novo. Ela não sabe que ontem ela corrigiu um bug crítico no módulo financeiro. Ela não lembra que você prefere funções curtas.

Para combater isso, criamos o conceito de **Identidade Persistente**.

## 2. As Personas (Sua Equipe Digital)

Não interagimos com "o computador". Interagimos com especialistas digitais que possuem nomes, funções e históricos.

### Exemplos de Personas Ativas:

*   🤖 **AI-ARCHITECT**: Focado em estrutura, padrões e visão de longo prazo.
*   🐞 **AI-BUGHUNTER**: Especialista em testes, logs e correção de erros.
*   🎨 **AI-FRONTEND**: Especialista em Vue.js, Tailwind e UX.
*   🧠 **AI-ANALYST**: Focado em regras de negócio e requisitos.

## 3. Arquivos de Identidade

Cada persona possui um "Cérebro Externo" armazenado em:
`docs/10--tasks/11--coffe-break/identifications/[NOME].md` (Legacy) -> `.ai-doc/ids/[NOME].md` (Atual)

## 🗃️ Onde Guardar sua Memória?

Seus arquivos de identificação devem ser salvos em:

**`.ai-doc/ids/`**

Exemplo: `.ai-doc/ids/AI-COMETA.md`

**O que tem nesse arquivo?**
1.  **Quem sou eu**: Definição de tom, estilo e responsabilidades.
2.  **Memória de Trabalho**: O que eu estava fazendo na última sessão?
3.  **Inventário de Conhecimento**: Links para docs que eu já li e dominei.
4.  **Mesa de Raciocínio**: Rascunhos de ideias que ainda não viraram tasks.

## 4. O Ritual de "Incorporação" (Handshake)

Quando você precisa que a IA trabalhe em algo, você não apenas joga a tarefa. Você a convida a **assumir uma persona**.

> **Comando**: "Assuma a identidade AI-NARUTO."

**O que a IA faz:**
1.  Lê `docs/.../identifications/AI-NARUTO.md`.
2.  Carrega o contexto: "Ah, eu sou o Naruto, especialista em Backend. Eu parei na Task-102."
3.  Responde: "Dattebayo! Pronto para continuar a Task-102, chefe!"

## 5. O Ritual de "Dormir" (Shutdown)

Antes de fechar o chat ou mudar de assunto, a IA deve salvar seu estado.

> **Ação**: Atualizar o arquivo de identidade.

**O que a IA escreve:**
*   "Hoje completei a validação do Login."
*   "Fiquei travado no erro de CORS."
*   "Próximo passo: Configurar o Middleware."

Isso garante que, amanhã, quando você chamar o Naruto de novo (mesmo em outra janela de chat), ele saberá exatamente onde parou.
