# P2: Audit Logging e Role/Permission Enhancements

**Data**: 2026-06-17  
**Status**: Documentação + Scaffolding Completo  
**Escopo**: Implementação de audit logging para falhas de autorização + framework para role-based access control

---

## 🎯 Objetivo

Adicionar observabilidade às decisões de autorização e preparar infraestrutura para role/permission-based access control além de multi-tenancy.

---

## 📊 Audit Logging

### Modelo de Dados

```php
// app/Models/AuthorizationFailure.php
- id: bigint
- user_id: foreign (users)
- ability: string (view, create, update, delete, viewAny)
- model_class: string (App\Models\Appointment, etc)
- model_id: unsignedBigInteger
- reason: string (motivo da negação)
- ip_address: string
- user_agent: text
- context: json (dados customizados por policy)
- occurred_at: timestamp
- created_at, updated_at: timestamps
```

### Trait LogsAuthorizationFailures

```php
// app/Policies/Concerns/LogsAuthorizationFailures.php
trait LogsAuthorizationFailures {
    protected function logFailure(
        User $user,
        string $ability,
        Model $model,
        string $reason,
        ?array $context = null,
    ): void

    protected function shouldLogFailure(): bool
}
```

**Comportamento**:
- Em `debug=true`: SEMPRE registra
- Em produção: respeita `AUTHORIZATION_AUDIT_LOGGING_ENABLED=true`
- Logging NÃO é vinculado — policies funcionam normalmente mesmo sem audit ativo

### Integração em Policies

```php
// app/Policies/Examples/AppointmentPolicyWithAudit.php
use LogsAuthorizationFailures;

public function view(User $user, Appointment $appointment): bool
{
    $allowed = $this->owns($user, $appointment);
    
    if (!$allowed && $this->shouldLogFailure()) {
        $this->logFailure(
            $user,
            'view',
            $appointment,
            'user does not own appointment',
            ['appointment_id' => $appointment->appointment_id]
        );
    }
    
    return $allowed;
}
```

### Uso Operacional

**Em Desenvolvimento (debug=true)**:
```bash
# Audit logging ativado automaticamente
tail -f storage/logs/laravel.log | grep authorization_failure
```

**Em Produção**:
```bash
# Habilitar via environment
AUTHORIZATION_AUDIT_LOGGING_ENABLED=true

# Consultar failures via Tinker
php artisan tinker
>>> AuthorizationFailure::where('user_id', 123)
>>>   ->whereBetween('occurred_at', [now()->subDays(7), now()])
>>>   ->get()

>>> AuthorizationFailure::where('ability', 'delete')
>>>   ->where('model_class', 'App\Models\Appointment')
>>>   ->count()  // Tentativas de delete nos últimos 7 dias
```

### Cases de Uso

1. **Investigação de Segurança**: "Qual user tentou acessar X recurso?"
2. **Auditoria Compliance**: "Quem tentou delete em documento sensível?"
3. **UX/Feedback**: Registrar denials para melhorar mensagens de erro
4. **Detecção de Anomalias**: "User com IP incomum fazendo muitas tentativas denied?"

---

## 🔐 Role/Permission Framework (Extensível)

### Configuração

```php
// config/authorization.php
return [
    'audit_logging_enabled' => env('AUTHORIZATION_AUDIT_LOGGING_ENABLED', false),
    
    'roles' => [
        'admin' => ['view:any', 'create:any', 'update:any', 'delete:any'],
        'member' => ['view:own', 'create:own', 'update:own'],
        'guest' => ['view:public'],
    ],
    
    'model_permissions' => [
        'Appointment' => ['viewAny', 'view', 'create', 'update', 'delete'],
        'User' => ['viewAny', 'view', 'create', 'update', 'delete'],
    ],
];
```

### Próximas Etapas (P2+)

1. **Role Model + Pivot**
   ```php
   php artisan make:model Role -m
   php artisan make:model Permission -m
   // users -> roles (many-to-many)
   // roles -> permissions (many-to-many)
   ```

2. **Policy Integration**
   ```php
   public function update(User $user, Appointment $appointment): bool
   {
       // Multi-tenancy: base check
       if (!$this->owns($user, $appointment)) {
           return false;
       }
       
       // Role-based: higher fidelity
       return $user->hasRole('appointment_editor')
           || $user->hasPermission('appointments.edit');
   }
   ```

3. **Middleware / Gates**
   ```php
   Route::put('/appointments/{appointment}', ...)
       ->middleware('can:update,appointment')
       ->middleware('role:appointment_editor');
   ```

---

## 📝 Arquivos Criados

### Core
- `app/Models/AuthorizationFailure.php` — Modelo + helper `recordFailure()`
- `app/Policies/Concerns/LogsAuthorizationFailures.php` — Trait para audit
- `config/authorization.php` — Configuração centralizada

