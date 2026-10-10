---
title: Padrões de Backend
subtitle: Diretrizes para desenvolvimento Laravel, API e Serviços
description: Guia completo de padrões de backend (Controllers, Services, Resources, etc.).
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > Backend Patterns

# 🐘 Padrões de Backend

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Diretrizes essenciais para o desenvolvimento de backend com Laravel, focando em manutenibilidade, testabilidade e escalabilidade.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Frontend Patterns](../frontend-patterns/README.md) • [Database Patterns](../database-patterns/README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Pilares](#-pilares-da-arquitetura) • [Índice de Padrões](#-índice-de-padrões)

## 📂 Visão Geral

Diretrizes para escrita de código PHP no lado do servidor (Laravel). O foco é manter o código limpo, testável e consistente.

## 🏗️ Pilares da Arquitetura

### 🎮 Controllers

Os controllers devem ser "magros". Eles servem apenas para:

1.  Receber a requisição.
2.  Validar dados (via FormRequest).
3.  Chamar um Service ou Model.
4.  Retornar uma resposta padronizada (via Resource).

> 📘 **Detalhes**: Veja [Controllers](./controllers.md) para implementação com **[Laravel Orion](../../../../55--tech-stack/laravel-orion.md)**.

### 🛡️ Requests (Validação)

Toda entrada de dados deve ser validada por um `FormRequest`.

*   **Local**: `App\Http\Requests`.
*   **Regra**: Nunca use `$request->validate()` diretamente no controller.
*   **Autorização**: O método `authorize()` deve verificar permissões via Policy.
*   **Padrões**: Orion-based `commonRules()` (59%) e `BaseSyncRequest` (35%).

> 📘 **Detalhes**: Veja [Requests (Validação)](./requests.md) para CommonRules, Sync Requests, mensagens customizadas e best practices.

### 📦 Resources (API Response)

Usamos API Resources para transformar models em JSON.

*   **Local**: `App\Http\Resources`.
*   **Padrão**: Snake Case para chaves do JSON (`first_name`, não `firstName`).
*   **Datas**: Sempre retornar ISO-8601 (`Y-m-d H:i:s`).

> 📘 **Detalhes**: Veja [Resources](./resources.md) para padronização de respostas.

### 👮 Policies (Autorização)

Toda ação deve ser autorizada.

*   **Local**: `App\Policies`.
*   **Uso**: `$this->authorize('view', $model)` no controller.

> 📘 **Detalhes**: Veja [Authorization](./authorization.md) para controle de acesso.


### 🧠 Services

Lógica de negócio complexa, integrações externas e operações que envolvem múltiplos models.

*   **Exemplo**: `EvolutionService` lida com a complexidade da API do WhatsApp, expondo métodos simples como `sendMessage()`.

> 📘 **Detalhes**: Veja [Services](./services.md) para regras de negócio complexas.

### 🔌 MCP Laravel Boost

Integração MCP para ferramentas de diagnóstico e análise, incluindo o AI Log Processor para inspeção de logs do navegador via SSE.

- **Servidor MCP**: `app/Mcp/Servers/LaravelBoost.php`
- **Ferramenta**: `app/Mcp/Tools/AiLogProcessor.php`
- **Contrato**: [AI Log Processor](ai-log-processor.md)

## 📚 Índice de Padrões

| Padrão | Descrição |
|--------|-----------|
| **[Arquitetura em Camadas](layered-architecture.md)** | DDD-lite: Domain/Application/Infrastructure por contexto (Agenda, Finance, Integrations). |
| **[Controllers](controllers.md)** | ResourceController, **[Orion](../../../../55--tech-stack/laravel-orion.md)** e API REST. |
| **[Requests (Validação)](requests.md)** | CommonRules (Orion), BaseSyncRequest, e best practices de FormRequest. |
| **[Models](models.md)** | Traits, Scopes, Soft Deletes e Multitenancy. |
| **[Services](services.md)** | Camada de serviço e lógica de negócio. |
| **[Repositories](repositories.md)** | Abstração de acesso a dados (opcional). |
| **[Observers](observers.md)** | Eventos de modelo (audit, logs). |
| **[Sync Endpoints](sync-endpoints.md)** | Protocolo de sincronização offline-first. |
| **[AI Services](ai-services.md)** | Integração com LLMs (OpenAI, Gemini). |
| **[AI Log Processor](ai-log-processor.md)** | Fluxo MCP/SSE para análise de logs do navegador. |
| **[Error Handling](error-handling.md)** | Tratamento de exceções e logs. |
| **[Multi-Tenancy](multi-tenancy.md)** | Isolamento de dados por Business. |
| **[Finance Outbox Dispatcher](finance-outbox.md)** | Outbox do contexto Financeiro com telemetria. |
| **[Agenda · Booking Flow](agenda-booking.md)** | Como Domain/Application/Infra cooperam no agendamento. |
| **[Agenda · Notifications Flow](notifications.md)** | Notificações internas via NotificationService + observers. |
| **[Integrations · Mail Provider](integrations-mail.md)** | Contrato e providers Mailersend (HTTP/SDK). |
| **[Sistema de Exportação](export-system.md)** | Pipeline de Adapters: PDF/PNG/HTML/Markdown a partir de templates. |
| **[Estratégia de Cache](caching-strategy.md)** | Cache services (lookups/permissões/business) com invalidação por tags. |
| **[Telemetria & Insights](telemetry-insights.md)** | `InsightsRecorder` + log tap para observabilidade. |
| **[Utilitários de Suporte](support-utilities.md)** | `SearchBuilder`, `SyncValidator`, `LoggingKeyResolver`, debug com IA. |
