---
title: Factories e Seeders
subtitle: Dados de Teste e População Inicial
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Padrões de Banco de Dados](README.md)

# 🌱 Factories e Seeders - Dados de Teste

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## Visão Geral

O sistema usa **Factories** para criar modelos em testes e **Seeders** para popular o banco com dados iniciais ou de demonstração.

## Factories

### Estrutura Básica

```php
<?php

namespace Database\Factories;

use App\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;

class ServiceFactory extends Factory
{
    protected $model = Service::class;
    
    public function definition(): array
    {
        return [
            'business_id' => \App\Models\Business::factory(),
            'name' => $this->faker->words(3, true),
            'description' => $this->faker->paragraph(),
            'duration_minutes' => $this->faker->numberBetween(30, 120),
            'price' => $this->faker->randomFloat(2, 50, 500),
            'is_active' => true,
        ];
    }
}
```

### Estados Customizados

```php
public function inactive(): static
{
    return $this->state(fn (array $attributes) => [
        'is_active' => false,
    ]);
}

public function promotional(): static
{
    return $this->state(fn (array $attributes) => [
        'price_promotional' => $this->faker->randomFloat(2, 10, 100),
    ]);
}
```

**Uso:**
```php
Service::factory()->inactive()->create();
Service::factory()->promotional()->create();
```

### Relacionamentos

```php
// Factory cria relacionamento automaticamente
'business_id' => \App\Models\Business::factory(),

// Ou usar existente
'business_id' => Business::first()->business_id,
```

### Convenções

1. **Sempre incluir `business_id`** coerente
2. **Usar Faker** para dados realistas
3. **Definir valores padrão** sensatos
4. **Criar estados** para variações comuns

## Seeders

### Estrutura Básica

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        Service::factory()->count(10)->create([
            'business_id' => 1, // Business específico
        ]);
    }
}
```

### Seeders com Relacionamentos

```php
public function run(): void
{
    $business = Business::first();
    $category = ServiceCategory::first();
    
    Service::factory()->count(5)->create([
        'business_id' => $business->business_id,
        'service_categorie_id' => $category->service_categorie_id,
    ]);
}
```

### Seeders de Dados Reais

```php
public function run(): void
{
    Service::create([
        'business_id' => 1,
        'name' => 'Consulta Inicial',
        'description' => 'Primeira consulta com avaliação completa',
        'duration_minutes' => 60,
        'price' => 150.00,
        'is_active' => true,
    ]);
}
```

## Boas Práticas

### 1. Sempre Atribuir business_id Coerente

✅ **Bom:**
```php
'business_id' => Business::factory(),
```

❌ **Ruim:**
```php
'business_id' => 999, // Pode não existir
```

### 2. Usar Factories em Testes

✅ **Bom:**
```php
$service = Service::factory()->create();
```

❌ **Ruim:**
```php
$service = new Service();
$service->name = 'Test';
$service->save(); // Verboso
```

### 3. Criar Estados para Variações Comuns

✅ **Bom:**
```php
Service::factory()->inactive()->create();
```

## Referências

- **Exemplos**: 
  - `database/factories/ServiceFactory.php`
  - `database/factories/UserFactory.php`
