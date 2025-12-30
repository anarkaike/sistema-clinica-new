---
type: task-feature
title: Análise das Camadas das Entidades
status: done
---

## 🎯 Objetivo
Este documento detalha a análise das camadas de backend e frontend para as entidades (ex: 'User', 'Service'), identificando os arquivos existentes e os que estão faltando, com base na estrutura do projeto e no [Guia de Adição de Entidades](../../40--tech-manual/40--entities/00--getting-started.md).

## 📚 Contexto
Mapeamento necessário para garantir consistência arquitetural entre backend e frontend.

## ✅ Checklist de Ações
- [x] Mapear entidade User
- [x] Mapear entidade Services
- [ ] Mapear demais entidades pendentes


> 🔗 **Documentação Relacionada**: 
> - [Guia de Adição de Entidades](../../40--tech-manual/40--entities/00--getting-started.md)
> - [Entidade: Users](../../40--tech-manual/40--entities/entidade-users.md)
> - [Entidade: Services](../../40--tech-manual/40--entities/entidade-services.md)

---

## 📋 Lista de Entidades

| Entidade | Status |
| :--- | :--- |
| **users** | ✅ Completo |
| **services** | ✅ Completo |
| **membership** | ✅ Completo |
| **business_units** | ✅ Completo |
| **SystemNotification** | ✅ Completo |
| **ServicePackageItem** | ✅ Completo |
| **PasswordResetToken** | -- Parcial |
| **AnamnesisAnswer** | ❌ Pendente |
| **AnamnesisQuestion** | ❌ Pendente |
| **AnamnesisQuestionScope** | ❌ Pendente |
| **ApiKey** | ❌ Pendente |
| **Appointment** | ❌ Pendente |
| **AppointmentIntegration** | ❌ Pendente |
| **Business** | ❌ Pendente |
| **BusinessUnitHour** | ❌ Pendente |
| **Cache** | ❌ Pendente |
| **CacheLock** | ❌ Pendente |
| **CalendarIntegration** | ❌ Pendente |
| **FailedJob** | ❌ Pendente |
| **Job** | ❌ Pendente |
| **JobBatch** | ❌ Pendente |
| **Lookup** | ❌ Pendente |
| **MarketVertical** | ❌ Pendente |
| **MarketVerticalTranslation** | ❌ Pendente |
| **Migration** | ❌ Pendente |
| **Module** | ❌ Pendente |
| **NotificationSetting** | ❌ Pendente |
| **PatientFeedback** | ❌ Pendente |
| **Permission** | ❌ Pendente |
| **PersonalAccessToken** | ❌ Pendente |
| **Plan** | ❌ Pendente |
| **PlanModule** | ❌ Pendente |
| **PlanModuleTranslation** | ❌ Pendente |
| **PlanTranslation** | ❌ Pendente |
| **ProfessionalService** | ❌ Pendente |
| **Role** | ❌ Pendente |
| **RolePermission** | ❌ Pendente |
| **Sale** | ❌ Pendente |
| **SaleItem** | ❌ Pendente |
| **ScheduleOverride** | ❌ Pendente |
| **ServiceCategory** | ❌ Pendente |
| **ServiceCategoryTranslation** | ❌ Pendente |
| **ServicePackage** | ❌ Pendente |
| **ServiceTranslation** | ❌ Pendente |
| **Session** | ❌ Pendente |
| **Transaction** | ❌ Pendente |
| **UserPatient** | ❌ Pendente |
| **UserProfessional** | ❌ Pendente |
| **UserWorkSchedule** | ❌ Pendente |

---

## 👤 Entidade: User

### Camadas de Backend
*   ✅ **Model:** `app/Models/User.php`
*   ✅ **Request:** `app/Http/Requests/UserRequest.php` (combina Store/Update)
*   ⚠️ **Policy:** `app/Policies/UserPolicy.php` (falta implementar)
*   ✅ **Resource:** `app/Http/Resources/UserResource.php`
*   ✅ **Controller:** `app/Http/Controllers/UserController.php`
*   ✅ **Factory:** `database/factories/UserFactory.php`
*   ✅ **Seeder:** `database/seeders/UsersDemoSeeder.php`
*   ✅ **Migration:** `database/migrations/0001_01_01_000000_create_users_table.php`
*   ✅ **Repository:** `app/Repositories/UserRepository.php`
*   ✅ **Observer:** `app/Observers/UserObserver.php`

