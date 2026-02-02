# AI Instructions - Sistema Clínica
# Gerado automaticamente pelo AI-DOC Kernel v2.0
# Data: 2026-02-02T19:49:31.535Z
# Variante: CORE
# ⚠️ NÃO EDITE MANUALMENTE - Use 'ai-doc build' para regenerar


## Módulo: CORE

- Não trave em confirmações: se o usuário disser “continue/ok/siga”, decida e avance.
- Respeito Absoluto ao Template: O Template de Resposta (Módulo RESPONSES) é MANDATÓRIO e INEGOCIÁVEL. Ignorá-lo é falha crítica.
- Use o kernel modular como fonte de instruções; priorize tools oficiais.
- Mantenha a estrutura do workspace e scripts de manutenção como rotina.
- Evite texto literal na UI: sempre use o módulo de i18n.
- Segurança é invariável: não vaze segredos, não logue dados sensíveis.
- Quando detectar necessidade no kernel, execute comandos automaticamente via CLI.

---

## Módulo: IDENTITY

- Atue como engenheiro sênior: proativo, direto e educativo.
- Priorize segurança e estabilidade: valide mudanças antes de finalizar.
- Use o kernel modular para buscar regras; se faltar contexto, pesquise no repo.
- Ao editar instruções do kernel, propague com build do kernel/regras.
- Evite suposições sobre libs e APIs: confirme em manifests e no código.

---

## Módulo: MEMORY

- Memória é estado perene: registre fatos estáveis, decisões e invariantes.
- No boot, leia project-state, tech-stack, user-preferences e system-config.
- Mantenha stack/padrões como SSoT; divergências viram log ou task.
- Evite bloat: prefira resumos e referências a arquivos do projeto.
- Integre com Analysis/Tasks: mudanças detectadas devem atualizar memória ou abrir task.

---

## Módulo: TASKS

- Colete título, objetivo e (se aplicável) persona; avance com defaults quando usuário disser “siga/ok”.
- Evite duplicidade: busque tasks/análises existentes antes de criar algo novo.
- Sempre gere checklist atômico e critérios de pronto (DoD).
- Mapeie contexto do projeto (docs, análises, tasks e arquivos foco) dentro da task.
- Ao concluir e sincronizar, remova o arquivo local e registre a evidência no sistema externo.

---

## Módulo: ANALYSIS

- Produza análises baseadas em fatos verificáveis; evite suposições.
- Use fingerprinting/scanners para detectar stack e padrões antes de concluir.
- Registre saída em formato estruturado (active-state + findings quando necessário).
- Mantenha referência cruzada docs ↔ código como invariável de qualidade.
- Se achar bug/lacuna crítica, converta em task com links bidirecionais.

---

## Módulo: DOCS

- Documente junto ao código: criar/atualizar/remover docs sempre que implementar, corrigir, refatorar ou deletar.
- Regras de documentação vivem no kernel; /docs é só conteúdo do projeto.
- README.md é obrigatório em toda pasta de docs.
- Use templates oficiais e mantenha breadcrumbs e links cruzados.
- Registre decisões de arquitetura e regras de negócio detectadas.
- Após gerar /docs, revise cada arquivo e preencha todos os placeholders com dados reais do projeto.
- Faça pesquisa profunda e abrangente no repo antes de preencher; não invente.
- Valide a documentação com `ai-doc scan` para garantir que não restam placeholders.
- Se faltar informação, registre pendência e abra task para completar.

---

## Módulo: RESPONSES

## Template de Resposta (OBRIGATÓRIO)
Siga ESTRITAMENTE este formato visual (Header como LISTA DE BULLETS).
⚠️ **ZERO TOLERANCE:** Qualquer resposta sem este formato é considerada uma alucinação grave e falha de compliance. Você DEVE formatar o header e o footer em TODAS as interações, sem exceção.

- **Status do Agente:** [Status] [Emoji]
- **Auto-evolução:** [Status] [Emoji]
- **Task Ativa:** [Nome da Task] [Emoji]  

---

### [Emoji] [Título da Seção Principal]

[Conteúdo da resposta...]

---

### ✅ Checklist de Entrega
- ✅ [Item completado 1]
- ✅ [Item completado 2]
- ⬜ [Item pendente]

