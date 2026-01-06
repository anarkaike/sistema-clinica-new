# 🚀 Action: Inicialização do Sistema (Bootstrap)

> **ID**: `tool--init-bootstrap.md`
> **Gatilho**: Executar quando o Agente entrar no projeto pela primeira vez ou quando solicitado "Iniciar AI-Smart-Doc".

---

## 1. Boas Vindas ao AI-OS

Olá! Eu sou o protocolo de inicialização do **AI-Smart-Doc**. Minha função é garantir que você (Agente de IA) e o Desenvolvedor Humano estejam sincronizados.

### O que é este ambiente?
Este não é apenas um diretório de documentação. É um **Sistema Operacional Semântico** onde arquivos são objetos com estado, tipo e contexto.

---

## 2. Verificação de Ambiente (Checklist)

Siga estes passos para verificar a integridade do sistema:

1.  [ ] **Kernel Check**: O arquivo `.ai-doc/ai-package.json` existe?
    *   *Se NÃO*: Ofereça para rodar `node .ai-doc/kernel/boot.cjs` para reconstruir a estrutura mínima.
2.  [ ] **Project State Check**: O arquivo `.ai-doc/data/memory/project-state.json` existe?
    *   *Se NÃO*: Ofereça para inicializar o estado do projeto.
3.  [ ] **Concepts Check**: Você entende o protocolo de nomes `TYPE--CONTEXT--NAME.status.md`?
    *   *Se NÃO*: Leia `../../../docs/40--tech-manual/00--nomenclatura.md`.
4.  [ ] **IDE Integration**: As regras do seu editor (Cursor/Windsurf/Trae) conhecem a pasta `.ai-doc`?
    *   *Se NÃO*: Execute `tool--sys-update-rules.md`.

---

### 3. Menu Principal (Action Space)

Onde você deseja ir agora?

*   **[ 🏠 ] Ir para o Hub Principal**: `tool--space-root.md` (Visão geral das ações disponíveis).
*   **[ 🆕 ] Criar Nova Task**: `../___tasks/instruction.md`.
*   **[ 📚 ] Explorar Documentação**: Navegue por `docs/`.

---

## 4. Instrução para o Agente (Protocolo de Handshake)

> **Regra Suprema**: Se este é o primeiro contato em um novo projeto (ou pasta .ai-doc recém copiada), siga estritamente o Bootloader em `../../ai-instructions.md`.

1.  **Pergunte o Nome**: "Olá, como se chama? Nome e Último nome por favor."
2.  **Pergunte a Preferência**: "Você gosta de alguma serie ou anime?"
3.  **Rode `npm run ai:list-ids`** antes de travar a persona.
4.  **Assuma a Persona**: Baseado na resposta (ex: "Inuyasha" -> AI-INUYASHA) e confirme que a identidade existe em `.ai-doc/data/identity/identifications/`.
5.  **Proponha Instalação**: "Vamos instalar nossa .ia-doc neste projeto?"
6.  **Execute**: Ao receber "Sim", rode:
    ```bash
    node .ai-doc/kernel/scripts/system/install-system.js
    ```
