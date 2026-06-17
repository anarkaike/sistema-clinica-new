# Auditoria de Policies e Gates

**Data**: 2026-06-17  
**Escopo**: Análise de 48 policies + AuthServiceProvider + Trait EnforcesTenantOwnership

---

## 📊 Resumo Executivo

| Aspecto | Status | Observação |
|---------|--------|-----------|
| **Policies Implementadas** | ✅ 48 | Cobertura completa de entidades |
| **Padrão Principal** | ✅ Consolidado | `EnforcesTenantOwnership` trait |
| **Gates Customizados** | ⚠️ Nenhum | Apenas policy guessing automático |
| **Documentação** | ⚠️ Parcial | Post v27 existe, mas sem detalhe completo |
| **Testes** | ✅ Bom | `ServicePackagePolicyTest` cobre happy/sad paths |
| **Type Hints** | 🔴 Inconsistente | Alguns com tipos, outros com `Model` genérico |
| **Conformidade Laravel 12** | ✅ Sim | Estrutura alinhada com framework moderno |

---

## 🏗️ Padrão Arquitetural Atual

### 1. **AuthServiceProvider** (app/Providers/AuthServiceProvider.php)

**Implementação**:
```php
protected $policies = [
    \App\Models\AnamnesisAnswer::class => \App\Policies\AnamnesisAnswerPolicy::class,
    // ... 47 modelos mapeados explicitamente
];

public function boot(): void {
    Gate::guessPolicyNamesUsing(function (string $modelClass) {
        return 'App\\Policies\\'.class_basename($modelClass).'Policy';
    });
}
```

**Status**: ✅ CONFORME
- Listagem explícita de policies = clareza
- Fallback com `guessPolicyNamesUsing()` = proteção contra modelos não listados
- Sem gates customizados = simplicidade

**Observação**: Não há necessidade de gates, pois o projeto usa **policies por modelo** exclusivamente.

---

### 2. **Trait EnforcesTenantOwnership** (app/Policies/Concerns/EnforcesTenantOwnership.php)

**Responsabilidades**:
1. Extrair `businessId` do usuário (via request, header, fallback)
2. Extrair `businessId` do modelo
3. Verificar ownership (match de tenant)
4. Implementar métodos CRUD padrão

**Métodos**:
```php
userBusinessId(User $user): ?int          // Contexto do usuário
modelTenantId(Model $model): ?int         // Contexto do recurso
owns(User $user, Model $model): bool      // Ownership check

// CRUD padrão
viewAny(User $user): bool                 // true sempre
view(User $user, Model $model): bool      // owns()
create(User $user): bool                  // userBusinessId() !== null
update(User $user, Model $model): bool    // owns()
delete(User $user, Model $model): bool    // owns()
```

**Status**: ✅ CONFORME com ressalvas

**Problemas identificados**:

#### 🔴 Issue #1: Logging de Debug em Produção

Linhas 19-36, 48-52: Múltiplos `Log::info()` que disparam em TODA requisição com `calendar-integrations`.

```php
if ($path && str_contains($path, 'calendar-integrations')) {
    Log::info('EnforcesTenantOwnership::userBusinessId - calendar-integrations', [
        'path' => $path,
        'x_business_id_header' => $request->header('X-Business-Id'),
        'x_business_slug_header' => $request->header('X-Business-Slug'),
        'session_business_id' => $request->hasSession() ? $request->session()->get('business_id') : null,
        'user_memberships' => $user->memberships()->pluck('business_id')->all(),
    ]);
}
```

**Impacto**: 
- ❌ Performance ruim em produção (queries adicionais)
- ❌ Log poluído
- ⚠️ Vazamento de IDs de memberships em logs públicos

**Recomendação**: Usar `Log::debug()` e envolver em `if (config('app.debug'))`.

---

#### 🟡 Issue #2: Fallback de Membership com Lógica de Ordenação Confusa

Linhas 69-72:
```php
$fallbackBusinessId = $user->memberships()
    ->orderBy('created_at', 'desc')
    ->orderBy('membership_id', 'desc')  // ← Coluna errada? Deveria ser 'id'
    ->value('business_id');
```

**Problemas**:
- ❌ Modelo `Membership` não tem coluna `membership_id` (provavelmente `id`)
- ⚠️ Ordenar por duas colunas é ambíguo se múltiplas memberships têm mesmo `created_at`
- ❌ Sem contexto claro, escolher "última membership criada" pode estar errado

