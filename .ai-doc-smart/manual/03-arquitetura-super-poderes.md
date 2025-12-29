# ⚡ Arquitetura "Super Poderes" (.ai-doc-smart)

> *"Não é apenas uma pasta de documentação. É um Sistema Operacional para Agentes de IA dentro da sua IDE."*

---

## 🏗️ Visão Geral do Sistema

A pasta `.ai-doc-smart` foi desenhada para ser o cérebro central da inteligência do projeto. Ela não contém código do produto, mas sim **meta-código**: instruções, scripts e templates que ensinam a IA a programar o produto.

### Estrutura de Diretórios

```
.ai-doc-smart/
├── 📂 actions/           # Habilidades Executáveis (Skills)
│   ├── ai-new-task...    # "Crie uma task"
│   └── ai-analyze...     # "Analise o projeto"
├── 📂 concepts/          # Base de Conhecimento Teórico
├── 📂 manual/            # 📖 Documentação para Humanos (Você está aqui)
├── 📂 scripts/           # Automação e Ferramentas (Node.js)
│   ├── 📂 ide-integrations/ # Hooks para VSCode, Cursor, Windsurf
│   └── update-ai-rules.js   # O Sincronizador Mestre
├── 📂 templates/         # Moldes padronizados para documentos
└── ai-instructions.md    # 🧠 A Fonte da Verdade (Prompt Mestre)
```

---

## 🛠️ Os Componentes Chave

### 1. Actions (Skills) 🤺
São arquivos Markdown na pasta `actions/` que funcionam como "funções" para a IA.
*   **Como funciona:** Quando você diz *"Crie uma nova task"*, a IA lê o arquivo `actions/ai-new-task-action.md` e segue o passo-a-passo rigoroso definido lá.
*   **Benefício:** Padronização absoluta. A IA nunca esquece um passo do processo.

### 2. O Sincronizador de Regras (`update-ai-rules.js`) 🔄
Este é o coração da automação.
*   **O que faz:** Ele lê o arquivo mestre `ai-instructions.md` e o injeta automaticamente nos arquivos de configuração de todas as suas IDEs (`.cursorrules`, `.windsurfrules`, `.trae/project_rules.md`).
*   **Super Poder:** Você edita a regra em um lugar só, e ela se propaga para todas as ferramentas e membros da equipe.
*   **Segurança:** Ele faz backups automáticos e preserva suas configurações pessoais.

### 3. Templates Inteligentes 📝
Localizados em `templates/`, são esqueletos prontos para tudo.
*   A IA não precisa "inventar" como escrever um relatório de bug. Ela copia o `06-bug-error.md` e preenche as lacunas.

---

## 🤖 Como a Mágica Acontece (Fluxo de Dados)

```mermaid
sequenceDiagram
    participant Humano
    participant Script as update-ai-rules.js
    participant Master as ai-instructions.md
    participant IDE as Windsurf/Trae/Cursor
    
    Humano->>Master: Edita regras globais
    Humano->>Script: Executa "npm run update-rules"
    Script->>Master: Lê novas regras
    Script->>IDE: Injeta regras nos arquivos de config
    Note over IDE: Agora a IA da IDE sabe tudo!
    IDE->>Humano: "Pronto para ajudar com as novas regras!"
```

## 🔌 Integrações Suportadas

Nossa arquitetura é modular e já suporta nativamente:

*   **Windsurf (Cascade)**: Via `.windsurfrules`
*   **Cursor**: Via `.cursor/rules/*.mdc`
*   **Trae**: Via `.trae/rules/project_rules.md`
*   **GitHub Copilot**: Via `.github/copilot-instructions.md`

> **Quer adicionar outra?** Basta criar um novo adaptador na pasta `scripts/ide-integrations/`. O sistema é plug-and-play.
