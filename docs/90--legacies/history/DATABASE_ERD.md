---
title: Diagrama de Relacionamento de Entidades (ERD)
subtitle: ERD Legado
description: Diagrama de relacionamento de entidades do sistema legado.
last_updated: 2025-10-02
author: Sistema Clínica Team
status: deprecated
---
> 🏠 [Docs](../../README.md) > [Legacies](../README.md) > [History](../README.md) > ERD

> [!TIP]
> **Índice da Documentação**: Veja [docs/README.md](../../README.md) para navegar por toda a documentação do sistema.

> [!WARNING]
> **Documentação Histórica**: Este documento refere-se ao sistema legado e é mantido apenas para referência histórica.



**Sistema:** Zenith Clinic Insight  
**Versão:** v15.0  
**Data:** 2025-10-02

## 📊 Visão Geral da Arquitetura

```
┌─────────────────────────────────────────────────────────────────┐
│                    ARQUITETURA MULTI-TENANT                      │
│                                                                   │
│  market_verticals (Verticais de Mercado)                        │
│         │                                                         │
│         ├── businesses (Empresas/Clínicas)                      │
│         │      │                                                  │
│         │      ├── business_units (Unidades/Filiais)            │
│         │      │      │                                          │
│         │      │      ├── business_unit_hours (Horários)        │
│         │      │      ├── services (Procedimentos)                   │
│         │      │      ├── service_packages (Pacotes)            │
│         │      │      ├── appointments (Agendamentos)           │
│         │      │      └── sales (Vendas)                        │
│         │      │                                                  │
│         │      └── memberships (Usuários da Empresa)            │
│         │             │                                          │
│         │             └── users (Usuários)                       │
│         │                    │                                   │
│         │                    ├── user_patients (Pacientes)      │
│         │                    └── user_professionals (Profis)    │
│         │                                                         │
│         └── service_categories (Categorias Globais)             │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔗 Relacionamentos Principais

### 1. Hierarquia Multi-Tenant

```mermaid
graph TD
    MV[market_verticals] -->|1:N| B[businesses]
    B -->|1:N| BU[business_units]
    B -->|1:N| M[memberships]
    M -->|N:1| U[users]
    B -->|1:1| P[plans]
    P -->|N:M| MOD[modules]
```

**Descrição:**
- 1 vertical de mercado → N empresas
- 1 empresa → N unidades de negócio
- 1 empresa → N memberships (usuários vinculados)
- 1 usuário → N memberships (pode estar em várias empresas)
- 1 empresa → 1 plano
- 1 plano → N módulos (features)

---

### 2. Módulo de Usuários

```mermaid
graph LR
    U[users] -->|1:1| UP[user_patients]
    U -->|1:1| UPR[user_professionals]
    U -->|1:N| M[memberships]
    M -->|N:1| R[roles]
    R -->|N:M| PE[permissions]
    U -.->|auth_user_id| AU[auth.users]
```

**Descrição:**
- 1 usuário pode ser paciente OU profissional (ou ambos)
- 1 usuário → N memberships (em diferentes empresas)
- 1 membership → 1 role (perfil de acesso)
- 1 role → N permissions
- users.auth_user_id → auth.users.id (Supabase Auth)

---

### 3. Módulo de Procedimentos

```mermaid
graph TD
    MV[market_verticals] -->|1:N| SC[service_categories]
    B[businesses] -->|1:N| SC
    BU[business_units] -->|1:N| SC
    SC -->|1:N| S[services]
    S -->|N:M| SPI[service_package_items]
    SP[service_packages] -->|1:N| SPI
    S -->|N:M| PS[professional_services]
    UPR[user_professionals] -->|1:N| PS
```

**Descrição:**
- Categorias podem ser globais (market_vertical), por empresa ou por unidade
- 1 procedimento → N itens de pacote
- 1 pacote → N itens (procedimentos)
- 1 profissional → N procedimentos que pode realizar

---

### 4. Módulo de Agendamento (Core)

```mermaid
graph TD
    A[appointments] -->|N:1| UP[user_patients]
    A -->|N:1| UPR[user_professionals]
    A -->|N:1| S[services]
    A -->|N:1| BU[business_units]
    A -->|N:1| SI[sale_items]
    
    UPR -->|1:N| PSC[professional_schedules]
    UPR -->|1:N| SO[schedule_overrides]
    
    A -->|1:N| AI[appointment_integrations]
    AI -->|N:1| CI[calendar_integrations]
