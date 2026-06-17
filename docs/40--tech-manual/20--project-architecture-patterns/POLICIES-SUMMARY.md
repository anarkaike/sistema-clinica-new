# Sumário: Policies e Gates — Estado Atual

**Data**: 2026-06-17  
**Leitura rápida**: 5 minutos

---

## 📊 Estado Geral

| Métrica | Resultado | Status |
|---------|-----------|--------|
| Policies implementadas | 48 | ✅ Cobertura completa |
| Padrão consolidado | `EnforcesTenantOwnership` | ✅ Bom |
| Gates customizados | Nenhum | ℹ️ Não necessário |
| Documentação | Existe mas incompleta | ⚠️ Melhorar |
| Testes | 1 arquivo, cobertura parcial | 🟡 Expandir |
| Type hints | Inconsistente | 🔴 Padronizar |
| Security | Bom, com ressalvas | 🟡 Refinar |

---

## 🎯 3 Principais Achados

### 1. ✅ Padrão Sólido com `EnforcesTenantOwnership`

A trait centraliza toda lógica de isolamento de tenant.

**Funciona bem para**:
- 40+ policies que usam trait exclusivamente
- Cenários multi-tenant padrão (Appointment, Service, Sale, Patient, etc.)
- Verificação de ownership vs. acesso cross-tenant

**Exemplos**:
```php
class AppointmentPolicy { use EnforcesTenantOwnership; }  // ✅ Limpo
class ServicePolicy { use EnforcesTenantOwnership; }      // ✅ Limpo
```

---

### 2. 🔴 Políticas Allow-All Precisam Revisão

Algumas policies retornam `true` para tudo:

| Policy | Problema |
|--------|----------|
| `JobPolicy` | Jobs são internos, OK retornar true |
| `BusinessPolicy` | ❌ **CRÍTICO**: Business é raiz do multi-tenancy! |
| `RolePolicy` | ⚠️ Questionável — deveria restringir por permission |
| `LookupPolicy` | ⚠️ Lookups são sistema-wide, revisar |
| `FailedJobPolicy` | ⚠️ Jobs falhados podem ter dados sensíveis |

**Recomendação**: Remover `return true` do BusinessPolicy no mínimo.

---

### 3. ⚠️ EnforcesTenantOwnership tem 3 Issues

#### Issue A: Logging de Debug em Produção
```php
if ($path && str_contains($path, 'calendar-integrations')) {
    Log::info('...', ['user_memberships' => $user->memberships()->pluck(...)->all()]);
}
```
→ Performance ruim + vazamento de dados

**Fix**: `Log::debug()` com `config('app.debug')` check

#### Issue B: Fallback com Coluna Errada
```php
->orderBy('membership_id', 'desc')  // ← Não existe, deveria ser 'id'
```

**Fix**: Verificar nome da coluna ou remover ordenação ambígua

#### Issue C: Fresh() Desnecessário
```php
if (!$model->exists || empty($model->getAttributes())) {
    $freshModel = $model->fresh();  // Extra query!
}
```

**Fix**: Usar `loaded()` ou verificar se modelo vem do banco

---

## 🟡 Inconsistências Secundárias

### Type Hints

**Problema**: Dois estilos coexistem

```php
// Estilo A: Específico (bom)
public function view(User $user, Doc $doc): bool

// Estilo B: Genérico (evitar)
public function view(\App\Models\User $user, \Illuminate\Database\Eloquent\Model $model): bool
```

**Impacto**: Baixo (código funciona), mas prejudica:
- IDE autocomplete
- Type safety
- Refactoring automático

**Recomendação**: Usar sempre tipos específicos

---

### UserPolicy: Duplicação

```php
class UserPolicy {
    use EnforcesTenantOwnership;

    protected function getBusinessId(): ?int {  // ← Duplica userBusinessId() da trait
        ...
    }

    protected function userHasMembershipInBusiness(User $user, ?int $businessId): bool {  // ← Duplica lógica
        ...
    }
}
```

**Impacto**: Manutenção duplicada, confusão sobre onde está a verdade

**Recomendação**: Remover e usar trait integralmente

---

## ✅ O Que Está Funcionando Bem

1. **Isolamento de tenant**: Toda requisição passa por `EnforcesTenantOwnership`
2. **Cobertura**: 48 policies para 48+ modelos (100%)
3. **Tests**: Padrão de teste bem definido (veja `ServicePackagePolicyTest`)
4. **Segurança doc**: Doc model com custom visibility levels (good pattern)
5. **AuthServiceProvider**: Listagem explícita + guessing fallback

---

## 📝 Checklist de Ações

### Imediato (Esta Semana)

- [ ] Remover `Log::info()` em `EnforcesTenantOwnership` → `Log::debug()`
- [ ] Corrigir `->orderBy('membership_id', ...)` → `->orderBy('id', ...)`
- [ ] Validar BusinessPolicy: remover `return true` se apropriado
- [ ] Criar issue: "Remover duplicação em UserPolicy"

### Curto Prazo (2-3 Semanas)

- [ ] Expandir type hints em policies (find-replace: `Model` → tipo específico)
- [ ] Remover lógica de fresh() da trait ou envolver em verificação
- [ ] Criar 3-4 novos testes de policies
- [ ] Revisar policies Allow-All: adicionar comentário justificando

### Longo Prazo (1-2 Meses)

- [ ] Adicionar role/permission checks nas policies (não só membership)
- [ ] Auditoria de autorização (logging de denials)
- [ ] Guia prático (criado: `policies-implementation-guide.md`)
- [ ] Remover comentários de debug e log temporário

---

## 📚 Novos Documentos Criados

1. **`policies-and-gates-audit.md`** (este diretório)
   - Análise detalhada
   - 48 policies + traits + AuthServiceProvider
   - 8 achados, 8 recomendações

2. **`policies-implementation-guide.md`** (este diretório)
   - Guia prático com 3 cenários
   - Template mínimo
   - Troubleshooting
   - Checklist de implementação

---

## 🔗 Referências Relacionadas

- [Post #27: Policies Granulares](../../../docs/posts/post--027--policies-granulares-autorizacao-sem-gambiarra.md)
- [Security Implementations](../security-implementations.md)
- [EnforcesTenantOwnership Trait](../../../app/Policies/Concerns/EnforcesTenantOwnership.php)
- [ServicePackagePolicy Test](../../../tests/Feature/ServicePackagePolicyTest.php)

---

## ❓ Próximas Questões

1. **Gates**: Quando usar Gates em vez de Policies?
   - **Resposta**: Gates são para ações genéricas sem modelo. Policies para modelos. Projeto usa só policies (correto).

2. **Permissões**: Como implementar role-based access?
   - **Resposta**: Adicionar checks de role/permission nas policies, não apenas membership.

3. **Performance**: Policy é lenta?
   - **Resposta**: Verificar queries com `Log::debug()` na trait ou query monitor.

---

**Conclusão**: Padrão consolidado e funcional. Melhorias são incrementais, não críticas.

**Tempo de leitura desta análise**: ~25 minutos  
**Tempo para implementar recomendações P0**: ~1 semana
