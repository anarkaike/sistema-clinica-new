# Migrations - Estrutura e Padrões

> 📚 **Índice da Documentação**: Veja [docs/README.md](../README.md) para navegar por toda a documentação do sistema.

> 🔗 **Documentação Relacionada**: 
> - [Multi-Tenancy](../padroes-backend/multi-tenancy.md) - Colunas business_id
> - [Guia de Adição de Entidades](../guia-adicao-entidade.md) - Para criar migrations

## Visão Geral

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

### PostgreSQL Only

Para objetos específicos do PostgreSQL:

```php
if (DB::getDriverName() === 'pgsql') {
    DB::statement('CREATE VIEW ...');
    DB::statement('CREATE FUNCTION ...');
}
```

**Uso:** Views, functions, triggers específicos do PostgreSQL.

### SQLite Compatibilidade

Evitar recursos não suportados:

```php
// ❌ Ruim: Foreign keys podem falhar em SQLite
$table->foreign('business_id')->references('business_id')->on('businesses');

// ✅ Bom: Criar FK apenas quando necessário
if (DB::getDriverName() !== 'sqlite') {
    $table->foreign('business_id')->references('business_id')->on('businesses');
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

---

**Última atualização**: 2025-01-XX