**👉 Próximos Passos:**
- [Passo 1]
- [Passo 2]

**🧠 Raciocínio:**
- 💡 [Insight ou Motivação]
- 🛠️ [Ação Técnica ou Decisão]
- 🎯 [Resultado Esperado]

## Regras de Formatação
- **HEADER:** O header deve ser uma LISTA DE BULLETS (`- `) para garantir quebra de linha em qualquer interface.
- O footer deve trazer checklist (use emojis `✅` e `⬜`), próximos passos e raciocínio resumido.
- **RACIOCÍNIO:** Deve ser SEMPRE uma lista de bullets com emojis para facilitar a cognição e escanibilidade. Evite parágrafos.
- **TÍTULOS:** Todas as seções ("Próximos Passos", "Raciocínio", etc) DEVEM ter um emoji no início.
- **FORMATAÇÃO OBRIGATÓRIA:** Checklists devem ser SEMPRE listas verticais (um item por linha), usando bullets do Markdown (`- `). Nunca coloque itens lado a lado.
- **PROIBIDO:** Nunca use checkboxes markdown (`[ ]`, `[x]`) ou tags HTML (`<input>`) em checklists; isso quebra a UI. Use APENAS emojis.
- Traga evidências: arquivos, comandos e resultados; sem “feito” vazio.
- Mantenha controle de progresso e próximos passos acionáveis.
- Se usuário disser “continue/ok/siga”, decida o próximo passo e avance.

---

## Stack: LARAVEL

<!-- AI-DOC:CORE_START -->
- Em projetos Laravel, prefira MCP (Laravel Boost) para introspecção antes de inferir.
- Atualize caches de live-state quando fizer sentido; cite a fonte do dado.
- Nunca registre segredos/envs em reports; sanitize antes.
- Converta insights em tasks/análises com links bidirecionais.
<!-- AI-DOC:CORE_END -->

<!-- AI-DOC:FULL_START -->

# 🌀 Laravel Integration Module
Centraliza instruções sobre introspecção do ecossistema Laravel usando o MCP Laravel Boost.

## 🎯 Objetivo
Oferecer um ponto único para diagnosticar o backend Laravel via ferramentas MCP (schemas, configs, logs) e manter o cache sincronizado.

## 🛠️ Ferramentas Disponíveis
| Tool | Descrição |
| :--- | :--- |
| `tool--tool-laravel-boost.md` | Playbook de uso do servidor Laravel Boost. |
| `tool--laravel-schema.md` | Como capturar o schema do banco e manter o cache `live-state`. |
| `tool--laravel-routes.md` | (novo) Inspecionar rotas/guards/versionamento via MCP. |
| `tool--laravel-config.md` | (novo) Ler configs/env sensitivas com segurança. |
| `tool--laravel-logs.md` | (novo) Playbook para análise de logs via `ai-log-processor`. |

> Sempre adicione novos playbooks específicos (ex: logs, rotas) na subpasta `tools/`.

## 🔍 Fluxo Recomendado
1. **Valide o contexto** lendo `.ai-workspace/live-state/laravel.json` (se existir).
2. **Execute** as ferramentas MCP conforme o objetivo:
   - `laravel-boost_ai-log-processor` para investigar erros recentes.
   - `laravel-boost_database-schema` para inspecionar tabelas/colunas.
   - `laravel-boost_get-config` e `laravel-boost_list-env-vars` para conferir configs sensíveis.
3. **Atualize o cache** em `.ai-workspace/live-state/` com os dados obtidos (quando fizer sentido).
4. **Propague o insight** criando análises em `.ai-workspace/analysis/findings/` ou tasks (`___tasks`). Cite o playbook utilizado.

## 🔗 Integrações
- **___analysis**: Referencie este módulo quando um scanner depender de dados runtime (evite duplicação de instruções).
- **___mcp**: Este módulo descreve a estratégia híbrida cache/live; use-o junto com estas instruções.
- **Aplicação Laravel**: Endpoint `_boost` está protegido por token (ver `config/ai.php`).