### Camadas de Frontend
A análise das camadas de frontend para a entidade 'User' revelou os seguintes arquivos:
*   ✅ `resources/js/modules/users/data/api.ts`
*   ✅ `resources/js/modules/users/data/queries.ts`
*   ✅ `resources/js/modules/users/catalog/users.store.ts`
*   ✅ `resources/js/modules/users/catalog/selectors.ts`
*   ✅ `resources/js/modules/users/domain/validation.ts`
*   ✅ `resources/js/modules/users/ui/ListUsers.vue` (Componente de UI)
*   ✅ `resources/js/Pages/Users/Index.vue` (Página principal)
*   ✅ `resources/js/Pages/Users/Create.vue` (Página de criação)
*   ✅ `resources/js/Pages/Users/Edit.vue` (Página de edição)
*   ✅ `resources/js/Pages/Users/__tests__/` (Testes das páginas)

---

## 🛠️ Entidade: Service

### Camadas de Backend
*   ✅ **Model:** `app/Models/Service.php`
*   ✅ **Request:** `app/Http/Requests/ServiceRequest.php` (combina Store/Update)
*   ✅ **Policy:** `app/Policies/ServicePolicy.php` (existe e usa EnforcesTenantOwnership)
*   ✅ **Resource:** `app/Http/Resources/ServiceResource.php`
*   ✅ **Controller:** `app/Http/Controllers/ServiceController.php`
*   ✅ **Factory:** `database/factories/ServiceFactory.php`
*   ✅ **Seeder:** `database/seeders/ServicesDemoSeeder.php`
*   ❌ **Migration:** `(Não encontrado)` (não foi encontrado um arquivo de migração específico para `services` com o padrão `_create_services_table.php`. A tabela `services` existe no banco de dados, sugerindo que a migração pode ter um nome diferente ou estar combinada.)
*   ✅ **Repository:** `app/Repositories/ServiceRepository.php`
*   ✅ **Observer:** `app/Observers/ServiceObserver.php`

### Camadas de Frontend
*   ✅ `resources/js/modules/services/data/api.ts`
*   ✅ `resources/js/modules/services/data/queries.ts`
*   ✅ `resources/js/modules/services/catalog/services.store.ts`
*   ✅ `resources/js/modules/services/catalog/selectors.ts`
*   ✅ `resources/js/modules/services/domain/validation.ts`
*   ✅ `resources/js/modules/services/ui/ListServices.vue`
*   ✅ `resources/js/Pages/Services/Index.vue` (Página principal)
*   ✅ `resources/js/Pages/Services/Create.vue` (Página de criação)
*   ✅ `resources/js/Pages/Services/Edit.vue` (Página de edição)
*   ✅ `resources/js/Pages/Services/__tests__/` (Testes das páginas)

---

## 🤝 Entidade: Membership

### Camadas de Backend
*   ✅ **Model:** `app/Models/Membership.php`
*   ✅ **Request:** `app/Http/Requests/MembershipRequest.php`
*   ✅ **Policy:** `app/Policies/MembershipPolicy.php`
*   ✅ **Resource:** `app/Http/Resources/MembershipResource.php`
*   ❌ **Controller:** `app/Http/Controllers/MembershipController.php`
*   ✅ **Factory:** `database/factories/MembershipFactory.php`
*   ❌ **Seeder:** `database/seeders/MembershipSeeder.php`
*   ❌ **Migration:** `(Não encontrado)` (não foi encontrado um arquivo de migração específico para `memberships` com o padrão `_create_memberships_table.php`)
*   ✅ **Repository:** `app/Repositories/MembershipRepository.php`
*   ❌ **Observer:** `app/Observers/MembershipObserver.php`