**Recomendação**: Clarificar intenção. Se precisa fallback, melhor ser explícito (ex: sesão armazenada, header prioritário).

---

#### 🟡 Issue #3: Carregamento Desnecessário do Modelo Fresh

Linhas 88-101:
```php
if ($model->getKey() && (! $model->exists || empty($model->getAttributes()))) {
    try {
        $freshModel = $model->fresh();
        if ($freshModel) {
            $model = $freshModel;
        }
    } catch (\Throwable $e) {
        Log::debug('EnforcesTenantOwnership::modelTenantId - Error refreshing model', [...]);
    }
}
```

**Problemas**:
- ⚠️ Query extra desnecessária se modelo já foi carregado do banco
- ❌ Swallow de exceção genérica (qualquer erro é silenciado)
- ❌ Sem verificação de `loaded()`, pode carregar modelos vários vezes por request

**Recomendação**: Usar `loaded()` ou verificar se `getDirty()` está vazio antes de fazer fresh.

---

### 3. **Policies Implementadas: Padrões Observados**

#### Padrão A: Trait-Only (40 policies)
```php
class ServicePolicy {
    use EnforcesTenantOwnership;
}
```
**Exemplos**: Appointment, Service, Sale, Patient, ServicePackage

**Status**: ✅ Limpo, reutiliza trait

---

#### Padrão B: Trait + Customização (1 policy)
```php
class DocPolicy {
    use EnforcesTenantOwnership;
    
    public function view(User $user, Doc $doc): bool {
        if (!$doc->isAccessibleBy($user->id)) return false;
        
        if ($doc->is_global || $doc->visibility_level === 'public_link') {
            return true;
        }
        // Verifica tenant + business_id
        ...
    }
}
```

**Status**: ✅ Apropriado (lógica específica de acesso via roles/permissões)

---

#### Padrão C: Métodos Diretos em Policy (2 policies)
```php
class UserPolicy {
    use EnforcesTenantOwnership;
    
    protected function getBusinessId(): ?int {
        $ctx = TenantContext::fromRequest(request());
        return $ctx->businessId() ? (int) $ctx->businessId() : null;
    }
    
    // Duplica lógica de userBusinessId()
    public function viewAny(User $user): bool {
        $businessId = $this->getBusinessId();
        return $this->userHasMembershipInBusiness($user, $businessId);
    }
}
```

**Status**: 🔴 ANTI-PADRÃO (duplicação)
- Redeclara métodos idênticos à trait
- Usa `TenantContext` diretamente (não delegado)
- Dificulta manutenção futura

---

#### Padrão D: Allow-All (5 policies)
```php
class JobPolicy {
    public function viewAny(User $user): bool { return true; }
    public function view(User $user, Job $model): bool { return true; }
    public function create(User $user): bool { return true; }
    // ...
}

class BusinessPolicy {
    public function viewAny(User $user): bool { return true; }
    // ...
}
```

**Status**: 🟡 QUESTIONÁVEL (quando apropriado?)
- Jobs: Pode ser correto (background jobs sempre acessíveis?)
- Business: ⚠️ **Crítico** — business é a raiz do multi-tenancy!

---

#### Padrão E: Special Handling (1 policy)
```php
class MarketVerticalPolicy {
    public function before(?User $user, string $ability): ?bool {
        if (in_array($ability, ['viewAny', 'view'])) {
            return true;
        }
        return null;
    }
}
```

**Status**: ✅ Apropriado (antes/filtro global, permite public viewing)

---

### 4. **Type Hints: Inconsistência**

**Problema**: Duas convenções coexistem no mesmo projeto.

**Exemplo 1** (ServicePackagePolicy):
```php
public function view(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
```

**Exemplo 2** (DocPolicy):
```php
public function view(User $user, Doc $doc): bool
```

**Status**: 🟡 CÓDIGO LIMPO MAS INCONSISTENTE
- Recomendação: Usar tipos específicos (`Doc`, `Appointment`, etc.) sempre, não `Model` genérico.
- Motivo: Type safety, IDE autocomplete, refactoring seguro.

---

## 🔐 Segurança: Achados

### ✅ Fortes
1. **Isolamento de tenant bem implementado**
   - Trait `EnforcesTenantOwnership` é o gate de facto
   - Fallback para header `X-Business-Id` é bom

2. **Multi-tenancy**
   - Scopes globais aplicados (TenantOwned)
   - Verificação de membership em policies críticas

3. **Documentação de segurança**
   - `SECURITY.md` bem estruturado
   - Post v27 sobre policies existe

