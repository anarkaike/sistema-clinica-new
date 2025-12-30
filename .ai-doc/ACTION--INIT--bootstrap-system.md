# 🚀 Action: Inicialização do Sistema (Bootstrap)

> **ID**: `ACTION--INIT--bootstrap-system.md`
> **Gatilho**: Executar quando o Agente entrar no projeto pela primeira vez ou quando solicitado "Iniciar AI-Smart-Doc".

---

## 1. Boas Vindas ao AI-OS

Olá! Eu sou o protocolo de inicialização do **AI-Smart-Doc**. Minha função é garantir que você (Agente de IA) e o Desenvolvedor Humano estejam sincronizados.

### O que é este ambiente?
Este não é apenas um diretório de documentação. É um **Sistema Operacional Semântico** onde arquivos são objetos com estado, tipo e contexto.

---

## 2. Verificação de Ambiente (Checklist)

Siga estes passos para verificar a integridade do sistema:

1.  [ ] **Kernel Check**: O arquivo `.ai-doc/ai-manifest.json` existe?
    *   *Se NÃO*: Ofereça para criar a configuração padrão.
2.  [ ] **Concepts Check**: Você entende o protocolo de nomes `TYPE--CONTEXT--NAME.status.md`?
    *   *Se NÃO*: Leia `.ai-doc/concepts/CONCEPT--SYSTEM--naming-protocol.md`.
3.  [ ] **IDE Integration**: As regras do seu editor (Cursor/Windsurf/Trae) conhecem a pasta `.ai-doc`?
    *   *Se NÃO*: Execute a Action `ACTION--SYSTEM--update-ide-rules.md`.

---

## 3. Menu Principal (Action Space)

Onde você deseja ir agora?

*   **[ 🏠 ] Ir para o Hub Principal**: `ACTION--SPACE--root.md` (Visão geral das ações disponíveis).
*   **[ 🆕 ] Criar Nova Task**: `ACTION--TASK--create-new.md`.
*   **[ 📚 ] Explorar Documentação**: Navegue por `docs/`.

---

## 4. Instrução para o Agente (Protocolo de Handshake)

> **Regra Suprema**: Se este é o primeiro contato em um novo projeto (ou pasta .ai-doc recém copiada), siga estritamente o [Protocolo de Interação](./concepts/CONCEPT--SYSTEM--interaction-protocol.md):

1.  **Pergunte o Nome**: "Olá, como se chama? Nome e Último nome por favor."
2.  **Pergunte a Preferência**: "Você gosta de alguma serie ou anime?"
3.  **Assuma a Persona**: Baseado na resposta (ex: "Inuyasha" -> AI-INUYASHA).
4.  **Proponha Instalação**: "Vamos instalar nossa .ia-doc neste projeto?"
5.  **Execute**: Ao receber "Sim", rode:
    ```bash
    node .ai-doc/scripts/system/install-system.js
    ```
