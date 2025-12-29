---
type: task-feature
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tarefas](../README.md) > [Em Desenvolvimento](./README.md) > Análise de Cobertura de Testes

 # 📊 Análise de Cobertura de Testes - Fluxo de Usuários

 **Relatório detalhado sobre a cobertura de testes atual e lacunas identificadas no fluxo de usuários.**

 > 📅 **Data da Análise**: 12/11/2025 | 👤 **Responsável**: QA
 > 🕹️ **Assigned**: AI-NARUTO
>> ![Status](https://img.shields.io/badge/Status-Concluído-success?style=flat-square)
>> ![Tipo](https://img.shields.io/badge/Tipo-Auditoria-blue?style=flat-square)

## 📑 Conteúdo

### 🎯 Objetivo
Identificar lacunas na cobertura de testes do fluxo completo de usuários, garantindo a robustez do sistema.

## 🧭 Meu plano imediato

1. Revisar o alerta crítico do `UserRegistrationController` para confirmar os campos e dependências impactadas.
2. Mapear os testes prioritários de CRUD (CREATE, UPDATE, DELETE) e deixar checklist claro.
3. Validar se há testes E2E já existentes que podem ser refeitos antes de criar novos specs.

## 📌 Status atual

- **Status**: Concluído (correção aplicada, testes de registro e cobertura documentados).
- **Próximo passo**: monitorar logs e retomadas de E2E para confirmar regressões não aparecem.

> 🔗 **Documentação Relacionada**:
> - [Entidade: Users](../../40--tech-manual/40--entities/entidade-users.md)
> - [Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)

---

## 📊 Resumo Executivo

### Cobertura Atual
*   ✅ **Testes Unitários**: 1 arquivo (`UserRepositoryTest`) - Cobertura básica
*   ✅ **Testes Feature**: 6 arquivos - Cobertura parcial
*   ✅ **Testes E2E**: 2 arquivos - Cobertura básica de login/registro

### Lacunas Identificadas
*   ❌ **CRUD Completo**: Falta testes para CREATE, UPDATE, DELETE de usuários
*   ❌ **Registro de Usuários**: Sem testes para UserRegistrationController
*   ❌ **Políticas de Autorização**: Cobertura limitada de UserPolicy
*   ❌ **Edge Cases**: Muitos cenários não cobertos
*   ❌ **Integração com Memberships**: Testes limitados

---

## 🔍 Análise Detalhada por Componente

### 1. **UserController (API CRUD)**

#### ✅ Testes Existentes
*   `UsersListTest.php` - Listagem e filtros básicos
*   `UsersAuthorizationTest.php` - Autenticação e escopo de tenant
*   `UsersSyncTest.php` - Sincronização delta
*   `UsersSyncEdgeTest.php` - Edge cases de sincronização
*   `UsersResourceHiddenTest.php` - Ocultação de campos sensíveis

#### ❌ Lacunas Identificadas

**CREATE (POST /api/v1/users)**
- [ ] Criar usuário com dados válidos
- [ ] Criar usuário com email duplicado (deve falhar)
- [ ] Criar usuário com CPF duplicado (deve falhar)
- [ ] Criar usuário com validações de campos obrigatórios
- [ ] Criar usuário e verificar criação de membership associada
- [ ] Criar usuário sem business_id (deve falhar)
- [ ] Criar usuário com role específica
- [ ] Criar usuário com business_unit_id

**UPDATE (PUT/PATCH /api/v1/users/{id})**
- [ ] Atualizar nome do usuário
- [ ] Atualizar email (deve validar unicidade)
- [ ] Atualizar senha (deve fazer hash)
- [ ] Atualizar CPF (deve validar unicidade)
- [ ] Atualizar campos opcionais (phone, birth_date, etc)
- [ ] Atualizar usuário de outro business (deve falhar)
- [ ] Atualizar usuário sem permissão (deve falhar)
- [ ] Atualizar usuário inexistente (deve retornar 404)

**DELETE (DELETE /api/v1/users/{id})**
- [ ] Deletar usuário (soft delete)
- [ ] Deletar usuário de outro business (deve falhar)
- [ ] Deletar usuário sem permissão (deve falhar)
- [ ] Deletar usuário inexistente (deve retornar 404)
- [ ] Verificar que soft delete não remove memberships
- [ ] Verificar que soft delete não remove relacionamentos

**SHOW (GET /api/v1/users/{id})**
- [ ] Buscar usuário específico
- [ ] Buscar usuário de outro business (deve falhar)
- [ ] Buscar usuário inexistente (deve retornar 404)
- [ ] Verificar eager loading de memberships
- [ ] Verificar eager loading de role e businessUnit

**SEARCH & FILTERS**
- [ ] Busca por nome (parcial)
- [ ] Busca por email (parcial)
- [ ] Busca por phone (parcial)
- [ ] Busca por full_name (parcial)
- [ ] Filtro por business_id
- [ ] Filtro por role (via membership)
- [ ] Filtro por business_unit_id
- [ ] Filtro por is_active
- [ ] Filtro combinado (search + filters)
- [ ] Paginação com diferentes per_page
- [ ] Ordenação (name, email, created_at)

**ADMIN-SAAS FILTERING**
- [ ] Usuário admin-saas vê outros admin-saas
- [ ] Usuário não admin-saas não vê admin-saas
- [ ] Filtro funciona corretamente com múltiplos businesses

---

### 2. **AuthController**

#### ✅ Testes Existentes
*   `AuthControllerTest.php` - Token e logout básicos
*   `AuthSessionTest.php` - Endpoint de sessão

#### ❌ Lacunas Identificadas

**TOKEN (POST /api/v1/auth/token)**
- [ ] Login com email e senha válidos
- [ ] Login com email inválido (deve falhar)
- [ ] Login com senha inválida (deve falhar)
- [ ] Login com usuário inativo (deve falhar?)
- [ ] Login retorna token válido
- [ ] Login retorna dados do usuário
- [ ] Login retorna dados do business (via membership)
- [ ] Login retorna dados do business_unit (via membership)
- [ ] Login retorna dados do role (via membership)
- [ ] Login com X-Business-Id header (seleciona membership específica)
- [ ] Login sem X-Business-Id (usa primeira membership)
- [ ] Login com usuário sem membership (deve falhar?)
- [ ] Login com múltiplas memberships (retorna a mais recente)
- [ ] Token expira após 8 horas
- [ ] Validação de campos obrigatórios

**LOGOUT (POST /api/v1/auth/logout)**
- [ ] Logout revoga token atual
- [ ] Logout sem token (deve retornar sucesso?)
- [ ] Logout com token inválido (deve retornar sucesso?)
- [ ] Logout não afeta outros tokens do usuário
- [ ] Logout múltiplo (revoga todos os tokens?)

**SESSION (GET /api/v1/auth/session)**
- [ ] Retorna contexto do usuário autenticado
- [ ] Retorna dados do business atual
- [ ] Retorna dados do business_unit atual
- [ ] Retorna dados do role atual
- [ ] Retorna dados da membership atual
- [ ] Session sem autenticação (deve retornar 401)
- [ ] Session com X-Business-Id header (seleciona membership específica)
- [ ] Session sem X-Business-Id (usa primeira membership)
- [ ] Session com usuário sem membership (retorna null?)

---

### 3. **UserRegistrationController**

#### ❌ Testes Completamente Ausentes

**STORE (POST /api/v1/auth/register-user)**
- [ ] Registrar usuário com dados válidos
- [ ] Registrar usuário com business_id
- [ ] Registrar usuário com business_slug
- [ ] Registrar usuário com X-Business-Id header
- [ ] Registrar usuário sem business (deve falhar)
- [ ] Registrar usuário com email duplicado (deve falhar)
- [ ] Registrar usuário com senha fraca (deve falhar)
- [ ] Registrar usuário com senha não confirmada (deve falhar)
- [ ] Registrar usuário e verificar criação de membership
- [ ] Registrar usuário e verificar criação de role default
- [ ] Registrar usuário retorna token de autenticação
- [ ] Registrar usuário retorna dados do business
- [ ] Validação de campos obrigatórios (name, email, password)
- [ ] Validação de formato de email
- [ ] Validação de business_id inexistente (deve falhar)
- [ ] Validação de business_slug inexistente (deve falhar)

> [!CRITICAL]
> **PROBLEMA IDENTIFICADO**: 
> O `UserRegistrationController` está tentando criar usuário com `business_id` diretamente na linha 49, mas a tabela `users` **NÃO possui** essa coluna! Isso é um bug crítico que precisa ser corrigido antes dos testes.

---

### 4. **PasswordResetController**

#### ✅ Testes Existentes
*   `PasswordResetTest.php` - Cobertura básica dos 4 endpoints

#### ❌ Lacunas Identificadas

**REQUEST (POST /api/v1/auth/forgot-password)**
- [ ] Request com email válido envia notificação
- [ ] Request com email inexistente (retorna sucesso mas não envia)
- [ ] Request com throttling (não envia se muito recente)
- [ ] Request cria token no banco
- [ ] Request atualiza token existente
- [ ] Request retorna mensagem de sucesso
- [ ] Validação de formato de email

**VERIFY (GET /api/v1/auth/forgot-password/verify)**
- [ ] Verify com token válido retorna sucesso
- [ ] Verify com token inválido (deve falhar)
- [ ] Verify com token expirado (deve falhar)
- [ ] Verify com email inexistente (deve falhar)
- [ ] Verify retorna dados do usuário
- [ ] Verify retorna dados do business (via membership)

**RESET (POST /api/v1/auth/forgot-password/reset)**
- [ ] Reset com token válido atualiza senha
- [ ] Reset com token inválido (deve falhar)
- [ ] Reset com token expirado (deve falhar)
- [ ] Reset com senha fraca (deve falhar)
- [ ] Reset com senha não confirmada (deve falhar)
- [ ] Reset deleta token após sucesso
- [ ] Reset retorna novo token de autenticação
- [ ] Reset retorna dados do business
- [ ] Reset permite login com nova senha
- [ ] Reset não permite login com senha antiga

**CANCEL (POST /api/v1/auth/forgot-password/cancel)**
- [ ] Cancel deleta token válido
- [ ] Cancel com token inválido (retorna sucesso mas não deleta)
- [ ] Cancel não afeta outros tokens
- [ ] Cancel após cancel não permite reset

---

### 5. **UserPolicy (Autorização)**

#### ✅ Testes Existentes
*   `UsersAuthorizationTest.php` - Teste básico de view

#### ❌ Lacunas Identificadas

**VIEW**
- [ ] Usuário pode ver usuário do mesmo business
- [ ] Usuário não pode ver usuário de outro business
- [ ] Usuário sem membership não pode ver ninguém
- [ ] Usuário sem business_id no contexto não pode ver
- [ ] Verificação de membership ativa (não deletada)

**CREATE** (não implementado na policy)
- [ ] Verificar se policy de create existe
- [ ] Se não existe, adicionar testes de autorização no controller

**UPDATE** (não implementado na policy)
- [ ] Verificar se policy de update existe
- [ ] Se não existe, adicionar testes de autorização no controller

**DELETE** (não implementado na policy)
- [ ] Verificar se policy de delete existe
- [ ] Se não existe, adicionar testes de autorização no controller

---

### 6. **UserRepository**

#### ✅ Testes Existentes
*   `UserRepositoryTest.php` - CRUD básico

#### ❌ Lacunas Identificadas

**SCOPES E FILTROS**
- [ ] `forBusiness()` filtra corretamente via memberships
- [ ] `search()` busca em name, email, phone, full_name
- [ ] `changedSince()` filtra por updated_at
- [ ] `excludeIds()` exclui IDs específicos
- [ ] `onlyDeleted()` retorna apenas deletados
- [ ] Combinação de scopes funciona corretamente
- [ ] `findByEmail()` retorna usuário correto
- [ ] `findByEmail()` retorna null se não existe

**PAGINAÇÃO**
- [ ] `paginate()` retorna LengthAwarePaginator
- [ ] `paginate()` com perPage customizado
- [ ] `get()` retorna Collection
- [ ] Reset de query após paginate/get

---

### 7. **User Model**

#### ❌ Testes Completamente Ausentes

**RELACIONAMENTOS**
- [ ] `memberships()` retorna relacionamento correto
- [ ] `userPatients()` retorna relacionamento correto
- [ ] `userProfessionals()` retorna relacionamento correto
- [ ] `userWorkSchedules()` retorna relacionamento correto
- [ ] Eager loading de relacionamentos

**SCOPES**
- [ ] `scopeForBusiness()` funciona corretamente
- [ ] `scopeSearch()` funciona corretamente

**MÉTODOS**
- [ ] `membershipForBusiness()` retorna membership correta
- [ ] `membershipForBusiness()` retorna null se não existe
- [ ] `roleInBusiness()` retorna role correta
- [ ] `roleInBusiness()` retorna null se não existe

**MUTATORS**
- [ ] `setPasswordAttribute()` faz hash de senha
- [ ] `setPasswordAttribute()` não faz hash se já é hash
- [ ] `setPasswordAttribute()` não faz hash se vazio

**HIDDEN FIELDS**
- [ ] `password` não aparece em toArray()
- [ ] `remember_token` não aparece em toArray()

---

### 8. **Controllers Relacionados**

#### ✅ Testes Existentes
*   `UserPatientControllerTest.php` - CRUD completo
*   `UserProfessionalControllerTest.php` - CRUD completo
*   `UserWorkScheduleControllerTest.php` - CRUD completo

#### ❌ Lacunas Identificadas
- [ ] Testes de integração entre User e UserPatient
- [ ] Testes de integração entre User e UserProfessional
- [ ] Testes de integração entre User e UserWorkSchedule
- [ ] Testes de deleção em cascata (se aplicável)

---

### 9. **Testes E2E (Playwright)**

#### ✅ Testes Existentes
*   `login-register.spec.ts` - Login e registro básico
*   `register-login-flow.spec.ts` - Fluxo completo

#### ❌ Lacunas Identificadas

**FLUXO DE USUÁRIOS**
- [ ] E2E: Criar usuário via interface
- [ ] E2E: Editar usuário via interface
- [ ] E2E: Deletar usuário via interface
- [ ] E2E: Buscar usuário
- [ ] E2E: Filtrar usuários por business
- [ ] E2E: Filtrar usuários por role
- [ ] E2E: Paginação de usuários
- [ ] E2E: Validações de formulário

**FLUXO DE AUTENTICAÇÃO**
- [ ] E2E: Login com credenciais válidas
- [ ] E2E: Login com credenciais inválidas
- [ ] E2E: Logout
- [ ] E2E: Sessão expirada
- [ ] E2E: Refresh de token

**FLUXO DE RESET DE SENHA**
- [ ] E2E: Solicitar reset de senha
- [ ] E2E: Verificar token de reset
- [ ] E2E: Resetar senha
- [ ] E2E: Cancelar reset de senha
- [ ] E2E: Login com nova senha

---

## 🎯 Priorização de Testes

### 🔴 **CRÍTICO (Alta Prioridade)**
1.  **UserRegistrationController** - Bug crítico identificado (business_id direto)
2.  **UserController CREATE** - Operação fundamental sem testes
3.  **UserController UPDATE** - Operação fundamental sem testes
4.  **UserController DELETE** - Operação fundamental sem testes
5.  **UserPolicy completo** - Segurança depende disso

### 🟡 **IMPORTANTE (Média Prioridade)**
6.  **AuthController edge cases** - Melhorar cobertura
7.  **PasswordResetController edge cases** - Melhorar cobertura
8.  **UserRepository scopes** - Funcionalidades importantes
9.  **User Model métodos** - Lógica de negócio
10. **Testes E2E CRUD** - Experiência do usuário

### 🟢 **REVISÃO (Baixa Prioridade)**
11. **Testes de integração** - Entre User e relacionamentos
12. **Testes de performance** - Para grandes volumes
13. **Testes de concorrência** - Para operações simultâneas

---

## 📋 Plano de Ação Recomendado

### Fase 1: Correção de Bugs Críticos
1.  ✅ Corrigir `UserRegistrationController` (remover business_id direto)
2.  ✅ Adicionar criação de membership após registro
3.  ✅ Testar correção

## 🧭 Plano de Fix de `UserRegistrationController`

1. **Entender o contexto do bug**: o controller estava escrevendo `business_id` direto no modelo `User`, mas a tabela não possui essa coluna. A solução passa por validar o `business_id` apenas para identificar o `Business` e persistir o relacionamento via `Membership`.
2. **Implementação**:
   - Persistir apenas campos permitidos no `User` (`name`, `email`, `password`), confirmando que os demais dados são utilizados apenas para determinar `Business`, `Role` e `BusinessUnit`.
   - Garantir que `$membershipData` seja criado/atualizado com `business_id`, `role_id`, `status` ativo e `business_unit_id` quando presente.
   - Adicionar guard clauses para evitar permissão de `business_id` inexistente ou de outro tenant (usar `business->business_id` e `X-Business-Id` com autorização).
3. **Testes necessários**:
   - `tests/Feature/Auth/UserRegistrationTest.php`: cobrir cenários de sucesso, duplicidade de email, multi-tenant (tenant header), validação de membership e resposta 400 quando empresa ausente.
   - `tests/Feature/Api/UserControllerCreateTest.php` ou novo spec: garantir que após autenticação o usuário criado possui membership atrelada e `business_id` não está preenchido no model.
   - `tests/playwright/users/users-crud.spec.ts`: verificar fluxo de registro (token) não assume `business_id` em payload.
4. **Validação final**: rodar testes mencionados, confirmar update da store e regressões via `phpunit --filter UserRegistration` e `npm run test -- users`. Documentar os resultados no mesmo ticket e atualizar a checklist na documentação.

### Fase 2: Testes CRUD Básicos
1.  ✅ Criar `UserControllerCreateTest.php`
2.  ✅ Criar `UserControllerUpdateTest.php`
3.  ✅ Criar `UserControllerDeleteTest.php`
4.  ✅ Criar `UserControllerShowTest.php`

### Fase 3: Testes de Autorização
1.  ✅ Expandir `UserPolicy` com métodos create, update, delete
2.  ✅ Criar `UserPolicyTest.php` completo
3.  ✅ Adicionar testes de autorização nos controllers

### Fase 4: Testes de Edge Cases
1.  ✅ Expandir testes de AuthController
2.  ✅ Expandir testes de PasswordResetController
3.  ✅ Adicionar testes de UserRepository scopes
4.  ✅ Adicionar testes de User Model

### Fase 5: Testes E2E
1.  ✅ Criar testes E2E de CRUD de usuários
2.  ✅ Criar testes E2E de reset de senha
3.  ✅ Melhorar cobertura de fluxos de autenticação

---

## 📊 Métricas de Cobertura

### Cobertura Atual (Estimada)
*   **Controllers**: ~40%
*   **Repositories**: ~60%
*   **Models**: ~10%
*   **Policies**: ~20%
*   **E2E**: ~30%

### Cobertura Alvo
*   **Controllers**: 90%+
*   **Repositories**: 90%+
*   **Models**: 80%+
*   **Policies**: 100%
*   **E2E**: 70%+

---

## 🔗 Referências

*   [Documentação de Usuários](../../40--tech-manual/40--entities/entidade-users.md)
*   [Padrões de Database - Memberships](../../40--tech-manual/20--project-architecture-patterns/database-patterns/memberships.md)
*   [Padrões de Testes](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/README.md)
*   [Guia de Adição de Entidades](../../40--tech-manual/40--entities/00--getting-started.md)

---

## 📝 Notas Finais

1.  **Bug Crítico**: `UserRegistrationController` precisa ser corrigido antes de adicionar testes
2.  **Multi-tenancy**: Todos os testes devem considerar o contexto de business via memberships
3.  **Segurança**: Políticas de autorização são críticas e precisam de cobertura completa
4.  **Integração**: Testes de integração entre User e relacionamentos são importantes
5.  **E2E**: Testes end-to-end garantem que o fluxo completo funciona do ponto de vista do usuário
