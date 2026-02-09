# JunioDevIA Concierge: Guia Completo de Product Owner/Project Manager

## 🎯 Overview

O JunioDevIA Concierge evoluiu de um simples assistente de consultas para um Product Owner/Project Manager completo, capaz de gerenciar o ciclo de vida completo de tasks através do Telegram.

**🔄 Atualização v2.1:** Migrado de Gemini AI para **Codex AI** - 100% local, sem dependências externas, processamento baseado em regras e padrões.

## 🏗️ Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Telegram      │    │   Concierge     │    │   Bridge API    │
│   @JunioDevIA   │◄──►│   Container     │◄──►│   Container     │
│   Bot           │    │   + Codex AI    │    │   (Node.js)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                                        │
                                                        ▼
                                               ┌─────────────────┐
                                               │   Host System   │
                                               │   Tasks Files   │
                                               └─────────────────┘
```

## 🚀 Funcionalidades Completas

### 1. Gestão de Tasks (CRUD)

| Ação | Comando Natural | Endpoint | Risco |
|------|-----------------|-----------|-------|
| Criar | "cria task: X" | `tasks.create` | MEDIUM |
| Consultar | "status das tasks" | `tasks.status` | LOW |
| Listar | "lista todas tasks" | `tasks.list` | LOW |
| Buscar | "busca tasks sobre X" | `tasks.search` | LOW |
| Atualizar | "atualiza task X" | `tasks.update` | MEDIUM |
| Comentar | "comenta: X" | `tasks.comment` | MEDIUM |
| Mover | "move para em dev" | `tasks.move` | MEDIUM |
| Atribuir | "atribui ao Phoenix" | `tasks.assign` | MEDIUM |
| Transferir | "transfere para Nebulosa" | `tasks.transfer` | MEDIUM |
| Prioridade | "prioridade alta" | `tasks.priority` | MEDIUM |
| Checklist | "marca item 2" | `tasks.checklist` | MEDIUM |
| Deletar | "arquiva task X" | `tasks.delete` | HIGH |

### 2. Gestão de Agentes

| Ação | Comando Natural | Endpoint | Risco |
|------|-----------------|-----------|-------|
| Status | "status dos agentes" | `agents.status` | LOW |
| Atribuição Inteligente | "atribui automaticamente" | `agents.assign` | MEDIUM |

### 3. Operações de Sistema

| Ação | Comando Natural | Endpoint | Risco |
|------|-----------------|-----------|-------|
| Saúde | "sistema saudável?" | `system.health` | LOW |
| OpenHands | "manda OpenHands trabalhar" | `host.openhands` | HIGH |

## 📋 Fluxo de Confirmação

### Ações LOW
- Executadas imediatamente
- Sem confirmação necessária

### Ações MEDIUM/HIGH
- Sistema pede confirmação
- Usuário responde "sim" ou "não"
- Pending action guardada em memória

## 🤖 Agentes Disponíveis

| Agente | Especialidades | Capacidade |
|--------|----------------|------------|
| AI-PHOENIX | Vue, Laravel, Fullstack | 3 tasks |
| AI-NEBULOSA | Testes, Debugging, QA | 2 tasks |
| AI-LEIPZIG | i18n, Documentação, Tradução | 2 tasks |
| AI-SENTINEL | Segurança, DevOps, Docker | 2 tasks |
| AI-HEALER | Database, PostgreSQL, Migrations | 2 tasks |
| AI-SPARK | UX, CSS, Tailwind | 2 tasks |
| AI-NEXUS | Gerência, Estratégia, Automação | 2 tasks |
| AI-LIRA | Integração, Estratégia, Automação | 2 tasks |

## 📁 Estrutura de Tasks

```
.ai-doc/data/tasks/
├── 55--backlog/     # Tasks pendentes
├── 33--in-dev/      # Tasks em desenvolvimento
└── 77--done/        # Tasks concluídas
```

### Formato do Arquivo

```markdown
---
title: "Título da Task"
owner: "AI-AGENT"
status: "pending_triage|in_progress|completed"
priority: "low|medium|high|critical"
created: "2026-02-09"
type: "FEATURE|BUGFIX|REFACTOR"
---

