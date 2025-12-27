---
title: FullCalendar
subtitle: Versão 6.1
description: A biblioteca de calendário JavaScript mais popular do mundo.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [FullCalendar]

# 🛠️ FullCalendar

**O coração da gestão de agendamentos da clínica.**

> 🏷️ **Categoria**: Frontend | 🚀 **Versão**: 6.1
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-Standard-green?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Construir um calendário com drag-and-drop, redimensionamento, suporte a timezones e recorrência do zero é um projeto de anos. Não reinventamos a roda.

### Alternativas Consideradas
*   **V-Calendar**: Muito bonito para DatePickers, mas fraco para visualização de Agenda Diária/Semanal complexa (Time Grid).
*   **Tui Calendar**: Boa opção open-source, mas documentação e comunidade menores.
*   **Construir do Zero**: Inviável dado a complexidade de lógica de datas.

### 🏆 Por que escolhemos FullCalendar?
1.  **Robustez**: É o padrão da indústria há mais de 10 anos.
2.  **Vue Adapter**: Integração oficial com Vue 3.
3.  **Features**: Suporta múltiplas visualizações (Mês, Semana, Dia, Lista), Drag & Drop de eventos e customização de renderização (slots).

---

## 🏗️ Implementação no Projeto

Fundamental para o módulo de **Agendamento**.

### 📂 Estrutura de Arquivos

```text
resources/js/Modules/Agendamento/Components/
├── CalendarWidget.vue  # Instância customizada do FullCalendar
```

### 🧩 Padrões Adotados
*   **Event Sources**: Carregamos eventos via JSON Feed (AJAX) conforme o usuário navega nos meses, para não carregar o banco inteiro de uma vez.
*   **Interação**: Clicar no espaço vazio -> Abre Modal de Criação. Clicar no evento -> Abre Modal de Edição.
*   **Styling**: Sobrescrevemos o CSS padrão para usar nossas variáveis do Tailwind/Ant Design, garantindo visual nativo.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Lidar com Timezones (Horário de Verão, Fuso do Cliente vs Fuso da Clínica).
> **Solução**: Armazenamos tudo em UTC no banco e usamos o FullCalendar configurado com `timeZone: 'local'` ou o timezone da clínica para exibição correta.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://fullcalendar.io/docs/vue)

### 📘 Documentação Interna Relacionada
*   [Módulo de Agendamento](../../30--user-manual/33--flows/README.md)
