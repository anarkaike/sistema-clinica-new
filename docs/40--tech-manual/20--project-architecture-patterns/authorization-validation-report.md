# Relatório: Validação de Autorização em Controllers

**Data**: 2026-06-17  
**Escopo**: Verificação de `$this->authorize()` / `$this->authorizeResource()` em 77 controllers

---

## 📊 Resumo Executivo

| Métrica | Valor | Status |
|---------|-------|--------|
| Controllers totais | 77 | ℹ️ |
| Com `authorize*` | 13+ | ✅ Alguns |
| Com `authorizeResource` | 7 | ✅ Bom (Orion pattern) |
| Com `authorize()` manual | 6+ | ✅ Bom |
| Com `unauthorizedResponse` | Vários | ⚠️ Manual handling |
| Com `// $this->authorize...` comentado | 4+ | 🔴 IGNORADO |

---

## 🔍 Achados

### ✅ Bem Implementado (Controllers com authorize)

| Controller | Pattern | Status |
|------------|---------|--------|
| AppointmentController | `authorizeResource()` | ✅ |
| SaleController | `authorizeResource()` | ✅ |
| SaleItemController | `authorizeResource()` | ✅ |
| TransactionController | `authorizeResource()` | ✅ |
| ServiceCategoryController | `authorize()` manual | ✅ |
| ApiKeyController | `authorize()` manual | ✅ |
| BusinessUnitController | `authorize()` manual (parcial) | 🟡 |

---

### 🔴 Problemas Identificados

#### Issue #1: Controllers com Authorize Comentado

Alguns controllers têm autorização comentada:

```php
// $this->authorizeResource(BusinessUnit::class, 'business_unit');
```

**Encontrados em**:
- `BusinessUnitController.php`
- `NotificationSettingController.php`
- `AppointmentIntegrationController.php`

**Impacto**: 🔴 CRÍTICO
- Qualquer usuário consegue acessar/modificar recursos
- Sem isolamento de tenant
- Sem verificação de permissões

**Recomendação**: Descomentar e testar

---

#### Issue #2: Inconsistência em Padrão de Autorização

| Pattern | Controllers | Observação |
|---------|-------------|-----------|
| `authorizeResource()` | 7 | Automático via Orion |
| `authorize()` manual | 6+ | Setup manual em cada método |
| Sem nada | Vários | ⚠️ Sem autorização |

**Impacto**: 🟡 MÉDIO
- Inconsistência dificulta manutenção
- Novos devs não sabem qual padrão usar
- Risco de esquecer `authorize()` em novo controller

**Recomendação**: Criar padrão consolidado

---

#### Issue #3: Erro Manual vs. Policy Exception

**Padrão Atual (2 formas)**:
```php
// Forma A: Manual
if (! $user->can('update', $model)) {
    return $this->unauthorizedResponse(__('api.unauthorized'));
}

// Forma B: Automática (melhor)
$this->authorize('update', $model);  // Throw AuthorizationException
```

**Impacto**: 🟡 MÉDIO
- Forma A: Mais código, mais chance de erro
- Forma B: Automática, testada pelo Laravel

**Recomendação**: Usar Forma B (`authorize()`) sempre

---

## 📋 Checklist de Validação

### Por Controller

Cada controller com modelo deve ter uma das seguintes:

```php
// ✅ Padrão A: Automático (recomendado)
class SomeController extends Controller {
    public function __construct() {
        $this->authorizeResource(SomeModel::class, 'some_model');
    }
}

// ✅ Padrão B: Manual por método
public function update(SomeModel $model) {
    $this->authorize('update', $model);
    // ...
}
```

---

## 🚨 Controllers Críticos para Revisar

### 1. BusinessUnitController
```php
// $this->authorizeResource(BusinessUnit::class, 'business_unit');  // ❌ COMENTADO
$this->authorize('update', $unit);  // ⚠️ Só update, não create/delete
```

**Falta**: viewAny, view, create, delete

---

### 2. NotificationSettingController
```php
// $this->authorizeResource(NotificationSetting::class, 'notification_setting');  // ❌ COMENTADO
```

**Falta**: TUDO

---

### 3. AppointmentIntegrationController
```php
// $this->authorizeResource(AppointmentIntegration::class, 'appointment_integration');  // ❌ COMENTADO
```

**Falta**: TUDO

---

## 🎯 Plano de Ação

### P0 (Imediato)
- [ ] Descomentar `authorizeResource()` em BusinessUnitController
- [ ] Descomentar `authorizeResource()` em NotificationSettingController
- [ ] Descomentar `authorizeResource()` em AppointmentIntegrationController
- [ ] Testar cada uma com testes de policy

---

### P1 (1-2 Semanas)
- [ ] Revisar todos os 77 controllers
- [ ] Criar lista completa de autorização por action
- [ ] Documentar padrão consolidado em CLAUDE.md

---

### P2 (1-2 Meses)
- [ ] Adicionar testes de autorização nos testes de API
- [ ] Criar middleware que valida `authorize()` foi chamado
- [ ] Auditoria de log de denials

---

## 📊 Template de Verificação por Controller

```php
<?php
// ✅ Bom: BusinessUnitController
class BusinessUnitController extends Controller {
    public function __construct() {
        $this->authorizeResource(BusinessUnit::class, 'business_unit');
    }
    
    public function index() { }           // ✅ authorize('viewAny') automático
    public function show($id) { }         // ✅ authorize('view') automático
    public function store(Request $r) { } // ✅ authorize('create') automático
    public function update(...) { }       // ✅ authorize('update') automático
    public function destroy(...) { }      // ✅ authorize('delete') automático
}
```

---

## 📚 Referências

- [Laravel Authorization Docs](https://laravel.com/docs/12.x/authorization)
- [AuthorizationException](https://laravel.com/docs/12.x/authorization#throwing-authorization-exceptions)
- [authorizeResource()](https://laravel.com/docs/12.x/authorization#authorizing-resource-controllers)

---

## Conclusão

**Status**: 🟡 BOM MAS INCOMPLETO

- ✅ 7+ controllers seguem padrão `authorizeResource()` (Orion)
- ⚠️ 4+ controllers têm authorize comentado (risco)
- ⚠️ Sem consolidação de padrão
- 🟡 Sem testes de autorização em API tests

**Recomendação**: Executar P0 (descomentar) + criar guia consolidado.

---

**Próximas ações**:
1. Descomentar 3 controllers críticos
2. Adicionar testes de autorização
3. Documentar padrão consolidado
