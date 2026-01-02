---
title: Bug - [Título Descritivo do Erro]
subtitle: [Subtítulo Opcional]
description: [Descrição curta]
author: [Nome]
status: done
---

> 🍞 **Caminho**: [Home](../../README.md) > [Erros Conhecidos](../README.md) > [ID Erro]

# 🐛 Bug: [Título Descritivo do Erro]

**[Resumo do impacto do erro para o usuário]**

> ### 🔖 Nomenclatura & Templates
> - Use `AI-NOME--TASK-YYYYMMDD--slug.md` para bugs tratados por uma IA específica.
> - Use `HUMAN-NOME--TASK-YYYYMMDD--slug.md` quando o responsável for um DEV humano.
> - Para AutoEvolutions que também corrigem fluxos do `.ai-doc`, utilize `AE--AI-NOME--TASK-YYYYMMDD--slug.md` (ou `AE--TASK-...` sem dono) e siga o template dedicado [`TPL--TASK--ae--auto-evolucao-ia-doc.md`](TPL--TASK--ae--auto-evolucao-ia-doc.md).

> 📅 **Reportado em**: YYYY-MM-DD | 👤 **Reporter**: [Nome]
>
> ![ID](https://img.shields.io/badge/ID-BUG--123-gray?style=flat-square)
> ![Status](https://img.shields.io/badge/Status-Aberto-red?style=flat-square) <!-- Aberto, Em Análise, Corrigido -->
> ![Severidade](https://img.shields.io/badge/Severidade-Alta-red?style=flat-square) <!-- Baixa, Média, Alta, Crítica -->

---

## 📋 Descrição do Problema

[Descreva o que acontece, em contraste com o que deveria acontecer.]

### Comportamento Esperado
O sistema deveria salvar o formulário e redirecionar para a listagem.

### Comportamento Atual
O sistema exibe um loader infinito e lança um erro 500 no console.

## 🔄 Passos para Reproduzir

1.  Faça login como **Admin**.
2.  Navegue para **Configurações > Usuários**.
3.  Clique em **Novo Usuário**.
4.  Preencha o nome com emojis (ex: "Teste 🚀").
5.  Clique em **Salvar**.

> [!WARNING]
> **Frequência**: O erro acontece em 100% das tentativas com emojis.

## 📸 Evidências

<details>
<summary>👀 Screenshot do Erro</summary>

![Erro na Tela](./assets/error-screenshot.png)
</details>

<details>
<summary>📄 Logs do Backend (Laravel)</summary>

```log
[2024-03-20 10:00:00] local.ERROR: SQLSTATE[HY000]: General error: 1366 Incorrect string value: '\xF0\x9F\x9A\x80' for column 'name'
Stack trace:
#0 ...
```
</details>

<details>
<summary>💻 Logs do Console (Browser)</summary>

```javascript
POST /api/users 500 (Internal Server Error)
Error: Request failed with status code 500
    at createError (createError.js:16)
```
</details>

## 🌍 Ambiente

- [ ] **OS**: [ex: macOS 14]
- [ ] **Browser**: [ex: Chrome 120]
- [ ] **Versão do Sistema**: [ex: v2.1.0]
- [ ] **Dispositivo**: [ex: Desktop]

## 🕵️‍♂️ Análise Técnica (Para Devs)

*   **Causa Raiz**: O banco de dados não está com charset `utf8mb4` configurado na tabela de usuários.
*   **Arquivo Suspeito**: `database/migrations/2023_..._create_users_table.php`

## 🛠 Solução (Se já corrigido)

**PR Relacionado**: [#456 - Fix charset support](https://github.com/...)

**Correção**:
Alterado o charset da tabela para `utf8mb4`.

## ✅ Verificação

- [ ] Teste automatizado de regressão criado.
- [ ] Validado manualmente em Staging.

## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| YYYY-MM-DD | 1.0.0 | [Nome] | Criação inicial. |

## 🔗 Veja Também

> 🔗 **Links Relacionados**:
> *   **[Erros Conhecidos](../40--tech-manual/60--known-errors/README.md)**: Lista completa.
> *   **[Suporte](../30--user-manual/99--support.md)**: Canais de atendimento.
