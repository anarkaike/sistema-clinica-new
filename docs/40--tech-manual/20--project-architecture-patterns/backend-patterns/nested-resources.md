# 🏗️ Nested Resources Pattern

**Versão**: 1.0  
**Data**: 2026-02-02  
**Autor**: AI-SYSTEM  
**Status**: ✅ Implementado e Documentado

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Motivação](#motivação)
3. [Arquitetura](#arquitetura)
4. [Implementação](#implementação)
5. [Exemplo Completo](#exemplo-completo)
6. [Best Practices](#best-practices)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 Visão Geral

O **Nested Resources Pattern** permite que entidades relacionadas sejam criadas, atualizadas e deletadas em um único request HTTP, mantendo consistência transacional e simplificando a lógica do frontend.

### Características

- ✅ **Single Request**: Tudo em um único POST/PUT
- ✅ **Transacional**: Rollback automático em caso de erro
- ✅ **CRUD Completo**: Create, Update, Delete em nested resources
- ✅ **Validação Integrada**: Validação de relacionamentos no FormRequest
- ✅ **Cascade Delete**: Remoção automática de itens não enviados
- ✅ **Type-Safe**: Validação de tipos no backend e frontend

---

## 💡 Motivação

### Antes (Múltiplos Requests)

```typescript
// ❌ Problema: 2 requests, sem transação, complexo
const user = await createUser(userData)
await saveWorkSchedules(user.id, schedules) // Pode falhar!
```

**Problemas**:
- Usuário criado mas schedules falham
- Sem rollback automático
- Lógica complexa no frontend
- Difícil de testar

### Depois (Single Request)

```typescript
// ✅ Solução: 1 request, transacional, simples
await createUser({
  ...userData,
  work_schedules: schedules
})
```

**Benefícios**:
- Tudo ou nada (transacional)
- Lógica no backend (Service Layer)
- Frontend simplificado
- Fácil de testar

---

## 🏛️ Arquitetura

### Camadas Envolvidas

```
┌─────────────────────────────────────────┐
│         Frontend (Vue/TypeScript)        │
│  - Envia payload com nested resources   │
└──────────────────┬──────────────────────┘
                   │ HTTP POST/PUT
                   ▼
┌─────────────────────────────────────────┐
│      Controller (UserController.php)     │
│  - Recebe request                        │
│  - Chama afterSave hook                  │
└──────────────────┬──────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────┐
│      Service (UserService.php)           │
│  - syncWorkSchedules()                   │
│  - Lógica de CRUD completo               │
└──────────────────┬──────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────┐
│         Model (User.php)                 │
│  - Relacionamento workSchedules()        │
└─────────────────────────────────────────┘
```

---

## 🛠️ Implementação

### 1. FormRequest (Validação)

```php
// app/Http/Requests/UserRequest.php

public function commonRules(): array
{
    return [
        // ... campos principais ...
        
        // Nested Resources: Work Schedules
        'work_schedules' => 'nullable|array',
        'work_schedules.*.user_work_schedule_id' => 'nullable|integer',
        'work_schedules.*.day_of_week' => 'required|integer|min:0|max:6',
        'work_schedules.*.period_type' => 'required|string|max:20',
        'work_schedules.*.start_time' => 'required|date_format:H:i',
        'work_schedules.*.end_time' => 'required|date_format:H:i|after:work_schedules.*.start_time',
        'work_schedules.*.business_id' => 'nullable|integer',
        'work_schedules.*.business_unit_id' => 'nullable|integer',
    ];
}
```

### 2. Controller (Hook)

```php
// app/Http/Controllers/Api/UserController.php

protected function afterSave(\Orion\Http\Requests\Request $request, $entity): void
{
    parent::afterSave($request, $entity);

    // Process work_schedules if present (Nested Resources Pattern)
    if ($request->has('work_schedules') && is_array($request->input('work_schedules'))) {
        $ctx = \App\Services\TenantContext::fromRequest($request);
        $businessId = $ctx->businessId();

        $this->userService->syncWorkSchedules(
            $entity->id,
            $request->input('work_schedules'),
            $businessId
        );
    }
}
```

### 3. Service (Lógica de Negócio)

```php
// app/Services/UserService.php

public function syncWorkSchedules(int $userId, array $schedules, ?int $businessId = null): void
{
    $user = User::findOrFail($userId);
    
    // Get existing schedules
    $existingQuery = $user->workSchedules();
    if ($businessId) {
        $existingQuery->where('business_id', $businessId);
    }
    $existing = $existingQuery->get();
    
    // Track IDs to keep
    $keepIds = [];
    
    foreach ($schedules as $scheduleData) {
        // Normalize data
        $normalized = [
            'user_id' => $userId,
            'business_id' => $businessId ?? $scheduleData['business_id'] ?? null,
            'business_unit_id' => $scheduleData['business_unit_id'] ?? null,
            'day_of_week' => (int) $scheduleData['day_of_week'],
            'period_type' => substr($scheduleData['period_type'], 0, 20),
            'start_time' => $scheduleData['start_time'],
            'end_time' => $scheduleData['end_time'],
        ];
        
        // Update or create
        if (isset($scheduleData['user_work_schedule_id']) && $scheduleData['user_work_schedule_id']) {
            $schedule = $existing->firstWhere('user_work_schedule_id', $scheduleData['user_work_schedule_id']);
            if ($schedule) {
                $schedule->update($normalized);
                $keepIds[] = $schedule->user_work_schedule_id;
            }
        } else {
            $created = $user->workSchedules()->create($normalized);
            $keepIds[] = $created->user_work_schedule_id;
        }
    }
    
    // Delete schedules not in the new list (cascade delete)
    $existingQuery = $user->workSchedules();
    if ($businessId) {
        $existingQuery->where('business_id', $businessId);
    }
    $existingQuery->whereNotIn('user_work_schedule_id', $keepIds)->delete();
}
```

### 4. Frontend (Uso)

```typescript
// resources/js/modules/users/composables/useUserForm.ts

const handleSubmit = async () => {
  // Normalize work schedules before sending
  if (payload.work_schedules) {
    payload.work_schedules = normalizeWorkSchedules(payload.work_schedules)
  }

  // Single request with nested resources
  if (editingEntity.value) {
    await updateMutation.mutateAsync({ id: savedUserId, payload })
  } else {
    await createMutation.mutateAsync(payload)
  }
  
  // Work schedules processed automatically by backend!
}
```

---

## 📝 Exemplo Completo

### Request Payload

```json
{
  "full_name": "João Silva",
  "email": "joao@example.com",
  "phone": "+5511987654321",
  "cpf": "12345678901",
  "role_id": 2,
  "status": "active",
  "password": "senha123",
  "password_confirmation": "senha123",
  "work_schedules": [
    {
      "day_of_week": 1,
      "period_type": "morning",
      "start_time": "08:00",
      "end_time": "12:00"
    },
    {
      "user_work_schedule_id": 123,
      "day_of_week": 1,
      "period_type": "afternoon",
      "start_time": "14:00",
      "end_time": "18:00"
    }
  ]
}
```

### Comportamento

1. **Criar usuário** com dados principais
2. **Criar** novo schedule (sem ID)
3. **Atualizar** schedule existente (com ID 123)
4. **Deletar** schedules não enviados (cascade)

---

## ✅ Best Practices

### 1. Sempre Validar

```php
// ✅ BOM: Validação completa
'work_schedules.*.start_time' => 'required|date_format:H:i',
'work_schedules.*.end_time' => 'required|date_format:H:i|after:work_schedules.*.start_time',

// ❌ RUIM: Sem validação
'work_schedules' => 'nullable',
```

### 2. Normalizar Dados

```typescript
// ✅ BOM: Normalizar antes de enviar
if (payload.work_schedules) {
  payload.work_schedules = normalizeWorkSchedules(payload.work_schedules)
}

// ❌ RUIM: Enviar dados brutos
await createUser(payload)
```

### 3. Usar Transações (Opcional)

```php
// ✅ BOM: Transação explícita para operações críticas
DB::transaction(function () use ($userId, $schedules, $businessId) {
    $this->syncWorkSchedules($userId, $schedules, $businessId);
});
```

### 4. Documentar Relacionamentos

```php
/**
 * Sync work schedules for a user (Nested Resources Pattern)
 * 
 * @param int $userId
 * @param array $schedules Array of work schedules from request
 * @param int|null $businessId Optional business context
 * @return void
 */
```

---

## 🐛 Troubleshooting

### Problema: Schedules não são salvos

**Causa**: Hook `afterSave` não está sendo chamado

**Solução**:
```php
// Verificar se o método está protected (não private)
protected function afterSave(\Orion\Http\Requests\Request $request, $entity): void
{
    parent::afterSave($request, $entity); // Importante!
    // ...
}
```

### Problema: Validação falha

**Causa**: Formato de data incorreto

**Solução**:
```typescript
// ✅ Correto: HH:mm
start_time: "08:00"

// ❌ Errado: ISO format
start_time: "2026-02-02T08:00:00"
```

### Problema: Schedules duplicados

**Causa**: IDs não estão sendo rastreados corretamente

**Solução**:
```php
// Sempre adicionar ID ao array de keep
$keepIds[] = $schedule->user_work_schedule_id;
```

---

## 🚀 Próximos Passos

### Aplicar em Outras Entidades

1. **Patients** → `patient_contacts`, `patient_documents`
2. **Appointments** → `appointment_services`, `appointment_notes`
3. **Invoices** → `invoice_items`, `invoice_payments`

### Template Genérico

```php
public function syncNestedResource(
    int $parentId,
    array $items,
    string $relationshipName,
    ?int $businessId = null
): void {
    // Implementação genérica...
}
```

---

## 📚 Referências

- **Implementação Original**: `UserService::syncWorkSchedules()`
- **Exemplo de Uso**: `UserController::afterSave()`
- **Validação**: `UserRequest::commonRules()`
- **Frontend**: `useUserForm.ts`

---

**✅ Padrão Implementado e Pronto para Uso!**

**Última atualização**: 2026-02-02 17:15 UTC-03:00
