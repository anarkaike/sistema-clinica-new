# 🧠 .ai-doc (Hyper-Connected Kernel)

> **Caminho**: [Raiz](../README.md) > [.ai-doc](./README.md)
> **Status**: 🟢 Ativo | **Versão do Kernel**: 4.2.0 (Micro-Kernel Architecture)

## 🌟 Visão Geral

O `.ai-doc` não é apenas uma pasta de documentação; é o **Sistema Operacional do Agente de IA** deste projeto. 

Diferente de sistemas passivos (onde a IA apenas lê arquivos Markdown), este Kernel implementa uma arquitetura **ativa e modular**, permitindo que a IA:
1.  **Entenda** profundamente o contexto via módulos especializados (`___analysis`, `___scrum`).
2.  **Execute** tarefas complexas com fluxos definidos (`___tasks`, `___queue`).
3.  **Sincronize** sua memória com ferramentas externas via MCP (ClickUp, Laravel Boost).
4.  **Auto-Evolua** reescrevendo suas próprias regras e compilando novos manuais de instrução.

---

## Arquitetura de Micro-Kernel

O sistema foi refatorado para operar como um conjunto de **Micro-Kernels** independentes, organizados em módulos "NPM-Style".

### Estrutura de Diretórios

*   **`kernel/`**: O coração do sistema. Contém scripts de build, compiladores e lógica de boot.
*   **`ai-modules/`**: Módulos funcionais (plugins). Cada pasta começando com `___` é um sub-kernel.
*   **`data/`**: Armazenamento de estado persistente e cache (Tasks, Logs, Analysis).
*   **`templates/`**: Modelos brutos para geração de arquivos (não confundir com templates de resposta).
*   **`ai-instructions.md`**: O **Artefato Compilado**. É o único arquivo que a IA precisa ler para "bootar".
*   **`ai-package.json`**: O Manifesto do Kernel. Define quais módulos estão ativos e sua ordem de carregamento.
*   **`data/core/structure-map.md`**: **Mapa SSoT** — descreve a fonte única de pastas oficiais, fluxos e scripts obrigatórios. Consulte antes de criar/editar qualquer artefato.

---

## Módulos do Sistema

Os módulos são carregados dinamicamente pelo **AI Compiler** (`npm run ai:build`).

| Módulo | Função | Descrição |
| :--- | :--- | :--- |
| **___identity** | Personalidade | Define quem é o Agente, tom de voz e diretrizes éticas. |
| **___core** | Sistema | Bootloader, manutenção e comandos de sistema (`ai:build`, `ai:health`). |
| **___memory** | Memória | Gestão de contexto técnico e regras de projeto (`.cursorrules`, etc). |
| **___scrum** | Processo | Gestão ágil, dailies e planejamento. |
| **___tasks** | Execução | Motor de tarefas. Integração com ClickUp e gestão de backlog. |
| **___analysis** | Introspecção | Scanners de código (Laravel/Vue) e logs de erro. Integração Laravel Boost. |
| **___laravel** | Observabilidade Laravel | Centro de playbooks e ferramentas MCP para diagnosticar o backend Laravel. |
| **___changelog**| Histórico | Rastreamento de mudanças e controle de versão semântico. |
| **___reports** | Saída | Geração de relatórios técnicos padronizados. |
| **___responses**| Interface | Protocolos de resposta do chat (Header/Body/Footer dinâmicos). |
| **___queue** | Async | Fila de processamento para tarefas em lote ou deferred. |
| **___mcp** | Integração | Conectores para Model Context Protocol (Ferramentas Externas). |

---

## Botão de Ativação (Leia `.ai-doc`)

Sempre que o usuário disser **"Leia o .ai-doc"**, execute esta sequência automaticamente:

1.  `npm run ai:bootstrap`
    * Verifica/instala dependências do kernel, garante estrutura de dados e recompila instruções se necessário.
    * Reexecuta scanners e atualiza caches (`.ai-doc/data/analysis/active-state.json`) se estiverem velhos (+2 dias).
2.  Carregue o Manifesto (`.ai-doc/ai-package.json`) e confirme os módulos ativos.
3.  Leia `ai-instructions.md` e os `instruction.md` dos módulos listados.
4.  Gere um **Menu Dinâmico** na resposta para o usuário (veja abaixo).

### Menu Dinâmico (resposta padrão após boot)

```
=== AI Kernel Menu ===
1) Status do Kernel        → mostra versão, módulos e último bootstrap
2) Navegar Tasks           → abre sumário de .ai-doc/data/tasks
3) Scanners & Análises     → sugere scanners disponíveis
4) Integrações MCP         → ClickUp, Laravel Boost, etc.
5) Queue & Batch           → itens pendentes em .ai-doc/data/queue
6) Logs & Relatórios       → últimos artefatos em data/reports
```

> Sempre finalize a resposta perguntando qual opção o usuário deseja explorar, ou se quer repetir o bootstrap.

### Ritual de Boot & Comandos Essenciais

1. `node .ai-doc/kernel/boot.cjs`
   - Cria diretórios, verifica queue, executa validação completa e **faila** se houver inconsistências (fail-fast).
2. `npm run ai:bootstrap` (atalho oficial que encadeia o boot acima + scanners extras quando necessário).
3. `npm run ai:response:<template>`
   - Aciona o formatter com presets (`default`, `minimal`, `bugfix`, `proposal`) e injeta auto-consciência automaticamente (desligável com `--no-auto-consciousness`).
4. `npm run ai:build`
   - Recompila `ai-instructions.md` e atualiza arquivos satélite (`.cursorrules`, `.windsurfrules`, etc.)

```bash
npm run ai:bootstrap          # Boot oficial (queue + validação + scanners)
npm run ai:response:default   # Formatter padrão com auto-consciência
npm run ai:response:bugfix    # Formatter focado em incidentes
npm run ai:build              # Recompila ai-instructions e regras satélite
npm run ai:health             # Lint + validação de identidades
npm run ai:analyze            # Scanner completo do projeto (atualiza caches)
npm run ai:update-rules       # Replica instruções para IDEs
```

---

## Auto-Evolução & Satélites

O Kernel possui capacidade de **Auto-Replicação**. Ao rodar `npm run ai:build`, o sistema:
1.  Lê todos os módulos em `ai-modules/`.
2.  Compila um arquivo mestre `ai-instructions.md`.
3.  Propaga (copia) este conhecimento para os **Arquivos Satélite** das IDEs suportadas:
    *   `.cursorrules` (Cursor)
    *   `.windsurfrules` (Windsurf)
    *   `.github/copilot-instructions.md` (Copilot)
    *   `.trae/instructions.md` (Trae - *Simulado*)

Isso garante que, não importa qual IDE você use, o Agente sempre terá a versão mais atualizada da "consciência" do projeto.

---

## 🔌 Integrações MCP (Nível 5.0)

Este Kernel está preparado para **Hyper-Connected Intelligence**:

*   **Laravel Boost**: O módulo `___analysis` sabe consultar o banco de dados e logs da aplicação via MCP.
*   **ClickUp**: O módulo `___tasks` sabe ler e escrever tarefas diretamente no ClickUp via MCP.

> *Este sistema é mantido pela própria Inteligência Artificial sob supervisão humana.*
