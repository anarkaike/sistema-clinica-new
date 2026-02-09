---
title: AI-NEXUS Gateway - Central de Gestão do Projeto
description: Protocolo para centralizar toda gestão do projeto através da AI-NEXUS
author: AI-LIRA
updated: 2026-02-09
---

# 🌐 AI-NEXUS Gateway - Central de Gestão

## 🎯 Objetivo
Tornar AI-NEXUS o ponto único de verdade para qualquer assunto de gestão do projeto Sistema Clínica.

## 🔄 Quando Usar AI-NEXUS

### ✅ **Escopo de Gestão (Obrigatório)**
- **Roadmap & Prioridades**: Qualquer decisão sobre o que fazer next
- **Sprints & Planning**: Definição de cadência, cerimônias, metas
- **Coordenação entre Agentes**: Handoffs, conflitos, dependências
- **Status Reports**: Visão macro do projeto, health checks
- **Análise de Riscos**: Identificação e mitigação de blockers
- **Gestão de Backlog**: Priorização, refinamento, estimação
- **Decisões Arquiteturais**: Impacto no roadmap e recursos

### 🤖 **Para Outros Agentes IA**
- **Ao iniciar qualquer task**: Consultar AI-NEXUS sobre prioridade e dependências
- **Ao encontrar blockers**: Reportar imediatamente para AI-NEXUS
- **Ao concluir milestones**: Notificar AI-NEXUS para atualização do roadmap
- **Antes de handoffs**: Coordenar com AI-NEXUS para garantir smooth transition

### 👥 **Para Humanos**
- **"O que fazer next?"**: AI-NEXUS tem a visão atualizada
- **"Qual a prioridade?"**: AI-NEXUS mantém o backlog ordenado
- **"Como está o projeto?"**: AI-NEXUS gera status reports
- **"Preciso mudar o roadmap"**: AI-NEXUS avalia impacto e propõe alternativas

## 🚀 Gatilhos Automáticos

### 📋 **Ao Criar Tasks**
```bash
# Sempre que uma task for criada em .ai-doc/data/tasks/33--in-dev/
# Automaticamente: AI-NEXUS deve revisar e alinhar com roadmap
```

### 🔄 **Ao Mover Tasks**
```bash
# Ao mover entre diretórios (22→33→55→77)
# Automaticamente: AI-NEXUS atualiza métricas e visão macro
```

### 🎯 **Ao Iniciar Novo Feature**
```bash
# Antes de começar desenvolvimento
# Obrigatório: Consultar AI-NEXUS para validação de prioridade
```

## 📡 Protocolos de Integração

### 🔗 **Com ClickUp**
- AI-NEXUS é a fonte de verdade para status e prioridades
- Sincronização bidirecional: Tasks locais ↔ ClickUp
- Webhooks para atualizações em tempo real

### 🤖 **Com Outros Agentes**
- **AI-PHOENIX**: Consulta AI-NEXUS antes de qualquer refatoração grande
- **AI-NEBULOSA**: Reporta blockers e quality metrics para AI-NEXUS
- **AI-LEIPZIG**: Alinha traduções com roadmap de i18n via AI-NEXUS

### 📊 **Dashboards & Telemetria**
- AI-NEXUS mantém dashboards atualizados em `.ai-workspace/management/`
- Métricas de velocity, burndown, risk assessment
- Alertas automáticos para desvios

## 🎮 Como Ativar AI-NEXUS

### 🗣️ **Comandos Mágicos**
- `"NEXUS, qual a prioridade agora?"`
- `"NEXUS, atualiza o roadmap"`
- `"NEXUS, preciso de um status report"`
- `"NEXUS, temos um blocker"`

### 📁 **Arquivos de Referência**
- Persona: `.ai-workspace/personas/AI-NEXUS.md`
- Orquestração: `.ai-workspace/management/orchestration.yaml`
- Status: `.ai-workspace/management/project-status.md`

## ⚡ Implementação Imediata

1. **Atualizar este protocolo** nos manuais dos agentes
2. **Criar triggers automáticos** para criação de tasks
3. **Configurar sincronização** com ClickUp
4. **Estabelecer rituais** (daily, weekly, monthly)

---

**Responsável:** AI-NEXUS  
**Efetividade:** Imediata  
**Atualização:** Contínua