```

**Descrição:**
- 1 appointment conecta: paciente + profissional + procedimento + unidade
- Pode estar vinculado a um item de venda (pré-pago)
- Profissionais têm agendas regulares e exceções
- Appointments podem sincronizar com calendários externos

---

### 5. Módulo Financeiro

```mermaid
graph TD
    UP[user_patients] -->|1:N| SA[sales]
    SA -->|1:N| SI[sale_items]
    SI -->|N:1| S[services]
    SA -->|1:N| T[transactions]
    SI -.->|1:N| A[appointments]
```

**Descrição:**
- 1 paciente → N vendas
- 1 venda → N itens de venda
- 1 item de venda → 1 procedimento
- 1 venda → N transações (pagamentos parcelados)
- 1 item de venda pode gerar N appointments (pacotes)

---

### 6. Módulo de Anamnese

```mermaid
graph TD
    MV[market_verticals] -->|1:N| AQ[anamnesis_questions]
    B[businesses] -->|1:N| AQ
    BU[business_units] -->|1:N| AQ
    
    AQ -->|1:N| AA[anamnesis_answers]
    UP[user_patients] -->|1:N| AA
```

**Descrição:**
- Perguntas podem ser globais, por empresa ou por unidade
- 1 pergunta → N respostas (de diferentes pacientes)
- 1 paciente → N respostas
- Constraint única: (paciente, pergunta) - 1 resposta por pergunta

---

### 7. Módulo de Integrações

```mermaid
graph TD
    U[users] -->|1:N| CI[calendar_integrations]
    CI -->|1:N| AI[appointment_integrations]
    A[appointments] -->|1:N| AI
```

**Descrição:**
- 1 usuário → N integrações de calendário
- 1 integração → N appointments sincronizados
- 1 appointment → N integrações (pode estar em múltiplos calendários)

---

## 📋 Tabelas por Categoria

### 🏢 Configuração e Multi-Tenant (5)
1. `market_verticals` - Verticais de mercado
2. `plans` - Planos de assinatura
3. `modules` - Módulos/Features do sistema
4. `plan_modules` - Relação planos x módulos
5. `businesses` - Empresas/Clínicas

### 🏪 Unidades de Negócio (2)
6. `business_units` - Unidades/Filiais
7. `business_unit_hours` - Horários de funcionamento

### 👥 Usuários e Permissões (8)
8. `users` - Usuários do sistema
9. `roles` - Perfis de acesso
10. `permissions` - Permissões
11. `role_permissions` - Relação perfis x permissões
12. `memberships` - Vínculo usuário x empresa
13. `user_patients` - Dados de pacientes
14. `user_professionals` - Dados de profissionais
15. `notification_settings` - Configurações de notificação

### 🔔 Notificações (1)
16. `system_notifications` - Notificações do sistema

### 💼 Procedimentos (4)
17. `service_categories` - Categorias de procedimentos
18. `services` - Procedimentos
19. `service_packages` - Pacotes de procedimentos
20. `service_package_items` - Itens dos pacotes

### 💰 Financeiro (3)
21. `sales` - Vendas
22. `sale_items` - Itens de venda
23. `transactions` - Transações financeiras

### 📅 Agendamento (4)
24. `professional_schedules` - Agenda dos profissionais
25. `professional_services` - Procedimentos por profissional
26. `schedule_overrides` - Exceções de agenda
27. `appointments` - Agendamentos

### 🏥 Pacientes (3)
28. `anamnesis_questions` - Perguntas de anamnese
29. `anamnesis_answers` - Respostas de anamnese
30. `patient_feedbacks` - Feedbacks de pacientes

### 🔗 Integrações (2)
31. `calendar_integrations` - Integrações de calendário
32. `appointment_integrations` - Sincronização de agendamentos

### ⚙️ Utilitários (1)
33. `lookups` - Tabela de domínios/lookup

---

## 🔑 Chaves Primárias

### UUID (1 tabela)
- `users.user_id` - UUID gerado automaticamente

### Serial/Integer (31 tabelas)
- Todas as outras tabelas usam `serial` (auto-increment)

### Chaves Compostas (4 tabelas)
1. `plan_modules` → (plan_id, module_id)
2. `memberships` → (user_id, business_id)
3. `professional_services` → (user_professional_id, service_id)
4. `role_permissions` → (role_id, permission_id)

---

## 🔗 Foreign Keys Importantes

### Relacionamento com Supabase Auth
```sql
users.auth_user_id → auth.users.id (NULLABLE)
```
**Motivo:** Permite usuários sem login (ex: pacientes criados pelo admin)

### Cascade Delete
```sql
business_unit_hours.business_unit_id → business_units.business_unit_id (ON DELETE CASCADE)
```
**Motivo:** Ao deletar unidade, remove automaticamente os horários

### Referências Polimórficas (via UUID)
```sql
-- Mesmo user_id pode ser:
appointments.user_patient_id → users.user_id
appointments.user_professional_id → users.user_id
professional_schedules.user_professional_id → users.user_id
```

---

## 📊 Constraints Únicas

### Identificadores Únicos
- `users.email` - Email único no sistema
- `users.cpf` - CPF único
- `users.auth_user_id` - Vínculo único com Supabase Auth
- `businesses.name` - Nome único da empresa
- `businesses.domain` - Domínio único
- `businesses.slug` - Slug único para URL
- `business_units.email` - Email único da unidade

### Constraints Compostas
- `(user_id, business_id)` em memberships - 1 vínculo por empresa
- `(user_patient_id, anamnesis_question_id)` - 1 resposta por pergunta
- `(appointment_id, calendar_integration_id)` - 1 sync por calendário
- `(business_unit_id, day_of_week)` - 1 horário por dia da semana
- `(type, value)` em lookups - Valores únicos por tipo

---

## 🎯 Fluxo de Dados Principal

### 1. Cadastro de Empresa
```
market_verticals → businesses → business_units → business_unit_hours
```

### 2. Cadastro de Usuário
```
auth.users → users → memberships → roles → permissions
                ├── user_patients
                └── user_professionals
