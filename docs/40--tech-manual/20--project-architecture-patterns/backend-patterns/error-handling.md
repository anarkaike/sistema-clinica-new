---
title: Error Handling
subtitle: Tratamento de Exceções e Logs
description: Estratégias de tratamento de erros, exceções e logging padronizado.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Error Handling

# ⚠️ Error Handling

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Padrões para tratamento de exceções, respostas de erro (RFC 7807) e logging contextual.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [AI Services](ai-services.md) • [Backend Patterns](README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Handler Global](#-handler-global) • [Formato de Resposta](#-formato-de-resposta) • [Logging](#-logging)

## Visão Geral

O sistema implementa tratamento de erros padronizado seguindo o formato **RFC 7807** (Problem Details for HTTP APIs) para respostas JSON consistentes.

## Handler Global

### Configuração

O handler de exceções é configurado em `bootstrap/app.php`:

```php
->withExceptions(function (Exceptions $exceptions): void {
    $exceptions->render(function (\Throwable $e, \Illuminate\Http\Request $request) {
        if ($request->expectsJson()) {
            // Formata erros como JSON RFC 7807
        }
    });
})
```

## Formato de Resposta

### Estrutura RFC 7807

```json
{
  "type": "about:blank",
  "title": "Error Title",
  "status": 500,
  "detail": "Error message",
  "request_id": "uuid",
  "business_id": 1,
  "locale": "pt_BR"
}
```

### Campos

- **`type`**: Tipo do erro (padrão: `"about:blank"`)
- **`title`**: Título do erro (nome da classe de exceção)
- **`status`**: Código HTTP
- **`detail`**: Mensagem de erro
- **`request_id`**: UUID da request (para rastreamento)
- **`business_id`**: ID do tenant (se disponível)
- **`locale`**: Locale atual

## Códigos de Status

### 401 - Unauthenticated

```json
{
  "type": "about:blank",
  "title": "Unauthenticated",
  "status": 401,
  "detail": "Unauthenticated.",
  "request_id": "...",
  "business_id": null,
  "locale": "pt_BR"
}
```

**Quando:** Token ausente ou inválido.

### 403 - Forbidden

```json
{
  "type": "about:blank",
  "title": "Forbidden",
  "status": 403,
  "detail": "This action is unauthorized.",
  "request_id": "...",
  "business_id": 1,
  "locale": "pt_BR"
}
```

**Quando:** Usuário autenticado mas sem permissão.

### 404 - Not Found

```json
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "Resource not found.",
  "request_id": "...",
  "tenant_id": 1,
  "locale": "pt_BR"
}
```

**Quando:** Recurso não encontrado.

### 422 - Validation Error

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "name": ["The name field is required."],
    "email": ["The email must be a valid email address."]
  }
}
```

**Quando:** Erro de validação (formato Laravel padrão).

### 500 - Internal Server Error

```json
{
  "type": "about:blank",
  "title": "Error",
  "status": 500,
  "detail": "Internal server error.",
  "request_id": "...",
  "tenant_id": 1,
  "locale": "pt_BR"
}
```

**Quando:** Erro interno do servidor.

## Implementação

### Handler de Exceções

```php
$exceptions->render(function (\Throwable $e, \Illuminate\Http\Request $request) {
    if ($request->expectsJson()) {
        // Validação retorna formato Laravel padrão
        if ($e instanceof \Illuminate\Validation\ValidationException) {
            return null; // Laravel trata automaticamente
        }
        
        // Gera request_id
        $requestId = (string) ($request->header('X-Request-Id') ?: Str::uuid()->toString());
        $tenantId = TenantContext::fromRequest($request)->businessId();
        
        // Determina título e status
        $title = class_basename($e);
        $status = 500;
        
        if ($e instanceof \Illuminate\Auth\AuthenticationException) {
            $status = 401;
            $title = 'Unauthenticated';
        } elseif ($e instanceof \Illuminate\Auth\Access\AuthorizationException) {
            $status = 403;
            $title = 'Forbidden';
        } elseif ($e instanceof \Symfony\Component\HttpKernel\Exception\HttpExceptionInterface) {
            $status = $e->getStatusCode();
        }
        
        return response()->json([
            'type' => 'about:blank',
            'title' => $title,
            'status' => $status,
            'detail' => $e->getMessage(),
            'request_id' => $requestId,
            'tenant_id' => $tenantId,
            'locale' => app()->getLocale(),
        ], $status);
    }
});
```

## Headers de Resposta

### X-Request-Id

Header incluído em todas as respostas para rastreamento:

```http
X-Request-Id: 550e8400-e29b-41d4-a716-446655440000
```

**Uso:** Correlacionar logs e rastrear requests.

### X-Locale

Header indicando locale da resposta:

```http
X-Locale: pt_BR
```

## Logging

### Contexto de Log

O middleware `TenantRequestContext` adiciona contexto aos logs:

```php
Log::withContext([
    'request_id' => $requestId,
    'tenant_id' => $businessId,
    'user_id' => optional($request->user())->id,
    'route' => $request->path(),
    'method' => $request->method(),
    'locale' => app()->getLocale(),
]);
```

**Uso:** Filtrar logs por tenant, usuário ou request.

### Sugestões de IA para Erros

O sistema integra automaticamente sugestões de IA nos logs de erro quando `APP_DEBUG=true` e `AI_ENABLED=true`.

**Configuração:**

```env
AI_ENABLED=true
AI_GEMINI_API_KEY=your_key_here
# ou
AI_OPENAI_API_KEY=your_key_here
```

**Comportamento:**

Todas as exceções reportadas recebem automaticamente uma sugestão de IA gerada pelo sistema. A sugestão é adicionada ao log com a chave `ai_suggestion`.

**Exemplo de log:**

```
[2025-01-15 10:30:45] local.ERROR: [AI Suggestion] {
    "exception": "Illuminate\\Database\\QueryException",
    "message": "SQLSTATE[42P01]: Undefined table: users",
    "ai_suggestion": "O erro indica que a tabela 'users' não existe. Execute 'php artisan migrate'.",
    "file": "/path/to/file.php",
    "line": 42
}
```

**Provedores Suportados:**

- Google Gemini (padrão)
- OpenAI (fallback)
- Sistema de fallback automático entre provedores

Para mais detalhes, consulte a [documentação completa de AI Services](ai-services.md).

## Tratamento de Erros Específicos

### Validação

Erros de validação retornam formato Laravel padrão:

```json
{
  "message": "The given data was invalid.",
  "errors": {
    "field": ["Error message"]
  }
}
```

**Não é modificado** pelo handler global.

### Autenticação

```json
{
  "type": "about:blank",
  "title": "Unauthenticated",
  "status": 401,
  "detail": "Unauthenticated.",
  ...
}
```

### Autorização

```json
{
  "type": "about:blank",
  "title": "Forbidden",
  "status": 403,
  "detail": "This action is unauthorized.",
  ...
}
```

### Not Found

```json
{
  "type": "about:blank",
  "title": "Not Found",
  "status": 404,
  "detail": "Resource not found.",
  ...
}
```

## Boas Práticas

### 1. Sempre Incluir request_id

✅ **Bom:**
```php
'request_id' => $requestId,
```

**Por que:** Facilita rastreamento e debugging.

### 2. Incluir tenant_id Quando Disponível

✅ **Bom:**
```php
'tenant_id' => $tenantId,
```

**Por que:** Facilita identificação de problemas multi-tenant.

### 3. Usar Mensagens Claras

✅ **Bom:**
```php
'detail' => 'Service not found.',
```

❌ **Ruim:**
```php
'detail' => 'Error 404',
```

### 4. Não Expor Detalhes em Produção

✅ **Bom:**
```php
'detail' => config('app.debug') ? $e->getMessage() : 'Internal server error.',
```

## Troubleshooting

### Problema: Erros Não Retornam Formato Esperado

**Causa:** Handler não configurado ou request não espera JSON

**Solução:**
- Verificar `expectsJson()` retorna true
- Verificar header `Accept: application/json`

### Problema: request_id Não Aparece

**Causa:** Header `X-Request-Id` não enviado e UUID não gerado

**Solução:**
- Verificar geração de UUID no handler
- Verificar middleware `TenantRequestContext`

## Referências

- **Handler**: `app/Exceptions/Handler.php`
- **AI Services**: [Documentação de AI Services](ai-services.md) - Sistema de sugestões de IA
- **RFC 7807**: https://tools.ietf.org/html/rfc7807

---

**Última atualização**: 2025-01-15
