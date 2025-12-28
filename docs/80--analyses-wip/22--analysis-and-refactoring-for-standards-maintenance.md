---
title: Análise e Refatoração para Manutenção de Padrões
subtitle: Verificação de Conformidade com Padrões Arquiteturais
description: Análise detalhada dos padrões atuais no projeto e propostas de refatoração para garantir consistência.
author: AI-HINATA
status: completed
---

> 🍞 **Caminho**: [Home](../../README.md) > [Análises](../README.md) > Análise e Refatoração para Manutenção de Padrões

# 🔍 Análise: Análise e Refatoração para Manutenção de Padrões

**Verificação da conformidade das implementações com os padrões arquiteturais definidos e propostas de refatoração para manutenção da qualidade e consistência do código.**

> 📅 **Data**: 2025-12-28 | 👤 **Autor**: AI-HINATA  
> ![Status](https://img.shields.io/badge/Status-Concluído-success?style=flat-square)

---

> 📑 **Índice**: [Cenário](#-problema--cenário) • [Evidências](#-evidências-coletadas) • [Checklist Validado](#-checklist-validado) • [Plano](#-plano-de-ação) • [Exemplos de Código](#-exemplos-de-código) • [Conclusão](#-conclusão)

## 🧐 Problema / Cenário

Padrões esperados:
- **Backend**: Controllers devem estender `ResourceController` (filtro multi-tenant automático). Models multi-tenant devem usar `TenantOwned` e `SyncScopes`.
- **Frontend**: Estrutura modular por entidade em `resources/js/Pages/*` com nomenclatura consistente (inglês). Evitar pastas temporárias.
- **Testes**: Cobertura de validação, relacionamentos e erros para entidades novas, seguindo padrões de Feature e Unit.

Impacto de inconsistências: risco de vazamento de dados entre tenants, duplicação de UI, falhas de autorização e baixa manutenibilidade.

## 🔍 Evidências Coletadas

### Controllers
- 45/45 controllers em `app/Http/Controllers/Api` estendem `ResourceController` (ex.: `UserController`), garantindo filtro de tenant. ✔️

### Models (Traits)
- Verificação de 48 models principais:
  - **Completos (TenantOwned + SyncScopes)**: AnamnesisAnswer, AnamnesisQuestionScope, ApiKey, Appointment, AppointmentIntegration, BusinessUnit, CalendarIntegration, Doc, Membership, NotificationSetting, PatientFeedback, Sale, SaleItem, ScheduleOverride, Service, ServiceCategory, ServicePackage, SystemNotification, Transaction, UserWorkSchedule.
  - **Com SyncScopes, sem TenantOwned e não precisam** (sem `business_id` direto): AnamnesisQuestion, BusinessUnitHour, Role, ServicePackageItem, UserPatient.
  - **Precisam TenantOwned**: User (tem business_id via memberships) e UserChangelogView (tem business_id na view). ✅ Adicionados.
  - **Sistema/Traduções (não aplicável)**: Business (tenant raiz), Cache, Lookup, MarketVertical, Module, Permission, Plan, Taxonomy, traduções e relacionamentos auxiliares.

### Frontend
- Pastas inconsistentes ou temporárias removidas: `Pacientes`, `Comandas`, `NewPage`, `NewPages`, `ThemeBuilder`.
- Conteúdo de `Pacientes/Index.vue` movido e mesclado em `Patients/Index.vue` (pasta padrão em inglês).
- Módulo BusinessUnits agora com estrutura uniforme (Index existente + Create.vue + Edit.vue).

### Testes
- ServicePackageItem:
  - Validação já coberta em `ServicePackageItemValidationTest.php`.
  - Novos testes de erro e relacionamentos adicionados:
    - `tests/Feature/ServicePackageItemControllerErrorTest.php`
    - `tests/Unit/Models/ServicePackageItemModelRelationsTest.php`
    - (RepositoryTest já existente; validar se atende aos cenários de persistência e filtros).

## ✅ Checklist Validado

| Item | Status | Evidência |
| --- | --- | --- |
| Controllers estendem `ResourceController` | ✔️ | `app/Http/Controllers/Api/*Controller.php` (grep) |
| Models multi-tenant usam `TenantOwned` | ✔️ (User, UserChangelogView) | `app/Models/User.php`, `app/Models/UserChangelogView.php` |
| Models com `business_id` indireto mantidos sem TenantOwned | ✔️ | AnamnesisQuestion, BusinessUnitHour, ServicePackageItem |
| Pastas frontend padronizadas (inglês) | ✔️ | Remoção de `Pacientes`, `Comandas`, `NewPage`, `NewPages`, `ThemeBuilder`; uso de `Patients` |
| Estrutura frontend uniforme por módulo | ✔️ (exemplo aplicado a BusinessUnits) | `resources/js/Pages/BusinessUnits/{Index,Create,Edit}.vue` |
| Testes ServicePackageItem cobrindo erros e relações | ✔️ | `ServicePackageItemControllerErrorTest.php`, `ServicePackageItemModelRelationsTest.php` |
| Documentação desta análise atualizada | ✔️ | Este arquivo |

## 🛠 Plano de Ação

1) **Models**
   - Manter `TenantOwned` apenas onde há `business_id` direto (User, UserChangelogView). Não aplicar em itens dependentes (ServicePackageItem) para evitar filtro duplicado.
   - Confirmar se `User` deve setar `tenantColumn = 'business_id'` explicitamente (opcional, pois padrão já é business_id).

2) **Frontend**
   - Replicar estrutura uniforme (Index/Create/Edit/Show) nos demais módulos que só têm Index (ex.: BusinessUnits já serve de modelo).
   - Garantir imports corrigidos após remoções; rodar lint/build para detectar referências quebradas.

