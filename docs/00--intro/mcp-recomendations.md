# Guia de Recomendações de Ferramentas MCP

Este documento detalha os servidores MCP (Model Context Protocol) e suas ferramentas disponíveis no ambiente de desenvolvimento do **Sistema Clínica**. O uso correto destas ferramentas acelera o debugging, garante acesso à documentação correta e facilita a interação com o banco de dados e sistema de arquivos.

---

## 1. Laravel Boost MCP (`laravel-boost`)

Este é o servidor MCP principal do projeto, rodando diretamente dentro da aplicação Laravel. Ele tem acesso privilegiado ao estado do servidor, logs, configurações e banco de dados via Eloquent.

### Ferramentas de Log e Debugging (Prioridade Alta)

#### `AiLogProcessor`
*   **O que faz:** Agrega logs de Frontend (capturados via API), Backend (Laravel) e Banco de Dados em uma única linha do tempo e usa IA para analisar correlações.
*   **Retorno:** JSON estruturado com insights, severidade, recomendação de correção e **citações exatas** dos logs originais.
*   **Quando usar:** Debugging complexo onde a causa raiz não é óbvia ou envolve múltiplas camadas (ex: erro no front causado por timeout no banco).
*   **Exemplo:**
    ```json
    { "level": "error", "limit": 20 }
    ```

#### `LastError`
*   **O que faz:** Retorna instantaneamente o último erro registrado no backend, buscando primeiro em cache (memória) e depois no arquivo.
*   **Quando usar:** "Smoke testing". Você acabou de clicar em um botão e deu erro 500? Use esta tool para ver o erro imediatamente sem filtrar listas.
*   **Exemplo:** Sem parâmetros.

#### `ReadLogEntries`
*   **O que faz:** Lê o arquivo de log bruto do Laravel (`storage/logs/laravel.log`).
*   **Quando usar:** Quando você precisa ver o histórico de logs, avisos (warnings) ou stack traces completos que ocorreram no passado.
*   **Exemplo:**
    ```json
    { "lines": 50, "order": "desc" }
    ```

#### `BrowserLogs`
*   **O que faz:** Lê logs de erros de JavaScript que foram capturados no navegador do usuário e persistidos no servidor.
*   **Quando usar:** Para investigar erros de clientes reportados em produção ou homologação que não aparecem no seu console local.
*   **Exemplo:**
    ```json
    { "limit": 10 }
    ```

### Ferramentas de Conhecimento e Configuração

#### `SearchDocs`
*   **O que faz:** Busca na documentação oficial dos pacotes instalados (Laravel, Filament, Livewire, etc.) considerando as versões exatas do `composer.lock`.
*   **Quando usar:** **SEMPRE** antes de escrever código que use bibliotecas de terceiros. Evita alucinações sobre métodos que não existem na versão instalada.
*   **Exemplo:**
    ```json
    { "query": "como criar custom columns no filament", "packages": ["filament/filament"] }
    ```

#### `GetConfig`
*   **O que faz:** Retorna o valor resolvido de uma chave de configuração (`config('app.name')`).
*   **Quando usar:** Para verificar se uma configuração está correta no ambiente atual sem abrir arquivos `.env` ou PHP.
*   **Exemplo:**
    ```json
    { "key": "database.connections.mysql" }
    ```

#### `ListRoutes`
*   **O que faz:** Lista todas as rotas registradas na aplicação, com seus métodos HTTP, URIs e Controllers.
*   **Quando usar:** Para entender a API, encontrar endpoints ou verificar middlewares aplicados.
*   **Exemplo:**
    ```json
    { "search": "users" }
    ```

### Ferramentas de Execução e Banco de Dados

#### `Tinker`
*   **O que faz:** Executa código PHP arbitrário dentro do contexto da aplicação (como o `php artisan tinker`).
*   **Quando usar:** Para testar snippets de código, verificar relacionamentos de models ou manipular dados rapidamente.
*   **Exemplo:**
    ```json
    { "code": "return App\\Models\\User::first()->email;" }
    ```

#### `DatabaseSchema`
*   **O que faz:** Descreve a estrutura das tabelas do banco de dados (colunas, tipos, chaves).
*   **Quando usar:** Para entender o esquema atual antes de escrever queries ou migrations.
*   **Exemplo:**
    ```json
    { "tables": ["users", "businesses"] }
    ```

---

## 2. Ferramentas Cognitivas e de Memória

Estas ferramentas aumentam a capacidade da IA de "pensar" e lembrar de informações entre sessões.

#### `Sequential Thinking`
*   **O que faz:** Permite que a IA estruture seu raciocínio em passos sequenciais antes de dar uma resposta final.
*   **Quando usar:** Para problemas complexos de lógica, refatoração de arquitetura ou debugging difícil. A IA pode "falar consigo mesma" para validar hipóteses.
*   **Exemplo:**
    ```json
    { "thought": "Primeiro vou analisar o controller, depois o model...", "needsMoreThought": true }
    ```

#### `Memory`
*   **O que faz:** Cria um grafo de conhecimento persistente (entidades e relações) que sobrevive a reinicializações de sessão.
*   **Quando usar:** Para ensinar a IA sobre regras de negócio específicas do projeto, preferências do usuário ou arquitetura que não está explícita no código.
*   **Exemplo:**
    ```json
    { "entities": [{ "name": "BusinessRuleX", "type": "rule", "observations": ["Always use repository Y"] }] }
    ```

