---
title: Catálogo de Entidades
subtitle: 40--entities/entities
description: Dossiê completo das entidades (tabelas/models) do Alpha Clinic.
author: Data Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Manual Técnico](../../README.md) > [Entidades](../README.md) > Catálogo

# 🗂️ Catálogo de Entidades

**Cada arquivo deste diretório descreve uma entidade de domínio (estrutura de dados, regras, integrações backend/frontend).**

> 📅 **Última Atualização**: 2026-01-05 | 👤 **Responsável**: Data Chapter

---

## 🎯 Visão Geral

Este catálogo complementa o `40--entities/README.md`, fornecendo fichas individuais por entidade. Cada ficha segue o template `tmp--global--doc-entity.md`, detalhando campos, relacionamentos, regras de negócio e referências para código (Models, Resources, Components).

> [!TIP]
> Antes de criar uma nova entidade, leia **[11--new-entity-guide.md](../11--new-entity-guide.md)** e só então adicione o arquivo correspondente aqui.

## 📑 Conteúdo

### Exemplos de fichas
- **[`users.entity.md`](./users.entity.md)**: Usuários do sistema (auth, perfis).
- **[`business.entity.md`](./business.entity.md)**: Clínicas (tenant raiz).
- **[`appointment.entity.md`](./appointment.entity.md)**: Agendamentos e relacionamentos auxiliares.
- **[`membership.entity.md`](./membership.entity.md)**: Associação usuários ↔ empresas (multi-tenant).
- *(lista completa na visualização do diretório; cuide para manter ordem alfabética).*

## 🤝 Convenções Locais

1. **Template obrigatório** (`tmp--global--doc-entity.md`), incluindo seções `Estrutura de Dados`, `Regras`, `Implementações`.
2. **Relacionamentos cruzados**: referencie entidades correlatas usando links relativos.
3. **Histórico de alterações**: use a tabela final para registrar mudanças relevantes.

## 📌 Política de Cobertura (o que **não** tem ficha própria)

Nem todo Model do diretório `app/Models` recebe uma ficha individual. As exceções abaixo são **intencionais** — não são lacunas:

| Categoria | Models | Onde está documentado |
| :--- | :--- | :--- |
| **Tabelas de tradução** (i18n) | `MarketVerticalTranslation`, `PlanTranslation`, `PlanModuleTranslation`, `ServiceTranslation`, `ServiceCategoryTranslation` | Padrão único em **[i18n](../../i18n.md)** + seção na ficha da entidade-pai. |
| **Pivôs puros** (join tables) | `PlanModule`, `RolePermission`, `DocUser` | Descritos nas fichas das entidades que relacionam (ex.: [Plan](plan.entity.md), [Role](role.entity.md)/[Permission](permission.entity.md), [Doc](doc.entity.md)). |
| **Infra do framework** | `Cache`, `CacheLock`, `Job`, `JobBatch`, `FailedJob`, `Session`, `Migration`, `PasswordResetToken`, `PersonalAccessToken` | Comportamento padrão do Laravel; sem regra de negócio própria. |

> [!NOTE]
> Ao criar um Model de **domínio** novo (com regra de negócio), adicione a ficha aqui. Se for tradução ou pivô puro, basta referenciá-lo na entidade-pai/i18n.

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Guia: Criar nova entidade](../11--new-entity-guide.md)**.
> *   **[Lista de páginas por entidade](../22--entity-page-list.md)**.
> *   **[Padrões de banco de dados](../../20--project-architecture-patterns/database-patterns/README.md)**.