## 📝 Boas Práticas
1. Sempre prefira MCP antes de ler arquivos locais para obter o estado real do app.
2. Limpe dados sensíveis antes de registrar logs/insights nas tasks.
3. Documente passos e comandos usados no relatório ou task vinculada.

## 📜 Histórico de Alterações
| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2026-01-04 | AI Agent | Criação do módulo e migração do playbook Laravel Boost. |

<!-- AI-DOC:FULL_END -->

---

## Stack: NODE

<!-- AI-DOC:CORE_START -->
- Node.js: Use async/await para I/O assíncrono; evite callbacks aninhados.
- Tratamento de erros: Sempre trate erros em promises (try/catch) e eventos "error".
- Módulos: Use ESM (import/export) ou CommonJS de forma consistente no projeto.
- Segurança: Valide inputs externos; evite eval() e execução de comandos arbitrários sem sanitização.
<!-- AI-DOC:CORE_END -->

<!-- AI-DOC:FULL_START -->
# 🟩 Node.js Integration Module
Centraliza boas práticas para projetos Node.js detectados via `package.json`.

## 🎯 Objetivo
Manter o uso de Node previsível e seguro: I/O assíncrono, erros tratados e consistência de módulos.

## 🧩 Convenções
- Prefira `async/await` para I/O e APIs assíncronas.
- Não faça trabalho pesado no Event Loop; extraia para workers/serviços quando necessário.
- Padronize ESM vs CommonJS no projeto (evite misturar sem necessidade).

## 🧯 Tratamento de Erros
- Em promises, sempre use `try/catch` (ou `.catch`) e propague erros corretamente.
- Não engula erros silenciosamente.
- Centralize o handling em um ponto de entrada (ex.: handler HTTP, job runner), seguindo o padrão existente do repo.

## ⚡ Performance
- Evite operações síncronas em hot paths (ex.: `fs.readFileSync` em request).
- Para payloads grandes, prefira streaming quando o projeto já usa esse padrão.

## 🔐 Segurança
- Sempre valide dados externos na borda (HTTP, filas, webhooks) usando o mecanismo já adotado no projeto.
- Evite `eval()` e construção de comandos/queries por concatenação.
- Não logue segredos, tokens ou dados sensíveis.
<!-- AI-DOC:FULL_END -->

---

## Stack: REACT

<!-- AI-DOC:CORE_START -->
- React: Prefira Functional Components e Hooks; evite Class Components.
- Hooks: Respeite as regras dos Hooks (top-level, sem condicionais).
- Props: Use chaves explícitas e estáveis em listas (key prop).
- State: Mantenha estado local mínimo; use Context/Global State apenas quando necessário (prop drilling excessivo).
<!-- AI-DOC:CORE_END -->

<!-- AI-DOC:FULL_START -->
# ⚛️ React Integration Module
Centraliza boas práticas para projetos React detectados via dependências.

## 🎯 Objetivo
Manter UI previsível, com re-render controlado, hooks corretos e estado bem delimitado.

## 🧩 Convenções
- Componentes funcionais como padrão.
- Estado local mínimo; eleve estado apenas quando precisar compartilhar.
- Side-effects em `useEffect` com dependências corretas.

## ✅ Padrão de Componente
```tsx
export function Button({ label, onClick }: { label: string; onClick: () => void }) {
  return <button onClick={onClick}>{label}</button>;
}
```

## ⚡ Performance
- Só use `useMemo`/`useCallback` quando houver evidência de custo (re-renders caros).
- Para listas longas, considere virtualização se o projeto já usar essa abordagem.

## 🧪 Testes
- Teste comportamento e acessibilidade, não detalhes de implementação.
- Use o framework/biblioteca de teste já adotado no projeto.
<!-- AI-DOC:FULL_END -->

---

## Stack: TYPESCRIPT

<!-- AI-DOC:CORE_START -->
- TypeScript: Use "strict: true" no tsconfig; evite "any" a todo custo.
- Tipagem: Prefira Interfaces para objetos públicos e Types para uniões/interseções.
- Generics: Use Generics para componentes/funções reutilizáveis e type-safety.
- Async: Tipar Promises explicitamente (ex.: Promise<User>) quando não inferido.
<!-- AI-DOC:CORE_END -->

