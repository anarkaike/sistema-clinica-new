---
title: PHPUnit
subtitle: Versão 10+
description: Framework de testes para o Backend Laravel.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > PHPUnit / Pest

# 🐘 PHPUnit (via Pest)

**Framework de testes padrão do ecossistema PHP. Utilizamos a camada PEST para uma sintaxe mais expressiva.**

> 🏷️ **Categoria**: QA / Testes Backend | 🚀 **Versão**: 10+ (Pest 2.x)
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-BSD-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

O backend é o guardião das regras de negócio e da integridade dos dados. Testes automatizados aqui são obrigatórios.

### Alternativas Consideradas
*   **PHPUnit Puro**: Padrão robusto, mas muito verboso (classes, métodos longos).
*   **Behat**: Focado em BDD (Behavior Driven Development) com sintaxe Gherkin. Poderoso, mas adiciona uma camada de complexidade extra na manutenção dos arquivos `.feature`.

### 🏆 Por que escolhemos Pest (sobre PHPUnit)?
O Pest é um wrapper em cima do PHPUnit. Ele roda em cima do motor do PHPUnit, mas oferece:
1.  **Sintaxe Limpa**: `it('does something', function () { ... })` em vez de criar classes e métodos.
2.  **Expectation API**: `expect($value)->toBeTrue()` é mais legível que `$this->assertTrue($value)`.
3.  **Output Lindo**: Relatórios de erro mais limpos e coloridos no terminal.

---

## 🏗️ Implementação no Projeto

Cobrimos Features (Endpoints API) e Unidades (Services/Actions).

### 📂 Estrutura de Arquivos

```text
tests/
├── Feature/            # Testes de Integração (Rota -> Controller -> DB)
│   ├── Auth/
│   ├── Agendamento/
│   └── ...
├── Unit/               # Testes Isolados (Regras de negócio puras)
│   └── Services/
└── Pest.php            # Configuração global do Pest
```

### 🧩 Padrões Adotados
*   **RefreshDatabase**: Todo teste roda em uma transação ou recria o banco (SQLite em memória ou Postgres de teste), garantindo isolamento.
*   **Factories**: Usamos Model Factories para gerar dados de teste expressivos (`User::factory()->create()`).
*   **HTTP Tests**: Focamos em testar os endpoints JSON. Enviamos um request, verificamos o status code e a estrutura do JSON de resposta.
*   **Happy Path & Edge Cases**: Testamos o caminho feliz (sucesso) e os erros (validação, permissão negada).

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Testes lentos devido ao banco de dados.
> **Solução**: Usamos `RefreshDatabase` com inteligência e, onde possível, `LazilyRefreshDatabase`. Para testes puramente lógicos (Unit), não tocamos no banco.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Pest PHP](https://pestphp.com/)
*   [Laravel Testing](https://laravel.com/docs/testing)

### 📘 Documentação Interna Relacionada
*   [Guia de Testes Backend](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/backend-test-patterns.md)
