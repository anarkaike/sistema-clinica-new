# 🎯 Get a New Task

Esta pasta contém as **próximas tasks priorizadas** prontas para serem atribuídas e iniciadas por qualquer agente disponível.

## 📋 Propósito

Tasks nesta pasta foram:
- ✅ Analisadas e refinadas
- ✅ Priorizadas pelo time/product owner
- ✅ Prontas para desenvolvimento (Definition of Ready)
- ✅ Organizadas por sprint

## 🔄 Fluxo

```
55--backlog → 22--get-a-new-task → 33--in-dev → 77--done
```

## 📁 Organização por Sprint

Tasks são organizadas em subpastas por sprint:

```
22--get-a-new-task/
├── SPRINT-2025-W01/
│   ├── AI-LUMINA--TASK-20251230-tags-system.md
│   └── AI-NARUTO--TASK-20251230-api-refactor.md
├── SPRINT-2025-W02/
│   └── AI-HINATA--TASK-20251230-frontend-fix.md
└── NO-SPRINT/
    └── AI-SASUKE--TASK-20251228-legacy-cleanup.md
```

## 🎯 Como Pegar uma Task

1. **Verifique a sprint ativa**: `npm run ai:sprint:active`
2. **Liste tasks disponíveis**: `npm run ai:task:available`
3. **Atribua a task**: `npm run ai:task:assign <task-file>`
4. **Mova para in-dev**: Task é automaticamente movida para `33--in-dev/SPRINT-XXX/`

## 📊 Métricas

- **WIP Limit**: Máximo 3 tasks/agente simultaneamente
- **Lead Time**: Tempo médio da criação até conclusão
- **Cycle Time**: Tempo médio de in-dev até done

## 🔗 Referências

- [Tasks README](../README.md)
- [Workflow de Tasks](../../actions/ACTION--TASK--create-new.md)
- [Gestão de Sprints](../../manual/40--tech-manual/sprints.md)