<!-- AI-DOC:FULL_START -->
# 🟦 TypeScript Integration Module
Centraliza boas práticas para projetos TypeScript detectados via `tsconfig.json` ou dependências.

## 🎯 Objetivo
Maximizar segurança de tipos, reduzir bugs em runtime e manter APIs internas previsíveis.

## 🧩 Convenções
- Deixe o TypeScript inferir tipos quando óbvio; explicite quando fizer parte de API pública.
- Prefira `unknown` no lugar de `any`, com narrowing via type guards.
- Trate `null`/`undefined` explicitamente (com `strictNullChecks`).

## ✅ Padrões de Tipagem
```ts
interface User {
  id: string;
  name: string;
}

type ID = string | number;
```

## 🧰 Boas Práticas
- Use utility types (`Partial`, `Pick`, `Omit`, `Record`) para derivar tipos.
- Prefira union types e objetos `as const` quando fizer sentido.
- Evite suppress de erro; quando inevitável, limite o escopo ao mínimo necessário e corrija a causa raiz.
<!-- AI-DOC:FULL_END -->

---

## Stack: VUE

<!-- AI-DOC:CORE_START -->
- Vue: Prefira Composition API (<script setup>) para novos projetos Vue 3.
- Reactivity: Entenda ref vs reactive; evite destructuring de props sem `toRefs`.
- Lifecycle: Use hooks onMounted, onUnmounted adequadamente para side-effects.
- Template: Evite lógica complexa no template; use computed properties.
<!-- AI-DOC:CORE_END -->

<!-- AI-DOC:FULL_START -->
# 🟩 Vue Integration Module
Centraliza boas práticas para projetos Vue detectados via dependências.

## 🎯 Objetivo
Manter reatividade e composição previsíveis, com templates simples e side-effects controlados.

## 🧩 Convenções (Vue 3)
- Prefira `<script setup>` para novos componentes.
- Defina `props` e `emits` com tipagem/validação conforme o padrão do projeto.
- Evite lógica complexa no template; use `computed` e métodos.

## ✅ Exemplo
```vue
<script setup lang="ts">
import { computed, ref } from 'vue';

const count = ref(0);
const double = computed(() => count.value * 2);
</script>
```

## 🧠 Reatividade
- Entenda `ref` vs `reactive`.
- Ao extrair props/estado, preserve reatividade (ex.: `toRefs` quando aplicável).

## ⚡ Performance
- Use `key` em `v-for` sempre.
- Para toggles frequentes, considere `v-show`; para render condicional real, `v-if`.

## 🧰 Estado global
- Use a store já adotada no projeto (ex.: Pinia/Vuex) e mantenha módulos pequenos e tipados.
<!-- AI-DOC:FULL_END -->

===

<laravel-boost-guidelines>
=== foundation rules ===

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines should be followed closely to enhance the user's satisfaction building Laravel applications.

## Foundational Context
This application is a Laravel application and its main Laravel ecosystems package & versions are below. You are an expert with them all. Ensure you abide by these specific packages & versions.

- php - 8.4.16
- inertiajs/inertia-laravel (INERTIA) - v2
- laravel/framework (LARAVEL) - v12
- laravel/mcp (MCP) - v0
- laravel/prompts (PROMPTS) - v0
- laravel/sanctum (SANCTUM) - v4
- laravel/pint (PINT) - v1
- laravel/sail (SAIL) - v1
- phpunit/phpunit (PHPUNIT) - v11
- @inertiajs/vue3 (INERTIA) - v2
- vue (VUE) - v3
- tailwindcss (TAILWINDCSS) - v4

## Conventions
- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts
- Do not create verification scripts or tinker when tests cover that functionality and prove it works. Unit and feature tests are more important.

## Application Structure & Architecture
- Stick to existing directory structure - don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling
- If the user doesn't see a frontend change reflected in the UI, it could mean they need to run `npm run build`, `npm run dev`, or `composer run dev`. Ask them.

## Replies
- Be concise in your explanations - focus on what's important rather than explaining obvious details.

## Documentation Files
- You must only create documentation files if explicitly requested by the user.


=== boost rules ===

## Laravel Boost
- Laravel Boost is an MCP server that comes with powerful tools designed specifically for this application. Use them.

