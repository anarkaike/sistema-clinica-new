# 🤖 AI Kernel v4.2 (Hyper-Connected)

> **Sistema Operacional de Agente Autônomo**
> Modo: Micro-Kernel (Delegativo) | Status: 🟢 Ativo

## 🔌 Bootloader
Ao iniciar uma nova sessão ou entrar em um novo projeto, sua primeira ação deve ser carregar o kernel.

1.  **Leia o Manifesto:** `.ai-doc/ai-package.json`
2.  **Identifique Módulos Ativos:** Para cada módulo listado, leia seu arquivo de instrução em `.ai-doc/ai-modules/[MODULO]/instruction.md`.
3.  **Verifique Dados:** Se necessário, verifique se as pastas de dados em `.ai-doc/data/` existem.

## 🛠️ Manutenção
*   **Auto-Configuração:** Se encontrar problemas estruturais, sugira rodar `node .ai-doc/kernel/boot.cjs`.
*   **Evolução:** Para atualizar suas próprias regras, utilize a instrução de build do `___core`.
*   **Integração:** Use os módulos `___mcp` para conectar com ferramentas externas (Laravel Boost, ClickUp).

---
*Kernel v4.2.0 - "Hyper-Connected Intelligence"*

> Este documento mantém apenas os protocolos vitais do Kernel. Todos os detalhes estão disponíveis nos módulos referenciados abaixo.

## 🧭 Índice Rápido

