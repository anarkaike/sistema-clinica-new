# 👥 Teams (Squads)

Esta pasta contém as definições de **times/squads** do projeto.

## 📋 Propósito

Times são grupos de agentes (IAs e DEVs) que trabalham juntos em objetivos comuns:
- 🎯 Foco compartilhado (backend, frontend, infra, etc.)
- 📊 WIP limit coletivo
- 🤝 Colaboração e code review interno
- 📈 Métricas de produtividade por time

## 📁 Estrutura de Arquivo

Cada time é definido em um arquivo markdown:

```yaml
---
type: team
name: Backend Squad
codename: TEAM-BACKEND
created: 2025-12-30
status: active
---

# 👥 TEAM-BACKEND

## 🎯 Foco

Desenvolvimento de APIs, serviços e banco de dados.

## 👤 Membros

- **AI-LUMINA** (Lead)
- **AI-NARUTO**
- **DEV-JUNIO**

## 📊 Configuração

- **WIP Limit**: 5 tasks simultâneas
- **Capacity**: 40h/sprint
- **Especialização**: Laravel, PostgreSQL, APIs REST

## 📈 Métricas

- **Velocity**: 15 tasks/sprint (média)
- **Lead Time**: 3.5 dias (média)
- **Cycle Time**: 2.1 dias (média)
```

## 🔧 Comandos

```bash
npm run ai:team:create          # Criar novo time
npm run ai:team:list            # Listar todos os times
npm run ai:team:members         # Ver membros de um time
npm run ai:team:metrics         # Métricas de produtividade
```

## 🔗 Referências

- [IAs](../IAs/README.md)
- [DEVs](../DEVs/README.md)
- [Sprints](../SPRINTs/README.md)
