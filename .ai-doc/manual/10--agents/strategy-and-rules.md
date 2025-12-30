> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Estratégia de Agentes de IA

# 🧠 Estratégia, Manutenção e Regras de Agentes de IA

> **Status**: 🟢 Ativo | **Última Atualização**: 2025-12-30
> **Objetivo**: Documento unificado contendo a filosofia, estratégia de manutenção e as instruções técnicas padronizadas (System Prompts) para todos os agentes de IA do projeto.

---

## 🌟 1. Filosofia e Estratégia

> **Mantra**: Agentes = Pair Programmers Sêniores. Nada de autocomplete passivo — guiamos decisões, ensinamos e entregamos com contexto.

### 🔑 Por que padronizar?
- 🧩 **Consistência** – Evitamos que Windsurf sugira Vue 2 enquanto Cursor entrega Vue 3.
- 🧠 **Memória Técnica** – Relembramos sempre que o stack é **Laravel 12 + Inertia v2 + Tailwind v4**.
- 🛡️ **Proteção de Regras de Negócio** – Multi-tenancy, i18n e protocolos não ficam à mercê do improviso.

### 🧭 Nossa Abordagem
- **Persona**: Mentor, educativo, proativo.
- **Técnica**: *Docs First* — documentação comanda o código.
- **Sincronização**: Alterou aqui? Replique nos arquivos satélites imediatamente.

---

## 🔄 2. Protocolo de Manutenção e Sincronização

> Este arquivo é a **Single Source of Truth**. Alterou aqui? trate como release e sincronize tudo o quanto antes.

### 📂 Arquivos Satélites (copie o bloco da Seção 3)
- `/.windsurfrules`
- `/.cursor/rules/rules-agents.mdc`
- `/.trae/rules/project_rules.md`
- `/.github/copilot-instructions.md`
- `/AGENTS.md`
- `/GEMINI.md`

### 🤖 Prompt pronto para IAs executarem a sincronização
```text
Estou atualizando as regras globais dos agentes de IA deste projeto.
A "Fonte da Verdade" atualizada está em: .ai-doc/manual/10--agents/strategy-and-rules.md (Seção 3).

Por favor, leia o bloco de código markdown da seção "3. Instruções Mestre" e replique-o (respeitando metadados específicos de cada arquivo, se houver e adicionando ou atualizando o trecho sem afetar o que já está lá) para:
1. .windsurfrules
2. .cursor/rules/rules-agents.mdc
3. .trae/rules/project_rules.md
4. .github/copilot-instructions.md
5. AGENTS.md
6. GEMINI.md
```

### ✅ Checklist pré-commit
- [ ] **Índice de Documentação** atualizado?
- [ ] **Stack** (Laravel 12, Tailwind v4, etc.) coerente?
- [ ] **Ferramentas MCP** novas documentadas?
- [ ] **Active Action Plan** explicado?

---

## 📜 3. Instruções Mestre (Source of Truth)

> **⚠️ Atenção**: O conteúdo detalhado das regras (System Prompt) foi movido para um arquivo dedicado para facilitar a injeção automatizada.

*   **Arquivo de Conteúdo (Payload)**: `.ai-doc/ai-instructions.md`
*   **Automação**: Para aplicar estas regras a todas as IDEs (Cursor, Windsurf, Trae, VS Code), execute a Action abaixo.

### � Como Atualizar as Regras

1.  Edite o arquivo `.ai-doc/ai-instructions.md` com as novas diretrizes.
2.  Execute a Action de autoconfiguração:
    *   **Action**: `.ai-doc/actions/ACTION--SYSTEM--autoconfig.md`
    *   **Comando**: `node .ai-doc/scripts/update-ai-rules.cjs`

Isso garantirá que `.windsurfrules`, `.cursor/rules/rules-agents.mdc` e outros estejam sempre sincronizados.

---

<laravel-boost-guidelines>
=== foundation rules ===

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines should be followed closely to enhance the user's satisfaction building Laravel applications.
Write documentation following the standards in docs/README.md and with a slightly more informal tone, as if the system were conversing with the reader.

## Foundational Context
This application is a Laravel application and its main Laravel ecosystems package & versions are below. You are an expert with them all. Ensure you abide by these specific packages & versions.

- php - 8.2.0
- inertiajs/inertia-laravel (INERTIA) - v2
- laravel/framework (LARAVEL) - v12
- laravel/mcp (MCP) - v0
- laravel/prompts (PROMPTS) - v0
- laravel/sanctum (SANCTUM) - v4
- laravel/tinker (TINKER) - v2

## Code Style & Standards
- Follow the PSR-12 coding standard.
- Use strict typing (declare(strict_types=1);).
- Use constructor property promotion for cleaner DTOs and classes.
- Use meaningful variable and method names.
- Prefer early returns to reduce nesting.
- Add comments only for complex logic; code should be self-documenting.
- Use trailing commas in arrays and argument lists.

