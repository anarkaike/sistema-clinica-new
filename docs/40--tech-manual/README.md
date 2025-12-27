---
title: Manual Técnico
subtitle: Guia de referência para arquitetura, banco de dados e padrões de código
last_update: 2025-12-27
author: Sistema Clínica Team
status: active
---

[⬅️ Voltar para Documentação Principal](../README.md)

# 🛠️ Manual Técnico

Este diretório contém a documentação técnica detalhada do Sistema Clínica, servindo como referência central para desenvolvedores e arquitetos.

!!! info "Objetivo"
    Padronizar o conhecimento técnico, facilitar o onboarding de novos desenvolvedores e garantir a consistência arquitetural do projeto.

## 📚 Conteúdo deste Diretório

| Documento | Descrição | Status |
|-----------|-----------|--------|
| **[Migração de Banco de Dados](00--database-migration.md)** | Estratégia de migração do legado, mapeamento de tabelas e tratamento de dados. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Lookups (Tabelas Auxiliares)](00--lookups.md)** | Estrutura unificada de lookups, cache, performance e uso fullstack. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Nomenclatura](00--nomenclatura.md)** | Padrões de nomes (arquivos, classes, métodos), convenções de DB e API. | ![Status](https://img.shields.io/badge/Status-Mandatory-red) |
| **[Internacionalização (i18n)](i18n.md)** | Estrutura de traduções, suporte a múltiplos idiomas e formatação regional. | ![Status](https://img.shields.io/badge/Status-Stable-success) |
| **[Arquitetura de Projeto](20--project-architecture-patterns/README.md)** | Padrões de arquitetura (Backend/Frontend), estrutura de pastas e fluxo de dados. | ![Status](https://img.shields.io/badge/Status-Active-success) |
| **[Entidades](40--entities/README.md)** | Documentação específica por entidade, modelagem de dados e regras de negócio. | ![Status](https://img.shields.io/badge/Status-In_Progress-yellow) |
| **[DevOps](50--devops/README.md)** | Pipeline de CI/CD, deploy, monitoramento e infraestrutura. | ![Status](https://img.shields.io/badge/Status-Draft-gray) |

## 🔗 Relacionamentos

*   Para regras de negócio de alto nível, consulte o **[Manual do Usuário](../30--user-manual/README.md)**.
*   Para acompanhar as mudanças no código, veja o **[Changelog](../20--changelog/README.md)**.
*   Para gestão de tarefas de desenvolvimento, acesse **[Tasks & Workflow](../10--tasks/README.md)**.