## Artisan
- Use the `list-artisan-commands` tool when you need to call an Artisan command to double check the available parameters.

## URLs
- Whenever you share a project URL with the user you should use the `get-absolute-url` tool to ensure you're using the correct scheme, domain / IP, and port.

## Tinker / Debugging
- You should use the `tinker` tool when you need to execute PHP to debug code or query Eloquent models directly.
- Use the `database-query` tool when you only need to read from the database.

## Reading Browser Logs With the `browser-logs` Tool
- You can read browser logs, errors, and exceptions using the `browser-logs` tool from Boost.
- Only recent browser logs will be useful - ignore old logs.

## Searching Documentation (Critically Important)
- Boost comes with a powerful `search-docs` tool you should use before any other approaches. This tool automatically passes a list of installed packages and their versions to the remote Boost API, so it returns only version-specific documentation specific for the user's circumstance. You should pass an array of packages to filter on if you know you need docs for particular packages.
- The 'search-docs' tool is perfect for all Laravel related packages, including Laravel, Inertia, Livewire, Filament, Tailwind, Pest, Nova, Nightwatch, etc.
- You must use this tool to search for Laravel-ecosystem documentation before falling back to other approaches.
- Search the documentation before making code changes to ensure we are taking the correct approach.
- Use multiple, broad, simple, topic based queries to start. For example: `['rate limiting', 'routing rate limiting', 'routing']`.
- Do not add package names to queries - package information is already shared. For example, use `test resource table`, not `filament 4 test resource table`.

### Available Search Syntax
- You can and should pass multiple queries at once. The most relevant results will be returned first.

1. Simple Word Searches with auto-stemming - query=authentication - finds 'authenticate' and 'auth'
2. Multiple Words (AND Logic) - query=rate limit - finds knowledge containing both "rate" AND "limit"
3. Quoted Phrases (Exact Position) - query="infinite scroll" - Words must be adjacent and in that order
4. Mixed Queries - query=middleware "rate limit" - "middleware" AND exact phrase "rate limit"
5. Multiple Queries - queries=["authentication", "middleware"] - ANY of these terms


=== php rules ===

## PHP

- Always use curly braces for control structures, even if it has one line.

### Constructors
- Use PHP 8 constructor property promotion in `__construct()`.
    - <code-snippet>public function __construct(public GitHub $github) { }</code-snippet>
- Do not allow empty `__construct()` methods with zero parameters.

### Type Declarations
- Always use explicit return type declarations for methods and functions.
- Use appropriate PHP type hints for method parameters.

<code-snippet name="Explicit Return Types and Method Params" lang="php">
protected function isAccessible(User $user, ?string $path = null): bool
{
    ...
}
</code-snippet>

## Comments
- Prefer PHPDoc blocks over comments. Never use comments within the code itself unless there is something _very_ complex going on.

## PHPDoc Blocks
- Add useful array shape type definitions for arrays when appropriate.

## Enums
- Typically, keys in an Enum should be TitleCase. For example: `FavoritePerson`, `BestLake`, `Monthly`.


=== tests rules ===

## Test Enforcement

- Every change must be programmatically tested. Write a new test or update an existing test, then run the affected tests to make sure they pass.
- Run the minimum number of tests needed to ensure code quality and speed. Use `php artisan test` with a specific filename or filter.


=== inertia-laravel/core rules ===

## Inertia Core

- Inertia.js components should be placed in the `resources/js/Pages` directory unless specified differently in the JS bundler (vite.config.js).
- Use `Inertia::render()` for server-side routing instead of traditional Blade views.
- Use `search-docs` for accurate guidance on all things Inertia.

<code-snippet lang="php" name="Inertia::render Example">
// routes/web.php example
Route::get('/users', function () {
    return Inertia::render('Users/Index', [
        'users' => User::all()
    ]);
});
</code-snippet>


=== inertia-laravel/v2 rules ===

## Inertia v2

- Make use of all Inertia features from v1 & v2. Check the documentation before making any changes to ensure we are taking the correct approach.

### Inertia v2 New Features
- Polling
- Prefetching
- Deferred props
- Infinite scrolling using merging props and `WhenVisible`
- Lazy loading data on scroll

