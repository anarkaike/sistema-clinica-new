> 🍞 **Caminho**: [Home](../../README.md) > [Docs](../README.md) > Manual Técnico

<div align="center">

# 🛠️ Manual Técnico Alpha Clinic

![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-Laravel_%2B_Vue-red?style=flat-square)

**O guia definitivo para entender as engrenagens, parafusos e códigos do sistema.**

</div>

---

## 🏗️ O que você vai encontrar aqui?

Este diretório contém a documentação técnica detalhada do Sistema Clínica. É a nossa "sala de máquinas". Aqui explicamos não apenas **como** fazer, mas **por que** foi feito dessa forma.

!!! info "Objetivo"
    Padronizar o conhecimento técnico, facilitar o onboarding de novos desenvolvedores e garantir a consistência arquitetural do projeto.

---

## 📚 Índice Técnico

Organizamos o conteúdo de forma que você possa ir do macro (arquitetura) ao micro (detalhes de implementação).

### 📐 Arquitetura e Padrões
A base de tudo. Se você não ler isso, vai escrever código legado no dia 1.
*   **[Arquitetura de Projeto](20--project-architecture-patterns/README.md)**: Padrões de Backend (Laravel) e Frontend (Vue/Inertia).
*   **[Multi-Tenancy](20--project-architecture-patterns/backend-patterns/multi-tenancy.md)**: Como separamos os dados dos clientes.
*   **[Internacionalização (i18n)](i18n.md)**: Como falamos múltiplas línguas.

### 🧩 Entidades e Dados
*   **[Catálogo de Entidades](40--entities/README.md)**: Documentação específica por tabela/model (Users, Services, etc.).
*   **[Lookups](00--lookups.md)**: Nosso sistema unificado de tabelas auxiliares e enums.
*   **[Migração de Banco](00--database-migration.md)**: Como trouxemos dados do sistema legado.

### ⚙️ Operacional e Convenções
*   **[Nomenclatura](00--nomenclatura.md)**: Como dar nomes às coisas (e evitar brigas nos PRs).
*   **[DevOps](50--devops/README.md)**: Pipelines, deploy e infraestrutura.
*   **[Erros Conhecidos](60--known-errors/README.md)**: Se deu ruim, olhe aqui antes de chorar.

---

## 🗺️ Mapa de Navegação Rápida

| Documento | Descrição | Status |
| :--- | :--- | :--- |
| **[Migração de DB](00--database-migration.md)** | Estratégia de migração do legado. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Lookups](00--lookups.md)** | Tabelas auxiliares e cache. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Nomenclatura](00--nomenclatura.md)** | Padrões de nomes (camelCase, snake_case, etc). | ![Status](https://img.shields.io/badge/Status-Mandatory-red) |
| **[i18n](i18n.md)** | Estrutura de traduções. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Arquitetura](20--project-architecture-patterns/README.md)** | MVC, Services, Repositories. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Entidades](40--entities/README.md)** | Detalhes de Models e regras. | ![Status](https://img.shields.io/badge/Status-In_Progress-yellow) |
| **[DevOps](50--devops/README.md)** | CI/CD e Deploy. | ![Status](https://img.shields.io/badge/Status-Draft-gray) |

---

<div align="center">
  <small>Alpha Clinic Docs • Manual Técnico</small>
</div>