#### `Context7` (Upstash)
*   **O que faz:** Fornece contexto adicional e recuperação de informações (RAG) de fontes externas ou documentação indexada.
*   **Quando usar:** Para buscar padrões de design ou soluções em bases de conhecimento externas configuradas.

---

## 3. Ferramentas de Frontend e UI

#### `vue-mcp`
*   **O que faz:** Conecta-se ao servidor de desenvolvimento Vite para inspecionar componentes Vue, eventos e estado em tempo real.
*   **Quando usar:** Durante o desenvolvimento do frontend para ver a árvore de componentes ou debugar reatividade.
*   **Nota:** Requer que `npm run dev` esteja rodando.

#### `shadcn-ui`
*   **O que faz:** Gerencia componentes da biblioteca Shadcn UI.
*   **Quando usar:** Para adicionar novos componentes UI ao projeto de forma padronizada.
*   **Exemplo:**
    ```json
    { "command": "add", "components": ["button", "card"] }
    ```

---

## 4. Ferramentas de Sistema e Navegador

#### `Filesystem`
*   **O que faz:** Fornece acesso direto de leitura e escrita ao sistema de arquivos do projeto via protocolo MCP.
*   **Quando usar:** Quando as ferramentas nativas da IDE não forem suficientes ou para operações de arquivo complexas automatizadas pelo agente. Permite listar diretórios, ler arquivos e buscar padrões.

#### `Browser Tools MCP` (`browser-tools-mcp`)
*   **O que faz:** Controla uma instância de navegador para automação.
*   **Ferramentas:** `ConsoleLogs`, `Screenshot`, `Click`, `Type`.
*   **Quando usar:** Debugging visual, testes E2E manuais assistidos ou verificação de erros de console em tempo real.

#### `PostgreSQL` (`PostgreSQL-sistema-clinica-new`)
*   **O que faz:** Acesso direto SQL ao banco de dados do projeto.
*   **Quando usar:** Para queries complexas de análise de dados, verificação de integridade ou migrações manuais onde o Eloquent (`laravel-boost`) seria limitado.

---

## 5. Instalação e Configuração (`mcp.json`)

Para instalar estas ferramentas, adicione as seguintes configurações ao seu arquivo `mcp.json` (localizado em `~/Library/Application Support/Trae/User/mcp.json` no macOS ou equivalente na sua IDE).

### 5.1. Laravel Boost (Essencial)
Substitua os caminhos pelos absolutos do seu projeto.
```json
"laravel-boost": {
  "command": "/path/to/php", 
  "args": [
    "/path/to/project/artisan",
    "boost:mcp"
  ]
}
```
*Nota: Requer PHP 8.2+ e o pacote `laravel-boost` instalado via Composer.*

### 5.2. Ferramentas Cognitivas
```json
"Sequential Thinking": {
  "command": "npx",
  "args": [
    "-y",
    "@modelcontextprotocol/server-sequential-thinking"
  ],
  "env": {},
  "fromGalleryId": "modelcontextprotocol.servers_sequentialthinking"
},
"Memory": {
  "command": "npx",
  "args": [
    "-y",
    "@modelcontextprotocol/server-memory"
  ],
  "env": {
    "MEMORY_FILE_PATH": "memory.json"
  },
  "fromGalleryId": "modelcontextprotocol.servers_memory"
},
"context7": {
  "command": "npx",
  "args": [
    "-y",
    "@upstash/context7-mcp@latest"
  ],
  "env": {
    "DEFAULT_MINIMUM_TOKENS": "10000"
  },
  "fromGalleryId": "upstash.context7"
}
```

### 5.3. Frontend e UI
```json
"vue-mcp": {
  "name": "vue_mcp",
  "type": "sse",
  "url": "http://localhost:5173/__mcp/sse",
  "disabled": false
},
"shadcn-ui": {
  "command": "npx",
  "args": [
    "shadcn@latest",
    "mcp"
  ],
  "env": {},
  "fromGalleryId": "byted-mcp.shadcn-ui",
  "disabled": true
}
```
*Nota: `vue-mcp` requer que o servidor Vite esteja rodando (`npm run dev`).*

### 5.4. Sistema e Utilitários
```json
"Filesystem": {
  "command": "npx",
  "args": [
    "-y",
    "@modelcontextprotocol/server-filesystem",
    "/path/to/allowed/directory"
  ],
  "env": {},
  "fromGalleryId": "modelcontextprotocol.servers_filesystem",
  "disabled": false
},
"browser-tools-mcp": {
  "command": "npx",
  "args": [
    "-y",
    "@agentdeskai/browser-tools-mcp@latest"
  ],
  "env": {}
},
"PostgreSQL-sistema-clinica-new": {
  "command": "npx",
  "args": [
    "-y",
    "@modelcontextprotocol/server-postgres",
    "postgresql://user:pass@host:port/db?sslmode=require"
  ],
  "env": {},
  "fromGalleryId": "modelcontextprotocol.servers_postgres",
  "disabled": true
}
```

