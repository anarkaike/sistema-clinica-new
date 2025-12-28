> 🍞 **Caminho**: [Home](../README.md) > [Introdução](./README.md) > Ferramentas MCP

# 🛠️ Guia de Recomendações de Ferramentas MCP

**Manual de uso das ferramentas do Model Context Protocol disponíveis no ambiente de desenvolvimento.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Responsável**: DevOps
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Tecnologia](https://img.shields.io/badge/Tech-MCP-purple?style=flat-square)

---

Este documento detalha os servidores MCP e suas ferramentas disponíveis. O uso correto destas ferramentas acelera o debugging, garante acesso à documentação correta e facilita a interação com o banco de dados e sistema de arquivos.

## 1. Laravel Boost MCP (`laravel-boost`)

> [!IMPORTANT]
> **Core Tool**: Este é o servidor principal. Ele tem acesso privilegiado ao estado do servidor, logs e banco de dados via Eloquent.

### Ferramentas de Log e Debugging (Prioridade Alta)

#### `AiLogProcessor`
*   **O que faz:** Agrega logs de Frontend, Backend e DB em uma linha do tempo e usa IA para analisar correlações.
*   **Quando usar:** Debugging complexo (ex: erro no front causado por timeout no banco).
*   **Exemplo:**
    ```json
    { "level": "error", "limit": 20 }
    ```

#### `LastError`
*   **O que faz:** Retorna instantaneamente o último erro registrado.
*   **Quando usar:** "Smoke testing". Falhou? Chame isso.

#### `ReadLogEntries`
*   **O que faz:** Lê o log bruto (`storage/logs/laravel.log`).
*   **Quando usar:** Para ver histórico ou stack traces antigos.

#### `BrowserLogs`
*   **O que faz:** Lê logs de JS capturados do navegador do usuário e persistidos no servidor.
*   **Quando usar:** Investigar erros de produção que não reproduzem localmente.

### Ferramentas de Conhecimento

#### `SearchDocs`
*   **O que faz:** Busca na documentação oficial dos pacotes (versão exata do `composer.lock`).
*   **Quando usar:** **SEMPRE** antes de gerar código para libs de terceiros.

#### `GetConfig`
*   **O que faz:** Retorna `config('chave')`.
*   **Quando usar:** Verificar configurações sem abrir arquivos.

#### `ListRoutes`
*   **O que faz:** Lista rotas registradas.
*   **Quando usar:** Encontrar endpoints ou verificar middlewares.

### Ferramentas de Execução

#### `Tinker`
*   **O que faz:** Executa PHP no contexto da aplicação.
*   **Quando usar:** Testar snippets ou manipular dados.

#### `DatabaseSchema`
*   **O que faz:** Descreve tabelas.
*   **Quando usar:** Entender o esquema antes de queries.

---

## 2. Ferramentas Cognitivas e de Memória

Estas ferramentas aumentam a capacidade da IA de "pensar" e lembrar.

*   **`Sequential Thinking`**: Para estruturar raciocínio em passos. Use em problemas complexos.
*   **`Memory`**: Para armazenar regras de negócio e preferências entre sessões.
*   **`Context7` (Upstash)**: Para RAG (Retrieval Augmented Generation) de fontes externas.

---

## 3. Ferramentas de Frontend e UI

*   **`vue-mcp`**: Inspeciona componentes Vue em tempo real (requer `npm run dev`).
*   **`shadcn-ui`**: Gerencia componentes Shadcn (se em uso).

---

## 4. Ferramentas de Sistema

*   **`Filesystem`**: Acesso direto a arquivos.
*   **`Browser Tools MCP`**: Controla navegador para automação/testes.
*   **`PostgreSQL`**: Acesso SQL direto (bypass Eloquent).

---

## 5. Instalação e Configuração (`mcp.json`)

<details>
<summary>👀 Ver Configuração JSON</summary>

Para instalar estas ferramentas, adicione ao seu `mcp.json`:

```json
{
  "laravel-boost": {
    "command": "/path/to/php", 
    "args": ["/path/to/project/artisan", "boost:mcp"]
  },
  "Sequential Thinking": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-sequential-thinking"],
    "fromGalleryId": "modelcontextprotocol.servers_sequentialthinking"
  },
  "Memory": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-memory"],
    "env": { "MEMORY_FILE_PATH": "memory.json" },
    "fromGalleryId": "modelcontextprotocol.servers_memory"
  }
}
```
</details>