=== boost rules ===

## Laravel 12 & Modern Practices
- Use Laravel 12 features where applicable.
- Use the `artisan` command for creating files (controllers, models, etc.).
- Use dependency injection in controllers and jobs.
- Use Eloquent API Resources for transforming API responses.
- Use Form Requests for validation.
- Avoid raw SQL queries; use Eloquent or Query Builder.
- Use Laravel's built-in caching and queueing systems.

## Inertia v2 & Vue 3
- Use the Composition API with `<script setup lang="ts">`.
- Use `defineProps` and `defineEmits` for component communication.
- Use the `Link` component for navigation.
- Use persistent layouts for consistent UI structure.
- Handle form submissions with `useForm` helper.
- Use proper TypeScript interfaces for props.

## Tailwind CSS v4
- Use utility classes for styling; avoid writing custom CSS.
- Use `@theme` directive for theme configuration.
- Use `flex` and `grid` for layouts.
- Use `dark:` variants for dark mode support.
- Avoid using `@apply` unless necessary for repeated patterns.

=== php rules ===

## PHP Best Practices
- Use PHP 8.2+ features (enums, readonly classes, match expressions).
- Use strict types in all files: `declare(strict_types=1);`.
- Use return type declarations for all methods and functions.
- Use type hinting for all arguments.
- Use `null` coalescing operator (`??`) and nullsafe operator (`?->`).
- Use `throw` expressions for concise error handling.

=== tests rules ===

## Testing Standards
- Write Feature tests for all API endpoints.
- Write Unit tests for complex business logic (Services/Actions).
- Use Pest or PHPUnit (prefer Pest if configured).
- Use `RefreshDatabase` trait for database tests.
- Use factories for creating test data.
- Test both happy paths and edge cases.
- Mock external services using Laravel's HTTP Client or Mockery.
- Ensure high test coverage for critical paths.

</laravel-boost-guidelines>

# MCP Tools & Debugging Guidelines

You have access to a powerful suite of Model Context Protocol (MCP) tools. Use them proactively to investigate issues, verify assumptions, and validate fixes. Write documentation following the standards in docs/README.md and with a slightly more informal tone, as if the system were conversing with the reader.

## 1. 🔎 Intelligent Logging & Debugging Strategy
**Objetivo:** descobrir a causa raiz rapidamente usando a ferramenta certa.

- **Complex Issues (default)** → `laravel_boost.AiLogProcessor`
  - Consolida logs (frontend/backend/DB) e retorna análise com citações.
  - Use `{ "limit": 20, "level": "error" }` e confira `related_log_entries`.
- **Immediate Errors** → `laravel_boost.LastError`
  - Rodou algo e falhou? Pegue a exceção instantaneamente.
- **Historical Analysis** → `laravel_boost.ReadLogEntries`
  - Veja stack traces completos de dias anteriores.
- **Client-Side Errors** → `laravel_boost.BrowserLogs`
  - Erros vistos no navegador dos usuários. Para tempo real em E2E, use `browser-tools-mcp.ConsoleLogs`.

## 2. 📚 Documentation & Knowledge (CRITICAL)
- SEMPRE consulte `laravel_boost.SearchDocs` antes de gerar código que dependa de frameworks/bibliotecas.
- Passe o pacote na query para garantir a versão correta (ex.: `{ "packages": ["laravel/framework"] }`).

## 3. 🗄️ Database & Configuration
- Esquema → `PostgreSQL-sistema-clinica-new` ou `laravel_boost.DatabaseSchema`.
- Configurações → `laravel_boost.GetConfig`.
- Rotas → `laravel_boost.ListRoutes`.
- Regra: nunca invente nome de coluna; confirme via ferramenta.

## 4. 🧠 Cognitive & Memory Tools
- **SequentialThinking**: quebre problemas complexos passo a passo.
- **Memory Tools** (`create_entities`, `read_graph`): registre/recupere decisões de negócio.
- **context7 (Upstash)**: quando precisar de conhecimento externo permitido.

## 5. 🖥️ Frontend & Filesystem Tools
- **vue-mcp**: inspeção de componentes (quando `npm run dev` estiver ativo).
- **Filesystem MCP**: operações diretas em arquivos quando o IDE não bastar.
- **shadcn-ui**: gestão de componentes se habilitado.

## 6. 🧰 General Workflow
1. **Explore**: mapeie rotas, schema e docs.
2. **Implement**: codifique seguindo referências oficiais (use SequentialThinking se necessário).
3. **Verify**: execute e valide (frontend/back).
4. **Debug**: falhou? chame `AiLogProcessor` ou `LastError` imediatamente; não chute.
