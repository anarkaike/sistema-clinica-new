---
title: AI Services
subtitle: Sistema de Inteligência Artificial e Sugestões
description: Documentação do sistema de IA para sugestões de correção de erros e integração com Gemini/OpenAI.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > AI Services

# 🤖 AI Services

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Sistema de Inteligência Artificial para sugestões automáticas de correção de erros e análise de logs.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Error Handling](error-handling.md) • [Services](services.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Arquitetura](#-arquitetura) • [Configuração](#-configuração) • [Uso](#-uso)

## Visão Geral

O sistema possui uma camada completa de serviços de IA para fornecer sugestões inteligentes de correção de erros. A arquitetura foi projetada para ser extensível, permitindo múltiplos provedores de IA (Gemini, OpenAI) com sistema de fallback automático.

## Arquitetura

### Componentes Principais

```
App\Services\Ai\
├── Contracts\
│   ├── AiServiceInterface.php      # Interface principal do serviço de IA
│   └── AiProviderInterface.php     # Interface para provedores de IA
├── Providers\
│   ├── GeminiProvider.php          # Provedor Google Gemini
│   ├── OpenAiProvider.php          # Provedor OpenAI
│   └── NullProvider.php            # Provedor fallback (sempre disponível)
├── Factory\
│   └── AiProviderFactory.php       # Factory Pattern para criar provedores
├── AiServiceManager.php            # Strategy Pattern para gerenciar fallback
└── AiService.php                   # Serviço principal
```

### Design Patterns Utilizados

- **Factory Pattern**: `AiProviderFactory` cria instâncias de provedores
- **Strategy Pattern**: `AiServiceManager` gerencia múltiplos provedores com fallback
- **Facade Pattern**: `App\Facades\AiService` fornece acesso estático simplificado

## Configuração

### Variáveis de Ambiente

Adicione ao seu `.env`:

```env
# Habilita/desabilita o sistema de IA
AI_ENABLED=true

# Habilita sistema de fallback entre provedores
AI_FALLBACK_ENABLED=true

# Ordem de fallback (separado por vírgula)
AI_FALLBACK_PROVIDERS=gemini,openai

# Timeout para requisições (segundos)
AI_TIMEOUT=5

# Máximo de tentativas
AI_MAX_RETRIES=2

# Google Gemini
AI_GEMINI_API_KEY=your_gemini_api_key_here
AI_GEMINI_MODEL=gemini-pro

# OpenAI
AI_OPENAI_API_KEY=your_openai_api_key_here
AI_OPENAI_MODEL=gpt-3.5-turbo
```

### Arquivo de Configuração

O arquivo `config/ai.php` centraliza todas as configurações:

```php
return [
    'enabled' => env('AI_ENABLED', false),
    'fallback_enabled' => env('AI_FALLBACK_ENABLED', true),
    'fallback_providers' => explode(',', env('AI_FALLBACK_PROVIDERS', 'gemini,openai')),
    'timeout' => env('AI_TIMEOUT', 5),
    'max_retries' => env('AI_MAX_RETRIES', 2),
    
    'gemini' => [
        'api_key' => env('AI_GEMINI_API_KEY'),
        'model' => env('AI_GEMINI_MODEL', 'gemini-pro'),
    ],
    
    'openai' => [
        'api_key' => env('AI_OPENAI_API_KEY'),
        'model' => env('AI_OPENAI_MODEL', 'gpt-3.5-turbo'),
    ],
];
```

### Service Provider

O `AiServiceProvider` registra os serviços no container:

```php
$this->app->singleton(AiServiceInterface::class, AiService::class);
$this->app->singleton(AiServiceManager::class, function ($app) {
    return new AiServiceManager;
});
```

## Uso

### Integração Automática com Exception Handler

O sistema está integrado automaticamente ao `App\Exceptions\Handler`. Todas as exceções reportadas (quando `APP_DEBUG=true` e `AI_ENABLED=true`) recebem sugestões de IA automaticamente nos logs.

**Exemplo de log gerado:**

```
[2025-01-15 10:30:45] local.ERROR: [AI Suggestion] {
    "exception": "Illuminate\\Database\\QueryException",
    "message": "SQLSTATE[42P01]: Undefined table: 7 ERROR: relation \"users\" does not exist",
    "ai_suggestion": "O erro indica que a tabela 'users' não existe no banco de dados. Verifique se as migrations foram executadas corretamente com 'php artisan migrate'. Se a tabela deveria existir, verifique a conexão com o banco de dados e certifique-se de estar usando o banco correto.",
    "file": "/path/to/file.php",
    "line": 42
}
```

### Uso Programático

#### Via Helper Function

```php
use function ai_suggest;

$error = "SQLSTATE[42P01]: Undefined table: users";
$context = [
    'exception' => $exception,
    'trace' => $exception->getTraceAsString(),
    'file' => $exception->getFile(),
    'line' => $exception->getLine(),
];

$suggestion = ai_suggest($error, $context);

if ($suggestion) {
    Log::info('AI Suggestion', ['suggestion' => $suggestion]);
}
```

#### Via Facade

```php
use App\Facades\AiService;

if (AiService::isEnabled()) {
    $suggestion = AiService::suggest($error, $context);
}
```

#### Via Helper debug_ai()

```php
use function debug_ai;

// Similar ao debug() do Laravel, mas com método suggest()
$suggestion = debug_ai($variable)->suggest();
```

### Via Container

```php
use App\Services\Ai\Contracts\AiServiceInterface;

$aiService = app(AiServiceInterface::class);

if ($aiService->isEnabled()) {
    $suggestion = $aiService->suggest($error, $context);
}
```

## Provedores de IA

### Gemini Provider

**Classe**: `App\Services\Ai\Providers\GeminiProvider`

**API**: Google Gemini API

**Modelo padrão**: `gemini-pro`

**Limitações**: Requer chave de API válida

### OpenAI Provider

**Classe**: `App\Services\Ai\Providers\OpenAiProvider`

**API**: OpenAI API

**Modelo padrão**: `gpt-3.5-turbo`

**Limitações**: Requer chave de API válida

### Null Provider

**Classe**: `App\Services\Ai\Providers\NullProvider`

**Propósito**: Provider fallback que sempre retorna `null`

**Uso**: Garante que o sistema sempre tenha pelo menos um provedor disponível

## Sistema de Fallback

O sistema implementa fallback automático entre provedores:

1. **Ordem de tentativa**: Definida em `AI_FALLBACK_PROVIDERS` (padrão: `gemini,openai`)
2. **Tentativa sequencial**: Tenta cada provedor em ordem até obter sucesso
3. **Fallback final**: Se todos falharem, usa `NullProvider` (retorna `null` sem erro) - implementado

**Exemplo de fluxo:**

```
1. Tenta Gemini → Falha (API key inválida)
2. Tenta OpenAI → Sucesso → Retorna sugestão
3. Se ambos falharem → Usa NullProvider → Retorna null (sem erro)
```

## Criando um Novo Provedor

### 1. Implementar a Interface

```php
<?php

namespace App\Services\Ai\Providers;

use App\Services\Ai\Contracts\AiProviderInterface;

class MeuProvider implements AiProviderInterface
{
    protected string $apiKey;

    public function __construct(string $apiKey)
    {
        $this->apiKey = $apiKey;
    }

    public function suggest(string $error, array $context): ?string
    {
        if (!$this->isAvailable()) {
            return null;
        }

        try {
            // Implementar lógica de chamada à API
            // ...
            
            return $suggestion;
        } catch (\Throwable $e) {
            Log::error('[AI] MeuProvider exception', [
                'error' => $e->getMessage(),
            ]);
            
            return null;
        }
    }

    public function isAvailable(): bool
    {
        return !empty($this->apiKey);
    }

    public function getName(): string
    {
        return 'meu_provider';
    }
}
```

### 2. Registrar no Factory

```php
// app/Services/Ai/Factory/AiProviderFactory.php

public static function create(string $provider): AiProviderInterface
{
    return match ($provider) {
        'gemini' => new GeminiProvider(...),
        'openai' => new OpenAiProvider(...),
        'null' => new NullProvider,
        'meu_provider' => new MeuProvider(
            apiKey: config('ai.meu_provider.api_key')
        ),
        default => throw new InvalidArgumentException("Provider '{$provider}' não é suportado."),
    };
}
```

### 3. Adicionar Configuração

```php
// config/ai.php

'meu_provider' => [
    'api_key' => env('AI_MEU_PROVIDER_API_KEY'),
    'model' => env('AI_MEU_PROVIDER_MODEL', 'default-model'),
],
```

### 4. Adicionar ao Fallback (Opcional)

```env
AI_FALLBACK_PROVIDERS=gemini,openai,meu_provider
```

## Boas Práticas

### 1. Sempre Verificar Disponibilidade

✅ **Bom:**
```php
if (!$provider->isAvailable()) {
    return null;
}
```

### 2. Tratar Exceções Gracefully

✅ **Bom:**
```php
try {
    // Chamada à API
} catch (\Throwable $e) {
    Log::error('[AI] Provider exception', ['error' => $e->getMessage()]);
    return null; // Não quebra o fluxo da aplicação
}
```

### 3. Usar Timeout Configurável

✅ **Bom:**
```php
Http::timeout(config('ai.timeout', 5))
    ->post($url, $data);
```

### 4. Logar Informações Úteis para Debug

✅ **Bom:**
```php
Log::debug('[AI] Sugestão gerada com sucesso', [
    'provider' => $provider->getName(),
]);
```

### 5. Habilitar Apenas em Desenvolvimento

✅ **Bom:**
```php
public function isEnabled(): bool
{
    if (!config('ai.enabled', false)) {
        return false;
    }
    
    // Só funciona em modo debug
    if (!config('app.debug', false)) {
        return false;
    }
    
    return true;
}
```

## Segurança

### ⚠️ Considerações Importantes

1. **Apenas em Desenvolvimento**: O sistema só funciona quando `APP_DEBUG=true`
2. **Não em Produção**: Nunca habilite `APP_DEBUG=true` em produção
3. **API Keys**: Mantenha chaves de API seguras no `.env` (nunca commite no Git)
4. **Contexto de Log**: Informações sensíveis podem vazar nos logs se não filtradas

### Limitações de Dados Enviados

O sistema envia apenas:
- Mensagem de erro
- Tipo de exceção
- Arquivo e linha
- Stack trace (opcional)

**Nunca envia:**
- Dados de usuários
- Credenciais
- Informações sensíveis de banco de dados

## Troubleshooting

### Problema: Sugestões Não Aparecem nos Logs

**Causas possíveis:**
1. `AI_ENABLED=false` no `.env`
2. `APP_DEBUG=false` no `.env`
3. Nenhum provedor configurado ou todos falhando - verificar configuração
4. Exceção não está sendo reportada (verificar `dontReport` no Handler)

**Solução:**
```bash
# Verificar configuração
php artisan tinker
>>> config('ai.enabled')
>>> config('app.debug')
>>> config('ai.gemini.api_key')
```

### Problema: Provider Sempre Falha

**Causas possíveis:**
1. API key inválida ou ausente
2. Timeout muito curto
3. Problemas de rede
4. Formato de requisição incorreto

**Solução:**
- Verificar logs: `storage/logs/laravel.log`
- Verificar chaves de API
- Aumentar timeout se necessário
- Testar provider isoladamente

### Problema: Fallback Não Funciona

**Causas possíveis:**
1. `AI_FALLBACK_ENABLED=false`
2. Ordem incorreta em `AI_FALLBACK_PROVIDERS`
3. Todos os provedores falhando - verificar status dos serviços

**Solução:**
- Verificar configuração de fallback
- Verificar logs para ver qual provedor está sendo usado
- Testar cada provedor individualmente

## Referências

- **Handler de Exceções**: `app/Exceptions/Handler.php`
- **Configuração**: `config/ai.php`
- **Service Provider**: `app/Providers/AiServiceProvider.php`
- **Helper Functions**: `app/Helpers/ai_helper.php`
- **Facade**: `app/Facades/AiService.php`

## Testes

O sistema possui testes completos:

- **Unit Tests**: `tests/Unit/Services/Ai/`
- **Feature Tests**: `tests/Feature/Services/Ai/`

**Executar testes:**

```bash
php artisan test --filter Ai
```

---

**Última atualização**: 2025-01-15

