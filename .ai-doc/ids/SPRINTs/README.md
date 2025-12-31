# 🏃 Sprints

Esta pasta contém as definições de **sprints** do projeto.

## 📋 Propósito

Sprints são ciclos de trabalho time-boxed (geralmente 1 semana):
- 🎯 Goal definido e mensurável
- 📊 Capacidade planejada (horas/pontos)
- 📅 Datas de início e fim
- 🔗 Vinculado a um EPIC (opcional)

## 📁 Estrutura de Arquivo

Cada sprint é definida em um arquivo markdown:

```yaml
---
type: sprint
name: Sprint W01 2025
codename: SPRINT-2025-W01
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
start_date: 2025-01-01
end_date: 2025-01-07
status: active
---

# 🏃 SPRINT-2025-W01

## 🎯 Goal

Implementar sistema de tags e estimativas de esforço no kernel .ai-doc.

## 👥 Time

**TEAM-BACKEND** (AI-LUMINA, AI-NARUTO, DEV-JUNIO)

## 📊 Capacidade

- **Total**: 40h
- **Planejado**: 35h
- **Utilizado**: 0h
- **Disponível**: 40h

## 📝 Tasks

### 🎯 Get New Task (Planejadas)
- [ ] `AI-LUMINA--TASK-20251230-tags-system.md` (8h)
- [ ] `AI-NARUTO--TASK-20251230-effort-estimation.md` (12h)

### 🚧 In Dev (Em Progresso)
- Nenhuma ainda

### ✅ Done (Concluídas)
- Nenhuma ainda

## 📈 Métricas

- **Velocity Planejada**: 20h
- **Velocity Real**: 0h
- **Burndown**: 100% restante
- **Tasks Concluídas**: 0/2
```

## 🔧 Comandos

```bash
npm run ai:sprint:create       # Criar nova sprint
npm run ai:sprint:active       # Mostrar sprint ativa
npm run ai:sprint:plan         # Planejar sprint (selecionar tasks)
npm run ai:sprint:start        # Iniciar sprint
npm run ai:sprint:review       # Finalizar sprint com retrospectiva
npm run ai:sprint:daily        # Gerar relatório daily
```

## 🔗 Referências

- [Teams](../TEAMs/README.md)
- [EPICs](../EPICs/README.md)
- [Tasks](../../tasks/README.md)
