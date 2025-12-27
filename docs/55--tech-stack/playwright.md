---
title: Playwright
subtitle: Versão Latest
description: Framework para testes End-to-End (E2E) confiáveis.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > Playwright

# 🎭 Playwright

**Framework de automação de navegador para testes End-to-End (E2E). Simula um usuário real navegando no sistema.**

> 🏷️ **Categoria**: QA / Testes | 🚀 **Versão**: Latest
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-Apache_2.0-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Testes unitários garantem que a função soma(1,1) retorna 2. Testes E2E garantem que o usuário consegue clicar em "Login", digitar a senha e ver o Dashboard.

### Alternativas Consideradas
*   **Cypress**: Muito popular e excelente DX. Porém, historicamente teve problemas com suporte a múltiplos tabs, iframes e performance em CI. O Playwright é mais rápido e suporta todos os motores de browser nativamente.
*   **Selenium**: O padrão antigo. Lento, frágil (flaky tests) e complexo de configurar drivers.
*   **Laravel Dusk**: Solução nativa do Laravel baseada em Selenium/ChromeDriver. É boa, mas o Playwright (baseado em Node) tem se mostrado mais robusto e rápido para SPAs modernas como a nossa (Inertia/Vue).

### 🏆 Por que escolhemos Playwright?
1.  **Velocidade**: Execução paralela de testes muito rápida.
2.  **Confiabilidade**: Auto-wait (espera elementos aparecerem antes de clicar) reduz drasticamente testes "flaky" (que falham aleatoriamente).
3.  **Ferramentas**: O Codegen (gerador de código gravando a tela) e o Trace Viewer (debug com timeline e screenshots) são incríveis.

---

## 🏗️ Implementação no Projeto

Usado para garantir fluxos críticos de negócio ("Critical Paths").

### 📂 Estrutura de Arquivos
Os testes E2E ficam separados dos testes PHP.

```text
tests/
├── E2E/                # Pasta raiz dos testes Playwright
│   ├── auth.spec.ts    # Testes de Login/Registro
│   ├── agenda.spec.ts  # Testes de Agendamento
│   └── ...
├── playwright.config.ts # Configuração global
```

### 🧩 Padrões Adotados
*   **Page Object Model (POM)**: Abstraímos as páginas em classes (ex: `LoginPage`, `AgendaPage`) para reutilizar seletores e lógica de interação.
*   **Test Database**: Os testes rodam contra um banco de dados de teste limpo, que é "seedado" antes da execução.
*   **Data Attributes**: Preferimos selecionar elementos por `data-testid="submit-btn"` em vez de classes CSS, para que mudanças de design não quebrem os testes.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Autenticação em cada teste é lenta.
> **Solução**: Usamos o recurso de **Global Setup** do Playwright para logar uma vez, salvar o estado (cookies/storage) em um arquivo JSON e reutilizar em todos os testes.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://playwright.dev/)

### 📘 Documentação Interna Relacionada
*   [Guia de Testes E2E](../../40--tech-manual/20--project-architecture-patterns/tests-patterns/playwright.md)
