---
title: Business Patterns
subtitle: Regras de Negócio e Processos
description: Documentação dos padrões e regras de negócio fundamentais do sistema.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > Business Patterns

# 💼 Business Patterns

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Padrões e regras de negócio fundamentais que orientam o desenvolvimento do sistema.**

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

---

> 🔗 **Relacionados**: [Backend Patterns](../backend-patterns/README.md)
> 📑 **Índice**: [Conteúdo](#-conteúdo) • [Visão Geral](#ℹ️-visão-geral)

## 📑 Conteúdo

| Documento | Descrição |
|-----------|-----------|
| [Agenda Full Fill](../../../45--business-flows/agenda-fullfill/README.md) | Fluxo completo de agendamento e validações principais. |
| [Agendamentos](../backend-patterns/agenda-booking.md) | Regras e invariantes do domínio de Agenda/Appointment. |
| [Finance Outbox](../backend-patterns/finance-outbox.md) | Regra de confiabilidade para eventos financeiros. |
| [Sync Endpoints](../backend-patterns/sync-endpoints.md) | Consistência de sincronização entre cliente e servidor. |
| [Multi-Tenancy](../backend-patterns/multi-tenancy.md) | Isolamento por `business_id` e escopos obrigatórios. |

## ℹ️ Visão Geral

Os padrões de negócio definem como o sistema se comporta em relação aos processos da clínica, incluindo:

- Agendamentos, disponibilidade e conflitos de horário
- Cadastro e gestão de pacientes com contexto de unidade/negócio
- Serviços, pacotes e suas regras de ativação/precificação
- Vendas e transações financeiras com rastreabilidade
- Governança de acessos por perfis e papéis

> [!NOTE]
> **Nota**: Para implementação técnica dessas regras, consulte os [Backend Patterns](../backend-patterns/README.md).