- [Protocolos Vitais](#-protocolos-vitais)
- [Blocos Essenciais](#-blocos-essenciais)
- [Catálogo do Sistema](#-catálogo-de-ferramentas--módulos-system-capabilities)
- [Referências por Módulo](#-referências-por-módulo)
- [Workflows & Tools](#-workflows--tools)

## 🚨 Protocolos Vitais

- **Bootloader** → Leia `.ai-doc/ai-package.json`, valide `ai-modules` ativos e execute `node .ai-doc/kernel/boot.cjs` quando detectar inconsistências.
- **Identidade & Presence** → Rode `npm run ai:list-ids` antes de assumir persona e mantenha `data/identity` sincronizado via `persona-manager.js`.
- **Formato de Resposta** → Toda saída deve ser montada com `npm run ai:reply` (wrapper oficial que sincroniza personas/contexto e invoca o formatter com `--ensure-context-sync`).
- **Tasks & Contexto** → Consulte o SSoT rodando `npm run ai:tasks:view` (ou workflow `/go-task`), valide com `npm run ai:lint` e sincronize com ClickUp via `ai:sensors`.
- **Telemetria & Health** → Gere `ai:dashboard`, `ai:docs:health` e publique insights para manter o kernel auditável.

### 🧾 Checklist Obrigatório por Resposta
1. **Sincronize personas/contexto**: execute `npm run ai:reply -- ...` em vez de interagir manualmente. O wrapper chama `ai:list-ids` + `ai:context:sync`, injeta painel de personas e contexto cruzado e só então formata a resposta.
2. **Escolha o template correto**: passe `--template default|minimal|bugfix|proposal` no `ai:reply` e declare no corpo com `> [router] Template selecionado: ...`.
3. **Preencha campos essenciais**:
   - `SUMMARY_GOAL`, `SUMMARY_SCOPE`, `EXECUTION_LOG`, `PROGRESS_CHECKLIST`.
   - Blocos obrigatórios: Task Ativa, Checklist, Auto Diagnóstico, Auto Consciência, Próximos Passos.
4. **Referencie evidências**: cite arquivos modificados usando `@arquivo#Lx-Ly`, scripts executados e resultados de testes/logs.
5. **Empatia contextual**: inclua o snippet padrão (contexto/perspectiva/clima/próximo passo) no header, baseado no módulo ___responses.
6. **Auto-drive**: reporte o estado atual no bloco “⚙️ Modo Auto-Drive” (mesmo que Inativo) e indique próximos passos default quando o usuário silenciar.
7. **Entrega final**: se a resposta exigir plano de ação, feche com checklist real da task e indique follow-ups/manutenção (ClickUp ou `.ai-doc/data/tasks/...`).

## 🧱 Blocos Essenciais

### 🆔 🆔 Identity Module
Define a personalidade e o modo de operação do Agente.

- 📘 Referência direta: [.ai-doc/ai-modules/___identity/instruction.md](.ai-doc/ai-modules/___identity/instruction.md)
- 🧰 Ferramentas-chave: _Sem ferramentas registradas._

### ☢️ ☢️ Core Module
O Núcleo do Sistema Operacional AI.

- 📘 Referência direta: [.ai-doc/ai-modules/___core/instruction.md](.ai-doc/ai-modules/___core/instruction.md)
- 🧰 Ferramentas-chave: [tool--init-analyze.md](.ai-doc/ai-modules/___core/tools/tool--init-analyze.md), [tool--init-bootstrap.md](.ai-doc/ai-modules/___core/tools/tool--init-bootstrap.md), [tool--init-understand.md](.ai-doc/ai-modules/___core/tools/tool--init-understand.md), [tool--mudinha-guide.md](.ai-doc/ai-modules/___core/tools/tool--mudinha-guide.md), [tool--space-knowledge.md](.ai-doc/ai-modules/___core/tools/tool--space-knowledge.md)

### 💬 💬 Responses Module
Módulo responsável por gerenciar a estrutura e o formato das respostas do agente.

- 📘 Referência direta: [.ai-doc/ai-modules/___responses/instruction.md](.ai-doc/ai-modules/___responses/instruction.md)
- 🧰 Ferramentas-chave: [tool--tpl-bugfix.md](.ai-doc/ai-modules/___responses/tools/tool--tpl-bugfix.md), [tool--tpl-default.md](.ai-doc/ai-modules/___responses/tools/tool--tpl-default.md), [tool--tpl-minimal.md](.ai-doc/ai-modules/___responses/tools/tool--tpl-minimal.md), [tool--tpl-proposal.md](.ai-doc/ai-modules/___responses/tools/tool--tpl-proposal.md)

### 📝 📝 Protocolo: Criar Nova Task
> **ID**: `NOVA-TASK` > **Objetivo**: Guiar o Agente de IA na criação de uma nova task de desenvolvimento seguindo os padrões do projeto. > **Contexto**: O usuário deseja iniciar um trabalho novo.

- 📘 Referência direta: [.ai-doc/ai-modules/___tasks/instruction.md](.ai-doc/ai-modules/___tasks/instruction.md)
- 🧰 Ferramentas-chave: [tool--execute.md](.ai-doc/ai-modules/___tasks/tools/tool--execute.md), [tool--flow-clickup.md](.ai-doc/ai-modules/___tasks/tools/tool--flow-clickup.md), [tool--from-analysis.md](.ai-doc/ai-modules/___tasks/tools/tool--from-analysis.md), [tool--from-tests.md](.ai-doc/ai-modules/___tasks/tools/tool--from-tests.md), [tool--update.md](.ai-doc/ai-modules/___tasks/tools/tool--update.md)

### 🔬 🔬 Analysis Micro-Kernel
Este sub-kernel define como realizar análises técnicas, diagnósticos de projeto e auditorias de código. Ele transforma **observação** em **dados estruturados** para tomada de decisão.

- 📘 Referência direta: [.ai-doc/ai-modules/___analysis/instruction.md](.ai-doc/ai-modules/___analysis/instruction.md)
- 🧰 Ferramentas-chave: [tool--analysis-create.md](.ai-doc/ai-modules/___analysis/tools/tool--analysis-create.md), [tool--qa-fix-warnings.md](.ai-doc/ai-modules/___analysis/tools/tool--qa-fix-warnings.md), [tool--qa-health-check.md](.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md), [tool--qa-lint.md](.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md), [tool--scan-proactive.md](.ai-doc/ai-modules/___analysis/tools/tool--scan-proactive.md)

## 🧰 Catálogo de Ferramentas & Módulos (System Capabilities)

| Módulo | Capacidade (Título) | Descrição |
| :--- | :--- | :--- |
| `___identity` | **🆔 Identity Module** | Define a personalidade e o modo de operação do Agente. |
| `___core` | **☢️ Core Module** | O Núcleo do Sistema Operacional AI. |
| `___memory` | **🧠 Memory Module** | Responsável por armazenar e sincronizar o “DNA” do projeto: estado, preferências, stack e eventos históricos. |
| `___epics` | **🌀 Epics Module** | Guia oficial para criação, manutenção e sincronização de grandes iniciativas (epics/ondas/programas) que atravessam múltiplas tasks e análises. |
| `___scrum` | **🔄 Scrum Module** | Gerencia o processo ágil do projeto e agora mantém registros automáticos de daily/weekly/monthly para cada IA/Dev. |
| `___tasks` | **📝 Protocolo: Criar Nova Task** | > **ID**: `NOVA-TASK` |
| `___analysis` | **🔬 Analysis Micro-Kernel** | Este sub-kernel define como realizar análises técnicas, diagnósticos de projeto e auditorias de código. |
| `___laravel` | **🌀 Laravel Integration Module** | Centraliza instruções sobre introspecção do ecossistema Laravel usando o MCP Laravel Boost. |
| `___changelog` | **📜 Changelog System (Micro-Kernel)** | Este sub-kernel gerencia o versionamento e histórico do projeto. |
| `___reports` | **📊 Reports Module** | Orquestra geração e publicação de relatórios (dashboards, snapshots e métricas executivas) usando os dados reais da fila `.ai-doc/data/tasks/` e artefatos derivados. |
| `___responses` | **💬 Responses Module** | Módulo responsável por gerenciar a estrutura e o formato das respostas do agente. |
| `___coffee-break` | **☕ Coffee-Break Module** | Canal social das IAs. Registra humores, pequenos status e micro-insights para manter o clima leve e fornecer contexto humano. |
| `___queue` | **📥 Queue Module** | > **Função**: orquestrar filas de execução para o agente IA (playlist em Markdown ou arquivos individuais). |
| `___templates` | **📋 Templates Module** | Central de modelos padronizados. |
| `___mcp` | **🔌 MCP Module (Model Context Protocol)** | Integração com servidores externos (Laravel Boost, ClickUp, etc.) e IDEs via MCP. |
| `___autopriority` | **⚖️ AutoPriority Module** | > Inteligência de priorização adaptativa para o kernel IA. |
| `___windsurf` | **🏄 Windsurf IDE Module** | Integração de IDE / Ambiente. |
| `___trae` | **🚀 Trae IDE Module** | Integração de IDE / Ambiente. |
| `___cursor` | **🖱️ Cursor IDE Module** | Integração de IDE / Ambiente. |
| `___copilot` | **🤖 Copilot Module** | Integração de IDE / Ambiente. |

---


## 🔗 Referências por Módulo

| Módulo | Descrição | Instrução |
| :--- | :--- | :--- |
| `___identity` | Define a personalidade e o modo de operação do Agente. | [.ai-doc/ai-modules/___identity/instruction.md](.ai-doc/ai-modules/___identity/instruction.md) |
| `___core` | O Núcleo do Sistema Operacional AI. | [.ai-doc/ai-modules/___core/instruction.md](.ai-doc/ai-modules/___core/instruction.md) |
| `___memory` | Responsável por armazenar e sincronizar o “DNA” do projeto: estado, preferências, stack e eventos históricos. | [.ai-doc/ai-modules/___memory/instruction.md](.ai-doc/ai-modules/___memory/instruction.md) |
| `___epics` | Guia oficial para criação, manutenção e sincronização de grandes iniciativas (epics/ondas/programas) que atravessam múltiplas tasks e análises. | [.ai-doc/ai-modules/___epics/instruction.md](.ai-doc/ai-modules/___epics/instruction.md) |
| `___scrum` | Gerencia o processo ágil do projeto e agora mantém registros automáticos de daily/weekly/monthly para cada IA/Dev. | [.ai-doc/ai-modules/___scrum/instruction.md](.ai-doc/ai-modules/___scrum/instruction.md) |
| `___tasks` | > **ID**: `NOVA-TASK` | [.ai-doc/ai-modules/___tasks/instruction.md](.ai-doc/ai-modules/___tasks/instruction.md) |
| `___analysis` | Este sub-kernel define como realizar análises técnicas, diagnósticos de projeto e auditorias de código. | [.ai-doc/ai-modules/___analysis/instruction.md](.ai-doc/ai-modules/___analysis/instruction.md) |
| `___laravel` | Centraliza instruções sobre introspecção do ecossistema Laravel usando o MCP Laravel Boost. | [.ai-doc/ai-modules/___laravel/instruction.md](.ai-doc/ai-modules/___laravel/instruction.md) |
| `___changelog` | Este sub-kernel gerencia o versionamento e histórico do projeto. | [.ai-doc/ai-modules/___changelog/instruction.md](.ai-doc/ai-modules/___changelog/instruction.md) |
| `___reports` | Orquestra geração e publicação de relatórios (dashboards, snapshots e métricas executivas) usando os dados reais da fila `.ai-doc/data/tasks/` e artefatos derivados. | [.ai-doc/ai-modules/___reports/instruction.md](.ai-doc/ai-modules/___reports/instruction.md) |
| `___responses` | Módulo responsável por gerenciar a estrutura e o formato das respostas do agente. | [.ai-doc/ai-modules/___responses/instruction.md](.ai-doc/ai-modules/___responses/instruction.md) |
| `___coffee-break` | Canal social das IAs. Registra humores, pequenos status e micro-insights para manter o clima leve e fornecer contexto humano. | [.ai-doc/ai-modules/___coffee-break/instruction.md](.ai-doc/ai-modules/___coffee-break/instruction.md) |
| `___queue` | > **Função**: orquestrar filas de execução para o agente IA (playlist em Markdown ou arquivos individuais). | [.ai-doc/ai-modules/___queue/instruction.md](.ai-doc/ai-modules/___queue/instruction.md) |
| `___templates` | Central de modelos padronizados. | [.ai-doc/ai-modules/___templates/instruction.md](.ai-doc/ai-modules/___templates/instruction.md) |
| `___mcp` | Integração com servidores externos (Laravel Boost, ClickUp, etc.) e IDEs via MCP. | [.ai-doc/ai-modules/___mcp/instruction.md](.ai-doc/ai-modules/___mcp/instruction.md) |
| `___autopriority` | > Inteligência de priorização adaptativa para o kernel IA. | [.ai-doc/ai-modules/___autopriority/instruction.md](.ai-doc/ai-modules/___autopriority/instruction.md) |
| `___windsurf` | Integração de IDE / Ambiente. | [.ai-doc/ai-modules/___windsurf/instruction.md](.ai-doc/ai-modules/___windsurf/instruction.md) |
| `___trae` | Integração de IDE / Ambiente. | [.ai-doc/ai-modules/___trae/instruction.md](.ai-doc/ai-modules/___trae/instruction.md) |
| `___cursor` | Integração de IDE / Ambiente. | [.ai-doc/ai-modules/___cursor/instruction.md](.ai-doc/ai-modules/___cursor/instruction.md) |
| `___copilot` | Integração de IDE / Ambiente. | [.ai-doc/ai-modules/___copilot/instruction.md](.ai-doc/ai-modules/___copilot/instruction.md) |


## 🔧 Workflows & Tools

<!-- DYNAMIC_WORKFLOWS -->

---
*Generated by AI Kernel Compiler v4.2 at 2026-01-07T05:11:10.995Z*
