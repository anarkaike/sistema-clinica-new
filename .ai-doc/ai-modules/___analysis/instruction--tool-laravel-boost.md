# 🔎 Tool: Laravel Boost (Deep Inspection)
> **Tipo:** Introspecção de Código / Banco de Dados / Logs
> **Uso:** Obrigatório antes de criar migrations, models ou quando houver erros desconhecidos.

## 🧠 Filosofia Híbrida (Cache vs Live)
Para economizar recursos, tente primeiro ler os arquivos de cache em `.ai-doc/data/live-state/`. Se estiverem desatualizados ou não existirem, use as Tools abaixo para gerar novos snapshots.

## 🛠️ Ferramentas Disponíveis

### 1. Database Schema (`database-schema`)
Lista todas as tabelas e colunas do banco de dados conectado.
*   **Quando usar:** Antes de escrever queries SQL ou criar relacionamentos Eloquent.
*   **Comando:** `mcp_laravel-boost_database-schema`
*   **Ação de Cache:** Salve a saída em `.ai-doc/data/live-state/schema.json`.

### 2. Application Info (`application-info`)
Versões do Laravel, PHP e pacotes instalados.
*   **Quando usar:** Ao diagnosticar incompatibilidades de pacotes.
*   **Comando:** `mcp_laravel-boost_application-info`

### 3. AI Log Processor (`ai-log-processor`)
Analisa o `laravel.log` e sugere correções usando IA.
*   **Quando usar:** Quando o servidor retornar 500 ou houver exceções não tratadas.
*   **Comando:** `mcp_laravel-boost_ai-log-processor`

## 🚦 Protocolo de Atualização de Contexto
Se o usuário pedir "Atualize o contexto do projeto", execute a seguinte sequência:
1.  Execute `database-schema` -> Salve em `data/live-state/schema.json`.
2.  Execute `application-info` -> Salve em `data/live-state/app-info.json`.
3.  Execute `list-env-vars` -> Salve em `data/live-state/env-vars.json` (Cuidado: Não salve valores reais se forem sensíveis, apenas as chaves).
4.  Rode o build: `node .ai-doc/kernel/build.cjs`.