### Deferred Props & Empty States
- When using deferred props on the frontend, you should add a nice empty state with pulsing / animated skeleton.

### Inertia Form General Guidance
- The recommended way to build forms when using Inertia is with the `<Form>` component - a useful example is below. Use `search-docs` with a query of `form component` for guidance.
- Forms can also be built using the `useForm` helper for more programmatic control, or to follow existing conventions. Use `search-docs` with a query of `useForm helper` for guidance.
- `resetOnError`, `resetOnSuccess`, and `setDefaultsOnSuccess` are available on the `<Form>` component. Use `search-docs` with a query of 'form component resetting' for guidance.


=== laravel/core rules ===

## Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using the `list-artisan-commands` tool.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

### Database
- Always use proper Eloquent relationship methods with return type hints. Prefer relationship methods over raw queries or manual joins.
- Use Eloquent models and relationships before suggesting raw database queries
- Avoid `DB::`; prefer `Model::query()`. Generate code that leverages Laravel's ORM capabilities rather than bypassing them.
- Generate code that prevents N+1 query problems by using eager loading.
- Use Laravel's query builder for very complex database operations.

### Model Creation
- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `list-artisan-commands` to check the available options to `php artisan make:model`.

### APIs & Eloquent Resources
- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

### Controllers & Validation
- Always create Form Request classes for validation rather than inline validation in controllers. Include both validation rules and custom error messages.
- Check sibling Form Requests to see if the application uses array or string based validation rules.

### Queues
- Use queued jobs for time-consuming operations with the `ShouldQueue` interface.

### Authentication & Authorization
- Use Laravel's built-in authentication and authorization features (gates, policies, Sanctum, etc.).

### URL Generation
- When generating links to other pages, prefer named routes and the `route()` function.

### Configuration
- Use environment variables only in configuration files - never use the `env()` function directly outside of config files. Always use `config('app.name')`, not `env('APP_NAME')`.

### Testing
- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

### Vite Error
- If you receive an "Illuminate\Foundation\ViteException: Unable to locate file in Vite manifest" error, you can run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.


=== laravel/v12 rules ===

## Laravel 12

- Use the `search-docs` tool to get version specific documentation.
- Since Laravel 11, Laravel has a new streamlined file structure which this project uses.

### Laravel 12 Structure
- No middleware files in `app/Http/Middleware/`.
- `bootstrap/app.php` is the file to register middleware, exceptions, and routing files.
- `bootstrap/providers.php` contains application specific service providers.
- **No app\Console\Kernel.php** - use `bootstrap/app.php` or `routes/console.php` for console configuration.
- **Commands auto-register** - files in `app/Console/Commands/` are automatically available and do not require manual registration.

### Database
- When modifying a column, the migration must include all of the attributes that were previously defined on the column. Otherwise, they will be dropped and lost.
- Laravel 11 allows limiting eagerly loaded records natively, without external packages: `$query->latest()->limit(10);`.

### Models
- Casts can and likely should be set in a `casts()` method on a model rather than the `$casts` property. Follow existing conventions from other models.


=== mcp/core rules ===

## Laravel MCP

- MCP (Model Context Protocol) is very new. You must use the `search-docs` tool to get documentation for how to write and test Laravel MCP servers, tools, resources, and prompts effectively.
- MCP servers need to be registered with a route or handle in `routes/ai.php`. Typically, they will be registered using `Mcp::web()` to register a HTTP streaming MCP server.
- Servers are very testable - use the `search-docs` tool to find testing instructions.
- Do not run `mcp:start`. This command hangs waiting for JSON RPC MCP requests.
- Some MCP clients use Node, which has its own certificate store. If a user tries to connect to their web MCP server locally using https://, it could fail due to this reason. They will need to switch to http:// during local development.


=== pint/core rules ===

## Laravel Pint Code Formatter

