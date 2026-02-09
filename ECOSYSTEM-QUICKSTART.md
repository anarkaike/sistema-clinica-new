# 🚀 Ecossistema de Automação - Quick Start

## 🎯 Visão Geral
Ecossistema auto-orquestrado onde humanos e agentes IA colaboram em tempo real com autonomia máxima.

## ⚡ Iniciação Rápida

### 1. Configurar Variáveis de Ambiente
```bash
# Telegram
export TELEGRAM_BOT_TOKEN="seu_bot_token"
export TELEGRAM_CHAT_ID="seu_chat_id"

# WhatsApp (opcional)
export WHATSAPP_API_KEY="sua_api_key"
export WHATSAPP_PHONE="seu_phone"

# ClickUp
export CLICKUP_API_TOKEN="seu_token"
export CLICKUP_WORKSPACE_ID="seu_workspace_id"

# OpenClaw/Nanobots
export OPENCLAW_BASE_URL="https://seu-openclaw"
export OPENCLAW_API_KEY="sua_api_key"
export NANOBOT_CLUSTER_URL="https://seu-nanobot"
```

### 2. Instalar Dependências
```bash
npm install js-yaml
# ou se preferir yarn
yarn add js-yaml
```

### 3. Iniciar o Ecossistema
```bash
# Inicia todos os componentes
node scripts/ecosystem-runner.js start

# Verificar status
node scripts/ecosystem-runner.js status

# Parar ecossistema
node scripts/ecosystem-runner.js stop
```

## 🔄 Fluxo Principal

### Detecção Automática
```bash
# Simular detecção de necessidade
node scripts/task-detector.js AI-PHOENIX "Bug no login" "Usuários reportaram erro 500"
```

### Orquestração
```bash
# Orquestrar tasks pendentes
node scripts/task-orchestrator.js orchestrate

# Verificar carga dos agentes
node scripts/task-orchestrator.js status
```

### Comunicação Externa
```bash
# Enviar task para aprovação
node scripts/telegram-gateway.js send-task "Nova feature" "Implementar dashboard" "FEATURE"

# Aprovar task
node scripts/telegram-gateway.js approve TASK-ID

# Rejeitar task
node scripts/telegram-gateway.js reject TASK-ID "Motivo da rejeição"
```

### Modulação Emocional
```bash
# Modular ecossistema
node scripts/emotional-modulator.js modulate

# Criar coffee break
node scripts/emotional-modulator.js coffee-break

# Celebrar conquista
node scripts/emotional-modulator.js celebrate task_completed AI-PHOENIX TASK-123 "Excelente implementação"
```

## 🎭 Rituais Automáticos

### Daily Stand-up
```bash
node scripts/ecosystem-runner.js ritual daily_standup
```

### Sprint Planning
```bash
node scripts/ecosystem-runner.js ritual sprint_planning
```

### Sprint Review
```bash
node scripts/ecosystem-runner.js ritual sprint_review
```

### Retrospective
```bash
node scripts/ecosystem-runner.js ritual retrospective
```

## 📊 Monitoramento

### Status do Ecossistema
```bash
node scripts/ecosystem-runner.js status
```

### Relatórios
```bash
# Relatório emocional
node scripts/emotional-modulator.js report

# Relatório do Telegram
node scripts/telegram-gateway.js report
```

## 🗂️ Estrutura de Arquivos

```
.scripts/
├── ecosystem-runner.js      # Orquestrador principal
├── task-detector.js         # Detecção automática
├── task-orchestrator.js     # Distribuição de tasks
├── telegram-gateway.js      # Comunicação externa
└── emotional-modulator.js   # Modulação emocional

.ai-workspace/ecosystem/
├── config.yaml              # Configuração principal
├── task-queue.json          # Fila de tasks
├── conversations.json       # Histórico de conversas
├── emotions.json            # Estado emocional
└── assignments.json         # Atribuições de tasks
```

## 🎯 Casos de Uso

### 1. Humano detecta necessidade
```
Humano: "Preciso corrigir o bug do login"
→ AI-NEXUS cria task
→ Orquestrador atribui para AI-NEBULOSA
→ AI-NEBULOSA executa e reporta
```

### 2. OpenClaw precisa de aprovação
```
OpenClaw: "Preciso atualizar servidor"
→ Telegram Gateway envia mensagem
→ Humano aprova via Telegram
→ Task criada e executada
```

### 3. Daily automático
```
Sistema: "09:30 - Daily time!"
→ Coleta dados de todos agentes
→ Gera relatório automático
→ Envia resumo para humano
```

## 🔧 Personalização

### Editar Configuração
Editar `.ai-workspace/ecosystem/config.yaml`:
- Sprint cadence
- Canais de comunicação
- Capacidade dos agentes
- Frequência de rituais

### Adicionar Novo Agente
1. Criar entrada em `config.yaml`
2. Implementar especialidades
3. Reiniciar ecossistema

## 🚨 Troubleshooting

### Ecossistema não inicia
```bash
# Verificar logs
tail -f .ai-workspace/ecosystem/ecosystem.log

# Verificar configuração
node -e "console.log(require('js-yaml').load(require('fs').readFileSync('.ai-workspace/ecosystem/config.yaml', 'utf8')))"
```

### Agentes sobrecarregados
```bash
# Verificar status
node scripts/task-orchestrator.js status

# Liberar agente
node scripts/task-orchestrator.js release AI-PHOENIX
```

### Comunicação não funciona
```bash
# Verificar variáveis de ambiente
echo $TELEGRAM_BOT_TOKEN
echo $CLICKUP_API_TOKEN

# Testar gateway
node scripts/telegram-gateway.js send-task "Teste" "Mensagem de teste"
```

## 📈 Próximos Passos

1. ✅ Ecossistema base implementado
2. ⬜ Configurar variáveis de ambiente
3. ⬜ Testar fluxo completo
4. ⬜ Integrar com ClickUp
5. ⬜ Configurar webhooks reais
6. ⬜ Implementar dashboard web

---

**Suporte:** Consultar AI-NEXUS para qualquer dúvida de gestão do ecossistema! 🌐