# 🎯 Título da Task

## Descrição
Descrição detalhada...

## Checklist
- [ ] Item 1
- [ ] Item 2
- [ ] Item 3

## Notas
Notas adicionais...
```

## 💬 Exemplos de Interação

### Criando uma Task
```
Usuário: cria task: corrigir bug de login com prioridade alta
Junio: ✅ Task Criada:
📝 corrigir bug de login
👤 UNASSIGNED
📁 Backlog
🔥 high
```

### Atribuindo a um Agente
```
Usuário: atribui ao Phoenix
Junio: 🤝 Task Atribuída:
📄 AI-PHOENIX--TASK-20260209-corrigir-bug-login.md
👤 AI-PHOENIX
```

### Movendo entre Pastas
```
Usuário: move para em dev
Junio: 📍 Task Movida:
📄 AI-PHOENIX--TASK-20260209-corrigir-bug-login.md
📤 Backlog → 📥 Em Dev
```

### Consultando Status
```
Usuário: status das tasks
Junio: 📊 Status das Tasks:
  📋 Backlog: 5
  🔄 Em Dev: 3
  ✅ Done: 12
  📊 Total: 20

🤖 Status dos Agentes:
🟢 AI-PHOENIX
  🎯 Vue, Laravel, Fullstack
  📊 Load: 1/3
  📋 Backlog: 0 | 🔄 Dev: 1 | ✅ Done: 2
```

## 🔧 Configuração Técnica

### Environment Variables
```bash
# Bridge API
BRIDGE_API_URL=http://127.0.0.1:3100
BRIDGE_API_TOKEN=bridge-secure-token-juniodevia-2026

# Telegram
TELEGRAM_BOT_TOKEN=8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI
TELEGRAM_CHAT_ID=6450629055

# Gemini AI
GOOGLE_API_KEY=AIzaSyCdTqlIVRI6NYpab904jKdjoSyndCIuwLU
```

### Docker Compose
```yaml
services:
  concierge:
    image: node:22-slim
    network_mode: host
    environment:
      - NODE_ENV=production
      - BRIDGE_API_URL=http://127.0.0.1:3100
      - BRIDGE_API_TOKEN=bridge-secure-token-juniodevia-2026
      - TELEGRAM_BOT_TOKEN=...
      - TELEGRAM_CHAT_ID=...

  bridge:
    image: node:22-slim
    network_mode: host
    volumes:
      - ./bridge:/app:ro
      - /root/projects/dev/sistema-clinica-new/.ai-doc/data/tasks:/tasks:rw
    environment:
      - BRIDGE_API_TOKEN=bridge-secure-token-juniodevia-2026
```

## 🚀 Como Usar

1. **Iniciar os containers:**
   ```bash
   cd /root/projects/concierge
   docker compose up -d
   ```

2. **Verificar status:**
   ```bash
   docker compose ps
   docker compose logs concierge --tail=10
   ```

3. **Enviar mensagem para @JunioDevIA_bot** no Telegram

4. **Usar comandos naturais** em português

## 📊 Monitoramento

### Logs
```bash
# Bridge API
docker compose logs bridge -f

# Concierge
docker compose logs concierge -f
```

### Health Check
```bash
curl -X GET http://127.0.0.1:3100/health
```

### API Actions
```bash
curl -X GET http://127.0.0.1:3100/actions \
  -H "X-Bridge-Token: bridge-secure-token-juniodevia-2026"
```

## 🔒 Segurança

- Autenticação por token em todas as requisições
- Container isolado sem acesso ao host filesystem
- Ações de alto risco exigem confirmação explícita
- Volume de tasks read-only para concierge, read-write para bridge

## 🎯 Best Practices

1. **Comandos claros e específicos**
2. **Confirmar ações de alto risco**
3. **Manter contexto da conversa**
4. **Usar prioridades adequadas**
5. **Atribuir tasks aos agentes corretos**

## 📈 Futuras Melhorias

- [ ] Inline keyboards no Telegram
- [ ] Upload de anexos via Telegram
- [ ] Integração direta com ClickUp
- [ ] Notificações push automáticas
- [ ] Dashboard web de gestão
- [ ] Relatórios de produtividade