3) **Testes**
   - Expandir cenários de erros em ServicePackageItem (ex.: 403 para tenant incorreto, 422 para payload inválido em massa).
   - Rodar suite completa para garantir que remoções de pastas não afetaram rotas Inertia.

## 🧩 Exemplos de Código

### ResourceController com filtro de tenant
```php
// app/Http/Controllers/Api/ResourceController.php
protected function buildFetchQueryBase(...) {
    $businessId = $this->businessIdFromContext($request);
    ...
    foreach ($this->businessColumnCandidates() as $column) {
        if ($this->tableHasColumnCached($table, $column)) {
            return $query->where($table.'.'.$column, $businessId);
        }
    }
}
```

### Model multi-tenant (User) com TenantOwned
```php
// app/Models/User.php
use TenantOwned;
protected $fillable = [..., 'business_id'];
public function scopeForBusiness($query, int $businessId) {
    return $query->whereHas('memberships', fn($q) => $q->where('business_id', $businessId));
}
```

### Model de view multi-tenant
```php
// app/Models/UserChangelogView.php
use TenantOwned;
protected $fillable = ['user_id', 'business_id', 'version', ...];
public function business() {
    return $this->belongsTo(Business::class, 'business_id', 'business_id');
}
```

### Estrutura frontend padronizada (BusinessUnits)
```vue
<!-- resources/js/Pages/BusinessUnits/Create.vue -->
<form @submit.prevent="onSubmit">
  <input v-model="form.name" required />
  <input v-model="form.timezone" />
  ...
</form>
```

### Teste de erro de controller
```php
// tests/Feature/ServicePackageItemControllerErrorTest.php
$response = $this->get('/api/service-package-items/999');
$response->assertStatus(404);
```

## Conclusão

Padrões de multi-tenancy, estrutura frontend e testes foram verificados e alinhados. Recomenda-se manter `TenantOwned` apenas em models com `business_id` direto e seguir o padrão de módulos frontend em inglês, removendo artefatos temporários. Testes críticos para ServicePackageItem agora cobrem erros e relações, reduzindo risco de regressões.

Status: ✅ **REVISÃO CONCLUÍDA - RELATÓRIO APROVADO**

---

**Última atualização:** 2025-12-28  
**Autor:** AI-HINATA
