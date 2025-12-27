# Padrões de Banco de Dados

## 📂 Visão Geral
Diretrizes para modelagem de dados e interações com o PostgreSQL.

## 🏗 Migrations
*   **Nomenclatura**: `YYYY_MM_DD_HHMMSS_create_table_name_table.php`.
*   **Chaves Estrangeiras**: Sempre use `constrained()->onDelete('cascade')` quando apropriado para manter integridade.
*   **UUID**: Usamos UUIDs como chaves primárias para facilitar sincronização offline e evitar conflitos de ID.

### Colunas Padrão
Toda tabela de negócio deve ter:
*   `id` (UUID)
*   `business_id` (FK para `businesses`) - **Obrigatório para multitenancy**.
*   `created_at`, `updated_at` (Timestamps).

## 🌱 Seeders & Factories
Todo Model deve ter uma Factory correspondente para facilitar testes.
*   **Seeders**: Usados para popular dados iniciais (planos, permissões) e dados de teste (usuários fake).

## 🔍 Queries
*   **Escopos**: Use Local Scopes para queries comuns (ex: `scopeActive()`).
*   **Performance**: Evite N+1 queries. Use `with()` para Eager Loading.