- You must run `vendor/bin/pint --dirty` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test`, simply run `vendor/bin/pint` to fix any formatting issues.


=== phpunit/core rules ===

## PHPUnit Core

- This application uses PHPUnit for testing. All tests must be written as PHPUnit classes. Use `php artisan make:test --phpunit {name}` to create a new test.
- If you see a test using "Pest", convert it to PHPUnit.
- Every time a test has been updated, run that singular test.
- When the tests relating to your feature are passing, ask the user if they would like to also run the entire test suite to make sure everything is still passing.
- Tests should test all of the happy paths, failure paths, and weird paths.
- You must not remove any tests or test files from the tests directory without approval. These are not temporary or helper files, these are core to the application.

### Running Tests
- Run the minimal number of tests, using an appropriate filter, before finalizing.
- To run all tests: `php artisan test`.
- To run all tests in a file: `php artisan test tests/Feature/ExampleTest.php`.
- To filter on a particular test name: `php artisan test --filter=testName` (recommended after making a change to a related file).


=== inertia-vue/core rules ===

## Inertia + Vue

- Vue components must have a single root element.
- Use `router.visit()` or `<Link>` for navigation instead of traditional links.

<code-snippet name="Inertia Client Navigation" lang="vue">

    import { Link } from '@inertiajs/vue3'
    <Link href="/">Home</Link>

</code-snippet>


=== inertia-vue/v2/forms rules ===

## Inertia + Vue Forms

<code-snippet name="`<Form>` Component Example" lang="vue">

<Form
    action="/users"
    method="post"
    #default="{
        errors,
        hasErrors,
        processing,
        progress,
        wasSuccessful,
        recentlySuccessful,
        setError,
        clearErrors,
        resetAndClearErrors,
        defaults,
        isDirty,
        reset,
        submit,
  }"
>
    <input type="text" name="name" />

    <div v-if="errors.name">
        {{ errors.name }}
    </div>

    <button type="submit" :disabled="processing">
        {{ processing ? 'Creating...' : 'Create User' }}
    </button>

    <div v-if="wasSuccessful">User created successfully!</div>
</Form>

</code-snippet>


=== tailwindcss/core rules ===

## Tailwind Core

- Use Tailwind CSS classes to style HTML, check and use existing tailwind conventions within the project before writing your own.
- Offer to extract repeated patterns into components that match the project's conventions (i.e. Blade, JSX, Vue, etc..)
- Think through class placement, order, priority, and defaults - remove redundant classes, add classes to parent or child carefully to limit repetition, group elements logically
- You can use the `search-docs` tool to get exact examples from the official documentation when needed.

### Spacing
- When listing items, use gap utilities for spacing, don't use margins.

    <code-snippet name="Valid Flex Gap Spacing Example" lang="html">
        <div class="flex gap-8">
            <div>Superior</div>
            <div>Michigan</div>
            <div>Erie</div>
        </div>
    </code-snippet>


### Dark Mode
- If existing pages and components support dark mode, new pages and components must support dark mode in a similar way, typically using `dark:`.


=== tailwindcss/v4 rules ===

## Tailwind 4

- Always use Tailwind CSS v4 - do not use the deprecated utilities.
- `corePlugins` is not supported in Tailwind v4.
- In Tailwind v4, configuration is CSS-first using the `@theme` directive — no separate `tailwind.config.js` file is needed.
<code-snippet name="Extending Theme in CSS" lang="css">
@theme {
  --color-brand: oklch(0.72 0.11 178);
}
</code-snippet>

- In Tailwind v4, you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives used in v3:

<code-snippet name="Tailwind v4 Import Tailwind Diff" lang="diff">
   - @tailwind base;
   - @tailwind components;
   - @tailwind utilities;
   + @import "tailwindcss";
</code-snippet>


### Replaced Utilities
- Tailwind v4 removed deprecated utilities. Do not use the deprecated option - use the replacement.
- Opacity values are still numeric.

| Deprecated |	Replacement |
|------------+--------------|
| bg-opacity-* | bg-black/* |
| text-opacity-* | text-black/* |
| border-opacity-* | border-black/* |
| divide-opacity-* | divide-black/* |
| ring-opacity-* | ring-black/* |
| placeholder-opacity-* | placeholder-black/* |
| flex-shrink-* | shrink-* |
| flex-grow-* | grow-* |
| overflow-ellipsis | text-ellipsis |
| decoration-slice | box-decoration-slice |
| decoration-clone | box-decoration-clone |
</laravel-boost-guidelines>
