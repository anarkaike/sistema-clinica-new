---
title: Migrations
subtitle: Estrutura e Padrões de Banco de Dados
description: Padrões para criação de migrations, convenções de nomenclatura e multi-tenancy.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > [Database Patterns](README.md) > Migrations

# 🏗️ Migrations

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Padrões para versionamento de esquema de banco de dados e compatibilidade multi-driver.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Multi-Tenancy](../backend-patterns/multi-tenancy.md) • [Soft Deletes](soft-deletes.md) • [Entities](../../../40--entities/00--getting-started.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Padrões](#-padrões-de-colunas) • [Índices](#-índices)

## 🔭 Visão Geral

As migrations são organizadas por funcionalidade e seguem padrões consistentes para garantir idempotência e compatibilidade multi-driver.

## Estrutura de Migrations

### Organização por Funcionalidade

Migrations são agrupadas por funcionalidade com prefixos numéricos:

```
2025_11_23_000100_create_multi_tenant_core_tables.php
2025_11_23_000110_create_units_tables.php
2025_11_23_000120_create_users_roles_notifications_tables.php
2025_11_23_000130_create_procedures_tables.php
2025_11_23_000140_create_finance_tables.php
```

**Vantagem:** Facilita identificação e manutenção.

## Padrões de Criação de Tabelas

### Tabela Tenant-Owned Básica

```php
Schema::create('services', function (Blueprint $table) {
    $table->id('service_id');
    $table->unsignedBigInteger('business_id')->index();
    $table->string('name');
    $table->text('description')->nullable();
    $table->boolean('is_active')->default(true);
    $table->timestamps();
    $table->softDeletes();
    
    // Índices compostos para performance
    $table->index(['business_id', 'updated_at']);
    $table->index(['business_id', 'deleted_at']);
});
```

### Campos Obrigatórios

1. **Primary Key**: `id()` ou `id('service_id')` se não padrão
2. **business_id**: `unsignedBigInteger('business_id')->index()` (se tenant-owned)
3. **timestamps**: `timestamps()` (created_at, updated_at)
4. **softDeletes**: `softDeletes()` (deleted_at) quando aplicável

### Índices Recomendados

```php
// Índice simples para filtros por tenant
$table->index('business_id');

// Índice composto para queries com ordenação
$table->index(['business_id', 'updated_at']);

// Índice composto para sync delta
$table->index(['business_id', 'deleted_at']);

// Índice único quando aplicável
$table->unique(['business_id', 'name']);
```

## Idempotência

### Verificação de Tabela

```php
if (!Schema::hasTable('services')) {
    Schema::create('services', function (Blueprint $table) {
        // ...
    });
}
```

### Verificação de Coluna

```php
if (!Schema::hasColumn('services', 'new_column')) {
    Schema::table('services', function (Blueprint $table) {
        $table->string('new_column')->nullable();
    });
}
```

**Por que:** Permite executar migrations múltiplas vezes sem erro.

## Compatibilidade Multi-Driver

O sistema suporta SQLite (testes), MySQL e PostgreSQL (produção). Use o Schema Builder do Laravel sempre que possível para garantir compatibilidade automática.

### PostgreSQL Only

Para objetos específicos do PostgreSQL (views, functions, triggers):

```php
if (DB::getDriverName() === 'pgsql') {
    DB::statement('CREATE VIEW ...');
    DB::statement('CREATE FUNCTION ...');
}
```

**Uso:** Apenas para recursos específicos do PostgreSQL que não são suportados pelo Schema Builder.

### SQLite Compatibilidade

⚠️ **Importante:** SQLite tem limitações significativas com `ALTER TABLE`:

- ❌ Não suporta `ADD CONSTRAINT` diretamente
- ❌ Não suporta `DROP CONSTRAINT` diretamente
- ✅ Suporta `CREATE TABLE` com constraints
- ✅ Suporta `DROP TABLE`

**Evitar SQL direto em migrations:**

```php
// ❌ Ruim: SQL direto não funciona no SQLite
DB::statement('
    ALTER TABLE user_changelog_views
    ADD CONSTRAINT constraint_name
    FOREIGN KEY (business_id)
    REFERENCES businesses(business_id)
');

// ❌ Ruim: DB::statement com ADD CONSTRAINT falha no SQLite
Schema::table('table', function (Blueprint $table) {
    $table->dropForeign(['column']);
});
DB::statement('ALTER TABLE table ADD CONSTRAINT ...');
```

**Usar Schema Builder com detecção de driver:**

```php
// ✅ Bom: Schema Builder com detecção de driver
$driver = DB::getDriverName();

if ($driver !== 'sqlite') {
    Schema::table('user_changelog_views', function (Blueprint $table) {
        $table->foreign('business_id')
            ->references('business_id')
            ->on('businesses')
            ->onDelete('cascade');
    });
}
// SQLite: FK já existe na migration original (CREATE TABLE)
```

### Modificando Constraints Existentes

Quando for necessário modificar constraints (foreign keys, unique, etc.):

**Padrão Recomendado:**

```php
public function up(): void
{
    $driver = DB::getDriverName();

    // Remove constraint existente
    try {
        Schema::table('table_name', function (Blueprint $table) {
            $table->dropForeign(['column']);
            // ou
            $table->dropUnique(['column']);
        });
    } catch (\Throwable $e) {
        // Ignora se não existir (para idempotência)
    }

    // Recria apenas para bancos que suportam ALTER TABLE com constraints
    if ($driver !== 'sqlite') {
        Schema::table('table_name', function (Blueprint $table) {
            $table->foreign('column')
                ->references('id')
                ->on('other_table')
                ->onDelete('cascade');
        });
    }
    // SQLite: constraints devem estar na migration original (CREATE TABLE)
}
```

**Por que SQLite é tratado diferente:**

1. SQLite não suporta `ALTER TABLE ADD CONSTRAINT`
2. Constraints devem ser criadas na migration original (`CREATE TABLE`)
3. Para testes, é aceitável ter constraints apenas em produção (MySQL/PostgreSQL)

### Detecção de Driver

Sempre use `DB::getDriverName()` para detectar o driver:

```php
$driver = DB::getDriverName();

// Valores possíveis:
// - 'sqlite'
// - 'mysql'
// - 'pgsql'
```

### Boas Práticas Multi-Driver

#### 1. Prefira Schema Builder sobre SQL Direto

✅ **Bom:**
```php
Schema::table('table', function (Blueprint $table) {
    $table->foreign('column')->references('id')->on('other');
});
```

❌ **Ruim (quando não necessário):**
```php
DB::statement('ALTER TABLE table ADD CONSTRAINT ...');
```

#### 2. Trate SQLite Especialmente para Constraints

✅ **Bom:**
```php
$driver = DB::getDriverName();

if ($driver !== 'sqlite') {
    Schema::table('table', function (Blueprint $table) {
        $table->foreign('column')->references('id')->on('other');
    });
}
```

#### 3. Use Try-Catch para Idempotência

✅ **Bom:**
```php
try {
    Schema::table('table', function (Blueprint $table) {
        $table->dropForeign(['column']);
    });
} catch (\Throwable $e) {
    // Ignora se não existir
}
```

#### 4. Documente Comportamentos Específicos

✅ **Bom:**
```php
// SQLite: constraint já existe na migration original
// MySQL/PostgreSQL: recria constraint modificada
if ($driver !== 'sqlite') {
    // ...
}
```

## Soft Deletes

### Adicionar Soft Delete

```php
Schema::table('services', function (Blueprint $table) {
    $table->softDeletes();
    $table->index(['business_id', 'deleted_at']); // Índice para sync
});
```

### Remover Soft Delete

```php
Schema::table('services', function (Blueprint $table) {
    $table->dropSoftDeletes();
});
```

## Foreign Keys

### Quando Usar

✅ **Bom:** Em produção com PostgreSQL

❌ **Ruim:** Em testes com SQLite (pode causar problemas)

### Padrão

```php
// Criar FK apenas quando não for SQLite
if (DB::getDriverName() !== 'sqlite') {
    $table->foreign('business_id')
        ->references('business_id')
        ->on('businesses')
        ->onDelete('cascade');
}
```

## Modificações de Colunas

### Adicionar Coluna

```php
Schema::table('services', function (Blueprint $table) {
    $table->string('new_column')->nullable()->after('name');
});
```

### Modificar Coluna

⚠️ **Importante:** Incluir todos os atributos anteriores:

```php
Schema::table('services', function (Blueprint $table) {
    $table->string('name', 255)->nullable()->change();
    // Incluir nullable() mesmo se já existia
});
```

### Remover Coluna

```php
Schema::table('services', function (Blueprint $table) {
    $table->dropColumn('old_column');
});
```

## Boas Práticas

### 1. Sempre Incluir business_id em Tabelas Tenant-Owned

✅ **Bom:**
```php
$table->unsignedBigInteger('business_id')->index();
```

### 2. Usar Índices Compostos para Performance

✅ **Bom:**
```php
$table->index(['business_id', 'updated_at']);
```

### 3. Verificar Existência Antes de Criar

✅ **Bom:**
```php
if (!Schema::hasTable('services')) {
    Schema::create('services', ...);
}
```

### 4. Documentar Objetos PostgreSQL-Only

✅ **Bom:**
```php
// PostgreSQL only: View para relatórios
if (DB::getDriverName() === 'pgsql') {
    DB::statement('CREATE VIEW ...');
}
```

## Referências

- **Exemplos**: 
  - `database/migrations/2025_11_23_000130_create_procedures_tables.php`
  - `database/migrations/2025_11_23_000100_create_multi_tenant_core_tables.php`
  - `database/migrations/2025_12_22_081732_fix_business_id_foreign_key_in_user_changelog_views_table.php` - Exemplo de compatibilidade multi-driver
  - `database/migrations/2025_12_22_085910_fix_unique_constraint_in_user_changelog_views_table.php` - Exemplo de modificação de constraint