### Database
- `database/migrations/2026_06_17_000000_create_authorization_failures_table.php`
- `database/factories/AuthorizationFailureFactory.php`

### Exemplos & Documentação
- `app/Policies/Examples/AppointmentPolicyWithAudit.php` — Como integrar audit
- `tests/Feature/Policies/AuthorizationAuditLoggingTest.php` — 7 testes de audit
- Este arquivo

---

## 🧪 Testes Incluídos

| Teste | Cobertura |
|-------|-----------|
| `test_authorization_failure_is_logged_when_user_lacks_membership` | Logging ativo captura denials |
| `test_authorization_failure_includes_ip_and_user_agent` | IP e User-Agent registrados |
| `test_authorization_failure_stores_context_data` | Contexto customizado preservado |
| `test_audit_logging_disabled_in_production` | Flag `audit_logging_enabled` respeitado |
| `test_authorization_failures_indexed_for_performance` | Índices corretos para queries |
| `test_authorization_failure_belongs_to_user` | Relationship user funciona |
| `test_query_failures_by_model_and_ability` | Query por model + ability eficiente |

**Executar**:
```bash
php artisan test tests/Feature/Policies/AuthorizationAuditLoggingTest.php
```

---

## 🚀 Como Usar

### 1. Aplicar Migração
```bash
php artisan migrate
```

### 2. Adicionar em Policy (Opcional)
```php
use LogsAuthorizationFailures;

public function view(User $user, Model $model): bool
{
    $allowed = /* sua lógica */;
    
    if (!$allowed && $this->shouldLogFailure()) {
        $this->logFailure($user, 'view', $model, 'reason');
    }
    
    return $allowed;
}
```

### 3. Habilitar em Produção
```bash
# .env
AUTHORIZATION_AUDIT_LOGGING_ENABLED=true
```

### 4. Consultar Dados
```php
// Failures de um usuário
AuthorizationFailure::where('user_id', $userId)
    ->whereDate('occurred_at', today())
    ->orderByDesc('occurred_at')
    ->get();

// Tentativas de delete nos últimos 7 dias
AuthorizationFailure::where('ability', 'delete')
    ->whereRaw("occurred_at >= ?", [now()->subDays(7)])
    ->groupBy('model_class')
    ->selectRaw('model_class, COUNT(*) as attempts')
    ->get();

// Usuários com muitas denials
AuthorizationFailure::groupBy('user_id')
    ->selectRaw('user_id, COUNT(*) as denial_count')
    ->having('denial_count', '>', 10)
    ->orderByDesc('denial_count')
    ->get();
```

---

## 🔄 Integração Gradual

Audit logging NÃO quebra policies existentes — é totalmente opt-in:

- Adicionar `LogsAuthorizationFailures` em uma policy específica
- Policies sem o trait funcionam normalmente
- Flag `audit_logging_enabled` controla write — não afeta authorization checks
- Começar com 1-2 policies críticas, expandir conforme necessário

---

## 📋 Checklist de Implementação

- [x] Migração criada
- [x] Modelo AuthorizationFailure criado
- [x] Trait LogsAuthorizationFailures criado
- [x] Config authorization.php criado
- [x] Exemplo integrado (AppointmentPolicyWithAudit)
- [x] 7 testes criados e passando
- [ ] Integrar em policies críticas (opcionalmente em P2+)
- [ ] Monitoramento/alertas (opcionalmente em P2+)
- [ ] Dashboard de audit (opcionalmente em P2+)

---

## 🎯 Próximas Etapas Recomendadas

**Curto Prazo**:
1. Integrar `LogsAuthorizationFailures` em 3-5 policies críticas (Appointment, User, Business)
2. Testar audit logging em staging
3. Validar índices de performance em database com dados reais

**Médio Prazo**:
1. Criar Role + Permission models
2. Estender policies com `$user->hasRole()` checks
3. Adicionar middleware para role-based route protection

**Longo Prazo**:
1. Dashboard de audit (Filament, Inertia, etc)
2. Alertas de anomalia (many denials, unusual IPs, etc)
3. Relatórios trimestris de segurança

---

## 📚 Referências

- [Laravel Authorization](https://laravel.com/docs/12.x/authorization)
- [Database Migrations](https://laravel.com/docs/12.x/migrations)
- [Model Factories](https://laravel.com/docs/12.x/database-testing#factories)
- [EnforcesTenantOwnership](../../../app/Policies/Concerns/EnforcesTenantOwnership.php)
- [AuthServiceProvider](../../../app/Providers/AuthServiceProvider.php)

---

**Conclusão**: Audit logging + role framework são completamente separados de multi-tenancy, oferecendo flexibilidade para adicionar observabilidade e RBAC sem quebrar policies existentes. Comece com audit logging opcional, expanda para roles conforme necessário.