```

### 3. Cadastro de Procedimento
```
service_categories → services → professional_services
                              └── service_package_items → service_packages
```

### 4. Fluxo de Venda
```
user_patients → sales → sale_items → services
                      └── transactions
```

### 5. Fluxo de Agendamento
```
user_patients + user_professionals + services + business_units
    → appointments → appointment_integrations → calendar_integrations
```

### 6. Fluxo de Anamnese
```
anamnesis_questions → anamnesis_answers ← user_patients
```

---

## 🔍 Índices de Performance

### Índices Únicos (Primary Keys)
- Todas as 33 tabelas têm PK indexada

### Índices de Busca
- `idx_users_auth_user_id` - Busca por auth_user_id
- `idx_business_unit_hours_business_unit_id` - Horários por unidade
- `idx_lookups_type` - Filtro por tipo de lookup

### Índices Compostos Únicos
- `(user_id, business_id)` em memberships
- `(user_patient_id, anamnesis_question_id)` em anamnesis_answers
- `(appointment_id, calendar_integration_id)` em appointment_integrations
- `(business_unit_id, day_of_week)` em business_unit_hours
- `(type, value)` em lookups

---

## 📈 Estatísticas do Banco

### Schema Public
- **Tabelas:** 33 (incluindo _drizzle_migrations)
- **Foreign Keys:** 67
- **Índices:** 69
- **Constraints Únicas:** 24

### Schema Auth (Supabase)
- **Tabelas:** 17
- **Gerencia:** Autenticação, MFA, OAuth, SAML, SSO

### Schema Storage (Supabase)
- **Tabelas:** 7
- **Gerencia:** Buckets, objetos, uploads multipart

### Schema Realtime (Supabase)
- **Tabelas:** 10
- **Gerencia:** Mensagens em tempo real, subscriptions

---

## 🎨 Legenda de Relacionamentos

- `1:1` - Um para Um
- `1:N` - Um para Muitos
- `N:M` - Muitos para Muitos (via tabela intermediária)
- `-->` - Relacionamento direto (FK)
- `-.->` - Relacionamento especial/externo

---

## 📝 Observações Importantes

1. **Multi-Tenant:** Arquitetura baseada em `businesses` e `business_units`
2. **Soft Delete:** Campos `deleted_at` e `deleted_by` em 26 tabelas
3. **Auditoria:** Campos de auditoria completos na maioria das tabelas
4. **Polimorfismo:** `users` pode ser paciente, profissional ou ambos
5. **Flexibilidade:** Categorias e perguntas podem ser globais ou específicas
6. **Integrações:** Suporte nativo para calendários externos
7. **Financeiro:** Suporte para vendas, pacotes e pagamentos parcelados

---

**Diagrama gerado via análise MCP PostgreSQL**  
**Última atualização:** 2025-10-02
