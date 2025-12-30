---
type: task-feature
title: Task 20251228 - Refatoração para Manutenção de Padrões
subtitle: Padronização de Models, Frontend e Testes
description: Implementar refatorações identificadas na análise de conformidade com padrões arquiteturais.
author: AI-HINATA
status: backlog
---

> 🍞 **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228

# ✅ Task: 20251228 - Refatoração para Manutenção de Padrões

**Implementar refatorações para manter consistência nos padrões arquiteturais do projeto, baseado na análise de conformidade.**

> 📅 **Criado em**: 2025-12-28 | 👤 **Assigned**: AI-HINATA

> ![Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Alta-red?style=flat-square)

---

> 🔗 **Relacionados**: [Análise Base](../../80--analyses-wip/22--analysis-and-refactoring-for-standards-maintenance.md)
> 📑 **Índice**: [Objetivos](#-objetivos--acceptance-criteria) • [Plano](#-plano-de-implementação)

## 📌 Descrição Detalhada

Com base na análise detalhada em `docs/80--analyses-wip/22--analysis-and-refactoring-for-standards-maintenance.md`, implementar as refatorações necessárias para garantir que o projeto mantenha consistência com os padrões arquiteturais definidos (ResourceController, TenantOwned/SyncScopes, estrutura modular frontend, cobertura de testes).

As principais áreas de foco são:
- Adicionar traits faltantes em models
- Padronizar estrutura e nomenclatura do frontend
- Completar cobertura de testes para novos componentes

> [!TIP]
> **Contexto de Negócio**: A manutenção dos padrões garante qualidade, segurança e manutenibilidade do código, reduzindo bugs e facilitando desenvolvimento futuro.

## 📊 Análise Detalhada por Área

### Models - Verificação de Traits Necessários

Baseado em inspeção dos schemas das tabelas no banco de dados:

- **AnamnesisQuestion**: Tabela `anamnesis_questions` não tem coluna `business_id` (apenas `created_by_business_id`). Conclusão: Não precisa `TenantOwned`. Já usa `SyncScopes` para sync.

- **UserPatient**: Tabela `user_patients` não tem `business_id`. Pacientes são por usuário, não diretamente por business. Conclusão: Não precisa `TenantOwned`.

- **Role**: Tabela `roles` não tem `business_id`. Roles são globais no sistema. Conclusão: Não precisa `TenantOwned`.

- **BusinessUnitHour**: Tabela `business_unit_hours` não tem `business_id` direto (relaciona via `business_unit_id`). Filtro de tenant é aplicado via relacionamento com `BusinessUnit`. Conclusão: Não precisa `TenantOwned` direto.

- **ServicePackageItem**: Tabela `service_package_items` não tem `business_id` direto (relaciona via `service_package_id`, que tem). Como item de pacote, herda filtro via relacionamento. Conclusão: Não precisa `TenantOwned` (mas confirmar se scope é suficiente).

- **User**: Tabela `users` teve `business_id` adicionado posteriormente (migration 2025_12_19). Conclusão: Precisa `TenantOwned` para isolamento multi-tenant.

- **UserChangelogView**: View tem `business_id` (verificado via migration). Conclusão: Precisa `TenantOwned`.

**Resultado**: Apenas `User` e `UserChangelogView` precisam `TenantOwned` entre os candidatos. Os outros não têm coluna `business_id` direta e não aplicam.

### Frontend - Estrutura e Inconsistências

- **Pacientes vs Patients**: `Pacientes/` tem apenas `Index.vue` (3.6KB), `Patients/` tem 2 arquivos. Possível duplicação ou legado. Recomendação: Mesclar conteúdo em `Patients/` e remover `Pacientes/`.

- **Comandas**: Pasta vazia. Recomendação: Remover.

- **NewPage/NewPages**: Pastas de teste/desenvolvimento. Recomendação: Remover.

- **ThemeBuilder**: Não é entidade de negócio. Recomendação: Remover se não usado.

- **Estrutura Uniforme**: Módulos como `Services/` têm múltiplos arquivos (Index.vue, Create.vue, etc.), mas outros não. Verificar todos os módulos e padronizar.

### Testes - Lacunas Identificadas

- **ServicePackageItem**: Tem `ValidationTest.php`, mas faltam:
  - `ServicePackageItemControllerErrorTest.php` (testes de erros de API)
  - `ServicePackageItemModelRelationsTest.php` (relacionamentos do model)
  - `ServicePackageItemRepositoryTest.php` (repositório)

- **Outros Novos**: Verificar se `BusinessUnitHour`, `UserChangelogView` e models recentes têm cobertura completa (Feature + Unit).

**Resultado**: Foco inicial em ServicePackageItem, depois auditoria geral.

## 🛠 Plano de Implementação

### 1. Backend (Laravel) - Refatoração de Models
- [ ] **Auditoria de Models**: Verificar quais models realmente precisam `TenantOwned` (ex: User e Business não aplicam)
- [ ] **Adicionar Traits**: Implementar `TenantOwned` em AnamnesisQuestion, BusinessUnitHour, Role, ServicePackageItem, UserPatient
- [ ] **Verificar SyncScopes**: Garantir que models que precisam sync usem o trait
- [ ] **Testes Unitários**: Atualizar testes para refletir mudanças nos traits

### 2. Frontend (Vue.js) - Padronização de Estrutura
- [ ] **Renomear Pastas**: Agenda → Appointments, Comandas → Orders (se aplicável), Pacientes → Patients
- [ ] **Limpar Temporários**: Remover NewPage, NewPages, ThemeBuilder
- [ ] **Padronizar Arquivos**: Criar estrutura uniforme (Index.vue, Create.vue, Edit.vue, Show.vue) em todos módulos
- [ ] **Atualizar Imports**: Corrigir referências após renomeações

### 3. Testes - Completar Cobertura
- [ ] **ServicePackageItem**: Expandir testes (ControllerErrorTest, ModelRelationsTest, RepositoryTest)
- [ ] **Outros Novos**: Verificar lacunas em testes de models/controllers recentes
- [ ] **Integração**: Garantir testes de sync e autorização

### 4. Validação Final
- [ ] Review de Código: Verificar conformidade com padrões
- [ ] Testes Automatizados: Executar suite completa
- [ ] Documentação: Atualizar guias com casos especiais

## ❓ Dúvidas & Riscos

> [!WARNING]
> **Riscos**:
> *   Mudanças em traits podem afetar queries existentes se mal implementadas.
> *   Renomeação de pastas frontend pode quebrar imports não detectados.

*   **Q**: Quais models realmente não precisam `TenantOwned`?
    *   **A**: Business (tenant raiz), User (compartilhado), models de sistema (Cache, etc.), traduções simples.

*   **Q**: Como lidar com pastas vazias como Comandas?
    *   **A**: Verificar se são necessárias; se não, remover; se sim, implementar ou documentar.

## 🔗 Referências

*   [Análise Base](../../80--analyses-wip/22--analysis-and-refactoring-for-standards-maintenance.md)
*   [RELATORIO-PADROES-E-LACUNAS](../../80--analyses-wip/RELATORIO-PADROES-E-LACUNAS.md)
*   [RELATORIO-ENTIDADES-INCOMPLETAS](../../80--analyses-wip/RELATORIO-ENTIDADES-INCOMPLETAS.md)


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |


## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Padrões Arquiteturais](../../40--tech-manual/20--project-architecture-patterns/README.md)**: Regras a seguir.
> *   **[Manual Técnico](../../40--tech-manual/README.md)**: Detalhes de implementação.
