---
title: Componentes de Calendário
subtitle: Agenda e Datas
description: Documentação dos componentes de calendário (FullCalendar) e seletores de data.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../../../README.md) > [Tech Manual](../../../README.md) > [Frontend](../../README.md) > [Global Components](./README.md) > Calendar

# 📅 Componentes de Calendário

**Componentes complexos para visualização e manipulação de agendas.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team
>
> ![Status](https://img.shields.io/badge/Status-Estável-success?style=flat-square)

---

## 1. 🏥 ClinicCalendar

O coração do módulo de agendamentos. Um wrapper robusto sobre o **FullCalendar** (v5/v6) customizado para as necessidades da clínica.

### Recursos
*   🕒 **Views**: Dia, Semana, Mês, Lista.
*   👥 **Recursos**: Suporte a visualização por "Sala" ou "Profissional" (ResourceView).
*   🖱️ **Interatividade**: Drag-and-drop para reagendar, clique para abrir modal.
*   🎨 **Estilização**: CSS customizado para sobrescrever o visual padrão do FullCalendar e alinhar com o Tailwind.

### Exemplo de Uso
```vue
<ClinicCalendar
  :events="appointments"
  :resources="doctors"
  initial-view="timeGridWeek"
  @event-click="openAppointment"
  @date-select="createNew"
  @event-drop="handleReschedule"
/>
```

### Props Chave
*   `events`: Array de objetos de evento (padrão FullCalendar).
*   `editable`: Boolean (permite arrastar?).
*   `businessHours`: Objeto definindo horários de funcionamento (cinza as áreas fechadas).

---

## 2. 📆 MiniMonth

Um calendário mensal pequeno, geralmente usado na sidebar para navegação rápida ou filtros de data.

### Exemplo
```vue
<MiniMonth
  v-model="selectedDate"
  :markers="['2025-12-25', '2025-12-31']" 
/>
```

*   **Markers**: Pequenos pontos coloridos indicando que há eventos naquele dia.

---

## 3. 📊 OccupancyList

Lista visual que mostra a taxa de ocupação ou disponibilidade, muitas vezes usada em conjunto com o calendário para dar um resumo rápido ("80% ocupado hoje").

---

## 4. 🏷️ StatusLegend

Componente simples que renderiza a legenda de cores dos agendamentos (ex: Verde = Confirmado, Amarelo = Pendente).

```vue
<StatusLegend :statuses="statusList" />
```
