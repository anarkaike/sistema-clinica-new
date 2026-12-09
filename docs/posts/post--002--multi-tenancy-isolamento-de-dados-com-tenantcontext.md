🔒 MULTI-TENANCY: ISOLAMENTO DE DADOS COM TENANTCONTEXT

Como garantir que dados de clientes diferentes nunca se misturem, sem explodir a infraestrutura?

A resposta está em uma estratégia elegante: **Multi-Tenancy com isolamento por contexto**.

O DESAFIO QUE ASSOMBRA APLICAÇÕES SAAS 👻

Imagine gerenciar 100 clínicas.
- **Cenário 1 (Ingênuo)**: Um banco por clínica. 100 backups, 100 migrações. **Insustentável**.
- **Cenário 2 (Perigoso)**: Um banco compartilhado. Um bug e os dados vazam. **Catastrófico**.

Existe um caminho melhor? Sim. **TenantContext**.

A ESTRATÉGIA: ISOLAMENTO SEM DUPLICAÇÃO 🛡️

A recomendação: **um único banco, múltiplos tenants, isolamento por contexto**.

1️⃣ MIDDLEWARE CAPTURA O TENANT
Intercepta a requisição, identifica o cliente e configura o ambiente (cache, filas, storage).
👉 [VER IMAGEM 1: Middleware de Contexto]

2️⃣ MODELS PREENCHEM AUTOMATICAMENTE
Traits garantem que `business_id` seja sempre preenchido e filtrado.
👉 [VER IMAGEM 2: Trait TenantOwned]

ALÉM DO BÁSICO: ONDE A MÁGICA ACONTECE 🎩

🚀 **O VIZINHO BARULHENTO**: Use filas isoladas ou rate limiting por tenant para impedir que um cliente grande trave o sistema.

📂 **ARQUIVOS PRIVADOS**: No S3, use prefixos `bucket/{tenant_id}/` e URLs assinadas. Nunca deixe arquivos públicos.

🧹 **CACHE CIRÚRGICO**: Use Cache Tags (`tags(['tenant:123'])`) para limpar o cache de apenas um cliente sem afetar os outros.

O QUE EVITAR (ARMADILHAS COMUNS) ⚠️

❌ **Queries Raw**: `DB::select` ignora o escopo global. Perigo!
❌ **Cache Global**: Sempre prefixe chaves com o Tenant ID.

A PERGUNTA QUE IMPORTA 🤔

**Quanto custaria para sua empresa um vazamento de dados entre clientes?**

Não é apenas sobre compliance. É sobre **confiança**.

👇 Como sua aplicação garante o isolamento? Compartilhe sua abordagem!

#laravel #php #multitenant #saas #arquitetura #seguranca #backend #softwareengineering #cloudarchitecture #scalability

---

---

IMAGEM 1 (TenantContext):
```php
class TenantContext
{
    private static ?int $id = null;

    public static function set(int $id): void
    {
        self::$id = $id;
    }

    public static function get(): ?int
    {
        return self::$id;
    }

    // O método novo para garantir a limpeza
    public static function clear(): void
    {
        self::$id = null;
    }
}
```
---

IMAGEM 2 (Middleware):
```php
class TenantRequestContext {
    public function handle($request, Closure $next) {
        // 1. Identifica o tenant (exemplo simplificado)
        $id = $this->extractBusinessId($request);

        if ($id) {
            TenantContext::set($id);
            
            // Configurações de ambiente
            config([
                'cache.prefix' => "tenant:{$id}",
                'queue.default' => "queue:{$id}",
                'filesystems.disks.s3.root' => "tenants/{$id}",
            ]);
        }

        return $next($request);
    }
    
    /**
     * 👇 A MÁGICA ACONTECE AQUI (Saída)
     * Este método roda DEPOIS que a resposta foi enviada ao usuário.
     */
    public function terminate(Request $request, $response)
    {
        // Zera o ID estático para que a próxima requisição (se usar Octane)
        // comece limpa e não pegue os dados do tenant anterior por engano.
        TenantContext::clear();
    }

    private function extractBusinessId($request)
    {
        // Sua lógica de extração...
        return $request->header('X-Tenant-ID'); 
    }
}
```
---

IMAGEM 3 (Trait):
```php
trait TenantOwned {
    protected static function bootTenantOwned() {
        static::creating(function ($model) {
            $model->business_id = TenantContext::get();
        });
        
        static::addGlobalScope('tenant', function ($query) {
            // Só aplica o filtro se tivermos um contexto definido.
            // Isso permite que CRONs ou Admins do SaaS vejam tudo se não setarem o contexto.
            // Exceções que devem ser cuidadosamente implementadas
            if ($id = TenantContext::get()) {
                $query->where('business_id', $id);
            }
        });
    }
}
```

---

IMAGEM 4 (Teste de Isolamento):
```php
test('garante isolamento de dados entre tenants', function () {
    TenantContext::set(1);
    Patient::factory()->create();
    
    // 1. Verifica se o Tenant 1 VÊ o dado (Obrigatório confirmar)
    expect(Patient::count())->toBe(1);
    
    // 2. Troca para Tenant 2 e verifica se ele NÃO VÊ (O seu teste atual)
    TenantContext::set(2);
    expect(Patient::count())->toBe(0); // ✅ Isolamento total
});
```
---
