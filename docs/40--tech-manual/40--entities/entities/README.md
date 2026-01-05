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

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Guia: Criar nova entidade](../11--new-entity-guide.md)**.
> *   **[Lista de páginas por entidade](../22--entity-page-list.md)**.
> *   **[Padrões de banco de dados](../../20--project-architecture-patterns/database-patterns/README.md)**.
