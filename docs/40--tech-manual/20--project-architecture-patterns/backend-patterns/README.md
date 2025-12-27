---
title: Padrões de Backend
subtitle: Diretrizes para desenvolvimento Laravel, API e Serviços
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Arquitetura](../README.md)

# 🐘 Padrões de Backend

## 📂 Visão Geral

Diretrizes para escrita de código PHP no lado do servidor (Laravel). O foco é manter o código limpo, testável e consistente.

## 🏗️ Pilares da Arquitetura

### 🎮 Controllers
Os controllers devem ser "magros". Eles servem apenas para:
1.  Receber a requisição.
2.  Validar dados (via FormRequest).
3.  Chamar um Service ou Model.
4.  Retornar uma resposta padronizada (via Resource).

**[Saiba mais sobre Controllers](controllers.md)**

### 🛡️ Requests (Validação)
Toda entrada de dados deve ser validada por um `FormRequest`.
*   **Local**: `App\Http\Requests`.
*   **Regra**: Nunca use `$request->validate()` diretamente no controller.
*   **Autorização**: O método `authorize()` deve verificar permissões via Policy.

### 📦 Resources (API Response)
Usamos API Resources para transformar models em JSON.
*   **Local**: `App\Http\Resources`.
*   **Padrão**: Snake Case para chaves do JSON (`first_name`, não `firstName`).
*   **Datas**: Sempre retornar ISO-8601 (`Y-m-d H:i:s`).

**[Saiba mais sobre Resources](resources.md)**

### 👮 Policies (Autorização)
Toda ação deve ser autorizada.
*   **Local**: `App\Policies`.
*   **Uso**: `$this->authorize('view', $model)` no controller.

**[Saiba mais sobre Authorization](authorization.md)**

### 🧠 Services
Lógica de negócio complexa, integrações externas e operações que envolvem múltiplos models.
*   **Exemplo**: `EvolutionService` lida com a complexidade da API do WhatsApp, expondo métodos simples como `sendMessage()`.

**[Saiba mais sobre Services](services.md)**

## 📚 Índice de Padrões

| Padrão | Descrição |
|--------|-----------|
| **[Controllers](controllers.md)** | ResourceController, Orion e API REST. |
| **[Models](models.md)** | Traits, Scopes, Soft Deletes e Multitenancy. |
| **[Services](services.md)** | Camada de serviço e lógica de negócio. |
| **[Repositories](repositories.md)** | Abstração de acesso a dados (opcional). |
| **[Observers](observers.md)** | Eventos de modelo (audit, logs). |
| **[Sync Endpoints](sync-endpoints.md)** | Protocolo de sincronização offline-first. |
| **[AI Services](ai-services.md)** | Integração com LLMs (OpenAI, Gemini). |
| **[Error Handling](error-handling.md)** | Tratamento de exceções e logs. |
| **[Multi-Tenancy](multi-tenancy.md)** | Isolamento de dados por Business. |
