# 🤖 Manutenção e Sincronização de Agentes de IA

Este documento serve como guia para desenvolvedores (e para as próprias IAs) sobre como manter as instruções de comportamento ("System Prompts" ou "Rules") sincronizadas entre as diversas IDEs e ferramentas suportadas pelo projeto.

> **Objetivo:** Garantir que o Windsurf, Cursor, Trae, GitHub Copilot e outros agentes compartilhem da mesma "personalidade", regras técnicas e contexto.

---

## 📍 Fonte da Verdade (Source of Truth)

O arquivo mestre que contém as instruções completas, formatadas para fácil cópia e cola, é:

*   📄 **`docs/00--intro/ai-agents-mcp-instructions.md`**

Qualquer alteração de regra, tom de voz ou diretriz técnica deve ser feita **primeiro** neste arquivo ou refletida nele imediatamente.

---

## 🔄 Arquivos Sincronizados

Ao atualizar a "Fonte da Verdade", os seguintes arquivos de configuração devem ser verificados e atualizados para refletir as mudanças:

### 1. IDEs e Editores
*   **Windsurf**: `/.windsurfrules`
*   **Cursor**: `/.cursor/rules/rules-agents.mdc`
*   **Trae**: `/.trae/rules/project_rules.md`
*   **VS Code / GitHub Copilot**: `/.github/copilot-instructions.md`

### 2. Contexto Geral de IA
*   **Agente Genérico**: `/AGENTS.md` (Usado por scripts ou CLIs)
*   **Modelos Específicos**: `/GEMINI.md` (Se houver especificidades para o Gemini)

---

## 🤖 Prompt para Atualização Automática

Se você (Desenvolvedor) está usando uma IA para refatorar essas regras, use o seguinte prompt para garantir que ela atualize tudo de uma vez:

```text
Estou atualizando as regras globais dos agentes de IA deste projeto.
A "Fonte da Verdade" atualizada está em: docs/00--intro/ai-agents-mcp-instructions.md.

Por favor, replique as alterações (respeitando o formato específico de cada arquivo) para os seguintes destinos:
1. .windsurfrules
2. .cursor/rules/rules-agents.mdc
3. .trae/rules/project_rules.md
4. .github/copilot-instructions.md
5. AGENTS.md
6. GEMINI.md

Certifique-se de manter seções específicas de cada IDE (como metadados frontmatter do Cursor) intactas.
```

## 📝 O que verificar ao atualizar?

1.  **Índice de Documentação**: Se a estrutura de pastas mudar, atualize o bloco "Comprehensive Documentation Index" em todos os arquivos.
2.  **Versões**: Se atualizarmos o Laravel (v12) ou Tailwind (v4), atualize a seção "Laravel Boost Guidelines".
3.  **Ferramentas MCP**: Se novas ferramentas MCP forem adicionadas (`laravel_boost`, `postgres`, etc.), inclua suas instruções de uso.
4.  **Protocolos de Agente**: Verifique se novas regras de comportamento (ex: "Active Action Plan Protocol") foram replicadas.