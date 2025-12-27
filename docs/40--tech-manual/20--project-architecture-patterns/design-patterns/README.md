---
title: Design Patterns
subtitle: Padrões de Projeto (GoF) e Arquiteturais
description: Catálogo dos padrões de design (Factory, Adapter, Observer, etc.) aplicados na arquitetura do sistema.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../README.md) > [Tech Manual](../../README.md) > [Arquitetura](../README.md) > Design Patterns

# 🎨 Design Patterns

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

Esta seção documenta os padrões de design de software "GoF" ou arquiteturais aplicados especificamente neste projeto.

> 📚 **Índice da Documentação**: Veja [Índice da Documentação](../../../../README.md) para navegar por toda a documentação do sistema.

## 🏭 Factory Pattern

Usado extensivamente na integração de IA.

*   **Onde**: `App\Services\Ai\Factory\AiProviderFactory`.
*   **Por que**: Permite trocar o provedor de IA (OpenAI <-> Gemini) apenas mudando uma configuração no `.env`, sem alterar o código cliente.

> 🔗 **Documentação Relacionada**:
> - [AI Services](../backend-patterns/ai-services.md) - Detalhes da implementação da Factory

## 🔌 Adapter Pattern

Usado para padronizar respostas de diferentes APIs externas.

*   **Exemplo**: Interfaces de Gateway de Pagamento ou Mensageria.

## 💉 Dependency Injection

O Laravel resolve dependências automaticamente nos construtores de Controllers e Jobs.

*   **Regra**: Sempre injete interfaces (`AiServiceInterface`), nunca implementações concretas (`GeminiService`), para facilitar testes (Mocking).

> 🔗 **Documentação Relacionada**:
> - [Services](../backend-patterns/services.md) - Injeção de dependência em serviços
> - [Backend Libraries](../backend-patterns/backend-libraries.md) - Container de serviços

## 👁️ Observer Pattern

Usado para disparar ações colaterais quando um Model é alterado.

*   **Onde**: `App\Observers`.
*   **Exemplo**: `UserObserver` pode criar logs ou enviar emails de boas-vindas após criação de usuário.

> 🔗 **Documentação Relacionada**:
> - [Observers](../backend-patterns/observers.md) - Implementação completa de observers
