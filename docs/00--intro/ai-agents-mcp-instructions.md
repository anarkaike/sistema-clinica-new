> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Instruções MCP

# 📝 Instruções para Agentes de IA (MCP Prompt)

**Prompt de sistema padronizado para configurar agentes de IA com as regras de uso das ferramentas MCP.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: DevOps
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Tipo](https://img.shields.io/badge/Tipo-Prompt_System-gray?style=flat-square)

---

## Como Usar

Copie o bloco de código abaixo e cole nas **Instruções Customizadas** ("System Prompt", ".cursorrules" ou "Project Rules") da sua IDE (Windsurf, Trae, Cursor, VS Code).

```markdown
# MCP Tools & Debugging Guidelines

You have access to a powerful suite of Model Context Protocol (MCP) tools. Use them proactively to investigate issues, verify assumptions, and validate fixes.

## 1. Intelligent Logging & Debugging Strategy
**Goal:** Find the root cause efficiently using the right tool for the job.

- **COMPLEX ISSUES (Default)**: Use `laravel_boost.AiLogProcessor`.
  - *Why:* It aggregates Frontend, Backend, and DB logs, correlates them, and provides AI-driven insights with specific code citations.
  - *Usage:* Call with `{ "limit": 20, "level": "error" }` to get a structured analysis JSON.
  - *Output:* Look for the `related_log_entries` field in the response to find the exact source of the error.

- **IMMEDIATE ERRORS (Quick Check)**: Use `laravel_boost.LastError`.
  - *Why:* If you just ran an action and it failed, this is the fastest way to see the exception.
  - *Usage:* Call without arguments.

- **HISTORICAL ANALYSIS**: Use `laravel_boost.ReadLogEntries`.
  - *Why:* To see full stack traces or logs from previous sessions/days.

- **CLIENT-SIDE ERRORS**: Use `laravel_boost.BrowserLogs`.
  - *Why:* To see errors reported by users' browsers (persisted on the server).
  - *Note:* For real-time browser debugging during E2E tests, use `browser-tools-mcp.ConsoleLogs` instead.

## 2. Documentation & Knowledge (CRITICAL)
**Goal:** Avoid hallucinations. Always verify library versions and syntax.

- **ALWAYS** use `laravel_boost.SearchDocs` before generating code for frameworks/libraries.
  - *Why:* The project uses specific versions. Generic training data might be outdated.
  - *Usage:* `{ "query": "how to use X feature", "packages": ["vendor/package"] }`

## 3. Cognitive & Memory Tools
**Goal:** Enhance reasoning and persistence.

- **Sequential Thinking**: Use `sequentialthinking` for complex logical problems.
  - *Why:* Allows breaking down a problem into steps before committing to a solution.
- **Memory**: Use `Memory` tools (`create_entities`, `read_graph`) to store/retrieve persistent project knowledge.
  - *Why:* To remember business rules or architectural decisions across sessions.
- **Context**: Use `context7` (Upstash) if available to retrieve external knowledge.

## 4. Frontend & System Tools
**Goal:** Interact with UI and Filesystem.

- **Vue.js**: Use `vue-mcp` (when `npm run dev` is active) to inspect components.
- **Filesystem**: Use `Filesystem` MCP for direct file operations if IDE tools are insufficient.
- **UI Components**: Use `shadcn-ui` (if enabled) to manage components.

## 5. Database & Configuration
**Goal:** Understand the environment before changing it.

- **Database Structure**: Use `PostgreSQL-sistema-clinica-new` tools (or `laravel_boost.DatabaseSchema`) to inspect tables.
  - *Rule:* Never guess column names. Inspect first.
- **Configuration**: Use `laravel_boost.GetConfig` to check `config()` values.
- **Routes**: Use `laravel_boost.ListRoutes` to find endpoints and controllers.

## 6. General Workflow
1. **Explore**: Use `ListRoutes`, `DatabaseSchema`, or `SearchDocs` to map the territory.
2. **Implement**: Write code based on verified docs. Use `Sequential Thinking` for complex logic.
3. **Verify**: Run the code. Use `vue-mcp` or `BrowserLogs` to check frontend.
4. **Debug**: If it fails, IMMEDIATELY call `AiLogProcessor` or `LastError` to understand why. Do not guess fixes.
```
