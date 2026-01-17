---
title: Padronização Completa dos Módulos Frontend
description: Análise profunda e padronização de todos os módulos Vue.js do frontend
type: task
status: in_progress
owner: AI-PHOENIX
created_at: 2026-01-17T02:55:00-03:00
priority: high
tags: [frontend, vue, padronização, modules]
---

# 🔥 Task: Padronização Completa dos Módulos Frontend

## 📋 Objetivo
Realizar análise profunda dos padrões frontend, identificar módulos incompletos e equalizar todas as implementações, criando uma estrutura padronizada e completa para todas as entidades.

---

## ✅ Checklist Principal

### Fase 1: Análise e Diagnóstico
- [x] Ler documentação de padrões frontend (`docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/`)
- [x] Mapear estrutura de todos os módulos em `resources/js/modules/`
- [x] Identificar módulos de referência (users, services) com implementação completa
- [x] Listar módulos vazios ou incompletos
- [x] Identificar tabelas M:N e especiais no backend
- [x] Gerar relatório de diagnóstico

### Fase 2: Classificação de Entidades
- [ ] Classificar módulos por tipo:
  - [ ] **Entidades Principais**: CRUD completo + UI
  - [ ] **Entidades de Suporte**: Apenas data layer (tabelas de lookup/sistema)
  - [ ] **Tabelas M:N**: Pivots (professional_services, role_permissions, memberships)
  - [ ] **Tabelas de Sistema**: Não precisam de módulo full (migrations, sessions, jobs)
- [ ] Definir escopo mínimo obrigatório para cada tipo

### Fase 3: Limpeza de Pastas Desnecessárias
- [ ] Remover pastas duplicadas ou de tabelas de sistema que não precisam de módulo
- [ ] Consolidar pastas similares (ex: `patient` vs `patients`)

### Fase 4: Implementação
- [ ] Criar plano de implementação detalhado
- [ ] Implementar módulos prioritários
- [ ] Criar filtros padronizados
- [ ] Criar forms com campos apropriados

### Fase 5: Verificação
- [ ] Rodar lint/type-check
- [ ] Verificar integração com backend

---

## 📊 Diagnóstico Atual

### Módulos com Implementação (19)
| Módulo | Data | Catalog | Domain | UI | Utils | Total |
|--------|------|---------|--------|----|----|-------|
| auth | 4 | 1 | 2 | 18 | 0 | 25 |
| services | 6 | 3 | 3 | 10 | 2 | 24 |
| users | 5 | 2 | 2 | 8 | 4 | 21 |
| sales | 5 | 2 | 2 | 9 | 3 | 21 |
| service_packages | 5 | 3 | 2 | 9 | 1 | 20 |
| products | 6 | 3 | 3 | 1 | 2 | 15 |
| patients | 4 | 3 | 2 | 4 | 1 | 14 |
| roles | 5 | 3 | 2 | 2 | 1 | 13 |
| docs | 3 | 2 | 1 | 6 | 0 | 12 |
| appointments | 4 | 2 | 2 | 1 | 2 | 11 |
| transactions | 4 | 2 | 2 | 1 | 1 | 10 |
| service_categories | 3 | 2 | 1 | 3 | 1 | 10 |
| sale_items | 4 | 2 | 2 | 1 | 1 | 10 |
| lookups | 8 | 0 | 2 | 0 | 0 | 10 |
| user_professionals | 3 | 1 | 2 | 2 | 1 | 9 |
| business_units | 3 | 2 | 2 | 1 | 1 | 9 |
| api_keys | 3 | 2 | 1 | 2 | 1 | 9 |
| market_verticals | 4 | 2 | 2 | 0 | 0 | 8 |
| service_package_items | 3 | 1 | 2 | 1 | 0 | 7 |
| business_unit_hours | 2 | 1 | 2 | 0 | 1 | 6 |
| businesses | 3 | 1 | 1 | 0 | 0 | 5 |
| notifications | 1 | 0 | 0 | 0 | 0 | 1 |

### Módulos Vazios (50+)
Pastas criadas mas sem implementação, incluindo:
- anamnesis_answers, anamnesis_questions, anamnesis_question_scopes
- calendar_integrations, appointment_integrations
- memberships, permissions, plans, modules
- patient_feedbacks, schedule_overrides
- taxonomies, system_notifications
- E várias outras...

---

## 🗂️ Classificação de Entidades

### 🟢 Entidades Principais (CRUD + Full UI)
Precisam: `data/`, `catalog/`, `domain/`, `ui/`, `utils/`
- users ✅
- services ✅
- service_packages ✅
- service_categories (parcial)
- patients ✅
- appointments (parcial)
- sales ✅
- business_units ✅
- roles ✅
- plans (vazio)
- permissions (vazio)
- schedule_overrides (vazio)
- anamnesis_questions (vazio)
- lookups ✅ (apenas data+domain)

### 🟡 Entidades de Suporte (Data + Domain apenas)
Precisam: `data/`, `domain/`
- api_keys ✅
- market_verticals ✅
- business_unit_hours ✅
- user_professionals ✅
- notifications (parcial)
- system_notifications (vazio)
- patient_feedbacks (vazio)
- calendar_integrations (vazio)
- appointment_integrations (vazio)

### 🔵 Tabelas M:N (Pivot - Não precisam de módulo completo)
Devem ser gerenciadas via entidades principais:
- professional_services → via services
- role_permissions → via roles
- memberships → via users/businesses
- service_package_items → via service_packages
- plan_modules → via plans

### ⚫ Tabelas de Sistema (Não precisam de módulo frontend)
Remover pastas vazias:
- migrations, sessions, jobs, job_batches, failed_jobs
- cache, cache_locks, password_reset_tokens, personal_access_tokens
- finance_event_outbox, finance_event_outboxes
- doc_users (gerenciado via docs)

---

## 📜 Histórico de Alterações

| Data | Autor | Descrição |
|------|-------|-----------|
| 2026-01-17 | AI-PHOENIX | Task criada com diagnóstico inicial |
