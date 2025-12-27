---
title: PostgreSQL
subtitle: Versão 15+
description: Banco de dados relacional principal da aplicação.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > PostgreSQL

# 🐘 PostgreSQL

**Sistema gerenciador de banco de dados objeto-relacional (ORDBMS) robusto, utilizado como fonte primária de dados persistentes.**

> 🏷️ **Categoria**: Dados | 🚀 **Versão**: 15+
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-PostgreSQL-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Para uma aplicação Enterprise como um ERP clínico, a integridade dos dados é inegociável. O PostgreSQL é amplamente considerado o banco de dados relacional open-source mais avançado do mundo.

### Alternativas Consideradas
*   **MySQL / MariaDB**: Muito populares no ecossistema PHP. Porém, o Postgres historicamente lida melhor com queries complexas, CTEs e suporte a JSONB, que usamos para configurações dinâmicas.
*   **MongoDB (NoSQL)**: Seria bom para dados flexíveis, mas um ERP clínico requer relacionamentos estritos (Integridade Referencial) para faturamento e agendamento. O modelo relacional é superior aqui.

### 🏆 Por que escolhemos PostgreSQL?
1.  **Confiabilidade**: ACID compliance rigoroso.
2.  **JSONB**: Permite armazenar dados semi-estruturados (ex: configurações de prontuário) com performance de indexação, unindo o melhor do SQL e NoSQL.
3.  **Ecossistema Laravel**: Suporte de primeira classe no Eloquent.

---

## 🏗️ Implementação no Projeto

Armazena **todos** os dados críticos: Pacientes, Agendamentos, Financeiro, Usuários.

### 📂 Estrutura de Arquivos
A estrutura do banco é definida via código (Migrations):

```text
database/
├── migrations/         # Definição de tabelas e alterações
├── factories/          # Geração de dados fake para testes
└── seeders/            # População inicial (ex: Admin User, Tabelas de Domínio)
```

### 🧩 Padrões Adotados
*   **UUIDs**: Utilizamos UUIDs como chaves primárias em tabelas sensíveis ou que podem ser expostas (ex: links públicos), ou BigInt para tabelas internas de alta performance.
*   **Soft Deletes**: Quase nenhuma tabela crítica deleta registros fisicamente. Usamos `deleted_at` para manter histórico.
*   **Multi-tenancy Lógico**: Todas as tabelas de dados pertencem a um `business_id`.
*   **Foreign Keys**: Integridade referencial sempre forçada no nível do banco, não apenas na aplicação.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Garantir que um Tenant (Clínica) nunca acesse dados de outra.
> **Solução**: Utilizamos [Global Scopes](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md) no Laravel para injetar `WHERE business_id = ?` em todas as queries automaticamente, além de índices compostos `(business_id, id)` para performance.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://www.postgresql.org/docs/)
*   [Laravel Database](https://laravel.com/docs/database)

### 📘 Documentação Interna Relacionada
*   [Padrão de Migrations](../../40--tech-manual/20--project-architecture-patterns/database-patterns/migrations.md)
*   [Multi-tenancy](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/multi-tenancy.md)
