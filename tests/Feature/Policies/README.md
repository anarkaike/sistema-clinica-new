# Policy Tests

Testes de autorização para todas as policies do projeto.

## 📁 Estrutura

```
tests/Feature/Policies/
├── BusinessPolicyTest.php        # Testes para BusinessPolicy
├── DocPolicyTest.php              # Testes para DocPolicy (custom logic)
├── MarketVerticalPolicyTest.php   # Testes para MarketVerticalPolicy (public access)
└── README.md                       # Este arquivo
```

## 🧪 Padrão de Teste

Cada policy deve cobrir:

1. **Happy Path**: Usuário tem acesso
2. **Sad Path**: Usuário SEM acesso
3. **Cross-Tenant**: Usuário de outro tenant
4. **Edge Cases**: Soft delete, visibility levels, etc.

### Exemplo Mínimo

```php
public function test_user_can_view_own_resource(): void
{
    $business = Business::factory()->create();
    $user = User::factory()->create();
    Membership::factory()->create([
        'user_id' => $user->id,
        'business_id' => $business->business_id,
    ]);
    $resource = SomeModel::factory()->create([
        'business_id' => $business->business_id,
    ]);

    $this->actingAs($user);
    request()->headers->set('X-Business-Id', (string) $business->business_id);
    $this->assertTrue($user->can('view', $resource));
}
```

## 📋 Cobertura Atual

| Policy | Testes | Status |
|--------|--------|--------|
| BusinessPolicy | 10 | ✅ Novo (P0) |
| DocPolicy | 8 | ✅ Novo (P1) |
| MarketVerticalPolicy | 7 | ✅ Novo (P1) |
| ServicePackagePolicy | 8 | ✅ Existente |

**Total**: 33 testes

## 🚀 Executar

```bash
# Todos os testes de policy
php artisan test tests/Feature/Policies

# Uma policy específica
php artisan test tests/Feature/Policies/BusinessPolicyTest

# Um método específico
php artisan test tests/Feature/Policies/BusinessPolicyTest --filter=test_user_can_view
```

## 🔗 Relacionado

- Auditoria: `docs/40--tech-manual/20--project-architecture-patterns/policies-and-gates-audit.md`
- Guia prático: `docs/40--tech-manual/20--project-architecture-patterns/policies-implementation-guide.md`
- Trait: `app/Policies/Concerns/EnforcesTenantOwnership.php`

## ⚠️ Notas

- DocPolicyTest usa mocks para métodos customizados (`isAccessibleBy`, `canBeEditedBy`)
- MarketVerticalPolicyTest espera behavior atual (todos authenticated users podem criar/update/delete)
  - ⚠️ Deveria ser controlado via roles/permissions no futuro
- Todos os testes usam `RefreshesPostgresDatabase` (testing database, não production)

## 📝 Próximas Ações

- [ ] Testar policies Allow-All com roles/permissions (P2)
- [ ] Adicionar testes de performance (N+1 queries)
- [ ] Expandir com testes de auditoria (logging de denials)
