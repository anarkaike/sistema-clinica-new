---
title: Bibliotecas Backend
subtitle: Frameworks, Pacotes e Dependências
description: Lista das principais bibliotecas e frameworks utilizados no backend.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Backend Patterns](README.md) > Bibliotecas

# 📦 Bibliotecas Backend

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Visão geral das principais bibliotecas, frameworks e dependências do ecossistema Laravel utilizadas no projeto.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Backend Patterns](README.md) • [Frontend Patterns](../frontend-patterns/README.md)
> 📑 **Índice**: [Laravel Framework](#-laravel-framework-120) • [Laravel Orion](#-laravel-orion-223) • [Inertia Laravel](#-inertia-laravel-20) • [Sanctum](#-laravel-sanctum-42)

## Principais Bibliotecas

### Laravel Framework (^12.0)

Framework PHP principal.

**Documentação:** https://laravel.com/docs/12.x

### Laravel Orion (^2.23)

Scaffolding automático de APIs RESTful.

**Documentação:** https://tailflow.github.io/laravel-orion-docs/

**Uso:** Todos os controllers herdam de `ResourceController` que usa Orion.

#### Convenções Orion

**Requests:**
- Herdam de `Orion\Http\Requests\Request`
- Métodos: `commonRules()`, `storeRules()`, `updateRules()`
- Validação automática em CREATE e UPDATE

**Controllers:**
- Herdam de `Orion\Http\Controllers\Controller`
- Métodos automáticos: `index()`, `store()`, `show()`, `update()`, `destroy()`
- Configuração via propriedades: `$model`, `$request`, `$resource`

**Recursos:**
- `searchableBy()` - Campos para busca
- `filterableBy()` - Campos para filtros
- `exposedScopes()` - Scopes expostos via query params
- `buildFetchQueryBase()` - Customizar query base

**Exemplo:**
```php
class ServiceController extends ResourceController
{
    protected $model = Service::class;
    protected $request = ServiceRequest::class;
    
    public function searchableBy(): array
    {
        return ['name', 'description'];
    }
    
    public function filterableBy(): array
    {
        return ['service_id', 'business_id', 'is_active'];
    }
    
    public function exposedScopes(): array
    {
        return ['forBusiness', 'changedSince', 'excludeIds'];
    }
}
```

**Query Params Suportados:**
- `?search=termo` - Busca textual
- `?filters[field]=value` - Filtros específicos
- `?scopes[forBusiness]=1` - Aplicar scopes
- `?page=1&per_page=20` - Paginação
- `?sort=name,-created_at` - Ordenação

### Inertia Laravel (^2.0)

Integração Laravel com frontend Vue.

**Documentação:** https://inertiajs.com/

**Uso:** Renderização server-side de componentes Vue.

#### Integração Inertia

**Renderização:**
```php
use Inertia\Inertia;

return Inertia::render('Users/Index', [
    'users' => UserResource::collection($users),
]);
```

**Props:**
- Dados são serializados automaticamente
- Resources são convertidos para arrays
- Tipos são preservados (datas, etc.)

**Navegação:**
- Frontend usa `<Link>` ou `router.visit()`
- Requests são feitas via XHR
- Páginas são atualizadas sem reload completo

### Laravel Sanctum (^4.2)

Autenticação via tokens.

**Documentação:** https://laravel.com/docs/sanctum

**Uso:** Autenticação de API via `Bearer` tokens.

#### Autenticação Sanctum

**Criação de Token:**
```php
$token = $user->createToken('api')->plainTextToken;
```

**Uso em Requests:**
```http
Authorization: Bearer {token}
```

**Middleware:**
- `auth:sanctum` aplicado em rotas API
- Token é validado automaticamente
- `$request->user()` retorna usuário autenticado

**Expiração:**
- Tokens não expiram por padrão
- Configurar expiração em `config/sanctum.php`
- Revogar tokens: `$user->tokens()->delete()`

### Laravel Lang Models (^1.5)

Traduções de Models.

**Documentação:** https://github.com/Laravel-Lang/models

**Uso:** Models com traduções (ex: `Service`, `ServiceCategory`).

## Referências

- **composer.json**: Lista completa de dependências

---

**Última atualização**: 2025-01-XX