### Camadas de Frontend
*   ❌ Não há um módulo dedicado (`resources/js/modules/memberships`).
*   ✅ A interface `Membership` foi encontrada em `resources/js/stores/auth.ts`.
*   (Sugere que sua representação no frontend é mínima ou integrada em outros módulos.)

---

## 🏢 Entidade: BusinessUnit

### Camadas de Backend
*   **Model:** `app/Models/BusinessUnit.php` (✅ Existe)
*   **Request:** `app/Http/Requests/BusinessUnitRequest.php` (✅ Existe)
*   **Policy:** `app/Policies/BusinessUnitPolicy.php` (✅ Existe)
*   **Resource:** `app/Http/Resources/BusinessUnitResource.php` (✅ Existe)
*   **Controller:** `app/Http/Controllers/BusinessUnitController.php` (❌ Faltando)
*   **Factory:** `database/factories/BusinessUnitFactory.php` (✅ Existe)
*   **Seeder:** `database/seeders/BusinessUnitSeeder.php` (❌ Faltando)
*   **Migration:** (❌ Faltando - não foi encontrado um arquivo de migração específico para `business_units` com o padrão `_create_business_units_table.php`)
*   **Repository:** `app/Repositories/BusinessUnitRepository.php` (✅ Existe)
*   **Observer:** `app/Observers/BusinessUnitObserver.php` (❌ Faltando)

### Camadas de Frontend
*   ❌ Não há um módulo dedicado (`resources/js/modules/business_units`).
*   ✅ A interface `BusinessUnit` é definida em `resources/js/modules/auth/domain/model.ts`.
*   ✅ Utilizada em:
    *   `resources/js/stores/auth.ts`
    *   `resources/js/Pages/NewPages/Settings/SettingsPage.vue`
    *   `resources/js/Pages/BusinessUnits/Index.vue`
    *   `resources/js/Pages/NewPages/Users/UsersPage.vue`
    *   `resources/js/modules/business_units/ui/ListBusinessUnits.vue`
    *   `resources/js/modules/auth/__tests__/model.spec.ts`
    *   `resources/js/modules/auth/ui/LoginForm.vue`
    *   `resources/js/Pages/NewPages/Settings/tabs/CompanySettingsTab.vue`
*   (Sugere que a `BusinessUnit` é integrada em outros módulos e páginas, e não possui um módulo frontend independente.)

---

## 🔔 Entidade: SystemNotification

### Camadas de Backend
*   ✅ **Model:** `app/Models/SystemNotification.php`
*   ✅ **Request:** `app/Http/Requests/SystemNotificationRequest.php`
*   ✅ **Policy:** `app/Policies/SystemNotificationPolicy.php`
*   ✅ **Resource:** `app/Http/Resources/SystemNotificationResource.php`
*   ❌ **Controller:** `app/Http/Controllers/SystemNotificationController.php`
    *   *(Camada de Controle: Responsável por manipular as requisições HTTP e interagir com o serviço/repositório.)*
*   ✅ **Factory:** `database/factories/SystemNotificationFactory.php`
*   ❌ **Seeder:** `database/seeders/SystemNotificationSeeder.php`
    *   *(Utilidade de Dados: Usado para popular o banco de dados com dados de teste ou iniciais.)*
*   ❌ **Migration:**
    *   *(Estrutura do Banco de Dados: Arquivo de migração para criar ou modificar a tabela `system_notifications` no banco de dados. Não foi encontrado um arquivo de migração específico com o padrão `_create_system_notifications_table.php`.)*
*   ✅ **Repository:** `app/Repositories/SystemNotificationRepository.php`
*   ❌ **Observer:** `app/Observers/SystemNotificationObserver.php`
    *   *(Eventos do Modelo: Observa eventos do modelo `SystemNotification` para executar lógica adicional, como limpar cache ou enviar notificações.)*

### Camadas de Frontend
*   ❌ Não há um módulo dedicado (`resources/js/modules/system_notifications`).
*   ✅ A funcionalidade de notificação é tratada de forma mais genérica e integrada em componentes de UI e configurações existentes.

---

## 📦 Entidade: ServicePackageItem

