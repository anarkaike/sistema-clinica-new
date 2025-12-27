# Padrões de Arquitetura

## 📂 Visão Geral
Este projeto segue uma arquitetura baseada em **MVC (Model-View-Controller)** com camadas adicionais de **Services** para lógica de negócios complexa e **Resources** para transformação de API.

## 🏗 Padrões Principais

### 1. Multitenancy (Business)
O sistema é multi-inquilino, onde cada clínica é um `Business`.
*   **Implementação**: `App\Models\Traits\TenantOwned`.
*   **Regra**: Todo Model que pertence a uma clínica deve usar esta trait. O `TenantRequestContext` middleware injeta o escopo global automaticamente.
*   **Refatoração Importante**: Antigamente chamava-se `Tenant`, agora é `Business`. A coluna no banco é `business_id`.

### 2. Sincronização (Syncable)
Para suportar operações offline ou otimizar carregamento, usamos um padrão de sincronização.
*   **Implementação**: `App\Http\Controllers\Api\Concerns\SyncableController`.
*   **Uso**: Endpoints `Sync...Request` permitem enviar apenas o que mudou desde a última sincronização (`last_sync_timestamp`).

### 3. Camada de Serviço (Services)
Lógica de negócio complexa não deve ficar no Controller.
*   **Local**: `App\Services`.
*   **Exemplo**: `BusinessRegistrationService` orquestra a criação de usuário, business e configurações iniciais.

### 4. Abstração de IA (AI Service)
Usamos o padrão Factory para permitir múltiplos provedores de IA.
*   **Interface**: `AiProviderInterface`.
*   **Factory**: `AiProviderFactory` decide se instancia `GeminiProvider` ou `OpenAiProvider` baseado na config.

## 📂 Sub-padrões

*   **[Backend Patterns](backend-patterns/README.md)**: Controllers, Requests, Policies.
*   **[Database Patterns](database-patterns/README.md)**: Migrations, Seeders, Factories.
*   **[Frontend Patterns](frontend-patterns/README.md)**: Composables, Stores, Components.