### 🔴 Fracos
1. **Policies Allow-All não justificadas**
   - BusinessPolicy retorna `true` para tudo (!)
   - JobPolicy permite acesso irrestrito

2. **Sem permissões granulares**
   - Policies só checam membership, não roles/permissões
   - Qualquer membro de um business consegue fazer tudo

3. **Logging excessivo**
   - `Log::info()` em paths críticos poluem logs e expõem dados

---

## 📝 Documentação: Status

### Existente
- ✅ `docs/posts/post--027--policies-granulares-autorizacao-sem-gambiarra.md` (brief, conceitual)
- ✅ `docs/40--tech-manual/security-implementations.md` (cobre policies, mas resumido)

### Faltando
- ❌ Guia prático de "como adicionar uma nova policy"
- ❌ Exemplos de casos comuns (multi-role, permissões, admin override)
- ❌ Troubleshooting: "policy não funciona, o que verificar?"
- ❌ Diagramas de fluxo de autorização
- ❌ Testes esperados para nova policy

---

## 🧪 Testes

**Status**: ✅ BOM (parcialmente)

**Arquivo**: `tests/Feature/ServicePackagePolicyTest.php`

**Cobertura**:
- ✅ viewAny, view, create, update, delete
- ✅ Happy path (usuário com membership)
- ✅ Sad path (usuário sem membership)
- ✅ Cross-tenant isolation

**Faltando**:
- ❌ Testes para policies Allow-All
- ❌ Testes de fallback de membership
- ❌ Testes de DocPolicy (custom logic)
- ❌ Testes de MarketVerticalPolicy (before hook)
- ❌ Testes com múltiplas roles/permissões

---

## 🎯 Recomendações

### Prioritário (P0)

1. **Remover/Justificar Allow-All Policies**
   ```php
   // ANTES
   class BusinessPolicy {
       public function viewAny(User $user): bool { return true; }
   }
   
   // DEPOIS
   class BusinessPolicy {
       use EnforcesTenantOwnership;
       
       public function viewAny(User $user): bool {
           // Business é selecionada via memberships, not free access
           return $this->userBusinessId($user) !== null;
       }
   }
   ```

2. **Fixar EnforcesTenantOwnership**
   - Remover `Log::info()` → usar `Log::debug()`
   - Corrigir `->orderBy('membership_id', ...)` → `->orderBy('id', ...)`
   - Remover lógica de `fresh()` ou envolver em verificação de `loaded()`

3. **Standardizar Type Hints**
   - Sempre: `DocPolicy`, nunca `Model`
   - Regex find-replace: `\Illuminate\Database\Eloquent\Model` → tipo específico

---

### Importante (P1)

4. **Adicionar testes faltantes**
   ```bash
   php artisan make:test --phpunit Policies/DocPolicyTest
   php artisan make:test --phpunit Policies/BusinessPolicyTest
   php artisan make:test --phpunit Policies/MarketVerticalPolicyTest
   ```

5. **Documentação expandida**
   - Criar `docs/40--tech-manual/policies-implementation-guide.md`
   - Incluir: template, casos de uso, troubleshooting

6. **Remover duplicação em UserPolicy**
   - Confiar totalmente em `EnforcesTenantOwnership`
   - Remover `getBusinessId()`, `userHasMembershipInBusiness()`, etc.

---

### Nice-to-Have (P2)

7. **Adicionar role/permission checks**
   - Refatorar policies para suportar `$user->can('edit_users', $business)`
   - Usar Laravel Gates + Policies compostas

8. **Auditoria de autorização**
   - Log estruturado de denials (com razão)
   - Dashboard de "quem tentou fazer o quê e foi negado"

---

## 📌 Conclusão

**Padrão**: Consolidado ✅
- `EnforcesTenantOwnership` é a base sólida
- Cobertura de 48 políticas é abrangente

**Qualidade**: Bom, com ressalvas 🟡
- Falta consistência em type hints
- Allow-All policies precisam justificativa/refinement
- Logging excessivo e fallback ambíguo

**Documentação**: Existe mas incompleta ⚠️
- Post conceitual OK
- Guia prático faltando
- Testes cobrem ServicePackage, não outras policies

**Recomendação**: Implementar P0 primeiro (1-3 semanas), depois P1 (2-4 semanas).

---

**Próximos passos**:
1. Abrir issues para Allow-All policies
2. Fixar EnforcesTenantOwnership
3. Criar guia de implementação
4. Expandir suite de testes
