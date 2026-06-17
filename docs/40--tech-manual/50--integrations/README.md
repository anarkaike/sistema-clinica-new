---
title: Integrações Externas
subtitle: 40--tech-manual/50--integrations
description: Índice das integrações com serviços e provedores externos do Alpha Clinic.
author: Data Chapter
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Manual Técnico](../README.md) > Integrações

# 🔌 Integrações Externas

**Catálogo das integrações do sistema com provedores e serviços de terceiros (pagamentos, mensageria, calendários, e-mail).**

> 📅 **Última Atualização**: 2026-06-01 | 👤 **Responsável**: Data Chapter

---

## 🎯 Visão Geral

Esta pasta documenta como o Alpha Clinic se conecta a serviços externos. Cada integração descreve sua arquitetura (camadas), fluxo de dados, regras de negócio, segurança (validação de webhooks, segredos) e testes. As credenciais por tenant são persistidas na entidade **[BusinessIntegration](../40--entities/entities/business_integration.entity.md)**.

## 📑 Conteúdo

| Documento | Provedor | Descrição |
| :--- | :--- | :--- |
| **[`mercadopago.md`](mercadopago.md)** | Mercado Pago | Gateway de pagamento multi-tenant: pagamentos, assinaturas e webhooks (HMAC-SHA256). |

## 🗄️ Entidades de Persistência Relacionadas

- **[BusinessIntegration](../40--entities/entities/business_integration.entity.md)** — credenciais e configurações por tenant.
- **[MercadoPagoTransaction](../40--entities/entities/mercadopago_transaction.entity.md)** — pagamentos processados.
- **[MercadoPagoSubscription](../40--entities/entities/mercadopago_subscription.entity.md)** — assinaturas recorrentes.

## 🤝 Convenções Locais

1. **Credenciais por tenant**: nunca commitar segredos. Use `business_integrations` (coluna `credentials` em JSONB, oculta na serialização) ou variáveis de ambiente globais.
2. **Fallback global**: se o tenant não tiver credenciais, o sistema usa as credenciais globais do `config/<provider>.php`.
3. **Webhooks seguros**: valide assinaturas (ex.: HMAC-SHA256) antes de processar payloads.
4. **Modo simulado**: provedores devem degradar para um modo simulado quando não configurados, permitindo testes E2E sem credenciais reais.

---

## 🔗 Links Relacionados

> 🔗 **Veja também**:
> *   **[Integrações & Mail (padrões backend)](../20--project-architecture-patterns/backend-patterns/integrations-mail.md)**
> *   **[Finance Outbox](../20--project-architecture-patterns/backend-patterns/finance-outbox.md)**
> *   **[Recursos Externos](../../70--external/README.md)**
