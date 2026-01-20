# Multi-Tenancy: isolamento de dados com TenantContext

**Como garantir que dados de clientes diferentes nunca se misturem, sem explodir a infraestrutura?**

Esta é a pergunta que define o sucesso ou fracasso de qualquer aplicação SaaS. A resposta está em uma estratégia elegante: **Multi-Tenancy com isolamento por contexto**.

## O desafio que assombra aplicações SaaS

Imagine gerenciar 100 clínicas médicas. Cada uma com seus pacientes, agendamentos, prontuários. Agora imagine:

- **Cenário 1 (ingênuo)**: Um banco de dados por clínica → 100 bancos, 100 backups, 100 migrações. **Insustentável**.
- **Cenário 2 (perigoso)**: Um banco compartilhado sem isolamento → Um bug e os dados de uma clínica vazam para outra. **Catastrófico**.

**Existe um caminho melhor?** Sim. E ele se chama **TenantContext**.

## A estratégia: isolamento sem duplicação

A recomendação é clara: **um único banco, múltiplos tenants, isolamento garantido por contexto**.

### Como funciona na prática

1. **Middleware captura o tenant**
```php
class TenantRequestContext
{
    public function handle($request, Closure $next)
    {
        $businessId = $this->extractBusinessId($request);
        TenantContext::set($businessId);
        
        // Configura prefixos de cache e sessão
        config(['cache.prefix' => "tenant:{$businessId}"]);
        config(['session.cookie' => "session_{$businessId}"]);
        
        return $next($request);
    }
}
```

2. **Models preenchem automaticamente**
```php
trait TenantOwned
{
    protected static function bootTenantOwned()
    {
        static::creating(function ($model) {
            $model->business_id = TenantContext::get();
        });
        
        static::addGlobalScope('tenant', function ($query) {
            $query->where('business_id', TenantContext::get());
        });
    }
}
```

3. **Queries são automaticamente filtradas**
```php
// Você escreve:
$patients = Patient::all();

// O Eloquent executa:
SELECT * FROM patients WHERE business_id = 123;
```

**Sem esforço. Sem esquecimentos. Sem vazamentos.**

## Os benefícios que transformam o negócio

### 🔒 Segurança por design
Não é possível esquecer de filtrar por `business_id`. O framework faz isso automaticamente.

### 💰 Custo operacional reduzido
Um banco, um backup, uma migração. Escala de 10 a 10.000 tenants sem mudança de infraestrutura.

### 🚀 Performance otimizada
Cache isolado por tenant. Logs enriquecidos com contexto. Debugging trivial.

### 🧪 Testes confiáveis
```php
test('não vaza dados entre tenants', function () {
    TenantContext::set(1);
    $patient1 = Patient::factory()->create();
    
    TenantContext::set(2);
    $patient2 = Patient::factory()->create();
    
    expect(Patient::count())->toBe(1); // ✅ Isolamento garantido
});
```

## O que evitar (armadilhas comuns)

❌ **Queries raw sem filtro de tenant**
```php
// NUNCA faça isso:
DB::select('SELECT * FROM patients');
```

❌ **Cache compartilhado entre tenants**
```php
// NUNCA faça isso:
Cache::remember('patients', fn() => Patient::all());
```

✅ **Sempre use o contexto**
```php
Cache::remember("patients:{$tenantId}", fn() => Patient::all());
```

## A pergunta que importa

**Quanto custaria para sua empresa um vazamento de dados entre clientes?**

Não é apenas sobre compliance (LGPD, HIPAA). É sobre **confiança**. Um único incidente pode destruir anos de reputação.

Multi-Tenancy bem implementado não é um luxo. É uma **necessidade estratégica**.

---

**Você já enfrentou desafios com isolamento de dados?** Como sua aplicação garante que dados de clientes diferentes nunca se misturam? Compartilhe sua abordagem. 👇

#laravel #php #multitenant #saas #arquitetura #seguranca #backend #softwareengineering #cloudarchitecture #scalability #devops #techlead

---

## Prompt de imagem (Nano Banana)
Ilustração de múltiplos "containers" isolados conectados a um único banco de dados central, estilo tech moderno, cores azul e verde, sensação de segurança e organização.
