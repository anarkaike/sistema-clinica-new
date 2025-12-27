---
title: Soft Deletes
subtitle: Exclusão Lógica e Sincronização
description: Implementação de Soft Deletes para suporte a sincronização e recuperação de dados.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Database Patterns](README.md) > Soft Deletes

# 🗑️ Soft Deletes

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Estratégia de exclusão lógica para preservação de histórico e suporte a Delta Sync.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Migrations](migrations.md) • [Models](../backend-patterns/models.md) • [Sync Endpoints](../backend-patterns/sync-endpoints.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Implementação](#-implementação) • [Considerações](#-considerações)

## 🔭 Visão Geral

O sistema utiliza **Soft Deletes** em quase todas as entidades principais. Isso significa que registros não são removidos fisicamente do banco de dados, mas sim marcados como deletados através da coluna `deleted_at`.

Isso é crucial para:
1.  **Sincronização Delta**: O frontend precisa saber quais registros foram removidos para atualizar o cache local (IndexedDB).
2.  **Auditoria e Recuperação**: Permite restaurar dados deletados acidentalmente.
3.  **Integridade Referencial**: Evita erros em relacionamentos históricos.

## Implementação

### 1. Migrations

Nas migrations, adicione a coluna `deleted_at` usando o helper `softDeletes()`.

```php
Schema::create('services', function (Blueprint $table) {
    // ...
    $table->softDeletes();
    
    // Índice composto para otimizar busca de deletados por tenant
    $table->index(['business_id', 'deleted_at']);
});
```

### 2. Models

No Model Eloquent, use o trait `Illuminate\Database\Eloquent\SoftDeletes`.

```php
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Service extends Model
{
    use SoftDeletes;
    
    // ...
}
```

### 3. Sincronização (Sync)

Para a sincronização com o frontend, o backend envia os registros deletados quando solicitado. O trait `SyncScopes` (usado nos controllers de sync) já lida com isso.

```php
// Exemplo de query usada na sincronização
$deleted = Service::onlyTrashed()
    ->where('business_id', $businessId)
    ->where('deleted_at', '>=', $lastSync)
    ->get();
```

## Boas Práticas

*   **Sempre indexe `deleted_at`**: Especialmente em tabelas grandes e multi-tenant.
*   **Use `forceDelete` com cautela**: Apenas para limpezas administrativas ou conformidade com LGPD (após expiração).
*   **Cascata**: Lembre-se de tratar os relacionamentos. O Laravel suporta `cascadeOnDelete` nas foreign keys, mas para Soft Deletes, você geralmente precisa deletar relacionamentos manualmente (via Observers) ou aceitar que filhos fiquem órfãos (mas ocultos se a query principal filtrar pelo pai).
