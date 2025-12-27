---
title: Vee-Validate + Zod
subtitle: Versão 4.15
description: Validação de formulários complexos com schemas robustos.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Vee-Validate + Zod]

# 🛠️ Vee-Validate + Zod

**A dupla dinâmica para formulários à prova de balas.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 4.15
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Formulários são a parte mais difícil do frontend. Validar e-mail, senhas iguais, campos dependentes... fazer isso na mão é um pesadelo.

### Alternativas Consideradas
*   **Validação Manual**: `if (!email.includes('@')) ...`. Inviável em escala.
*   **Vuelidate**: Ótimo, mas baseado em models. O Vee-Validate foca mais na UX do input e acessibilidade.
*   **Yup**: Era o padrão, mas o **Zod** oferece inferência de tipos TypeScript superior (`z.infer<typeof schema>`).

### 🏆 Por que escolhemos Vee-Validate + Zod?
1.  **Integração TypeScript**: O Zod define o schema E o tipo TS ao mesmo tempo. DRY (Don't Repeat Yourself).
2.  **Componentes Headless**: O Vee-Validate nos dá a lógica (`<Field>`, `<Form>`), mas temos total controle do UI.
3.  **Backend Parity**: Podemos criar regras no Zod que imitam as regras do Laravel Validation, mantendo consistência.

---

## 🏗️ Implementação no Projeto

Usamos schemas Zod definidos separadamente para serem reutilizáveis.

### 📂 Estrutura de Arquivos

```text
resources/js/Schemas/
├── PatientSchema.ts  # export const patientSchema = z.object(...)
```

### 🧩 Padrões Adotados
*   **Schema First**: Definimos o schema Zod antes de criar o formulário.
*   **Typed Forms**: Usamos `useForm<z.infer<typeof schema>>()` para garantir que o formulário tenha exatamente os campos esperados.
*   **Validation Triggers**: Configuramos para validar `onBlur` (ao sair do campo) para não incomodar o usuário enquanto digita (exceto senhas).

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Validar unicidade (ex: e-mail já existe) no frontend.
> **Solução**: Criamos validadores assíncronos no Zod que chamam endpoints de verificação da API, mas com `debounce` para não spamar o servidor.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Vee-Validate](https://vee-validate.logaretm.com/v4/)
*   [Zod](https://zod.dev/)

### 📘 Documentação Interna Relacionada
*   [Bibliotecas Frontend](../../40--tech-manual/20--project-architecture-patterns/frontend-patterns/frontend-libraries.md)