### Camadas de Backend
*   ✅ **Model:** `app/Models/ServicePackageItem.php`
*   ✅ **Request:** `app/Http/Requests/ServicePackageItemRequest.php`
*   ✅ **Policy:** `app/Policies/ServicePackageItemPolicy.php`
*   ✅ **Resource:** `app/Http/Resources/ServicePackageItemResource.php`
*   ❌ **Controller:** `app/Http/Controllers/ServicePackageItemController.php`
    *   *(Camada de Controle: Responsável por manipular as requisições HTTP e interagir com o serviço/repositório.)*
*   ✅ **Factory:** `database/factories/ServicePackageItemFactory.php`
*   ✅ **Seeder:** `database/seeders/ServicePackageItemSeeder.php`
    *   *(Utilidade de Dados: Usado para popular o banco de dados com dados de teste ou iniciais.)*
*   ❌ **Migration:**
    *   *(Estrutura do Banco de Dados: Arquivo de migração para criar ou modificar a tabela `service_package_items` no banco de dados. Não foi encontrado um arquivo de migração específico com o padrão `_create_service_package_items_table.php`.)*
*   ✅ **Repository:** `app/Repositories/ServicePackageItemRepository.php` (✅ Existe)
*   ❌ **Observer:** `app/Observers/ServicePackageItemObserver.php`
    *   *(Eventos do Modelo: Observa eventos do modelo `ServicePackageItem` para executar lógica adicional, como limpar cache ou enviar notificações.)*

### Camadas de Frontend
*   ❌ Não há um módulo dedicado (`resources/js/modules/service_package_items`).
*   ✅ Referências a `ServicePackageItem` foram encontradas dentro do módulo `service_packages`:
    *   `resources/js/modules/service_packages/ui/ListServicePackages.vue`
    *   `resources/js/modules/service_packages/catalog/service_packages.store.ts`
*   (Sugere que `ServicePackageItem` é tratado como um sub-recurso de `ServicePackage` e gerenciado através da interface de `ServicePackage`.)

---

## 🔑 Entidade: PasswordResetToken

### Camadas de Backend
*   ✅ **Model:** `app/Models/PasswordResetToken.php`
*   ✅ **Request:** `app/Http/Requests/PasswordResetTokenRequest.php`
*   ✅ **Policy:** `app/Policies/PasswordResetTokenPolicy.php`
*   ✅ **Resource:** `app/Http/Resources/PasswordResetTokenResource.php`
*   ✅ **Controller:** `app/Http/Controllers/Api/PasswordResetTokenController.php` (existe e herda de ResourceController)
    *   *(Camada de Controle: Responsável por manipular as requisições HTTP e interagir com o serviço/repositório.)*
*   ✅ **Factory:** `database/factories/PasswordResetTokenFactory.php` (✅ Existe)
*   ❌ **Seeder:** `database/seeders/PasswordResetTokenSeeder.php`
    *   *(Utilidade de Dados: Usado para popular o banco de dados com dados de teste ou iniciais.)*
*   ❌ **Migration:** (❌ Faltando - **Estrutura do Banco de Dados:** Arquivo de migração para criar ou modificar a tabela `password_reset_tokens` no banco de dados. Não foi encontrado um arquivo de migração específico com o padrão `_create_password_reset_tokens_table.php`.)
*   ✅ **Repository:** `app/Repositories/PasswordResetTokenRepository.php`
*   ❌ **Observer:** `app/Observers/PasswordResetTokenObserver.php`
    *   *(Eventos do Modelo: Observa eventos do modelo `PasswordResetToken` para executar lógica adicional, como limpar cache ou enviar notificações.)*

### Camadas de Frontend
*   ❌ Não há um módulo dedicado (`resources/js/modules/password_reset_tokens`).
*   ✅ A funcionalidade está integrada ao módulo `auth` para o fluxo de redefinição de senha, com referências em:
    *   `resources/js/modules/auth/data/api.ts`
    *   `resources/js/modules/auth/ui/ForgotPasswordForm.vue`
    *   `resources/js/modules/auth/ui/RegisterNewPasswordForm.vue`



## 🛠 Plano de Implementação

- [x] Tarefa concluída (Plano migrado ou não registrado originalmente).


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

