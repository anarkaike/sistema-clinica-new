# Manual Técnico do Desenvolvedor

## 📂 Visão Geral
Bem-vindo à documentação técnica do Sistema Clínica. Este manual é destinado a desenvolvedores backend, frontend e devops que precisam entender como o sistema funciona "por baixo do capô".

## 🛠 Stack Tecnológica

### Backend
*   **Framework**: Laravel 12.x + Inertia
*   **Linguagem**: PHP 8.3+
*   **Banco de Dados**: PostgreSQL 16+
*   **API**: RESTful com Resources JSON

### Frontend
*   **Framework**: Vue.js 3 (Composition API) + Inertia
*   **Build Tool**: Vite
*   **Estilização**: Tailwind CSS + Shadcn UI

### Infraestrutura & Serviços
*   **IA**: Integração com Gemini e OpenAI via `AiService`.
*   **Mensageria**: Integração com WhatsApp via Evolution API.
*   **Cache/Queue**: Redis.

## 🗺 Navegação do Manual

### 1. [Arquitetura e Padrões](20--project-architecture-patterns/README.md)
Entenda como o código é organizado.
*   Padrão de Sincronização Offline-First (`Syncable`).
*   Multitenancy (`TenantOwned`).
*   Integração com IA (`AiProviderFactory`).

### 2. [Entidades de Dados](40--entities/README.md)
Dicionário de dados e modelos.
*   Mapeamento de tabelas.
*   Relacionamentos principais (Business, User, Patient).

### 3. [DevOps & Deploy](50--devops/README.md)
Como colocar em produção.
*   CI/CD Pipelines.
*   Docker e variáveis de ambiente.

### 4. [Erros Conhecidos](60--known-errors/README.md)
Base de conhecimento de problemas recorrentes e soluções.

## 🤝 Princípios de Desenvolvimento
1.  **Tenant First**: Quase tudo pertence a um `Business`. Nunca esqueça de filtrar por `business_id`.
2.  **Tipagem Forte**: Use PHP 8 types e TypeScript interfaces sempre que possível.
3.  **Internacionalização**: Strings literais são proibidas. Use `__('key')`.

## 🔗 Links Úteis
*   [Laravel Docs](https://laravel.com/docs)
*   [Vue.js Docs](https://vuejs.org)
